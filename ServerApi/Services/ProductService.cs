using ServerApi.Dtos;
using ServerApi.Models;
using ServerApi.Repositories;

namespace ServerApi.Services;

public class ProductService
{
    private readonly IProductRepository _repo;

    public ProductService(IProductRepository repo)
    {
        _repo = repo;
    }

    public async Task<List<ProductDto>> GetAllAsync()
    {
        List<Product> products = await _repo.GetAllAsync();
        return products.Select(MapToDto).ToList();
    }

    public async Task<ProductDto> CreateAsync(CreateProductDto dto)
    {
        Product product = new()
        {
            Name = dto.Name,
            Price = dto.Price,
            ImageUrl = dto.ImageUrl,
            Description = dto.Description
        };

        Product created = await _repo.AddAsync(product);
        return MapToDto(created);
    }

    public async Task<ProductDto?> UpdateAsync(int id, UpdateProductDto dto)
    {
        Product updatedData = new()
        {
            Name = dto.Name,
            Price = dto.Price,
            ImageUrl = dto.ImageUrl,
            Description = dto.Description
        };

        Product? updated = await _repo.UpdateAsync(id, updatedData);
        return updated == null ? null : MapToDto(updated);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repo.DeleteAsync(id);
    }

    private static ProductDto MapToDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Price = product.Price,
            ImageUrl = product.ImageUrl,
            Description = product.Description
        };
    }
}
