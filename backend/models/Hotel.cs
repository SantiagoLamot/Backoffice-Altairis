namespace AltairisBackoffice.Models
{
    public class Hotel
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string City { get; set; } = "";
        public List<RoomType> RoomTypes { get; set; } = new();
    }
}
