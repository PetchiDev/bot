namespace AdobeLicenceBackend.DTOs;

public record UserQuestionAnswerDto(
    int QuestionId,
    string QuestionText,
    int DisplayOrder,
    string? Answer
);
