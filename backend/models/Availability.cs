using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace AltairisBackoffice.Models
{
    public class Availability
    {
        public int Id { get; set; }
        public int RoomTypeId { get; set; }
        public RoomType? RoomType { get; set; }

        [Column(TypeName = "timestamp with time zone")]
        public DateTime Date { get; set; }

        public int Available { get; set; }
    }
}
