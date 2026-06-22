using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AdobeLicenceBackend.Models;

[Table("users")]
public class User
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    [Column("user_name")]
    public string UserName { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    [Column("user_email")]
    public string UserEmail { get; set; } = string.Empty;

    [Required]
    [MaxLength(500)]
    [Column("password_hash")]
    public string PasswordHash { get; set; } = string.Empty;

    [Column("company_id")]
    public int? CompanyId { get; set; }

    [ForeignKey(nameof(CompanyId))]
    public Company? Company { get; set; }

    [Column("is_active")]
    public bool IsActive { get; set; } = true;

    [Column("is_first_login")]
    public bool IsFirstLogin { get; set; } = true;

    [Column("login_at")]
    public DateTime? LoginAt { get; set; }

    [Column("requirement")]
    public string? Requirement { get; set; }

    [MaxLength(300)]
    [Column("select_plan")]
    public string? SelectPlan { get; set; }

    [MaxLength(100)]
    [Column("checkout")]
    public string? Checkout { get; set; }

    [MaxLength(100)]
    [Column("invoice")]
    public string? Invoice { get; set; }

    [MaxLength(100)]
    [Column("activation")]
    public string? Activation { get; set; }

    [MaxLength(50)]
    [Column("status")]
    public string Status { get; set; } = "Active";

    [MaxLength(100)]
    [Column("customer_type")]
    public string? CustomerType { get; set; }

    [Column("created_at")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation
    public ICollection<UserQuestionAnswer> QuestionAnswers { get; set; } = [];
}
