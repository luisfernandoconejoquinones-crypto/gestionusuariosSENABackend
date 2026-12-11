import { Link } from 'react-router-dom';

export const NavbarGeneral = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark azulSena shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/login">
          <i className="bi bi-mortarboard-fill me-2 text-white"></i>
          Plataforma Académica
        </Link>
        <div className="ms-auto d-flex gap-2">
          <Link to="/login" className="btn btn-outline-light btn-sm">
            Iniciar Sesión
          </Link>
          <Link to="/registro" className="btn btn-outline-light btn-sm">
            Registrarse
          </Link>
        </div>
      </div>
    </nav>
  );
};