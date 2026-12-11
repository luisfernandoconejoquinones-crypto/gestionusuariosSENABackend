import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registrarUsuarioService } from '../../services/authService';


export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    identificacion: '',
    nombres: '',
    apellidos: '',
    correo: '',
    username: '',
    tipo: 'Seleccione Opción',
  });
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setFoto(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMensaje(null);

    try {
      const resp = await registrarUsuarioService(formData, foto);
      setMensaje(resp.mensaje || 'Usuario registrado. Revisa tu correo para obtener tu contraseña temporal.');
      setFormData({
        identificacion: '',
        nombres: '',
        apellidos: '',
        correo: '',
        username: '',
        tipo: 'Aprendiz',
      });
      setFoto(null);
      setPreview(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrar el usuario.');
    } finally {
      setLoading(false);
    }
  };

  return (
    
        <div className="card shadow border-0 mx-auto w-75">
          <div className="card-header bg-success text-white text-center py-3">
            <h4 className="mb-0">Registro de Usuario</h4>
          </div>
          <div className="card-body p-4">
            {mensaje && (
              <div className="alert alert-success" role="alert">
                <i className="bi bi-check-circle-fill me-2"></i>
                {mensaje}
              </div>
            )}
            {error && (
              <div className="alert alert-danger" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Identificación *</label>
                  <input
                    type="text"
                    name="identificacion"
                    className="form-control"
                    value={formData.identificacion}
                    onChange={handleChange}
                    placeholder='Ej. 1061222222'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tipo de Usuario *</label>
                  <select
                    name="tipo"
                    className="form-select"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione Opción</option>
                    <option value="Aprendiz">Aprendiz</option>
                    <option value="Instructor">Instructor</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nombres *</label>
                  <input
                    type="text"
                    name="nombres"
                    className="form-control"
                    value={formData.nombres}
                    onChange={handleChange}
                     placeholder='Ej. Tus nombres'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Apellidos *</label>
                  <input
                    type="text"
                    name="apellidos"
                    className="form-control"
                    value={formData.apellidos}
                    onChange={handleChange}
                     placeholder='Ej. Tus Apellidos'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="correo"
                    className="form-control"
                    value={formData.correo}
                    onChange={handleChange}
                     placeholder='Ej. tu@correo.com'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nombre de Usuario (Username) *</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    value={formData.username}
                    onChange={handleChange}
                     placeholder='Ej. Tú usuario'
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Foto de Perfil (Opcional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={handleFileChange}
                  />
                  {preview && (
                    <div className="mt-2 text-center">
                      <img
                        src={preview}
                        alt="Vista previa"
                        className="rounded-circle border object-fit-cover"
                        width="80"
                        height="80"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="alert alert-info small mt-3 mb-3">
                <i className="bi bi-envelope-at me-2"></i>
                Tu contraseña temporal será generada automáticamente y enviada a tu correo electrónico.
              </div>

              <button type="submit" className="btn btn-success w-100 fw-bold" disabled={loading}>
                {loading ? 'Registrando...' : 'Crear Cuenta'}
              </button>
            </form>
          </div>
          <div className="card-footer text-center bg-white py-3">
            <small>
              ¿Ya tienes credenciales? <Link to="/login">Inicia sesión aquí</Link>
            </small>
          </div>
        </div>
      
  );
};