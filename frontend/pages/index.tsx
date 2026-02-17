export default function Home() {
  return (
    <div className="container mt-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">🏨 Backoffice Altairis</h1>
        <p className="lead text-muted">
          Bienvenido al MVP de gestión de hoteles, habitaciones, disponibilidad e inventario de reservas.
        </p>
      </div>

      {/* Cards Section */}
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card shadow-sm h-100 border-0 hover-card">
            <div className="card-body d-flex flex-column justify-content-between text-center">
              <div>
                <h5 className="card-title fw-bold">Hoteles</h5>
                <p className="card-text">Administrar información de hoteles.</p>
              </div>
              <a href="/hotels" className="btn btn-primary mt-3 w-100">Ir</a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100 border-0 hover-card">
            <div className="card-body d-flex flex-column justify-content-between text-center">
              <div>
                <h5 className="card-title fw-bold">Habitaciones</h5>
                <p className="card-text">Gestionar tipos de habitación por hotel.</p>
              </div>
              <a href="/rooms" className="btn btn-primary mt-3 w-100">Ir</a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100 border-0 hover-card">
            <div className="card-body d-flex flex-column justify-content-between text-center">
              <div>
                <h5 className="card-title fw-bold">Disponibilidad</h5>
                <p className="card-text">Registrar y consultar inventario.</p>
              </div>
              <a href="/disponibilidades" className="btn btn-primary mt-3 w-100">Ir</a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100 border-0 hover-card">
            <div className="card-body d-flex flex-column justify-content-between text-center">
              <div>
                <h5 className="card-title fw-bold">Reservas</h5>
                <p className="card-text">Registrar y consultar reservas.</p>
              </div>
              <a href="/reservations" className="btn btn-primary mt-3 w-100">Ir</a>
            </div>
          </div>
        </div>
      </div>

      {/* Extra CSS for hover effect */}
      <style>{`
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
}
