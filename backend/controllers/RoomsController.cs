using Microsoft.AspNetCore.Mvc;
using AltairisBackoffice.Data;
using AltairisBackoffice.Models;

namespace AltairisBackoffice.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RoomsController(AppDbContext context) => _context = context;

        [HttpGet]
        public IActionResult GetRooms() => Ok(_context.RoomTypes.ToList());

        [HttpPost]
        public IActionResult CreateRoom(RoomType room)
        {
            if (string.IsNullOrWhiteSpace(room.Name) || room.HotelId <= 0)
                return BadRequest("Nombre y el hotel son obligatorios.");

            _context.RoomTypes.Add(room);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetRooms), new { id = room.Id }, room);
        }
    }
}
