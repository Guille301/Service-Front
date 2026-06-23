import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { mostrarPerfilPrestador, editarPrestador } from "../../../Service/PrestadorApi";
import { altaComentarioPrestador } from "../../../Service/ComentariosApi";
import { useAuth } from "../../../context/AuthContext";
import BotonVolver from "../../../components/BotonVolver";

function PerfilPro() {
    const { user } = useAuth();
    const { id } = useParams();
    const esPerfilPropio = user?.tipoUsuario === "prestador" && Number(id) === user.id;
    const [prestador, setPrestador] = useState(null);
    const [error, setError] = useState(null);
    const [mostrarForm, setMostrarForm] = useState(false);
    const [contenido, setContenido] = useState("");
    const [estrellas, setEstrellas] = useState(5);
    const [enviando, setEnviando] = useState(false);
    const [editando, setEditando] = useState(false);
    const [form, setForm] = useState(null);
    const [guardando, setGuardando] = useState(false);

    const cargarPrestador = () => {
        mostrarPerfilPrestador(id)
            .then((data) => {
                setPrestador(data);
                setForm(data);
            })
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargarPrestador();
    }, [id]);

    const handleGuardar = async (e) => {
        e.preventDefault();
        setGuardando(true);
        try {
            await editarPrestador(id, {
                id: Number(id),
                nombre: form.nombre,
                email: form.email,
                celular: form.celular,
                ciudad: form.ciudad,
                barrio: form.barrio,
                descripcion: form.descripcion,
            });
            setEditando(false);
            cargarPrestador();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    };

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

    if (error) return <div className="contenedor-perfilpro"><BotonVolver /><p className="text-danger">{error}</p></div>;
    if (!prestador) return <div className="contenedor-perfilpro"><BotonVolver /><p>Cargando...</p></div>;

    return (
        <div className="contenedor-perfilpro">
            <BotonVolver />
            <div className="perfil-header">
                {prestador.fotoPerfil ? (
                    <img src={prestador.fotoPerfil} alt="" />
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="avatar-generico">
                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                        <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                    </svg>
                )}
                <div>
                    {editando ? (
                        <form onSubmit={handleGuardar}>
                            <input className="form-control mb-2" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre" />
                            <textarea className="form-control" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción" maxLength={100} />
                            <div className="form-text text-end mb-2">{form.descripcion.length}/100</div>
                            <input className="form-control mb-2" value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} placeholder="Ciudad" />
                            <input className="form-control mb-2" value={form.barrio} onChange={(e) => setForm({ ...form, barrio: e.target.value })} placeholder="Barrio" />
                            <button className="btn btn-primary me-2" type="submit" disabled={guardando}>{guardando ? "Guardando..." : "Guardar"}</button>
                            <button className="btn btn-outline-secondary" type="button" onClick={() => setEditando(false)}>Cancelar</button>
                        </form>
                    ) : (
                        <>
                            <h2>{prestador.nombre}</h2>
                            <h3>{prestador.descripcion}</h3>
                            <h3>Zona: {prestador.barrio}, {prestador.ciudad}</h3>
                            {esPerfilPropio && (
                                <button className="btn btn-primary btn-sm" onClick={() => setEditando(true)}>
                                    Editar Perfil
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
            <h2>Servicios</h2>
            <div className="servicios-grid">
                {(prestador.servicios || []).map((s) => (
                    <Link to={`/dashboard/servicio/${s.id}`} key={s.id}>
                        <img
                            src={s.fotoServicio && s.fotoServicio.startsWith("http") ? s.fotoServicio : `https://picsum.photos/150/100?random=${s.id}`}
                            alt={s.nombre}
                        />
                        <p>{s.nombre}</p>
                    </Link>
                ))}
            </div>
            {(prestador.servicios || []).length === 0 && <p>Sin servicios publicados.</p>}
            {esPerfilPropio && (
                <p>
                    <Link to="/dashboard/crear-servicio" className="btn btn-outline-primary btn-sm">
                        Publicar nuevo servicio
                    </Link>
                </p>
            )}

            <h2>Comentarios</h2>
            {(prestador.comentariosPrestador || []).map((c) => (
                <div className="comentarios" key={c.id}>
                    <p>{c.nombreCliente}: {c.contenido}</p>
                    <span className="stars">{"★".repeat(c.estrellas)}</span>
                </div>
            ))}
            {(prestador.comentariosPrestador || []).length === 0 && <p>Todavía no tiene comentarios.</p>}

            {esPerfilPropio ? null : user?.tipoUsuario !== "cliente" ? (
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
