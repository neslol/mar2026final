using ServerApi.Database;
using ServerApi.Models;
using Microsoft.EntityFrameworkCore;

namespace ServerApi.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly DbContextServerApi _dbContext;

    public ProductRepository(DbContextServerApi dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<Product>> GetAllAsync()
    {
        return await _dbContext.Products.AsNoTracking().ToListAsync();
    }

    public async Task<Product?> GetByIdAsync(int id)
    {
        return await _dbContext.Products.FindAsync(id);
    }

    public async Task<Product> AddAsync(Product product)
    {
        _dbContext.Products.Add(product);
        await _dbContext.SaveChangesAsync();
        return product;
    }

    public async Task<Product?> UpdateAsync(int id, Product updatedProduct)
    {
        Product? existing = await _dbContext.Products.FindAsync(id);
        if (existing == null) return null;

        existing.Name = updatedProduct.Name;
        existing.Price = updatedProduct.Price;
        existing.ImageUrl = updatedProduct.ImageUrl;
        existing.Description = updatedProduct.Description;

        await _dbContext.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        Product? existing = await _dbContext.Products.FindAsync(id);
        if (existing == null) return false;

        _dbContext.Products.Remove(existing);
        await _dbContext.SaveChangesAsync();
        return true;
    }
}
