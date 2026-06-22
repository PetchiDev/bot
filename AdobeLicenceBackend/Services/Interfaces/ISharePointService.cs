using AdobeLicenceBackend.DTOs;

namespace AdobeLicenceBackend.Services.Interfaces;

public interface ISharePointService
{
    Task<List<UserJourneyStepDto>> GetUserJourneyStepsAsync(string userEmail);
}
