
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { solicitarRecuperacionService } from '../../services/recuperarService';

export const RecuperarPasswordPage = () => {
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setMensaje(null);

    try {
      const data = await solicitarRecuperacionService(correo);

      setMensaje(data.mensaje);
      setCorreo('');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'No fue posible procesar la solicitud. Intenta nuevamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0 w-100">
      <div className="card-header bg-success text-white text-center py-3">
        <h4 className="mb-0">Recuperar contraseña</h4>
      </div>

      <div className="card-body p-4">
        <p className="text-muted text-center">
          Ingresa tu correo electrónico y te enviaremos
          un enlace para recuperar tu contraseña.
        </p>

        {error && (
          <div className="alert alert-danger small" role="alert">
            {error}
          </div>
        )}

        {mensaje && (
          <div className="alert alert-success small" role="alert">
            {mensaje}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Correo electrónico
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Ej. usuario@gmail.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success text-white w-100 fw-bold"
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Enviar enlace de recuperación'}
          </button>
        </form>
      </div>

      <div className="card-footer text-center bg-white py-3">
        <Link to="/login" className="text-decoration-none">
          Volver al inicio de sesión
        </Link>
      </div>
    </div>
  );
};
