using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Data;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Services;

public class QuestionService : IQuestionService
{
    private readonly AppDbContext _db;

    public QuestionService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<QuestionDto>> GetActiveQuestionsAsync()
    {
        return await _db.Questions
            .Where(q => q.IsActive)
            .OrderBy(q => q.DisplayOrder)
            .Select(q => new QuestionDto(q.Id, q.QuestionText, q.DisplayOrder))
            .ToListAsync();
    }
}
