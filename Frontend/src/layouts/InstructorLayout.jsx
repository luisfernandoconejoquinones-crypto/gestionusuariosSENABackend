import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import '../App.css';
export const InstructorLayout = () => {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const persona = usuario?.persona || {};

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark azulSena shadow-sm">
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold" to="/instructor">
            <i className="bi bi-easel2-fill me-2"></i>
            Portal Instructor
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
              <i className="bi bi-person-workspace fs-4"></i>
            )}
            <span className="small fw-semibold d-none d-md-inline">
              Prof. {persona.nombres} {persona.apellidos}
            </span>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
              <i className="bi bi-box-arrow-right me-1"></i> Salir
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          <aside className="col-md-3 col-lg-2 p-3">
            <p className="text-secondary text-uppercase small fw-bold mb-3">Panel Instructor</p>
            <ul className="nav nav-pills flex-column gap-1">
              <li className="nav-item">
                <Link to="/instructor" className="nav-link active bg-secondary">
                  <i className="bi bi-speedometer2 me-2"></i> Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-people-fill me-2"></i> Gestión de Fichas
                </span>
              </li>
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-clipboard-data me-2"></i> Aprendices
                </span>
              </li>
            </ul>
          </aside>

          <main className="col-md-9 col-lg-10 p-4 bg-light">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};