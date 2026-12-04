import {
    createContext,
    useContext,
    useState
} from "react";

import type { ReactNode } from "react";
import type { Usuario } from "../services/api";

interface AuthContextType {
    usuario: Usuario | null;
    token: string | null;
    iniciarSesionContext: (usuario: Usuario, token: string) => void;
    cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [usuario, setUsuario] = useState<Usuario | null>(() => {
        const usuarioGuardado = sessionStorage.getItem("usuario");

        return usuarioGuardado
            ? JSON.parse(usuarioGuardado)
            : null;
    });

    const [token, setToken] = useState<string | null>(() => {
        return sessionStorage.getItem("token");
    });

    function iniciarSesionContext(usuario: Usuario, token: string) {
        setUsuario(usuario);
        setToken(token);

        sessionStorage.setItem("usuario", JSON.stringify(usuario));
        sessionStorage.setItem("token", token);
    }

    function cerrarSesion() {
        setUsuario(null);
        setToken(null);

        sessionStorage.removeItem("usuario");
        sessionStorage.removeItem("token");
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                token,
                iniciarSesionContext,
                cerrarSesion
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }

    return context;
}