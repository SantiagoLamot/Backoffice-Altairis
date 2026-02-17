import { useEffect, useState } from "react";
import { Button, Form, Modal, Table } from "react-bootstrap";
import { useError } from "../context/ErrorContext";

export default function HotelsPage() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", city: "" });
  const { setError } = useError();

  useEffect(() => {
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
      const response = await fetch("http://localhost:5000/api/hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Error al guardar hotel");
      }

      setShow(false);
      setForm({ name: "", city: "" });
      const data = await fetch("http://localhost:5000/api/hotels").then(r => r.json());
      setHotels(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h1>Hoteles</h1>
      <Button className="mb-3" onClick={() => setShow(true)}>Agregar Hotel</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Ciudad</th>
          </tr>
        </thead>
        <tbody>
          {hotels.map(h => (
            <tr key={h.id}>
              <td>{h.name}</td>
              <td>{h.city}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Nuevo Hotel</Modal.Title>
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
              <Form.Label>Ciudad</Form.Label>
              <Form.Control
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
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
