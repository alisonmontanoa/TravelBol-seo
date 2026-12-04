import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">
            <div className="logo">
                ACADEMIA
            </div>

            <nav>
                <a href="/#inicio">Inicio</a>
                <a href="/#cursos">Cursos</a>
                <a href="/#contacto">Contacto</a>

                <Link to="/login" className="btn-login">
                    Iniciar sesión
                </Link>
            </nav>
        </header>
    );
}

export default Header;