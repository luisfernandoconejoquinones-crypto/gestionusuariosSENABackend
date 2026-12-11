import { useAuth } from '../../context/useAuth';

export const InstructorDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario?.persona || {};

  return (
    <div>
      <div className="alert alert-primary border-0 shadow-sm">
        <h4 className="alert-heading">
          Panel de Control - Instructor {persona.nombres} {persona.apellidos}
        </h4>
        <p className="mb-0">
          Sesión iniciada como <strong>{usuario?.tipo}</strong>. Desde aquí puedes administrar tus grupos y evaluaciones.
        </p>
      </div>

      <div className="row g-3 mt-2">
        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Usuario del Sistema</h6>
              <h5>{usuario?.username}</h5>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Correo Institucional</h6>
              <h5>{persona.correo}</h5>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Estado de Cuenta</h6>
              <span className="badge bg-primary fs-6">{usuario?.estado}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mt-4">
        <div className="card-body">
          <small className="text-muted d-block mb-1">Token Bearer listo para peticiones protegidas:</small>
          <code className="small text-break">{token}</code>
        </div>
      </div>
    </div>
  );
};