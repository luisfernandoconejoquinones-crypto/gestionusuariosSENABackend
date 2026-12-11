import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import '../App.css'

export const AprendizLayout = () => {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const persona = usuario?.persona || {};

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark verdeSena shadow-sm">
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold" to="/aprendiz">
            <i className="bi bi-person-badge me-2"></i>
            Portal Aprendiz
          </Link>
          <div className="d-flex align-items-center gap-3 text-white">
            {persona.foto ? (
              <img
                src={persona.foto}
                alt="Avatar"
                className="rounded-circle object-fit-cover border border-white"
                width="36"
                height="36"
              />
            ) : (
              <i className="bi bi-person-circle fs-4"></i>
            )}
            <span className="small fw-semibold d-none d-md-inline">
              {persona.nombres} {persona.apellidos}
            </span>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
              <i className="bi bi-box-arrow-right me-1"></i> Salir
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          <aside className="col-md-3 col-lg-2 bg-light border-end p-3">
            <p className="text-muted text-uppercase small fw-bold mb-3">Menú Aprendiz</p>
            <ul className="nav nav-pills flex-column gap-1">
              <li className="nav-item">
                <Link to="/aprendiz" className="nav-link azulSena text-white">
                  <i className="bi bi-house-door me-2"></i> Inicio
                </Link>
              </li>
              <li className="nav-item">
                <span className="nav-link text-dark">
                  <i className="bi bi-journal-check me-2"></i> Mis Evidencias
                </span>
              </li>
              <li className="nav-item">
                <span className="nav-link text-dark">
                  <i className="bi bi-calendar-event me-2"></i> Horarios
                </span>
              </li>
            </ul>
          </aside>

          <main className="col-md-9 col-lg-10 p-4 bg-white">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};