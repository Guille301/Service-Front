import { useEffect, useState } from "react";
import { mostrarContratadosCliente } from "../../Service/ServicioContratadoApi";
import { altaComentarioServicio } from "../../Service/ComentariosApi";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

const estadoLabel = (estado) => {
    if (estado === true) return "Finalizado";
    if (estado === false) return "Rechazado";
    return "En Espera";
};

function Contratados() {
    const { user } = useAuth();
    const [contratados, setContratados] = useState([]);
    const [error, setError] = useState(null);
    const [clasificando, setClasificando] = useState(null);
    const [contenido, setContenido] = useState("");
    const [estrellas, setEstrellas] = useState(5);

    useEffect(() => {
        if (user?.tipoUsuario !== "cliente") return;
        mostrarContratadosCliente(user.id)
            .then(setContratados)
            .catch((err) => setError(err.message));
    }, [user]);

    const handleClasificar = async (e, servicioId) => {
        e.preventDefault();
        try {
            await altaComentarioServicio({
                contenido,
                estrellas: Number(estrellas),
                servicioId,
                nombreCliente: user.nombre,
                clienteId: user.id,
            });
            setClasificando(null);
            setContenido("");
            setEstrellas(5);
        } catch (err) {
            setError(err.message);
        }
    };

    if (user?.tipoUsuario !== "cliente") {
        return (
            <div className="container my-3">
                <BotonVolver />
                <p>Esta pantalla es para clientes. Iniciá sesión con tu cuenta de cliente para ver tus servicios contratados.</p>
            </div>
        );
    }

    if (error) return <div className="container my-3"><BotonVolver /><p className="text-danger">{error}</p></div>;

    return (
        <div className="container my-3">
            <BotonVolver />
            {contratados.length === 0 && <p>No tenés servicios contratados todavía.</p>}
            <div className="row">
                {contratados.map((c) => (
                    <div key={c.id} className="col-12 mb-3">
                        <div className="card d-flex flex-column flex-sm-row align-items-center p-3 text-center text-sm-start">
                            <img
                                src={c.fotoServicio && c.fotoServicio.startsWith("http") ? c.fotoServicio : `https://picsum.photos/150/100?random=${c.servicioId}`}
                                className="rounded mb-2 mb-sm-0 me-sm-3"
                                alt={`Imagen de ${c.nombreServicio}`}
                                style={{ width: "150px", height: "100px", objectFit: "cover" }}
                            />
                            <div>
                                <h5 className="mb-1">{c.nombreServicio}</h5>
                                <p className="mb-0 text-muted">{c.lugar}</p>
                                <p className="mb-0 text-muted">{new Date(c.fechaHora).toLocaleString()}</p>
                                <p className="mb-0 text-muted">{estadoLabel(c.estado)}</p>
                            </div>

                            <button
                                disabled={c.estado !== true}
                                className="btn btn-primary mt-2 mt-sm-0 ms-sm-auto"
                                onClick={() => setClasificando(clasificando === c.id ? null : c.id)}
                            >
                                Clasificar
                            </button>
                        </div>
                        {clasificando === c.id && (
                            <form className="p-3" onSubmit={(e) => handleClasificar(e, c.servicioId)}>
                                <textarea
                                    className="form-control mb-2"
                                    value={contenido}
                                    onChange={(e) => setContenido(e.target.value)}
                                    placeholder="Contanos como te fue con el servicio"
                                />
                                <select value={estrellas} onChange={(e) => setEstrellas(e.target.value)} className="form-select mb-2" style={{ maxWidth: "150px" }}>
                                    {[5, 4, 3, 2, 1].map((n) => (
                                        <option key={n} value={n}>{"★".repeat(n)}</option>
                                    ))}
                                </select>
                                <button type="submit" className="btn btn-primary">Enviar</button>
                            </form>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Contratados;
