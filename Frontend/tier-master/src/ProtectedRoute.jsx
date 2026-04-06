import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Ajusta la ruta a tu archivo

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  // Mientras cargamos la sesión de localStorage, no mostramos nada
  if (loading) return <div className="p-10 text-center font-bold">Verificando seguridad...</div>;

  // Si no hay usuario, mandamos al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si pedimos un rol (ej. ADMIN) y el usuario no lo tiene, lo mandamos al inicio
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;