import { Helmet } from "react-helmet-async";
import uyuni from "../assets/uyuni.jpg";
import { Link } from "react-router-dom";

function Destino() {
  return (
    <div>

      <Helmet>

        <title>
          Salar de Uyuni | TravelBol
        </title>

        <meta
          name="description"
          content="Conoce el Salar de Uyuni, el desierto de sal más grande del mundo y uno de los principales atractivos turísticos de Bolivia. Descubre el efecto espejo y planifica tu viaje con TravelBol."
        />

        <meta
          name="keywords"
          content="Salar de Uyuni, turismo Bolivia, Uyuni, efecto espejo, viajes Bolivia, TravelBol"
        />

        <meta
          name="author"
          content="Alison Alejandra Montaño Arias"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="Salar de Uyuni | TravelBol"
        />

        <meta
          property="og:description"
          content="Descubre el Salar de Uyuni, uno de los principales atractivos turísticos de Bolivia."
        />

        <meta
          property="og:image"
          content={uyuni}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <main>
      <h1>Salar de Uyuni</h1>
      </main>

      <img
        src={uyuni}
        alt="Paisaje del Salar de Uyuni en Bolivia"
        width="360"
        height="140"
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Destino;