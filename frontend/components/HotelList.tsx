type Hotel = {
  id: number;
  name: string;
  city: string;
};

export default function HotelList({ hotels }: { hotels: Hotel[] }) {
  return (
    <ul>
      {hotels.map(h => (
        <li key={h.id}>{h.name} - {h.city}</li>
      ))}
    </ul>
  );
}
