import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Interceptor para adjuntar el token en rutas protegidas
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tokenAcceso');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para manejar expiración de token (401)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('tokenAcceso');
      localStorage.removeItem('usuario');
    }
    return Promise.reject(error);
  }
);

export default apiClient;