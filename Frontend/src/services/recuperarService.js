import apiClient from '../api/axiosConfig';

export const solicitarRecuperacionService = async (correo) => {
  const response = await apiClient.post('/api/auth/recuperar', {
    correo,
  });

  return response.data;
};

export const restablecerPasswordService = async (token, password) => {
  const response = await apiClient.post('/api/auth/restablecer', {
    token,
    password,
  });

  return response.data;
};