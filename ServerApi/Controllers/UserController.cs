using ServerApi.Dtos;
using ServerApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace ServerApi.Controllers;

[ApiController]
[Route("users")]
public class UserController : ControllerBase
{
    private readonly UserService _userService;

    public UserController(UserService userService)
    {
        _userService = userService;
    }

    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        List<UserDto> userDtos = await _userService.GetAllAsync();
        return Ok(userDtos);
    }

    [HttpPost]
    public async Task<ActionResult> Create([FromBody] CreateUserDto? dto)
    {
        if (dto == null) return BadRequest(new { error = "Request body is required." });

        var user = await _userService.CreateAsync(dto);
        if (user == null) return Conflict(new { error = "A user with this email already exists." });

        return Created($"/users/{user.Id}", user);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(string id)
    {
        var deleted = await _userService.DeleteAsync(id);
        if (!deleted) return NotFound();

        return NoContent();
    }
}