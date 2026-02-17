using Microsoft.AspNetCore.Mvc;
using AltairisBackoffice.Data;
using AltairisBackoffice.Models;

namespace AltairisBackoffice.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HotelsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public HotelsController(AppDbContext context) => _context = context;

        [HttpGet]
        public IActionResult GetHotels() => Ok(_context.Hotels.ToList());

        [HttpPost]
        public IActionResult CreateHotel(Hotel hotel)
        {
            if (string.IsNullOrWhiteSpace(hotel.Name) || string.IsNullOrWhiteSpace(hotel.City))
                return BadRequest("Nombre y ciudad son obligatorios.");

            _context.Hotels.Add(hotel);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetHotels), new { id = hotel.Id }, hotel);
        }
    }
}
