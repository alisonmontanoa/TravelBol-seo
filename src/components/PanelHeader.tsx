import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PanelHeaderProps {
    titulo: string;
    descripcion: string;
}

function PanelHeader({ titulo, descripcion }: PanelHeaderProps) {

    const { usuario, cerrarSesion } = useAuth();
    const navigate = useNavigate();

    function salir() {
        cerrarSesion();
        navigate("/login");
    }

    return (
        <header className="panel-header">
            <div>
                <h2>ACADEMIA</h2>
                <span>Sistema de Gestión Académica</span>
            </div>

            <div className="panel-user">
                <div>
                    <strong>{usuario?.usuario}</strong>
                    <span>{usuario?.rol}</span>
                </div>

                <button onClick={salir}>
                    Cerrar sesión
                </button>
            </div>

            <div className="panel-title">
                <h1>{titulo}</h1>
                <p>{descripcion}</p>
            </div>
        </header>
    );
}

export default PanelHeader;