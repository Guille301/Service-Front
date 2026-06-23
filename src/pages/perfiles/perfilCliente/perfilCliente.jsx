import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { mostrarPerfilCliente, editarCliente } from "../../../Service/ClienteApi";
import { useAuth } from "../../../context/AuthContext";
import BotonVolver from "../../../components/BotonVolver";

const calcularEdad = (fechaIso) => {
    const nacimiento = new Date(fechaIso);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    if (hoy < new Date(hoy.getFullYear(), nacimiento.getMonth(), nacimiento.getDate())) edad--;
    return edad;
};

const Perfil = () => {
    const { user } = useAuth();
    const { id } = useParams();
    const esPerfilPropio = user?.tipoUsuario === "cliente" && Number(id) === user.id;

    const [cliente, setCliente] = useState(null);
    const [error, setError] = useState(null);
    const [editando, setEditando] = useState(false);
    const [form, setForm] = useState(null);
    const [guardando, setGuardando] = useState(false);

    const cargarCliente = () => {
        mostrarPerfilCliente(id)
            .then((data) => {
                setCliente(data);
                setForm(data);
            })
            .catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargarCliente();
    }, [id]);

    const handleGuardar = async (e) => {
        e.preventDefault();
        setGuardando(true);
        try {
            await editarCliente(id, {
                id: Number(id),
                nombre: form.nombre,
                email: form.email,
                celular: form.celular,
                sexo: form.sexo,
                ciudad: form.ciudad,
                barrio: form.barrio,
                fechaDeNacimiento: cliente.fechaDeNacimiento,
            });
            setEditando(false);
            cargarCliente();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    };

    if (error) return <div className="contenedor-perfilcliente"><BotonVolver /><p className="text-danger">{error}</p></div>;
    if (!cliente) return <div className="contenedor-perfilcliente"><BotonVolver /><p>Cargando...</p></div>;

    return (
        <div className="contenedor-perfilcliente">
            <BotonVolver />
            <div className="perfil-header">
                {cliente.fotoPerfil ? (
                    <img src={cliente.fotoPerfil} alt="" />
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="avatar-generico">
                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                        <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                    </svg>
                )}
                <div>
                    {editando ? (
                        <form onSubmit={handleGuardar}>
                            <input className="form-control mb-2" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                            <input className="form-control mb-2" value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} placeholder="Ciudad" />
                            <input className="form-control mb-2" value={form.barrio} onChange={(e) => setForm({ ...form, barrio: e.target.value })} placeholder="Barrio" />
                            <input className="form-control mb-2" value={form.sexo} onChange={(e) => setForm({ ...form, sexo: e.target.value })} placeholder="Sexo" />
                            <button className="btn btn-primary me-2" type="submit" disabled={guardando}>{guardando ? "Guardando..." : "Guardar"}</button>
                            <button className="btn btn-outline-secondary" type="button" onClick={() => setEditando(false)}>Cancelar</button>
                        </form>
                    ) : (
                        <>
                            <h2>{cliente.nombre}</h2>
                            <h3>Zona: {cliente.barrio}, {cliente.ciudad}</h3>
                            <h3>Sexo: {cliente.sexo} — Edad: {calcularEdad(cliente.fechaDeNacimiento)}</h3>
                            {esPerfilPropio && (
                                <button className="btn btn-primary btn-sm" onClick={() => setEditando(true)}>
                                    Editar Perfil
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Perfil;
