import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { obtenerCursos } from "../services/api";
import type { Curso } from "../types/Curso";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Home() {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        cargarCursos();
    }, []);

    async function cargarCursos() {
        try {
            const datos = await obtenerCursos();
            setCursos(datos);
        } catch {
            setError("No se pudieron cargar los cursos.");
        } finally {
            setCargando(false);
        }
    }

    const cursosPublicados = cursos.filter(
        (curso) => Number(curso.publicado) === 1
    );

    return (
        <>
            <Helmet>
                {/* SEO principal */}
                <title>Academia | Cursos de Formación Profesional</title>

                <meta
                    name="description"
                    content="Descubre los cursos de Academia y desarrolla tus habilidades en desarrollo web, bases de datos, programación, redes y diseño de interfaces."
                />

                <meta
                    name="keywords"
                    content="Academia, cursos, formación profesional, educación, desarrollo web, React, bases de datos, MySQL, PHP, programación, redes, diseño de interfaces"
                />

                <meta
                    name="author"
                    content="Sistema Académico"
                />

                <meta
                    name="robots"
                    content="index, follow"
                />

                <meta
                    name="language"
                    content="Spanish"
                />

                {/* Open Graph */}
                <meta
                    property="og:title"
                    content="Academia | Cursos de Formación Profesional"
                />

                <meta
                    property="og:description"
                    content="Conoce nuestra oferta académica y encuentra cursos de formación profesional en diferentes modalidades."
                />

                <meta
                    property="og:type"
                    content="website"
                />

                <meta
                    property="og:site_name"
                    content="Academia"
                />

                <meta
                    property="og:locale"
                    content="es_ES"
                />

                {/* Datos adicionales */}
                <meta
                    name="application-name"
                    content="Academia"
                />

                <meta
                    name="theme-color"
                    content="#172554"
                />
            </Helmet>

            <Header />

            <main>
                <section className="hero" id="inicio">
                    <div className="hero-content">
                        <span className="etiqueta">
                            FORMACIÓN PROFESIONAL
                        </span>

                        <h1>
                            Aprende hoy,
                            <br />
                            transforma tu futuro.
                        </h1>

                        <p>
                            Desarrolla nuevas habilidades y amplía tus
                            oportunidades mediante nuestros cursos
                            académicos.
                        </p>

                        <a href="#cursos" className="btn-primary">
                            Explorar cursos
                        </a>
                    </div>
                </section>

                <section
                    className="cursos-section"
                    id="cursos"
                    aria-labelledby="titulo-cursos"
                >
                    <div className="section-heading">
                        <span>NUESTRA OFERTA ACADÉMICA</span>

                        <h2 id="titulo-cursos">
                            Cursos disponibles
                        </h2>

                        <p>
                            Explora nuestros programas de formación.
                        </p>
                    </div>

                    {cargando && (
                        <p className="mensaje" role="status">
                            Cargando cursos...
                        </p>
                    )}

                    {error && (
                        <p className="mensaje error" role="alert">
                            {error}
                        </p>
                    )}

                    {!cargando && !error && cursosPublicados.length === 0 && (
                        <p className="mensaje">
                            No hay cursos disponibles.
                        </p>
                    )}

                    {!cargando && !error && cursosPublicados.length > 0 && (
                        <div className="cursos-grid">
                            {cursosPublicados.map((curso) => (
                                <article
                                    className="curso-card"
                                    key={curso.id}
                                >
                                    <div
                                        className="curso-icon"
                                        aria-hidden="true"
                                    >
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
                                            <strong>
                                                {curso.modalidad}
                                            </strong>
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Home;
