namespace AdobeLicenceBackend.DTOs;

public record UserDetailsDto(
    int Id,
    string UserName,
    string UserEmail,
    string CompanyName,
    int? CompanyId,
    string? CustomerType,
    string Status,
    bool IsActive,
    bool IsFirstLogin,
    string? SelectPlan,
    string? Checkout,
    string? Invoice,
    string? Activation,
    string? Requirement,
    DateTime CreatedAt,
    List<QuestionAnswerDto> Answers
);
