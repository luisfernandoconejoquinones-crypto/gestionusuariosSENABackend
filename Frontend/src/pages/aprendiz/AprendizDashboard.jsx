import { useAuth } from '../../context/useAuth';

export const AprendizDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario?.persona || {};

  return (
    <div>
      <div className="alert alert-success border-0 shadow-sm">
        <h4 className="alert-heading">
          ¡Bienvenido, {persona.nombres} {persona.apellidos}!
        </h4>
        <p className="mb-0">
          Has ingresado al entorno de formación con el rol de <strong>{usuario?.tipo}</strong>.
        </p>
      </div>

      <div className="card shadow-sm mt-4">
        <div className="card-header bg-white fw-bold">Información de Perfil</div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Usuario:</strong> {usuario?.username}
            </li>
            <li className="list-group-item">
              <strong>Correo:</strong> {persona.correo}
            </li>
            <li className="list-group-item">
              <strong>Estado:</strong>{' '}
              <span className="badge bg-success">{usuario?.estado}</span>
            </li>
            <li className="list-group-item">
              <strong>Token JWT activo:</strong>{' '}
              <code className="text-truncate d-inline-block" style={{ maxWidth: '300px' }}>
                {token}
              </code>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};