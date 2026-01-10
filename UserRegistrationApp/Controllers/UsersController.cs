using Microsoft.AspNetCore.Mvc;
using UserRegistrationApp.Services.Users;
using UserRegistrationApp.Models;
namespace UserRegistrationApp.Controllers;

[Route("api/[controller]")]
[ApiController]
public class UsersController(IUserService userService) : ControllerBase
{  
    [HttpGet]
    public async Task<ActionResult<List<UserDto>>> GetAll()
    {
        var users = await userService.GetAllUsersAsync();
        var userDtos = users.Select(u => new UserDto
        {
            Id = u.Id,
            Username = u.Username,
            PersonName = u.PersonName,
            Email = u.Email,
            PhoneNumber = u.PhoneNumber,
            Age = u.Age
        }).ToList();

        return Ok(userDtos);
    }
    [HttpPost("add")]
    public async Task<ActionResult> Add([FromBody] UserDto userDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState); 
        }
        var result = await userService.AddUserAsync(userDto);
        if (!result)
        {
            return BadRequest("Failed to add user.");
        }
        return Ok("User added successfully!");
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<UserDto>> GetById(int id)
    {
        var user = await userService.GetUserByIdAsync(id);
        if (user == null)
        {
            return NotFound();
        }
        var userDto = new UserDto
        {
            Id = user.Id,
            PersonName = user.PersonName,
            Email = user.Email,
            PhoneNumber = user.PhoneNumber,
            Age = user.Age
        };
        return Ok(userDto);
    }
    [HttpPut("update")]
    public async Task<ActionResult> Update([FromBody] UserDto userDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        var result = await userService.UpdateUserAsync(userDto);
        if (!result)
        {
            return BadRequest("Failed to update user.");
        }
        return Ok("User updated successfully!");
    }
}