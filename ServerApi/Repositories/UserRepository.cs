using ServerApi.Database;
using ServerApi.Models;
using Microsoft.EntityFrameworkCore;

namespace ServerApi.Repositories;

public class UserRepository : IUserRepository
{
    private readonly DbContextServerApi _dbContext;

    public UserRepository(DbContextServerApi dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<User>> GetAllAsync()
    {
        return await _dbContext.Users.ToListAsync();
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        return await _dbContext.Users.FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<User?> GetByIdAsync(string id)
    {
        return await _dbContext.Users.FindAsync(id);
    }

    public async Task<User> AddAsync(User user)
    {
        if (string.IsNullOrWhiteSpace(user.Id)) user.Id = Guid.NewGuid().ToString();

        user.CreatedAt = DateTime.UtcNow;
        user.UpdatedAt = DateTime.UtcNow;

        _dbContext.Users.Add(user);
        await _dbContext.SaveChangesAsync();
        return user;
    }

    public async Task<bool> DeleteAsync(string id)
    {
        var user = await _dbContext.Users.FindAsync(id);
        if (user == null) return false;

        _dbContext.Users.Remove(user);
        await _dbContext.SaveChangesAsync();
        return true;
    }
}