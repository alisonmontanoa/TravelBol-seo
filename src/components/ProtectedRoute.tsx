import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
    rolPermitido: "rector" | "docente" | "estudiante";
}

function ProtectedRoute({ rolPermitido }: ProtectedRouteProps) {

    const { usuario } = useAuth();

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== rolPermitido) {
        if (usuario.rol === "rector") {
            return <Navigate to="/rector" replace />;
        }

        if (usuario.rol === "docente") {
            return <Navigate to="/docente" replace />;
        }

        return <Navigate to="/estudiante" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;