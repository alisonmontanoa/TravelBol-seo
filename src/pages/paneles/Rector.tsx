import { useEffect, useState } from "react";
import { obtenerCursos, obtenerDocentes, obtenerEstudiantes } from "../../services/api";
import type { Curso } from "../../types/Curso";
import type { Docente } from "../../types/Docente";
import type { Estudiante } from "../../types/Estudiante";
import { useAuth } from "../../context/AuthContext";
import PanelHeader from "../../components/PanelHeader";

function Rector() {

    const { token } = useAuth();

    const [cursos, setCursos] = useState<Curso[]>([]);
    const [docentes, setDocentes] = useState<Docente[]>([]);
    const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        cargarInformacion();
    }, []);

    async function cargarInformacion() {
        try {
            const [listaCursos, listaDocentes, listaEstudiantes] =
                await Promise.all([
                    obtenerCursos(token || undefined),
                    obtenerDocentes(token || undefined),
                    obtenerEstudiantes(token || undefined)
                ]);

            setCursos(listaCursos);
            setDocentes(listaDocentes);
            setEstudiantes(listaEstudiantes);

        } catch (error) {
            setError("No se pudo cargar la información del panel.");
        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="panel-page">

            <PanelHeader
                titulo="Panel del Rector"
                descripcion="Administración y consulta de información académica."
            />

            <main className="panel-content">

                {cargando && (
                    <p className="mensaje">Cargando información...</p>
                )}

                {error && (
                    <p className="mensaje error">{error}</p>
                )}

                {!cargando && !error && (
                    <>
                        <section className="panel-stats">

                            <article className="stat-card">
                                <span>Cursos</span>
                                <strong>{cursos.length}</strong>
                            </article>

                            <article className="stat-card">
                                <span>Docentes</span>
                                <strong>{docentes.length}</strong>
                            </article>

                            <article className="stat-card">
                                <span>Estudiantes</span>
                                <strong>{estudiantes.length}</strong>
                            </article>

                        </section>

                        <section className="tabla-section">
                            <h2>Lista de docentes</h2>

                            <div className="tabla-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombres</th>
                                            <th>Apellidos</th>
                                            <th>Especialidad</th>
                                            <th>Email</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {docentes.map((docente) => (
                                            <tr key={docente.id}>
                                                <td>{docente.id}</td>
                                                <td>{docente.nombres}</td>
                                                <td>{docente.apellidos}</td>
                                                <td>{docente.especialidad}</td>
                                                <td>{docente.email}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="tabla-section">
                            <h2>Lista de cursos</h2>

                            <div className="tabla-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombre</th>
                                            <th>Descripción</th>
                                            <th>Duración</th>
                                            <th>Modalidad</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {cursos.map((curso) => (
                                            <tr key={curso.id}>
                                                <td>{curso.id}</td>
                                                <td>{curso.nombre}</td>
                                                <td>{curso.descripcion}</td>
                                                <td>{curso.duracion_horas} horas</td>
                                                <td>{curso.modalidad}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="tabla-section">
                            <h2>Lista de estudiantes</h2>

                            <div className="tabla-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombres</th>
                                            <th>Apellidos</th>
                                            <th>Email</th>
                                            <th>Semestre</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {estudiantes.map((estudiante) => (
                                            <tr key={estudiante.id}>
                                                <td>{estudiante.id}</td>
                                                <td>{estudiante.nombres}</td>
                                                <td>{estudiante.apellidos}</td>
                                                <td>{estudiante.email}</td>
                                                <td>{estudiante.semestre}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </>
                )}

            </main>
        </div>
    );
}

export default Rector;