import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { iniciarSesion } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {

    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const { iniciarSesionContext } = useAuth();
    const navigate = useNavigate();

    async function manejarLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");
        setCargando(true);

        try {
            const respuesta = await iniciarSesion(usuario, password);

            iniciarSesionContext(
                respuesta.user,
                respuesta.token
            );

            if (respuesta.user.rol === "rector") {
                navigate("/rector");
            } else if (respuesta.user.rol === "docente") {
                navigate("/docente");
            } else if (respuesta.user.rol === "estudiante") {
                navigate("/estudiante");
            }

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("No se pudo conectar con el servidor.");
            }
        } finally {
            setCargando(false);
        }
    }

    return (
        <main className="login-page">

            <div className="login-card">

                <Link to="/" className="login-back">
                    ← Volver al inicio
                </Link>

                <div className="login-logo">
                    ACADEMIA
                </div>

                <div className="login-heading">
                    <h1>Bienvenido</h1>
                    <p>Ingresa tus credenciales para continuar.</p>
                </div>

                <form onSubmit={manejarLogin}>

                    <div className="form-group">
                        <label htmlFor="usuario">
                            Usuario
                        </label>

                        <input
                            id="usuario"
                            type="text"
                            placeholder="Ingresa tu usuario"
                            value={usuario}
                            onChange={(e) => setUsuario(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Contraseña
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Ingresa tu contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={cargando}
                    >
                        {cargando ? "Ingresando..." : "Iniciar sesión"}
                    </button>

                </form>

                <div className="login-footer">
                    <p>
                        Sistema de Gestión Académica
                    </p>
                </div>

            </div>

        </main>
    );
}

export default Login;