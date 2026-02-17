using Microsoft.AspNetCore.Mvc;
using AltairisBackoffice.Data;
using AltairisBackoffice.Models;

namespace AltairisBackoffice.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReservationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReservationsController(AppDbContext context) => _context = context;

        [HttpGet]
        public IActionResult GetReservations() => Ok(_context.Reservations.ToList());

        [HttpPost]
        public IActionResult CreateReservation([FromBody] Reservation reservation)
        {
            if (reservation.RoomTypeId <= 0 || reservation.CheckIn == default || reservation.CheckOut == default)
                return BadRequest("Habitacion, fechas de CheckIn y CheckOut son obligatorios.");
            if (string.IsNullOrWhiteSpace(reservation.CustomerName) || string.IsNullOrWhiteSpace(reservation.CustomerDocument)) 
                return BadRequest("El nombre completo y el documento del titular son obligatorios.");
            reservation.CheckIn = DateTime.SpecifyKind(reservation.CheckIn, DateTimeKind.Utc);
            reservation.CheckOut = DateTime.SpecifyKind(reservation.CheckOut, DateTimeKind.Utc);

            var totalNights = (reservation.CheckOut.Date - reservation.CheckIn.Date).Days;
            var availabilities = _context.Availabilities
                .Where(a => a.RoomTypeId == reservation.RoomTypeId &&
                            a.Date >= reservation.CheckIn.Date &&
                            a.Date < reservation.CheckOut.Date)
                .ToList();

            if (availabilities.Count != totalNights || availabilities.Any(a => a.Available <= 0))
                return BadRequest("No hay disponibilidad continua para el rango seleccionado.");
            if (reservation.CheckOut <= reservation.CheckIn)
                return BadRequest("La fecha de CheckOut debe ser posterior al CheckIn.");

            foreach (var availability in availabilities)
            {
                availability.Available -= 1;
            }

            _context.Reservations.Add(reservation);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetReservations), new { id = reservation.Id }, reservation);
        }
    }
}
