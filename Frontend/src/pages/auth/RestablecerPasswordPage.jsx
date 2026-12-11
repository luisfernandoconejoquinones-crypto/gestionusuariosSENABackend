
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { restablecerPasswordService } from '../../services/recuperarService';

export const RestablecerPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(null);
    setMensaje(null);

    if (!token) {
      setError('El enlace de recuperación no contiene un token válido.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener mínimo 6 caracteres.');
      return;
    }

    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);

    try {
      const data = await restablecerPasswordService(token, password);

      setMensaje(data.mensaje);
      setPassword('');
      setConfirmarPassword('');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'No fue posible cambiar la contraseña. Intenta nuevamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0 w-100">
      <div className="card-header bg-success text-white text-center py-3">
        <h4 className="mb-0">Cambiar contraseña</h4>
      </div>

      <div className="card-body p-4">
        <p className="text-muted text-center">
          Ingresa tu nueva contraseña para actualizar tu cuenta.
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

        {!token ? (
          <div className="alert alert-warning">
            No se encontró el token de recuperación en el enlace.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Nueva contraseña
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Confirmar contraseña
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Repite tu contraseña"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success text-white w-100 fw-bold"
              disabled={loading || Boolean(mensaje)}
            >
              {loading ? 'Actualizando...' : 'Cambiar contraseña'}
            </button>
          </form>
        )}
      </div>

      <div className="card-footer text-center bg-white py-3">
        <Link to="/login" className="text-decoration-none">
          Volver al inicio de sesión
        </Link>
      </div>
    </div>
  );
};
