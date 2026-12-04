import { useEffect, useState } from "react";
import { obtenerCursos } from "../../services/api";
import type { Curso } from "../../types/Curso";
import { useAuth } from "../../context/AuthContext";
import PanelHeader from "../../components/PanelHeader";

function Estudiante() {

    const { token } = useAuth();

    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        cargarCursos();
    }, []);

    async function cargarCursos() {
        try {
            const datos = await obtenerCursos(token || undefined);
            setCursos(datos);

        } catch (error) {
            setError("No se pudieron cargar los cursos.");
        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="panel-page">

            <PanelHeader
                titulo="Panel del Estudiante"
                descripcion="Consulta los cursos disponibles de la institución."
            />

            <main className="panel-content">

                <section className="section-heading">
                    <span>FORMACIÓN ACADÉMICA</span>
                    <h2>Mis cursos disponibles</h2>
                    <p>Explora los programas académicos de la institución.</p>
                </section>

                {cargando && (
                    <p className="mensaje">Cargando cursos...</p>
                )}

                {error && (
                    <p className="mensaje error">{error}</p>
                )}

                {!cargando && !error && (
                    <div className="cursos-grid">

                        {cursos
                            .filter((curso) => Number(curso.publicado) === 1)
                            .map((curso) => (
                                <article className="curso-card" key={curso.id}>

                                    <div className="curso-icon">
                                        {String(curso.id).padStart(2, "0")}
                                    </div>

                                    <h3>{curso.nombre}</h3>

                                    <p>{curso.descripcion}</p>

                                    <div className="curso-info">
                                        <span>
                                            Duración:
                                            <strong>
                                                {curso.duracion_horas} horas
                                            </strong>
                                        </span>

                                        <span>
                                            Modalidad:
                                            <strong>{curso.modalidad}</strong>
                                        </span>
                                    </div>

                                </article>
                            ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default Estudiante;