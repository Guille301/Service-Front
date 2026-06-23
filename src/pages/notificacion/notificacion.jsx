import { useEffect, useState } from "react";
import { mostrarSolicitudesDelPrestador, aprobarSolicitud } from "../../Service/SolicitudApi";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

const Notificacion = () => {
    const { user } = useAuth();
    const [solicitudes, setSolicitudes] = useState([]);
    const [error, setError] = useState(null);
    const [respondiendoId, setRespondiendoId] = useState(null);

    const cargar = () => {
        if (user?.tipoUsuario !== "prestador") return;
        mostrarSolicitudesDelPrestador(user.id)
            .then((data) => setSolicitudes(data.filter((s) => s.aprobado === null)))
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargar();
    }, [user]);

    if (user?.tipoUsuario !== "prestador") {
        return (
            <div className="notificacion-posicion">
                <div className="fila-volver"><BotonVolver /></div>
                <div className="notificacion-tamaño">
                    <p>Esta pantalla es para prestadores. Iniciá sesión con tu cuenta de prestador para ver tus solicitudes.</p>
                </div>
            </div>
        );
    }

    const responder = async (id, aprobado) => {
        if (respondiendoId !== null) return; // evita doble click mientras ya se esta procesando una respuesta
        setRespondiendoId(id);
        try {
            await aprobarSolicitud(id, { id, aprobado });
            cargar();
        } catch (err) {
            setError(err.message);
        } finally {
            setRespondiendoId(null);
        }
    };

    if (error) return <div className="notificacion-posicion"><div className="fila-volver"><BotonVolver /></div><p className="text-danger">{error}</p></div>;

    if (solicitudes.length === 0) {
        return (
            <div className="notificacion-posicion">
                <div className="fila-volver"><BotonVolver /></div>
                <div className="notificacion-tamaño">
                    <p>No tenés solicitudes pendientes.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="notificacion-posicion">
            <div className="fila-volver"><BotonVolver /></div>
            {solicitudes.map((s) => (
                <div className="notificacion-tamaño" key={s.id}>
                    <p>El cliente {s.nombreCliente} quiere solicitar el servicio {s.nombreServicio}.</p>
                    <p>Fecha y hora: {new Date(s.fechaHora).toLocaleString()}</p>
                    <p>Lugar: {s.lugar}</p>
                    <p>Datos adicionales: {s.datos}</p>
                    <p>¿Aceptar servicio?</p>
                    <div>
                        <button
                            className="btn btn-outline-primary respuesta"
                            disabled={respondiendoId !== null}
                            onClick={() => responder(s.id, true)}
                        >
                            Si
                        </button>
                        <button
                            className="btn btn-primary respuesta"
                            disabled={respondiendoId !== null}
                            onClick={() => responder(s.id, false)}
                        >
                            No
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Notificacion;
