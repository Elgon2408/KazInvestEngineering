using System.ComponentModel.DataAnnotations;

namespace KazInvestEngineering.Models;

public class ChatRequest
{
    [Required]
    [StringLength(1000)]
    public string Message { get; set; }
}