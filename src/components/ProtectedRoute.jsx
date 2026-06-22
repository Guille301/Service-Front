import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Bloquea el acceso a sus hijos si no hay una sesion valida. Mientras se esta
// validando el token contra el backend (al abrir la app), muestra un loader
// en vez de parpadear hacia /login.
function ProtectedRoute({ children }) {
    const { isAuthenticated, cargando } = useAuth();

    if (cargando) {
        return <div className="d-flex justify-content-center align-items-center min-vh-100">Cargando...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
