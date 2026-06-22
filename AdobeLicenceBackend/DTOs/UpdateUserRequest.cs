using System.ComponentModel.DataAnnotations;

namespace AdobeLicenceBackend.DTOs;

public record UpdateUserRequest(
    [Required] [MaxLength(200)] string UserName,
    [Required] [EmailAddress] [MaxLength(300)] string UserEmail,
    [MaxLength(100)] string? CustomerType,
    [MaxLength(50)] string Status
);
