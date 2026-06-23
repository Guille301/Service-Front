import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { altaServicio, filtroServicios } from "../../Service/ServiciosApi";
import { useAuth } from "../../context/AuthContext";
import BotonVolver from "../../components/BotonVolver";

const CrearServicio = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [categoriasExistentes, setCategoriasExistentes] = useState([]);
    const [form, setForm] = useState({ nombre: "", precio: "", descripcion: "", categoria: "", imagen: null });
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Sugerencias de categorias ya usadas, para no fragmentar el agrupado del inicio por typos.
        filtroServicios({})
            .then((servicios) => {
                const distintas = [...new Set(servicios.map((s) => s.categorias).filter(Boolean))];
                setCategoriasExistentes(distintas);
            })
            .catch(() => {});
    }, []);

    if (user?.tipoUsuario !== "prestador") {
        return (
            <div className="d-flex flex-column align-items-start min-vh-100 bg-light px-3 pt-3">
                <BotonVolver />
                <p>Esta pantalla es para prestadores. Iniciá sesión con tu cuenta de prestador para publicar un servicio.</p>
            </div>
        );
    }

    const handleChange = (e) => {
        const { id, value, files } = e.target;
        setForm((prev) => ({ ...prev, [id]: files ? files[0] : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        const imagenBase64 = form.imagen
            ? await new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onload = () => resolve(reader.result);
                  reader.onerror = reject;
                  reader.readAsDataURL(form.imagen);
              })
            : "";

        setEnviando(true);
        try {
            await altaServicio({
                nombre: form.nombre,
                precio: Number(form.precio),
                descripcion: form.descripcion,
                imagenBase64,
                prestadorId: user.id,
                nombreCategoria: form.categoria,
            });
            navigate(`/dashboard/perfilpro/${user.id}`);
        } catch (err) {
            setError(err.message || "No se pudo publicar el servicio");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-3">
            <div className="card p-4 shadow w-100" style={{ maxWidth: "30rem" }}>
                <BotonVolver />
                <h3 className="text-center mb-4">Publicar un servicio</h3>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="nombre" className="form-label">Nombre del servicio</label>
                        <input
                            type="text"
                            className="form-control"
                            id="nombre"
                            placeholder="Ej: Corte de pelo a domicilio"
                            value={form.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="categoria" className="form-label">Categoría</label>
                        <input
                            type="text"
                            className="form-control"
                            id="categoria"
                            list="categorias-existentes"
                            placeholder="Ej: Belleza, Reparaciones, Mecanico..."
                            value={form.categoria}
                            onChange={handleChange}
                            required
                        />
                        <datalist id="categorias-existentes">
                            {categoriasExistentes.map((c) => (
                                <option key={c} value={c} />
                            ))}
                        </datalist>
                        <div className="form-text">Los servicios se agrupan en el inicio por esta categoría.</div>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="precio" className="form-label">Precio</label>
                        <input
                            type="number"
                            className="form-control"
                            id="precio"
                            min="0"
                            step="0.01"
                            value={form.precio}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="descripcion" className="form-label">Descripción</label>
                        <textarea
                            className="form-control"
                            id="descripcion"
                            placeholder="Contale a los clientes en que consiste el servicio"
                            value={form.descripcion}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="imagen" className="form-label">Foto del servicio</label>
                        <input type="file" className="form-control" id="imagen" accept="image/*" onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
                        {enviando ? "Publicando..." : "Publicar servicio"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CrearServicio;
