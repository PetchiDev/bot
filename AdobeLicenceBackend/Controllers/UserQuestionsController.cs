using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Data;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Models;

namespace AdobeLicenceBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserQuestionsController : ControllerBase
{
    private readonly AppDbContext _db;

    public UserQuestionsController(AppDbContext db)
    {
        _db = db;
    }

    /// <summary>
    /// Creates a new question in the master questions table.
    /// </summary>
    [HttpPost("create-question")]
    [ProducesResponseType(typeof(QuestionDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> CreateQuestion([FromBody] CreateQuestionRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var maxDisplayOrder = await _db.Questions.MaxAsync(q => (int?)q.DisplayOrder) ?? 0;

        var question = new Question
        {
            QuestionText = request.QuestionText,
            DisplayOrder = maxDisplayOrder + 1,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        _db.Questions.Add(question);
        await _db.SaveChangesAsync();

        var result = new QuestionDto(question.Id, question.QuestionText, question.DisplayOrder);
        return CreatedAtAction(nameof(GetQuestionsAndAnswers), new { id = question.Id }, result);
    }

    /// <summary>
    /// Retrieves active questions and the user's answers.
    /// If an id is provided, returns that specific question-answer; otherwise, lists all.
    /// Requires User-Id and Company-Id headers for company authorization.
    /// </summary>
    [HttpGet("{id?}")]
    [ProducesResponseType(typeof(IEnumerable<UserQuestionAnswerDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(UserQuestionAnswerDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetQuestionsAndAnswers(
        [FromHeader(Name = "User-Id")] int userId,
        [FromHeader(Name = "Company-Id")] int companyId,
        [FromRoute] int? id)
    {
        // 1. Authorize user and company
        var user = await _db.Users.FindAsync(userId);
        if (user == null || user.CompanyId != companyId)
        {
            return StatusCode(StatusCodes.Status403Forbidden, new { error = "Unauthorized: Company access mismatch." });
        }

        if (id.HasValue)
        {
            var question = await _db.Questions
                .FirstOrDefaultAsync(q => q.Id == id.Value && q.IsActive);
            if (question == null)
            {
                return NotFound(new { error = $"Question with ID {id.Value} not found." });
            }

            var answerRecord = await _db.UserQuestionAnswers
                .FirstOrDefaultAsync(a => a.UserId == userId && a.QuestionId == id.Value);

            var result = new UserQuestionAnswerDto(
                QuestionId: question.Id,
                QuestionText: question.QuestionText,
                DisplayOrder: question.DisplayOrder,
                Answer: answerRecord?.Answer
            );

            return Ok(result);
        }
        else
        {
            var questions = await _db.Questions
                .Where(q => q.IsActive)
                .OrderBy(q => q.DisplayOrder)
                .ToListAsync();

            var userAnswers = await _db.UserQuestionAnswers
                .Where(a => a.UserId == userId)
                .ToDictionaryAsync(a => a.QuestionId, a => a.Answer);

            var resultList = questions.Select(q => new UserQuestionAnswerDto(
                QuestionId: q.Id,
                QuestionText: q.QuestionText,
                DisplayOrder: q.DisplayOrder,
                Answer: userAnswers.TryGetValue(q.Id, out var ans) ? ans : null
            ));

            return Ok(resultList);
        }
    }

    /// <summary>
    /// Submits or updates an answer to a specific question for the user.
    /// If 5 or all active questions are answered, updates IsFirstLogin to false.
    /// Requires User-Id and Company-Id headers for company authorization.
    /// </summary>
    [HttpPost("submit-answer")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> SubmitAnswer(
        [FromHeader(Name = "User-Id")] int userId,
        [FromHeader(Name = "Company-Id")] int companyId,
        [FromBody] SubmitAnswerRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        // 1. Authorize user and company
        var user = await _db.Users.FindAsync(userId);
        if (user == null || user.CompanyId != companyId)
        {
            return StatusCode(StatusCodes.Status403Forbidden, new { error = "Unauthorized: Company access mismatch." });
        }

        // 2. Verify question exists and is active
        var questionExists = await _db.Questions.AnyAsync(q => q.Id == request.QuestionId && q.IsActive);
        if (!questionExists)
        {
            return NotFound(new { error = $"Question with ID {request.QuestionId} not found." });
        }

        // 3. Save or update answer
        var userQuestionAnswer = await _db.UserQuestionAnswers
            .FirstOrDefaultAsync(a => a.UserId == userId && a.QuestionId == request.QuestionId);

        if (userQuestionAnswer == null)
        {
            userQuestionAnswer = new UserQuestionAnswer
            {
                UserId = userId,
                QuestionId = request.QuestionId,
                Answer = request.Answer,
                CreatedAt = DateTime.UtcNow
            };
            _db.UserQuestionAnswers.Add(userQuestionAnswer);
        }
        else
        {
            userQuestionAnswer.Answer = request.Answer;
            userQuestionAnswer.CreatedAt = DateTime.UtcNow;
        }
        await _db.SaveChangesAsync();

        // 4. Check if we need to set IsFirstLogin = false
        var answeredCount = await _db.UserQuestionAnswers.CountAsync(a => a.UserId == userId);

        if (answeredCount >= 6)
        {
            user.IsFirstLogin = false;
            await _db.SaveChangesAsync();
        }

        return Ok(new { 
            message = "Answer submitted successfully.", 
            isFirstLogin = user.IsFirstLogin, 
            answeredCount = answeredCount 
        });
    }
}
