using ServerApi.Models;
using Microsoft.EntityFrameworkCore;

namespace ServerApi.Database;

public class DbContextServerApi : DbContext
{
    public DbContextServerApi(DbContextOptions<DbContextServerApi> options) : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
}