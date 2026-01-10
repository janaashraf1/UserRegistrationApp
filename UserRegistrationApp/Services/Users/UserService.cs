using Microsoft.EntityFrameworkCore;
using UserRegistrationApp.Data;
using UserRegistrationApp.Models;
using UserRegistrationApp.Helpers;
namespace UserRegistrationApp.Services.Users;

public class UserService(AppDbContext dbContext) : IUserService
{
    public async Task<List<UserDto>> GetAllUsersAsync()
    {
        return await dbContext.Users
            .Include(u => u.Person)
            .Select(u => new UserDto
            {
                Id = u.Id,
                Username = u.Username,
                PersonName = u.Person.Name,
                Email = u.Person.Email,
                PhoneNumber = u.Person.PhoneNumber,
                Age = u.Person.Age
            })
            .ToListAsync();
    }
    public async Task<bool> AddUserAsync(UserDto user)
    {
        var person = new Person
        {
            Name = user.PersonName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            Age = user.Age,
            CreatedAt = DateTime.UtcNow
        };

        dbContext.Persons.Add(person);
        await dbContext.SaveChangesAsync();
        var userEntity = new User
        {
            Username = user.Email, 
            PasswordHash = PasswordHelper.HashPassword("default123"),  // a simple default password for new users
            PersonId = person.Id
        };
        dbContext.Users.Add(userEntity);
        var result = await dbContext.SaveChangesAsync();
        return result > 0;
    }
    public async Task<UserDto> GetUserByIdAsync(int id)
    {
        var user = await dbContext.Users
            .Include(u => u.Person)
            .FirstOrDefaultAsync(u => u.Id == id);
        if (user == null) return null;
        return new UserDto
        {
            Id = user.Id,
            Username = user.Username,
            PersonName = user.Person.Name,
            Email = user.Person.Email,
            PhoneNumber = user.Person.PhoneNumber,
            Age = user.Person.Age
        };
    }
    public async Task<bool> UpdateUserAsync(UserDto user)
    {
        var userEntity = await dbContext.Users
            .Include(u => u.Person)
            .FirstOrDefaultAsync(u => u.Id == user.Id);
        if (userEntity == null) return false;
        userEntity.Person.Name = user.PersonName;
        userEntity.Person.Email = user.Email;
        userEntity.Person.PhoneNumber = user.PhoneNumber;
        userEntity.Person.Age = user.Age;
        dbContext.Users.Update(userEntity);
        var result = await dbContext.SaveChangesAsync();
        return result > 0;
    }
}
