import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { mostrarServicioCompleto } from "../../Service/ServiciosApi";
import { altaSolicitud } from "../../Service/SolicitudApi";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

const Contratacion = () => {
    const { user } = useAuth();
    const { servicioId } = useParams();
    const navigate = useNavigate();
    const [servicio, setServicio] = useState(null);
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [enviado, setEnviado] = useState(false);
    const [form, setForm] = useState({ datetime: "", lugar: "", datos: "" });

    useEffect(() => {
        mostrarServicioCompleto(servicioId)
            .then(setServicio)
            .catch((err) => setError(err.message));
    }, [servicioId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.datetime || !form.lugar) {
            setError("Completa la fecha y el lugar.");
            return;
        }
        setEnviando(true);
        try {
            await altaSolicitud({
                idCliente: user.id,
                idServicio: Number(servicioId),
                fechaHora: new Date(form.datetime).toISOString(),
                lugar: form.lugar,
                datos: form.datos,
            });
            setEnviado(true);
            setTimeout(() => navigate("/dashboard/contratados"), 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    if (error) return <div className="contratacion-posicion"><BotonVolver /><p className="text-danger">{error}</p></div>;
    if (!servicio) return <div className="contratacion-posicion"><BotonVolver /><p>Cargando...</p></div>;

    return (
        <div className="contratacion-posicion">
            <div className="contratacion-tamaño">
                <BotonVolver />
                <div className="contratacion-detalles">
                    <h3>{servicio.nombre}</h3>
                    <div>
                        <img src={servicio.imagenesDeTrabajosSimilares && servicio.imagenesDeTrabajosSimilares.startsWith("http") ? servicio.imagenesDeTrabajosSimilares : "https://picsum.photos/300/200?random=3"} />
                        <p>{servicio.descripcion}</p>
                    </div>
                </div>
                {user?.tipoUsuario !== "cliente" ? (
                    <p>Tenés que iniciar sesión como cliente para contratar este servicio.</p>
                ) : enviado ? (
                    <p className="text-success">¡Solicitud enviada! Te avisaremos cuando el prestador la confirme.</p>
                ) : (
                    <form className="contratacion-valores" onSubmit={handleSubmit}>
                        <h3>Elegir Dia</h3>
                        <label htmlFor="datetime">Selecciona fecha y hora:</label>
                        <input
                            type="datetime-local"
                            id="datetime"
                            name="datetime"
                            value={form.datetime}
                            onChange={(e) => setForm({ ...form, datetime: e.target.value })}
                        />
                        <label htmlFor="lugar">Lugar</label>
                        <input
                            type="text"
                            id="lugar"
                            name="lugar"
                            value={form.lugar}
                            onChange={(e) => setForm({ ...form, lugar: e.target.value })}
                        />
                        <label htmlFor="datos">Datos</label>
                        <input
                            type="text"
                            id="datos"
                            name="datos"
                            value={form.datos}
                            onChange={(e) => setForm({ ...form, datos: e.target.value })}
                        />
                        <button className="btn btn-primary" type="submit" disabled={enviando}>
                            {enviando ? "Enviando..." : "Contratar"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Contratacion;
