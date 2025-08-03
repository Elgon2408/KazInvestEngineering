using KazInvestEngineering.Interfaces;
using KazInvestEngineering.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace KazInvestEngineering.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController(IPerplexityService perplexityService) : ControllerBase
    {
        [HttpPost("[action]")]
        public async Task<ActionResult<ChatResponse>> SendMessage([FromBody] ChatRequest request)
        {
            var response = await perplexityService.SendMessageAsync(request.Message);
            return Ok(response);
        }
    }
}
