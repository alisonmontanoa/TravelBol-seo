import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from "../assets/travel.jpg";

function Home() {
  return (
    <div>

      <Helmet>

        <title>
          TravelBol | Destinos Turísticos de Bolivia y el Mundo
        </title>

        <meta
          name="description"
          content="TravelBol te ayuda a descubrir destinos turísticos nacionales e internacionales. Encuentra paquetes turísticos, hospedaje y asesoramiento para tus vacaciones."
        />

        <meta
          name="keywords"
          content="TravelBol, turismo Bolivia, destinos turísticos, paquetes turísticos, vacaciones, viajes"
        />

        <meta
          name="author"
          content="Alison Alejandra Montaño Arias"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="TravelBol | Destinos Turísticos"
        />

        <meta
          property="og:description"
          content="Descubre destinos turísticos nacionales e internacionales con TravelBol."
        />

        <meta
          property="og:image"
          content={travel}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <main>
        <h1>TravelBol</h1>
      </main>
      
      <p>
        Alison Alejandra Montaño Arias
      </p>

      <img
        src={travel}
        alt="TravelBol, agencia de viajes y destinos turísticos"
        width="845"
        height="549"
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <Link to="/destino">
        Ver destino destacado
      </Link>

      <br />

      <Link to="/promociones">
        Ver promociones
      </Link>

    </div>
  );
}

export default Home;