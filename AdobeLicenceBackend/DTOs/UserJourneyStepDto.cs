namespace AdobeLicenceBackend.DTOs;

public record UserJourneyStepDto(
    string Id,
    string Label,
    string State,
    int StepNumber,
    string? RawValue = null
);
