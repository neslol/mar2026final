using System.ComponentModel.DataAnnotations;

namespace ServerApi.Dtos;

public class CreateUserDto
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(2)]
    public string Name { get; set; } = string.Empty;
}