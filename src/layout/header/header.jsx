import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.ico";
import { useAuth } from "../../context/AuthContext";
import { mostrarSolicitudesDelPrestador } from "../../Service/SolicitudApi";

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const [solicitudesPendientes, setSolicitudesPendientes] = useState(0);

    // Recalcula el contador de solicitudes pendientes cada vez que cambia de
    // pantalla, asi que despues de aprobar/rechazar una en /dashboard/notificacion
    // el numerito del header se actualiza solo.
    useEffect(() => {
        if (user?.tipoUsuario !== "prestador") {
            setSolicitudesPendientes(0);
            return;
        }
        mostrarSolicitudesDelPrestador(user.id)
            .then((solicitudes) => setSolicitudesPendientes(solicitudes.filter((s) => s.aprobado === null).length))
            .catch(() => setSolicitudesPendientes(0));
    }, [user, location.pathname]);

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
                        {user?.tipoUsuario !== "prestador" && (
                            <>
                                <li className="nav-item">
                                    {/* Enlace a servicios contratados con /dashboard */}
                                    <Link to="/dashboard/contratados">Servicios contratados</Link>
                                </li>
                            </>
                        )}
                        {user?.tipoUsuario === "prestador" && (
                            <li className="nav-item">
                                <Link to="/dashboard/crear-servicio">Publicar servicio</Link>
                            </li>
                        )}
                    </ul>
                    <div className="d-flex align-items-center gap-3 mx-auto header-acciones">
                        {user?.tipoUsuario === "prestador" && (
                            /* Notificacion de solicitudes pendientes (solo prestador) */
                            <Link to="/dashboard/notificacion" className="position-relative" title="Notificaciones">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="currentColor"
                                    className="bi bi-bell"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6" />
                                </svg>
                                {solicitudesPendientes > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {solicitudesPendientes}
                                    </span>
                                )}
                            </Link>
                        )}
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
                            <span>
                                Hola, {user.nombre} <small className="text-muted">({user.tipoUsuario})</small>
                            </span>
                        )}
                        <button className="btn btn-danger" type="button" onClick={handleCerrarSesion}>
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;
