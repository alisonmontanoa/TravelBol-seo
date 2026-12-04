import type { Curso } from "../types/Curso";
import type { Docente } from "../types/Docente";
import type { Estudiante } from "../types/Estudiante";

const API_URL = "http://localhost/apiusr";

export interface Usuario {
    id: number;
    usuario: string;
    rol: "rector" | "docente" | "estudiante";
}

interface LoginRespuesta {
    success: boolean;
    token: string;
    user: Usuario;
    message?: string;
}

async function consultarAPI(endpoint: string, token?: string) {
    const headers: HeadersInit = {};

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const respuesta = await fetch(`${API_URL}/${endpoint}`, {
        method: "GET",
        headers
    });

    const datos = await respuesta.json();

    if (!respuesta.ok || !datos.success) {
        throw new Error(datos.message || "Error al consultar la API");
    }

    return datos;
}

export async function obtenerCursos(token?: string): Promise<Curso[]> {
    const datos = await consultarAPI("cursos.php", token);
    return datos.cursos;
}

export async function obtenerDocentes(token?: string): Promise<Docente[]> {
    const datos = await consultarAPI("docentes.php", token);
    return datos.docentes;
}

export async function obtenerEstudiantes(token?: string): Promise<Estudiante[]> {
    const datos = await consultarAPI("estudiantes.php", token);
    return datos.estudiantes;
}

export async function iniciarSesion(
    usuario: string,
    password: string
): Promise<LoginRespuesta> {

    const respuesta = await fetch(`${API_URL}/login.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario,
            password
        })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok || !datos.success) {
        throw new Error(datos.message || "Credenciales incorrectas");
    }

    return datos;
}