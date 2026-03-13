using ServerApi.Dtos;
using ServerApi.Repositories;
using ServerApi.Models;

namespace ServerApi.Services;

public class UserService
{
    private readonly IUserRepository _repo;

    public UserService(IUserRepository repo)
    {
        _repo = repo;
    }

    public async Task<List<UserDto>> GetAllAsync()
    {
        var users = await _repo.GetAllAsync();
        return users.Select(MapToDto).ToList();
    }

    private UserDto MapToDto(User u)
    {
        return new UserDto
        {
            Id = u.Id,
            Email = u.Email,
            Name = u.Name
        };
    }

    public async Task<UserDto?> CreateAsync(CreateUserDto dto)
    {
        if (await _repo.GetByEmailAsync(dto.Email) != null) return null;

        var user = new User
        {
            Id = Guid.NewGuid().ToString(),
            Email = dto.Email,
            Name = dto.Name,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        await _repo.AddAsync(user);
        return MapToDto(user);
    }
    public async Task<bool> DeleteAsync(string id)
    {
        return await _repo.DeleteAsync(id);
    }
}