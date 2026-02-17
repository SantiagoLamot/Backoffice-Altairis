type Reservation = {
  id: number;
  customerName: string;
  roomTypeId: number;
  checkIn: string;
  checkOut: string;
};

export default function ReservationList({ reservations }: { reservations: Reservation[] }) {
  return (
    <ul>
      {reservations.map(r => (
        <li key={r.id}>
          {r.customerName} - Habitación {r.roomTypeId} ({r.checkIn} a {r.checkOut})
        </li>
      ))}
    </ul>
  );
}
