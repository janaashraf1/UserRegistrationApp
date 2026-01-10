using Microsoft.EntityFrameworkCore;
using UserRegistrationApp.Models;

namespace UserRegistrationApp.Data;

public class AppDbContext : DbContext
{
    public DbSet<User> Users { get; set; }
    public DbSet<Person> Persons { get; set; }
    public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }
  

}

