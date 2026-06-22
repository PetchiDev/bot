namespace AdobeLicenceBackend.DTOs;

public record UserDto(
    int Id,
    string UserName,
    string UserEmail,
    int? CompanyId,
    bool IsActive,
    bool IsFirstLogin,
    string Status,
    string? CustomerType,
    DateTime CreatedAt
);
