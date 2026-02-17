type Room = {
  id: number;
  name: string;
  hotelId: number;
};

export default function RoomList({ rooms }: { rooms: Room[] }) {
  return (
    <ul>
      {rooms.map(r => (
        <li key={r.id}>{r.name} (Hotel {r.hotelId})</li>
      ))}
    </ul>
  );
}