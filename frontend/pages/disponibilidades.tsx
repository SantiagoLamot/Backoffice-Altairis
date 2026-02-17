import { useEffect, useState } from "react";
import { Button, Form, Modal, Table } from "react-bootstrap";
import { useError } from "../context/ErrorContext";

export default function DisponibilidadesPage() {
    const [availabilities, setAvailabilities] = useState<any[]>([]);
    const [roomTypes, setRoomTypes] = useState<any[]>([]);
    const [hotels, setHotels] = useState<any[]>([]);
    const [show, setShow] = useState(false);
    const [form, setForm] = useState({ roomTypeId: "", startDate: "", endDate: "", available: "" });
    const [selectedHotel, setSelectedHotel] = useState(""); // filtro

    const { setError } = useError();

    const handleSaveBatch = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/availabilities/batch", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    roomTypeId: Number(form.roomTypeId),
                    startDate: form.startDate,
                    endDate: form.endDate,
                    available: Number(form.available)
                }),
            });

            if (!response.ok) {
                const msg = await response.text();
                throw new Error(msg || "Error al registrar disponibilidad por lote");
            }

            setShow(false);
            setForm({ roomTypeId: "", startDate: "", endDate: "", available: "" });
            const data = await fetch("http://localhost:5000/api/availabilities").then(r => r.json());
            setAvailabilities(data);
        } catch (err: any) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetch("http://localhost:5000/api/availabilities")
            .then(res => res.json())
            .then(data => setAvailabilities(data))
            .catch(err => setError(err.message));

        fetch("http://localhost:5000/api/rooms")
            .then(res => res.json())
            .then(data => setRoomTypes(data))
            .catch(err => setError(err.message));

        fetch("http://localhost:5000/api/hotels")
            .then(res => res.json())
            .then(data => setHotels(data))
            .catch(err => setError(err.message));
    }, []);

    const getRoomLabel = (roomTypeId: number) => {
        const room = roomTypes.find(rt => rt.id === roomTypeId);
        if (!room) return "N/A";
        const hotel = hotels.find(h => h.id === room.hotelId);
        return hotel ? `${room.name} (${hotel.name})` : room.name;
    };

    return (
        <div className="container mt-4">
            <h1>Disponibilidad</h1>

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

            <Button className="mb-3" onClick={() => setShow(true)}>Registrar Disponibilidad por Lote</Button>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Habitación</th>
                        <th>Fecha</th>
                        <th>Disponible</th>
                    </tr>
                </thead>
                <tbody>
                    {availabilities
                        .filter(a => {
                            const room = roomTypes.find(rt => rt.id === a.roomTypeId);
                            return !selectedHotel || room?.hotelId === Number(selectedHotel);
                        })
                        .map(a => (
                            <tr key={a.id}>
                                <td>{getRoomLabel(a.roomTypeId)}</td>
                                <td>{new Date(a.date).toLocaleDateString()}</td>
                                <td>{a.available}</td>
                            </tr>
                        ))}
                </tbody>
            </Table>

            <Modal show={show} onHide={() => setShow(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Nueva Disponibilidad por Lote</Modal.Title>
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
                            <Form.Label>Fecha Inicio</Form.Label>
                            <Form.Control
                                type="date"
                                value={form.startDate}
                                onChange={e => setForm({ ...form, startDate: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Fecha Fin</Form.Label>
                            <Form.Control
                                type="date"
                                value={form.endDate}
                                onChange={e => setForm({ ...form, endDate: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Disponible</Form.Label>
                            <Form.Control
                                type="number"
                                value={form.available}
                                onChange={e => setForm({ ...form, available: e.target.value })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShow(false)}>Cancelar</Button>
                    <Button variant="primary" onClick={handleSaveBatch}>Guardar</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}