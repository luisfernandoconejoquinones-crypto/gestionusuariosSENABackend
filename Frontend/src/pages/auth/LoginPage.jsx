
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginService } from '../../services/authService';
import { useAuth } from '../../context/useAuth';

export const LoginPage = () => {
  const [credenciales, setCredenciales] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredenciales({
      ...credenciales,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await loginService(credenciales);
      const { tokenAcceso, usuario } = data;

      iniciarSesion(tokenAcceso, usuario);

      // Redirección según el tipo de usuario
      if (usuario.tipo === 'Instructor') {
        navigate('/instructor', { replace: true });
      } else {
        navigate('/aprendiz', { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Credenciales inválidas o error de conexión.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0 w-50 mx-auto">
      <div className="card-header bg-success text-white text-center py-3">
        <h4 className="mb-0">Iniciar Sesión</h4>
      </div>

      <div className="card-body p-4">
        {error && (
          <div className="alert alert-danger small" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Usuario (Username)
            </label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={credenciales.username}
              onChange={handleChange}
              placeholder="Ej. cmcuellar"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={credenciales.password}
              onChange={handleChange}
              placeholder="Tú Contraseña"
              required
            />
          </div>

          <div className="text-end mb-3">
            <Link
              to="/recuperar"
              className="text-decoration-none small"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-success text-white w-100 fw-bold"
            disabled={loading}
          >
            {loading ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>
      </div>

      <div className="card-footer text-center bg-white py-3">
        <small>
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </small>
      </div>
    </div>
  );
};
