import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { mostrarServicioCompleto } from "../../Service/ServiciosApi";
import { altaComentarioServicio } from "../../Service/ComentariosApi";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

function Servicio() {
    const { user } = useAuth();
    const { id } = useParams();
    const [servicio, setServicio] = useState(null);
    const [error, setError] = useState(null);
    const [nuevoComentario, setNuevoComentario] = useState("");
    const [estrellas, setEstrellas] = useState(5);
    const [enviando, setEnviando] = useState(false);

    const cargarServicio = () => {
        mostrarServicioCompleto(id)
            .then(setServicio)
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargarServicio();
    }, [id]);

    const handleComentar = async (e) => {
        e.preventDefault();
        if (!nuevoComentario.trim()) return;
        setEnviando(true);
        try {
            await altaComentarioServicio({
                contenido: nuevoComentario,
                estrellas: Number(estrellas),
                servicioId: Number(id),
                nombreCliente: user.nombre,
                clienteId: user.id,
            });
            setNuevoComentario("");
            setEstrellas(5);
            cargarServicio();
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    if (error) return <div className="contenedor-servicio"><BotonVolver /><p className="text-danger">{error}</p></div>;
    if (!servicio) return <div className="contenedor-servicio"><BotonVolver /><p>Cargando...</p></div>;

    return (
        <div className="contenedor-servicio">
            <BotonVolver />
            <div className="posicion-servicio">
                <div className="posicion-titulo">
                    <img src={servicio.imagenesDeTrabajosSimilares && servicio.imagenesDeTrabajosSimilares.startsWith("http") ? servicio.imagenesDeTrabajosSimilares : "https://picsum.photos/300/200?random=3"} />
                    <div className="titulo-servicio">
                        <h2>{servicio.nombre}</h2>
                        {servicio.prestadorId && (
                            <Link to={`/dashboard/perfilpro/${servicio.prestadorId}`}><h3>{servicio.nombrePrestador}</h3></Link>
                        )}
                    </div>
                </div>
                <h5 id="descripcion">Descripción</h5>
                <p>{servicio.descripcion}</p>
                <p><strong>Precio:</strong> $ {servicio.precio}</p>
                <p><strong>Categoría:</strong> {servicio.categorias}</p>
                <div className="botones-servicio trato">
                    <Link to={`/dashboard/contratacion/${id}`}>
                        <button className="btn btn-primary">
                            Contratar
                        </button>
                    </Link>
                </div>
                <h5>Comentarios</h5>
                {user?.tipoUsuario === "cliente" ? (
                    <form onSubmit={handleComentar} className="mb-3">
                        <textarea
                            value={nuevoComentario}
                            onChange={(e) => setNuevoComentario(e.target.value)}
                            placeholder="Deja tu comentario sobre este servicio"
                            className="form-control mb-2"
                        />
                        <select value={estrellas} onChange={(e) => setEstrellas(e.target.value)} className="form-select mb-2" style={{ maxWidth: "150px" }}>
                            {[5, 4, 3, 2, 1].map((n) => (
                                <option key={n} value={n}>{"★".repeat(n)}</option>
                            ))}
                        </select>
                        <button type="submit" className="btn btn-primary" disabled={enviando}>
                            {enviando ? "Enviando..." : "Comentar"}
                        </button>
                    </form>
                ) : (
                    <p>Iniciá sesión como cliente para dejar un comentario.</p>
                )}
                {(servicio.comentariosServicio || []).map((c) => (
                    <div className="comentarios" key={c.id}>
                        <p>{c.nombreCliente}: {c.contenido}</p>
                        <span className="stars">{"★".repeat(c.estrellas)}</span>
                    </div>
                ))}
                {(servicio.comentariosServicio || []).length === 0 && <p>Todavía no hay comentarios.</p>}
            </div>
        </div>
    )
}

export default Servicio;
