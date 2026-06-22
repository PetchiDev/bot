using System.ComponentModel.DataAnnotations;

namespace AdobeLicenceBackend.DTOs;

public record CreateQuestionRequest(
    [Required] [MaxLength(500)] string QuestionText
);
