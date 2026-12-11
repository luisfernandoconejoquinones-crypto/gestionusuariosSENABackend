
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { GeneralLayout } from '../layouts/GeneralLayout';
import { AprendizLayout } from '../layouts/AprendizLayout';
import { InstructorLayout } from '../layouts/InstructorLayout';

import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegistroPage';
import { RecuperarPasswordPage } from '../pages/auth/RecuperarPasswordPage';
import { RestablecerPasswordPage } from '../pages/auth/RestablecerPasswordPage';

import { AprendizDashboard } from '../pages/aprendiz/AprendizDashboard';
import { InstructorDashboard } from '../pages/instructor/InstructorDashboard';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Rutas públicas */}
        <Route element={<GeneralLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/recuperar" element={<RecuperarPasswordPage />} />
          <Route path="/restablecer" element={<RestablecerPasswordPage />} />
        </Route>

        {/* Rutas para Aprendiz */}
        <Route path="/aprendiz" element={<AprendizLayout />}>
          <Route index element={<AprendizDashboard />} />
        </Route>

        {/* Rutas para Instructor */}
        <Route path="/instructor" element={<InstructorLayout />}>
          <Route index element={<InstructorDashboard />} />
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
};
