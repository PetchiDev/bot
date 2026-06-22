using Microsoft.AspNetCore.Mvc;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QuestionsController : ControllerBase
{
    private readonly IQuestionService _questionService;

    public QuestionsController(IQuestionService questionService)
    {
        _questionService = questionService;
    }

    /// <summary>
    /// Get all active master questions (used to build the registration questionnaire).
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<QuestionDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetActive()
    {
        var questions = await _questionService.GetActiveQuestionsAsync();
        return Ok(questions);
    }
}
