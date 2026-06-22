using AdobeLicenceBackend.Services.Interfaces;

namespace AdobeLicenceBackend.Services.Interfaces;

public interface ICompanyService
{
    Task<IEnumerable<DTOs.CompanyDto>> GetAllAsync();
}
