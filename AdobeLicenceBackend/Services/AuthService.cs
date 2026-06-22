using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Data;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Models;
using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Services;

public class AuthService : IAuthService
{
    private readonly AppDbContext _db;

    public AuthService(AppDbContext db)
    {
        _db = db;
    }

    // ── Register ────────────────────────────────────────────────────
    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        // 1. Guard: email uniqueness
        bool emailExists = await _db.Users.AnyAsync(u => u.UserEmail == request.UserEmail);
        if (emailExists)
            throw new InvalidOperationException("An account with this email already exists. Please log in.");

        // 2. Resolve or create Company (master) — IsActive = true on creation
        var company = await _db.Companies
            .FirstOrDefaultAsync(c => c.CompanyName == request.CompanyName);

        if (company is null)
        {
            company = new Company
            {
                CompanyName = request.CompanyName,
                IsActive    = true,
                CreatedAt   = DateTime.UtcNow
            };
            _db.Companies.Add(company);
            await _db.SaveChangesAsync();
        }

        // 3. Hash password with BCrypt
        var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        // 4. Create user — IsActive = true, IsFirstLogin = true on registration
        var user = new User
        {
            UserName     = request.UserName,
            UserEmail    = request.UserEmail,
            PasswordHash = passwordHash,
            CompanyId    = company.Id,
            IsActive     = true,
            IsFirstLogin = true,
            CustomerType = request.CustomerType,
            Requirement  = null,
            Status       = "Active",
            CreatedAt    = DateTime.UtcNow
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync(); // Flush so user.Id is populated

        return await MapToResponseAsync(user, company.CompanyName);
    }

    // ── Login ───────────────────────────────────────────────────────
    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        var user = await _db.Users
            .Include(u => u.Company)
            .FirstOrDefaultAsync(u => u.UserEmail == request.UserEmail)
            ?? throw new UnauthorizedAccessException("No account found with this email. Please register first.");

        if (!user.IsActive)
            throw new UnauthorizedAccessException("This account is inactive. Please contact support.");

        bool passwordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);
        if (!passwordValid)
            throw new UnauthorizedAccessException("Incorrect password. Please try again.");

        // Update login tracking fields
        user.LoginAt     = DateTime.UtcNow;
        // user.IsFirstLogin = false; // No longer first login after successful auth
        await _db.SaveChangesAsync();

        return await MapToResponseAsync(user, user.Company?.CompanyName ?? string.Empty);
    }

    // ── Map ─────────────────────────────────────────────────────────
    private async Task<AuthResponse> MapToResponseAsync(User user, string companyName)
    {
        var answers = await _db.UserQuestionAnswers
            .Where(a => a.UserId == user.Id)
            .Select(a => new QuestionAnswerDto(a.QuestionId, a.Answer))
            .ToListAsync();

        return new AuthResponse(
            Id:           user.Id,
            UserName:     user.UserName,
            UserEmail:    user.UserEmail,
            CompanyName:  companyName,
            CompanyId:    user.CompanyId,
            CustomerType: user.CustomerType,
            Status:       user.Status,
            IsActive:     user.IsActive,
            IsFirstLogin: user.IsFirstLogin,
            SelectPlan:   user.SelectPlan,
            Checkout:     user.Checkout,
            Invoice:      user.Invoice,
            Activation:   user.Activation,
            Requirement:  user.Requirement,
            Answers:      answers
        );
    }
}
