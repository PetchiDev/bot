using Microsoft.AspNetCore.Mvc;

namespace AdobeLicenceBackend.Controllers;

/// <summary>
/// Serves the public Copilot Studio embedded chat page.
/// This is a public endpoint — no authentication required.
/// </summary>
[ApiController]
[Route("copilot")]
public class CopilotController : ControllerBase
{
    private const string CopilotEmbedUrl =
        "https://copilotstudio.microsoft.com/environments/Default-17d010f4-14e2-4dbc-8056-771a529eadfd/bots/cr043_VertoLicenseAI/webchat?__version__=2";

    [HttpGet]
    [Produces("text/html")]
    public ContentResult Index()
    {
        var html = "<!DOCTYPE html>" +
            "<html lang=\"en\">" +
            "<head>" +
            "<meta charset=\"UTF-8\" />" +
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />" +
            "<title>Verto AI License Advisor</title>" +
            "<style>" +
            "* { margin: 0; padding: 0; box-sizing: border-box; }" +
            "html, body { width: 100%; height: 100%; overflow: hidden; background: #0f1117; font-family: 'Segoe UI', sans-serif; }" +
            ".header { display: flex; align-items: center; gap: 12px; padding: 14px 24px; background: linear-gradient(135deg, #E8381A 0%, #FF6B35 100%); color: #fff; }" +
            ".header-icon { font-size: 22px; }" +
            ".header-title { font-size: 16px; font-weight: 700; letter-spacing: .3px; }" +
            ".header-sub { font-size: 11px; opacity: .8; }" +
            "iframe { width: 100%; height: calc(100vh - 60px); border: none; display: block; }" +
            "</style>" +
            "</head>" +
            "<body>" +
            "<div class=\"header\">" +
            "<div class=\"header-icon\">&#x1F916;</div>" +
            "<div>" +
            "<div class=\"header-title\">Adobe AI License Advisor</div>" +
            "<div class=\"header-sub\">Powered by Verto AI &middot; Copilot Studio</div>" +
            "</div>" +
            "</div>" +
            $"<iframe src=\"{CopilotEmbedUrl}\" allow=\"microphone\" title=\"Adobe AI License Advisor Chat\"></iframe>" +
            "</body>" +
            "</html>";

        return Content(html, "text/html");
    }
}
