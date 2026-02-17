using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace AltairisBackoffice.Models
{
    public class Reservation
    {
        public int Id { get; set; }
        public string CustomerName { get; set; } = "";
        public string CustomerDocument { get; set; } = "";
        public int RoomTypeId { get; set; }
        public RoomType? RoomType { get; set; }

        [Column(TypeName = "timestamp with time zone")]
        public DateTime CheckIn { get; set; }

        [Column(TypeName = "timestamp with time zone")]
        public DateTime CheckOut { get; set; }
    }
}
