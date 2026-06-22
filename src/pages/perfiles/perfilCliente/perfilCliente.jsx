import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { mostrarPerfilCliente, editarCliente } from "../../../Service/ClienteApi";
import { useAuth } from "../../../context/AuthContext";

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

    if (error) return <div className="perfil-posicion"><p className="text-danger">{error}</p></div>;
    if (!cliente) return <div className="perfil-posicion"><p>Cargando...</p></div>;

    return (
        <div className="perfil-posicion">
            <div className="perfil-tamaño">
                <img src={cliente.fotoPerfil || "https://w7.pngwing.com/pngs/122/453/png-transparent-computer-icons-user-profile-avatar-female-profile-heroes-head-woman.png"} alt="" />
                <div className="perfil-datos">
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
                            <p>Nombre: {cliente.nombre}</p>
                            <p>Zona: {cliente.barrio}, {cliente.ciudad}</p>
                            <p>Sexo: {cliente.sexo}</p>
                            <p>Edad: {calcularEdad(cliente.fechaDeNacimiento)}</p>
                            {esPerfilPropio && (
                                <button className="btn btn-primary" onClick={() => setEditando(true)}>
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
