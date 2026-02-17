import { useEffect, useState } from "react";
import { Button, Form, Modal, Table } from "react-bootstrap";
import { useError } from "../context/ErrorContext";

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [availabilities, setAvailabilities] = useState<any[]>([]);
  const [roomTypes, setRoomTypes] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    roomTypeId: "",
    checkIn: "",
    checkOut: "",
    customerName: "",
    customerDocument: ""
  });
  const [selectedHotel, setSelectedHotel] = useState(""); // filtro por hotel

  const { setError } = useError();

  const handleSave = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomTypeId: Number(form.roomTypeId),
          checkIn: new Date(form.checkIn).toISOString(),
          checkOut: new Date(form.checkOut).toISOString(),
          customerName: form.customerName,
          customerDocument: form.customerDocument
        }),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Error al guardar reserva");
      }

      setShow(false);
      setForm({ roomTypeId: "", checkIn: "", checkOut: "", customerName: "", customerDocument: "" });
      const data = await fetch("http://localhost:5000/api/reservations").then(r => r.json());
      setReservations(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/reservations")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar reservas");
        return res.json();
      })
      .then(data => setReservations(data))
      .catch(err => setError(err.message));

    fetch("http://localhost:5000/api/availabilities")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar disponibilidades");
        return res.json();
      })
      .then(data => setAvailabilities(data))
      .catch(err => setError(err.message));

    fetch("http://localhost:5000/api/rooms")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar habitaciones");
        return res.json();
      })
      .then(data => setRoomTypes(data))
      .catch(err => setError(err.message));

    fetch("http://localhost:5000/api/hotels")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar hoteles");
        return res.json();
      })
      .then(data => setHotels(data))
      .catch(err => setError(err.message));
  }, []);

  const getRoomLabel = (roomTypeId: number) => {
    const room = roomTypes.find(rt => rt.id === roomTypeId);
    if (!room) return "N/A";
    const hotel = hotels.find(h => h.id === room.hotelId);
    return hotel ? `${room.name} (${hotel.name})` : room.name;
  };

  const availableDates = availabilities
    .filter(a => a.roomTypeId === Number(form.roomTypeId) && a.available > 0)
    .map(a => new Date(a.date))
    .sort((a, b) => a.getTime() - b.getTime());

  const checkoutDates = form.checkIn
    ? availableDates.filter(d => {
      const start = new Date(form.checkIn);
      const nights = (d.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
      for (let i = 0; i < nights; i++) {
        const day = new Date(start);
        day.setDate(start.getDate() + i);
        if (!availableDates.some(av => av.toDateString() === day.toDateString())) {
          return false;
        }
      }
      return true;
    }).map(d => {
      const nextDay = new Date(d);
      nextDay.setDate(nextDay.getDate() + 1);
      return nextDay;
    })
    : [];

  return (
    <div className="container mt-4">
      <h1>Reservas</h1>

      {/* Filtro por hotel */}
      <Form.Group className="mb-3">
        <Form.Label>Filtrar por Hotel</Form.Label>
        <Form.Select
          value={selectedHotel}
          onChange={e => setSelectedHotel(e.target.value)}
        >
          <option value="">Todos los hoteles</option>
          {hotels.map(h => (
            <option key={h.id} value={h.id}>
              {h.name} - {h.city}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button className="mb-3" onClick={() => setShow(true)}>Agregar Reserva</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Habitación</th>
            <th>CheckIn</th>
            <th>CheckOut</th>
            <th>Titular</th>
            <th>Documento</th>
          </tr>
        </thead>
        <tbody>
          {reservations
            .filter(r => {
              const room = roomTypes.find(rt => rt.id === r.roomTypeId);
              return !selectedHotel || room?.hotelId === Number(selectedHotel);
            })
            .map(r => (
              <tr key={r.id}>
                <td>{getRoomLabel(r.roomTypeId)}</td>
                <td>{new Date(r.checkIn).toLocaleDateString()}</td>
                <td>{new Date(r.checkOut).toLocaleDateString()}</td>
                <td>{r.customerName}</td>
                <td>{r.customerDocument}</td>
              </tr>
            ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Nueva Reserva</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Habitación</Form.Label>
              <Form.Select
                value={form.roomTypeId}
                onChange={e => setForm({ ...form, roomTypeId: e.target.value })}
              >
                <option value="">Seleccione una habitación</option>
                {roomTypes.map(rt => {
                  const hotel = hotels.find(h => h.id === rt.hotelId);
                  return (
                    <option key={rt.id} value={rt.id}>
                      {rt.name} {hotel ? `(${hotel.name})` : ""}
                    </option>
                  );
                })}
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>CheckIn</Form.Label>
              <Form.Select
                value={form.checkIn}
                onChange={e => setForm({ ...form, checkIn: e.target.value })}
              >
                <option value="">Seleccione fecha</option>
                {availableDates.map(d => (
                  <option key={d.toISOString()} value={d.toISOString()}>
                    {d.toLocaleDateString()}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>CheckOut</Form.Label>
              <Form.Select
                value={form.checkOut}
                onChange={e => setForm({ ...form, checkOut: e.target.value })}
                disabled={!form.checkIn}
              >
                <option value="">Seleccione fecha</option>
                {checkoutDates.map(d => (
                  <option key={d.toISOString()} value={d.toISOString()}>
                    {d.toLocaleDateString()}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Nombre completo del titular</Form.Label>
              <Form.Control
                value={form.customerName}
                onChange={e => setForm({ ...form, customerName: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Documento</Form.Label>
              <Form.Control
                value={form.customerDocument}
                onChange={e => setForm({ ...form, customerDocument: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleSave}>Guardar</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}