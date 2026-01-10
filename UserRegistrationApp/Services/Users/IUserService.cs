using UserRegistrationApp.Models;

namespace UserRegistrationApp.Services.Users
{
    public interface IUserService
    {
        Task<List<UserDto>> GetAllUsersAsync();
        Task<bool> AddUserAsync(UserDto user);
        Task<bool> UpdateUserAsync(UserDto user);
        Task<UserDto> GetUserByIdAsync(int id);
    }
}
