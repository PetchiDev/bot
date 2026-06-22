using AdobeLicenceBackend.DTOs;

namespace AdobeLicenceBackend.Services.Interfaces;

public interface IQuestionService
{
    /// <summary>Returns all active master questions ordered by DisplayOrder.</summary>
    Task<IEnumerable<QuestionDto>> GetActiveQuestionsAsync();
}
