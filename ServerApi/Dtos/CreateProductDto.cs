using System.ComponentModel.DataAnnotations;

namespace ServerApi.Dtos;

public class CreateProductDto
{
    [Required, MinLength(1)]
    public string Name { get; set; } = string.Empty;

    [Range(0, double.MaxValue)]
    public decimal Price { get; set; }

    [Required, MinLength(1)]
    public string ImageUrl { get; set; } = string.Empty;

    [Required, MinLength(1)]
    public string Description { get; set; } = string.Empty;
}
