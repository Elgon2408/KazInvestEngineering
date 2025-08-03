using System.Text;
using System.Text.Json;
using KazInvestEngineering.Interfaces;
using KazInvestEngineering.Models;
using Microsoft.Extensions.Options;

namespace KazInvestEngineering.Services;

public class PerplexityService : IPerplexityService
{
    private readonly HttpClient _httpClient;
    private readonly PerplexitySettings _settings;

    public PerplexityService(HttpClient httpClient, IOptions<PerplexitySettings> settings)
    {
        _httpClient = httpClient;
        _settings = settings.Value;
    }

    public async Task<ChatResponse> SendMessageAsync(string message)
    {
        try
        {
            // Настройка HTTP-клиента
            _httpClient.DefaultRequestHeaders.Add("Authorization", $"Bearer {_settings.ApiKey}");
            _httpClient.DefaultRequestHeaders.Add("Accept", "application/json");

            // Создание запроса
            var requestBody = new
            {
                model = "sonar",
                messages = new[]
                {
                    new { role = "user", content = message }
                },
                max_tokens = 1024,
                temperature = 0.7
            };

            var jsonContent = JsonSerializer.Serialize(requestBody);
            var content = new StringContent(jsonContent, Encoding.UTF8, "application/json");

            // Отправка запроса
            var response = await _httpClient.PostAsync($"{_settings.BaseUrl}/chat/completions", content);

            if (response.IsSuccessStatusCode)
            {
                var responseContent = await response.Content.ReadAsStringAsync();
                var perplexityResponse = JsonSerializer.Deserialize<PerplexityApiResponse>(responseContent);

                return new ChatResponse
                {
                    ResponseMessage = perplexityResponse?.choices?.FirstOrDefault()?.message?.content ?? "Нет ответа",
                    Success = true,
                    Error = null
                };
            }
            else
            {
                return new ChatResponse
                {
                    ResponseMessage = null,
                    Success = false,
                    Error = $"Ошибка API: {response.StatusCode} - {await response.Content.ReadAsStringAsync()}"
                };
            }
        }
        catch (Exception ex)
        {
            return new ChatResponse
            {
                ResponseMessage = null,
                Success = false,
                Error = $"Ошибка: {ex.Message}"
            };
        }
        
        //throw new NotImplementedException();
    }
}