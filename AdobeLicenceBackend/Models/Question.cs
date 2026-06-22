using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AdobeLicenceBackend.Models;

/// <summary>
/// Master table for questionnaire questions shown during registration.
/// </summary>
[Table("questions")]
public class Question
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [MaxLength(500)]
    [Column("question_text")]
    public string QuestionText { get; set; } = string.Empty;

    /// <summary>
    /// Ordering of the question in the UI (1 = first).
    /// </summary>
    [Column("display_order")]
    public int DisplayOrder { get; set; }

    [Column("is_active")]
    public bool IsActive { get; set; } = true;

    [Column("created_at")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation
    public ICollection<UserQuestionAnswer> Answers { get; set; } = [];
}
