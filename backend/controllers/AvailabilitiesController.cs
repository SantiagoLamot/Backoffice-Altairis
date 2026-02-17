using Microsoft.AspNetCore.Mvc;
using AltairisBackoffice.Data;
using AltairisBackoffice.Models;

namespace AltairisBackoffice.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AvailabilitiesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AvailabilitiesController(AppDbContext context) => _context = context;

        [HttpGet]
        public IActionResult GetAvailabilities() => Ok(_context.Availabilities.ToList());

        [HttpPost]
        public IActionResult CreateAvailability([FromBody] Availability availability)
        {
            if (availability.RoomTypeId <= 0 || availability.Date == default)
                return BadRequest("La habitacion y la fecha son obligatorios.");

            availability.Date = DateTime.SpecifyKind(availability.Date.Date.AddHours(12), DateTimeKind.Utc);

            var existing = _context.Availabilities
                .FirstOrDefault(a => a.RoomTypeId == availability.RoomTypeId && a.Date.Date == availability.Date.Date);

            if (existing != null)
            {
                existing.Available += availability.Available;
            }
            else
            {
                _context.Availabilities.Add(availability);
            }

            _context.SaveChanges();
            return Ok(availability);
        }

        [HttpPost("batch")]
        public IActionResult CreateAvailabilityBatch([FromBody] BatchAvailabilityRequest request)
        {
            if (request.RoomTypeId <= 0 || request.StartDate == default || request.EndDate == default || request.EndDate < request.StartDate)
                return BadRequest("Datos inválidos. habitacion, rango de fechas y disponibilidad son obligatorios.");

            var startDate = DateTime.SpecifyKind(request.StartDate.Date.AddHours(12), DateTimeKind.Utc);
            var endDate = DateTime.SpecifyKind(request.EndDate.Date.AddHours(12), DateTimeKind.Utc);

            for (var date = startDate; date <= endDate; date = date.AddDays(1))
            {
                var existing = _context.Availabilities
                    .FirstOrDefault(a => a.RoomTypeId == request.RoomTypeId && a.Date.Date == date.Date);

                if (existing != null)
                {
                    existing.Available += request.Available;
                }
                else
                {
                    _context.Availabilities.Add(new Availability
                    {
                        RoomTypeId = request.RoomTypeId,
                        Date = date,
                        Available = request.Available
                    });
                }
            }

            _context.SaveChanges();
            return Ok();
        }
    }

    public class BatchAvailabilityRequest
    {
        public int RoomTypeId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int Available { get; set; }
    }
}
