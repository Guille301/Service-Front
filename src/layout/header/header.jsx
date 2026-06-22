import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.ico";
import { useAuth } from "../../context/AuthContext";

function Header() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [criterio, setCriterio] = useState("");

    const handleBuscar = (e) => {
        e.preventDefault();
        navigate(`/dashboard/buscador?descripcion=${encodeURIComponent(criterio)}`);
    };

    const handleCerrarSesion = () => {
        logout();
        navigate("/login");
    };

    const perfilPropioUrl = user
        ? user.tipoUsuario === "prestador"
            ? `/dashboard/perfilpro/${user.id}`
            : `/dashboard/perfil/${user.id}`
        : "/login";

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">
                {/* Enlace al inicio con /dashboard */}
                <Link to="/dashboard">
                    <img src={logo} alt="logo" />
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            {/* Enlace a servicios contratados con /dashboard */}
                            <Link to="/dashboard/contratados">Servicios contratados</Link>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Categorias</a>
                        </li>
                    </ul>
                    <form className="d-flex" role="search" onSubmit={handleBuscar}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="¿Que servicio buscas? "
                            aria-label="Search"
                            value={criterio}
                            onChange={(e) => setCriterio(e.target.value)}
                        />
                        <button className="btn btn-outline-success" type="submit">
                            Buscar
                        </button>
                    </form>
                    {/* Enlace a perfil con /dashboard */}
                    <Link to={perfilPropioUrl}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="28"
                            height="28"
                            fill="currentColor"
                            className="bi bi-person-circle"
                            viewBox="0 0 16 16"
                        >
                            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                            <path
                                fillRule="evenodd"
                                d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
                            />
                        </svg>
                    </Link>
           
            
                    {user && (
                        <span className="ms-3 me-2">
                            Hola, {user.nombre} <small className="text-muted">({user.tipoUsuario})</small>
                        </span>
                    )}
                    <button className="btn btn-outline-danger" type="button" onClick={handleCerrarSesion}>
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Header;
