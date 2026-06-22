using System.ComponentModel.DataAnnotations;

namespace AdobeLicenceBackend.DTOs;

public record SubmitAnswerRequest(
    [Required] int QuestionId,
    [MaxLength(2000)] string Answer
);
