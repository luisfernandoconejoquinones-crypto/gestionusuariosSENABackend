import { Outlet } from 'react-router-dom';
import { NavbarGeneral } from '../components/NavbarGeneral';
 
export const GeneralLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <NavbarGeneral />
      <div className="row justify-content-center">
        
        <div className="col-sm-4 col-lg-6 mt-5 ">
          <img
                      src="/src/assets/campusSena.jpg"
                      alt="Ambiente de formación técnica y tecnológica SENA con instructores y aprendices"
                      referrerPolicy="no-referrer"                    
                      className='img-fluid'
                    />
            <p className="text-sm">
                    Regístrate con tu fotografía de perfil o inicia sesión para
                    acceder a tu espacio de trabajo personalizado según tu rol institucional.
            </p>
        </div>
     
        <div className="col-sm-6 col-lg-6 mt-3">
          <Outlet />
        </div>
      </div>
      
      <footer className="text-black text-center py-3 mt-auto fw-bold">
         <small>Centro de Teleinformática y Producción Industrial CTPI</small> <br />
          <small>Tecnólogo en Análisis y Desarrollo de Software - 3312932</small><br />
        <small>&copy; {new Date().getFullYear()} Sistema de Gestión Académica</small>
      </footer>
    </div>
  );
};