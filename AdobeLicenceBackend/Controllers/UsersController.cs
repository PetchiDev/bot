using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Data;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Models;

namespace AdobeLicenceBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _db;

    public UsersController(AppDbContext db)
    {
        _db = db;
    }

    /// <summary>
    /// Gets all users.
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<UserDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var users = await _db.Users
            .OrderBy(u => u.Id)
            .Select(u => new UserDto(
                u.Id,
                u.UserName,
                u.UserEmail,
                u.CompanyId,
                u.IsActive,
                u.IsFirstLogin,
                u.Status,
                u.CustomerType,
                u.CreatedAt
            ))
            .ToListAsync();

        return Ok(users);
    }

    /// <summary>
    /// Gets all users with full details (including Company and Question Answers).
    /// </summary>
    [HttpGet("details")]
    [ProducesResponseType(typeof(IEnumerable<UserDetailsDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAllDetails()
    {
        var users = await _db.Users
            .Include(u => u.Company)
            .Include(u => u.QuestionAnswers)
                .ThenInclude(qa => qa.Question)
            .OrderBy(u => u.Id)
            .Select(u => new UserDetailsDto(
                u.Id,
                u.UserName,
                u.UserEmail,
                u.Company != null ? u.Company.CompanyName : string.Empty,
                u.CompanyId,
                u.CustomerType,
                u.Status,
                u.IsActive,
                u.IsFirstLogin,
                u.SelectPlan,
                u.Checkout,
                u.Invoice,
                u.Activation,
                u.Requirement,
                u.CreatedAt,
                u.QuestionAnswers.Select(qa => new QuestionAnswerDto(
                    qa.QuestionId,
                    qa.Answer
                )).ToList()
            ))
            .ToListAsync();

        return Ok(users);
    }

    /// <summary>
    /// Gets the journey steps for a user from SharePoint.
    /// </summary>
    [HttpGet("{email}/journey-steps")]
    [ProducesResponseType(typeof(IEnumerable<UserJourneyStepDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetJourneySteps(string email, [FromServices] AdobeLicenceBackend.Services.Interfaces.ISharePointService sharePointService)
    {
        var steps = await sharePointService.GetUserJourneyStepsAsync(email);
        return Ok(steps);
    }

    /// <summary>
    /// Gets a user by ID.
    /// </summary>
    [HttpGet("{id}")]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id)
    {
        var user = await _db.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound(new { error = $"User with ID {id} not found." });
        }

        var result = new UserDto(
            user.Id,
            user.UserName,
            user.UserEmail,
            user.CompanyId,
            user.IsActive,
            user.IsFirstLogin,
            user.Status,
            user.CustomerType,
            user.CreatedAt
        );

        return Ok(result);
    }

    /// <summary>
    /// Updates a user's details.
    /// </summary>
    [HttpPut("{id}")]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateUserRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var user = await _db.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound(new { error = $"User with ID {id} not found." });
        }

        // Verify email uniqueness if email has changed
        if (user.UserEmail != request.UserEmail)
        {
            bool emailExists = await _db.Users.AnyAsync(u => u.UserEmail == request.UserEmail && u.Id != id);
            if (emailExists)
            {
                return BadRequest(new { error = "An account with this email already exists." });
            }
        }

        user.UserName = request.UserName;
        user.UserEmail = request.UserEmail;
        user.CustomerType = request.CustomerType;
        user.Status = request.Status;

        await _db.SaveChangesAsync();

        var result = new UserDto(
            user.Id,
            user.UserName,
            user.UserEmail,
            user.CompanyId,
            user.IsActive,
            user.IsFirstLogin,
            user.Status,
            user.CustomerType,
            user.CreatedAt
        );

        return Ok(result);
    }

    /// <summary>
    /// Soft deletes a user (sets IsActive to false and Status to 'Inactive').
    /// </summary>
    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> SoftDelete(int id)
    {
        var user = await _db.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound(new { error = $"User with ID {id} not found." });
        }

        user.IsActive = false;
        user.Status = "Inactive";

        await _db.SaveChangesAsync();

        return Ok(new { message = $"User with ID {id} has been soft deleted successfully." });
    }
}
