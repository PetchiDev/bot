namespace AdobeLicenceBackend.DTOs;

public record RegisterRequest(
    string UserName,
    string UserEmail,
    string Password,
    string CompanyName,
    string? CustomerType = null
);
