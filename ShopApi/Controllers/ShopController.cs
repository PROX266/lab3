using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopApi.Data;
using ShopApi.Models;

namespace ShopApi.Controllers;

[ApiController]
[Route("api")]
public class ShopController : ControllerBase
{
    private readonly AppDbContext _db;

    public ShopController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet("services")]
    public async Task<IActionResult> GetServices()
    {
        var services = await _db.Services.ToListAsync();
        return Ok(services);
    }

    public record AuthRequest(string Email, string Password);

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] AuthRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Password))
            return BadRequest(new { message = "Заполните email и пароль" });

        if (await _db.Users.AnyAsync(u => u.Email == req.Email))
            return BadRequest(new { message = "Пользователь с таким email уже существует" });

        var user = new User
        {
            Email = req.Email,
            Password = req.Password,
            RoleId = 1
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return Ok(new { user.Id, user.Email, Role = "User" });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] AuthRequest req)
    {
        var user = await _db.Users
            .Include(u => u.Role)
            .FirstOrDefaultAsync(u => u.Email == req.Email && u.Password == req.Password);

        if (user == null)
            return Unauthorized(new { message = "Неверный email или пароль" });

        return Ok(new { user.Id, user.Email, Role = user.Role?.Name ?? "User" });
    }

    public record CartItemDto(int ServiceId, int Quantity, decimal Price);
    public record CheckoutRequest(int UserId, List<CartItemDto> Items);

    [HttpPost("checkout")]
    public async Task<IActionResult> Checkout([FromBody] CheckoutRequest req)
    {
        if (req.Items == null || req.Items.Count == 0)
            return BadRequest(new { message = "Корзина пуста" });

        foreach (var item in req.Items)
        {
            var appointment = new Appointment
            {
                UserId = req.UserId,
                ServiceId = item.ServiceId,
                Quantity = item.Quantity
            };
            _db.Appointments.Add(appointment);
            await _db.SaveChangesAsync();

            var payment = new Payment
            {
                AppointmentId = appointment.Id,
                Amount = item.Price * item.Quantity,
                Status = "Paid"
            };
            _db.Payments.Add(payment);
        }

        await _db.SaveChangesAsync();
        return Ok(new { message = "Записи и оплата успешно оформлены!" });
    }

    [HttpGet("appointments/{userId}")]
    public async Task<IActionResult> GetUserAppointments(int userId)
    {
        var list = await _db.Appointments
            .Include(a => a.Service)
            .Where(a => a.UserId == userId)
            .Select(a => new
            {
                a.Id,
                ServiceName = a.Service!.Name,
                a.Quantity,
                Total = a.Service.Price * a.Quantity,
                a.AppointmentDate
            })
            .ToListAsync();

        return Ok(list);
    }
}