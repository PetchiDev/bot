using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Models;

namespace AdobeLicenceBackend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User>               Users               => Set<User>();
    public DbSet<Company>            Companies           => Set<Company>();
    public DbSet<Question>           Questions           => Set<Question>();
    public DbSet<UserQuestionAnswer> UserQuestionAnswers => Set<UserQuestionAnswer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ── Company ────────────────────────────────────────────────
        modelBuilder.Entity<Company>(entity =>
        {
            entity.HasIndex(c => c.CompanyName).IsUnique();
        });

        // ── User ───────────────────────────────────────────────────
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasIndex(u => u.UserEmail).IsUnique();

            entity.HasOne(u => u.Company)
                  .WithMany(c => c.Users)
                  .HasForeignKey(u => u.CompanyId)
                  .OnDelete(DeleteBehavior.SetNull);
        });

        // ── Question ───────────────────────────────────────────────
        modelBuilder.Entity<Question>(entity =>
        {
            entity.HasIndex(q => q.DisplayOrder);
        });

        // ── UserQuestionAnswer ─────────────────────────────────────
        modelBuilder.Entity<UserQuestionAnswer>(entity =>
        {
            // One user can answer the same question only once
            entity.HasIndex(a => new { a.UserId, a.QuestionId }).IsUnique();

            entity.HasOne(a => a.User)
                  .WithMany(u => u.QuestionAnswers)
                  .HasForeignKey(a => a.UserId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(a => a.Question)
                  .WithMany(q => q.Answers)
                  .HasForeignKey(a => a.QuestionId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        // ── Seed: Master Companies ─────────────────────────────────
        var seedDate = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<Company>().HasData(
            new Company { Id = 1, CompanyName = "Kryptos Technologies", IsActive = true, CreatedAt = seedDate },
            new Company { Id = 2, CompanyName = "Adobe Systems",        IsActive = true, CreatedAt = seedDate },
            new Company { Id = 3, CompanyName = "Verto AI",             IsActive = true, CreatedAt = seedDate }
        );

        // ── Seed: Master Questions ─────────────────────────────────
        modelBuilder.Entity<Question>().HasData(
            new Question { Id = 1, QuestionText = "What is your current Adobe product and how many users?",                          DisplayOrder = 1, IsActive = true, CreatedAt = seedDate },
            new Question { Id = 2, QuestionText = "What is your approximate annual Adobe spend (AUD)?",                              DisplayOrder = 2, IsActive = true, CreatedAt = seedDate },
            new Question { Id = 3, QuestionText = "What type of users do you have? (e.g. Designers, PDF-only, Mixed)",               DisplayOrder = 3, IsActive = true, CreatedAt = seedDate },
            new Question { Id = 4, QuestionText = "What is the primary reason you are reviewing your Adobe licences?",               DisplayOrder = 4, IsActive = true, CreatedAt = seedDate },
            new Question { Id = 5, QuestionText = "How confident are you in choosing the right Adobe licence plan? (1 = Not at all, 5 = Very confident)", DisplayOrder = 5, IsActive = true, CreatedAt = seedDate }
        );
    }
}
