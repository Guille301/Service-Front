import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { mostrarPerfilPrestador } from "../../../Service/PrestadorApi";
import { altaComentarioPrestador } from "../../../Service/ComentariosApi";
import { useAuth } from "../../../context/AuthContext";

function PerfilPro() {
    const { user } = useAuth();
    const { id } = useParams();
    const [prestador, setPrestador] = useState(null);
    const [error, setError] = useState(null);
    const [mostrarForm, setMostrarForm] = useState(false);
    const [contenido, setContenido] = useState("");
    const [estrellas, setEstrellas] = useState(5);
    const [enviando, setEnviando] = useState(false);

    const cargarPrestador = () => {
        mostrarPerfilPrestador(id)
            .then(setPrestador)
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargarPrestador();
    }, [id]);

    const handleClasificar = async (e) => {
        e.preventDefault();
        if (!contenido.trim()) return;
        setEnviando(true);
        try {
            await altaComentarioPrestador({
                contenido,
                estrellas: Number(estrellas),
                prestadorId: Number(id),
                nombreCliente: user.nombre,
                clienteId: user.id,
            });
            setContenido("");
            setEstrellas(5);
            setMostrarForm(false);
            cargarPrestador();
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    if (error) return <div className="contenedor-perfilpro"><p className="text-danger">{error}</p></div>;
    if (!prestador) return <div className="contenedor-perfilpro"><p>Cargando...</p></div>;

    return (
        <div className="contenedor-perfilpro">
            <div>
                <img src={prestador.fotoPerfil || "https://homesolution.net/pe/uploads/avatar/min/36452.jpg"} alt="" />
                <div>
                    <h2>{prestador.nombre}</h2>
                    <h3>{prestador.descripcion}</h3>
                    <h3>Zona: {prestador.barrio}, {prestador.ciudad}</h3>
                </div>
            </div>
            <h2>Servicios</h2>
            {(prestador.servicios || []).map((s) => (
                <Link to={`/dashboard/servicio/${s.id}`} key={s.id} className="me-2">
                    <img
                        src={s.fotoServicio && s.fotoServicio.startsWith("http") ? s.fotoServicio : `https://picsum.photos/150/100?random=${s.id}`}
                        alt={s.nombre}
                        style={{ width: "120px", height: "90px", objectFit: "cover" }}
                    />
                    <p>{s.nombre}</p>
                </Link>
            ))}
            {(prestador.servicios || []).length === 0 && <p>Sin servicios publicados.</p>}

            <h2>Comentarios</h2>
            {(prestador.comentariosPrestador || []).map((c) => (
                <div className="comentarios" key={c.id}>
                    <p>{c.nombreCliente}: {c.contenido}</p>
                    <span className="stars">{"★".repeat(c.estrellas)}</span>
                </div>
            ))}
            {(prestador.comentariosPrestador || []).length === 0 && <p>Todavía no tiene comentarios.</p>}

            {user?.tipoUsuario !== "cliente" ? (
                <p>Iniciá sesión como cliente para poder clasificar a este prestador.</p>
            ) : mostrarForm ? (
                <form onSubmit={handleClasificar} className="mb-3">
                    <textarea
                        value={contenido}
                        onChange={(e) => setContenido(e.target.value)}
                        placeholder="Calificá a este prestador"
                        className="form-control mb-2"
                    />
                    <select value={estrellas} onChange={(e) => setEstrellas(e.target.value)} className="form-select mb-2" style={{ maxWidth: "150px" }}>
                        {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>{"★".repeat(n)}</option>
                        ))}
                    </select>
                    <button type="submit" className="btn btn-primary" disabled={enviando}>
                        {enviando ? "Enviando..." : "Enviar"}
                    </button>
                </form>
            ) : (
                <button className="btn btn-primary ms-auto" onClick={() => setMostrarForm(true)}>
                    Clasificar
                </button>
            )}
        </div>
    )
}

export default PerfilPro;
