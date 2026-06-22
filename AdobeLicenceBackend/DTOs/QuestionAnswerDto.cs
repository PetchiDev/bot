namespace AdobeLicenceBackend.DTOs;

/// <summary>
/// A single question-answer pair submitted during registration.
/// QuestionId refers to the master Questions table.
/// </summary>
public record QuestionAnswerDto(int QuestionId, string? Answer);
