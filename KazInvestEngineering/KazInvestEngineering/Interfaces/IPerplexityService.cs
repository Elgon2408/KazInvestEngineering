using KazInvestEngineering.Models;

namespace KazInvestEngineering.Interfaces;

public interface IPerplexityService
{
    Task<ChatResponse> SendMessageAsync(string message);
}