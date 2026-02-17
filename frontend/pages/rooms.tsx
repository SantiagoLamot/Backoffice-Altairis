import { useEffect, useState } from "react";
import { Button, Form, Modal, Table } from "react-bootstrap";
import { useError } from "../context/ErrorContext";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", hotelId: "" });
  const [selectedHotel, setSelectedHotel] = useState(""); // filtro

  const { setError } = useError();

  useEffect(() => {
    fetch("http://localhost:5000/api/rooms")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar habitaciones");
        return res.json();
      })
      .then(data => setRooms(data))
      .catch(err => setError(err.message));

    fetch("http://localhost:5000/api/hotels")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar hoteles");
        return res.json();
      })
      .then(data => setHotels(data))
      .catch(err => setError(err.message));
  }, []);

  const handleSave = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Error al guardar habitación");
      }

      setShow(false);
      setForm({ name: "", hotelId: "" });
      const data = await fetch("http://localhost:5000/api/rooms").then(r => r.json());
      setRooms(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h1>Habitaciones</h1>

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

      <Button className="mb-3" onClick={() => setShow(true)}>Agregar Habitación</Button>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Hotel</th>
          </tr>
        </thead>
        <tbody>
          {rooms
            .filter(r => !selectedHotel || r.hotelId === Number(selectedHotel))
            .map(r => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{hotels.find(h => h.id === r.hotelId)?.name || "N/A"}</td>
              </tr>
            ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Nueva Habitación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Hotel</Form.Label>
              <Form.Select
                value={form.hotelId}
                onChange={e => setForm({ ...form, hotelId: e.target.value })}
              >
                <option value="">Seleccione un hotel</option>
                {hotels.map(h => (
                  <option key={h.id} value={h.id}>
                    {h.name} - {h.city}
                  </option>
                ))}
              </Form.Select>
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
