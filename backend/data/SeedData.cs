using AltairisBackoffice.Models;

namespace AltairisBackoffice.Data
{
    public static class SeedData
    {
        public static void Initialize(AppDbContext context)
        {
            if (!context.Hotels.Any())
            {
                var hotel1 = new Hotel { Name = "Hotel Altairis Buenos Aires", City = "Buenos Aires" };
                var hotel2 = new Hotel { Name = "Hotel Altairis Madrid", City = "Madrid" };

                context.Hotels.AddRange(hotel1, hotel2);
                context.SaveChanges();

                context.RoomTypes.AddRange(
                    new RoomType { Name = "Single", HotelId = hotel1.Id },
                    new RoomType { Name = "Double", HotelId = hotel1.Id },
                    new RoomType { Name = "Single", HotelId = hotel2.Id },
                    new RoomType { Name = "Double", HotelId = hotel2.Id },
                    new RoomType { Name = "Suite", HotelId = hotel2.Id }
                );
                context.SaveChanges();
            }
        }
    }
}
