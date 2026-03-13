using ServerApi.Models;

namespace ServerApi.Repositories;

public interface IUserRepository
{
    Task<List<User>> GetAllAsync();
    Task<User?> GetByEmailAsync(string email);
    Task<User?> GetByIdAsync(string id);

    Task<User> AddAsync(User user);
    Task<bool> DeleteAsync(string id);
}