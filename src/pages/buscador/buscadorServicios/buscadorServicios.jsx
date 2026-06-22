import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useSearchParams } from "react-router-dom";
import { filtroServicios } from "../../../Service/ServiciosApi";

const ZONAS = ["Montevideo", "Canelones", "Maldonado", "Rivera"];

function Buscador() {
    const [searchParams] = useSearchParams();
    const descripcion = searchParams.get("descripcion") || "";

    const [servicios, setServicios] = useState([]);
    const [zona, setZona] = useState("");
    const [orden, setOrden] = useState(null); // "asc" | "desc" | null
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        filtroServicios({ descripcion, zona })
            .then(setServicios)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [descripcion, zona]);

    const serviciosOrdenados = [...servicios].sort((a, b) => {
        if (orden === "asc") return a.precio - b.precio;
        if (orden === "desc") return b.precio - a.precio;
        return 0;
    });

    return (
        <div className="resultados">
            <ul>
                <li>
                    <ul>
                        <li><h3>Precio</h3></li>
                        <li><button className="btn btn-link" onClick={() => setOrden("desc")}>De mayor precio</button></li>
                        <li><button className="btn btn-link" onClick={() => setOrden("asc")}>De menor precio</button></li>
                    </ul>
                </li>
                <li>
                    <ul>
                        <li><h3>Ubicación</h3></li>
                        {ZONAS.map((z) => (
                            <li key={z}>
                                <button className="btn btn-link" onClick={() => setZona(zona === z ? "" : z)}>
                                    {z}{zona === z ? " ✓" : ""}
                                </button>
                            </li>
                        ))}
                    </ul>
                </li>
            </ul>
            <div className="container my-3">
                {loading && <p>Cargando servicios...</p>}
                {error && <p className="text-danger">{error}</p>}
                {!loading && !error && serviciosOrdenados.length === 0 && <p>No se encontraron servicios.</p>}
                <div className="row">
                    {serviciosOrdenados.map((servicio) => (
                        <div key={servicio.id} className="col-12 mb-3">
                            <div className="card d-flex flex-row align-items-center p-3">
                                <Link to={`/dashboard/servicio/${servicio.id}`} className="d-flex flex-row align-items-center text-decoration-none text-dark">
                                    <img
                                        src={servicio.fotoServicio && servicio.fotoServicio.startsWith("http") ? servicio.fotoServicio : `https://picsum.photos/150/100?random=${servicio.id}`}
                                        className="rounded me-3"
                                        alt={`Imagen de ${servicio.nombre}`}
                                        style={{ width: "150px", height: "100px", objectFit: "cover" }}
                                    />
                                    <div>
                                        <h5 className="mb-1">{servicio.nombre}</h5>
                                        <p className="mb-0 text-muted">{servicio.descripcion}</p>
                                        <p className="mb-0 text-muted">$ {servicio.precio}</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Buscador;
