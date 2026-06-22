using Microsoft.EntityFrameworkCore;
using AdobeLicenceBackend.Data;
using AdobeLicenceBackend.DTOs;
using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Services;

public class CompanyService : ICompanyService
{
    private readonly AppDbContext _db;

    public CompanyService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<CompanyDto>> GetAllAsync()
    {
        return await _db.Companies
            .OrderBy(c => c.CompanyName)
            .Select(c => new CompanyDto(c.Id, c.CompanyName))
            .ToListAsync();
    }
}
