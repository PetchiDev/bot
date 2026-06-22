using Azure.Identity;
using Microsoft.Graph;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Services;

public class SharePointService : ISharePointService
{
    private readonly GraphServiceClient _graphClient;
    private readonly string _siteId;
    private readonly string _listId;
    private readonly ILogger<SharePointService> _logger;
    private readonly bool _isConfigured;

    public SharePointService(IConfiguration configuration, ILogger<SharePointService> logger)
    {
        _logger = logger;
        var tenantId = configuration["SharePoint:TenantId"];
        var clientId = configuration["SharePoint:ClientId"];
        var clientSecret = configuration["SharePoint:ClientSecret"];

        _siteId = configuration["SharePoint:SiteId"] ?? string.Empty;
        _listId = configuration["SharePoint:ListId"] ?? string.Empty;

        // Check if all required values are filled in (not placeholders)
        _isConfigured = !string.IsNullOrWhiteSpace(tenantId)
                     && !string.IsNullOrWhiteSpace(clientId)
                     && !string.IsNullOrWhiteSpace(clientSecret)
                     && !_siteId.Contains("YOUR_")
                     && !_listId.Contains("YOUR_");

        if (_isConfigured)
        {
            var credential = new ClientSecretCredential(tenantId, clientId, clientSecret);
            _graphClient = new GraphServiceClient(credential, new[] { "https://graph.microsoft.com/.default" });
        }
        else
        {
            _logger.LogWarning("SharePoint is not fully configured. Returning default steps.");
            _graphClient = null!;
        }
    }

    public async Task<List<UserJourneyStepDto>> GetUserJourneyStepsAsync(string userEmail)
    {
        // Default: all steps red/upcoming until SharePoint confirms
        var defaultSteps = BuildSteps(processStatus: "No", selectPlan: "No", checkout: "No", invoice: "No");

        if (!_isConfigured)
            return defaultSteps;

        try
        {
            // Fetch all list items and expand their fields
            var result = await _graphClient.Sites[_siteId].Lists[_listId].Items
                .GetAsync(config =>
                {
                    config.QueryParameters.Expand = new[] { "fields" };
                });

            if (result?.Value == null)
            {
                _logger.LogWarning("No items returned from SharePoint list.");
                return defaultSteps;
            }

            if (result.Value.Count > 0 && result.Value.First().Fields?.AdditionalData != null)
            {
                var sampleKeys = string.Join(", ", result.Value.First().Fields.AdditionalData.Keys);
                _logger.LogInformation("Available SharePoint columns (internal names) in the first item: {Keys}", sampleKeys);
            }

            // Find all items matching the logged-in user's email (case-insensitive)
            // Note: In SharePoint, "Title" is often renamed to "UserEmail" in the UI but remains "Title" internally.
            var matchingItems = result.Value.Where(item =>
            {
                if (item.Fields?.AdditionalData == null) return false;
                
                var emailKey = item.Fields.AdditionalData.Keys.FirstOrDefault(k => 
                    k.Equals("UserEmail", StringComparison.OrdinalIgnoreCase) || 
                    k.Equals("Title", StringComparison.OrdinalIgnoreCase));
                    
                if (emailKey == null || !item.Fields.AdditionalData.TryGetValue(emailKey, out var emailObj) || emailObj == null)
                    return false;
                    
                var emailStr = emailObj is System.Text.Json.JsonElement je && je.ValueKind == System.Text.Json.JsonValueKind.String 
                    ? je.GetString() 
                    : emailObj.ToString();

                return emailStr?.Equals(userEmail, StringComparison.OrdinalIgnoreCase) == true;
            }).ToList();

            if (!matchingItems.Any())
            {
                _logger.LogWarning("No SharePoint item found for user: {Email}", userEmail);
                return defaultSteps;
            }

            // If there are duplicate items for the same user, take the newest one by ID
            var userItem = matchingItems
                .OrderByDescending(i => int.TryParse(i.Id, out var id) ? id : 0)
                .First();

            var fields = userItem.Fields.AdditionalData;

            // Use display names or expected internal names. The helper will fuzzily match them.
            string processStatusVal = GetFieldString(fields, "ProcessStatus");
            string selectPlanVal    = GetFieldString(fields, "select plan");
            string checkoutVal      = GetFieldString(fields, "checkout");
            string invoiceVal       = GetFieldString(fields, "Invoice");

            _logger.LogInformation(
                "SharePoint data for {Email}: ProcessStatus={PS}, SelectPlan={SP}, Checkout={CO}, Invoice={INV}",
                userEmail, processStatusVal, selectPlanVal, checkoutVal, invoiceVal);

            return BuildSteps(processStatusVal, selectPlanVal, checkoutVal, invoiceVal);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching SharePoint data for user: {Email}", userEmail);
            return defaultSteps;
        }
    }

    // ── Helpers ──────────────────────────────────────────────────────────

    /// <summary>
    /// Returns the raw string value of the field.
    /// Handles JsonElement from Graph API and fuzzy matches SharePoint internal names.
    /// </summary>
    private string GetFieldString(IDictionary<string, object> fields, string key)
    {
        // Strip spaces for fuzzy match (e.g. "select plan" matches "selectplan" or "select_x0020_plan")
        var cleanKey = key.Replace(" ", "").Replace("_x0020_", "");
        var actualKey = fields.Keys.FirstOrDefault(k => 
            k.Replace(" ", "").Replace("_x0020_", "").Equals(cleanKey, StringComparison.OrdinalIgnoreCase)
        );

        if (actualKey == null || !fields.TryGetValue(actualKey, out var value) || value == null) 
        {
            _logger.LogWarning("Field {Key} not found in SharePoint item.", key);
            return string.Empty;
        }

        _logger.LogInformation("Field {Key} (mapped to {ActualKey}) value: '{Value}' of type {Type}", 
            key, actualKey, value.ToString(), value.GetType().Name);

        // Microsoft Graph uses System.Text.Json.JsonElement for AdditionalData values
        if (value is System.Text.Json.JsonElement element)
        {
            if (element.ValueKind == System.Text.Json.JsonValueKind.True) return "True";
            if (element.ValueKind == System.Text.Json.JsonValueKind.False) return "False";
            return element.ToString().Trim();
        }

        return value.ToString()?.Trim() ?? string.Empty;
    }

    /// <summary>
    /// Builds the 6-step sidebar journey list based on SharePoint column values.
    /// </summary>
    private static List<UserJourneyStepDto> BuildSteps(
        string processStatus,
        string selectPlan,
        string checkout,
        string invoice)
    {
        bool IsDone(string val) => string.Equals(val, "Yes", StringComparison.OrdinalIgnoreCase) ||
                                   string.Equals(val, "EYes", StringComparison.OrdinalIgnoreCase) ||
                                   string.Equals(val, "True", StringComparison.OrdinalIgnoreCase) ||
                                   val == "1";

        return new List<UserJourneyStepDto>
        {
            new("requirements", "Requirements", IsDone(processStatus) ? "done" : "red", 1, processStatus),
            new("selectplan",   "Select Plan",  IsDone(selectPlan)    ? "done" : "red", 2, selectPlan),
            new("checkout",     "Checkout",     IsDone(checkout)      ? "done" : "red", 4, checkout),
            new("invoice",      "Invoice",      IsDone(invoice)       ? "done" : "red", 5, invoice),
            new("activation",   "Activation",   IsDone(invoice)       ? "done" : "red", 6, invoice),
        };
    }
}
