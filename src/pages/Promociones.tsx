import { Helmet } from "react-helmet-async";
import promocion from "../assets/promocion.jpg";
import { Link } from "react-router-dom";

function Promociones() {
  return (
    <div>

      <Helmet>

        <title>
          Promociones Turísticas | TravelBol
        </title>

        <meta
          name="description"
          content="Descubre las promociones de temporada de TravelBol. Viaja a Uyuni, Cusco y Machu Picchu, Río de Janeiro y Cartagena con nuestras opciones turísticas."
        />

        <meta
          name="keywords"
          content="promociones turísticas, ofertas de viajes, Uyuni, Cusco, Machu Picchu, Río de Janeiro, Cartagena, TravelBol"
        />

        <meta
          name="author"
          content="Alison Alejandra Montaño Arias"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="Promociones de Temporada | TravelBol"
        />

        <meta
          property="og:description"
          content="Conoce las promociones turísticas de temporada de TravelBol y planifica tus próximas vacaciones."
        />

        <meta
          property="og:image"
          content={promocion}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <main>
      <h1>Promociones de Temporada</h1>
      </main>

      <img
        src={promocion}
        alt="Promociones de temporada y paquetes turísticos de TravelBol"
        width="1108"
        height="980"
        loading="lazy"
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Promociones;