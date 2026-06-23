import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useSearchParams } from "react-router-dom";
import { clienteBuscador } from "../../../Service/ClienteApi";
import { agregarAmigo } from "../../../Service/AmigoApi";
import { useAuth } from "../../../context/AuthContext";

function BuscadorAmigos() {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const criterio = searchParams.get("criterio") || "";

    const [resultados, setResultados] = useState([]);
    const [error, setError] = useState(null);
    const [agregados, setAgregados] = useState([]);

    useEffect(() => {
        if (!criterio.trim()) {
            setResultados([]);
            return;
        }
        clienteBuscador(criterio)
            .then(setResultados)
            .catch((err) => setError(err.message));
    }, [criterio]);

    const handleAgregar = async (amigoId) => {
        if (user?.tipoUsuario !== "cliente") {
            setError("Iniciá sesión como cliente para agregar amigos.");
            return;
        }
        try {
            await agregarAmigo(user.id, amigoId);
            setAgregados((prev) => [...prev, amigoId]);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="resultados">
            <ul>
                <li>
                    <ul>
                        <li><h3>Ubicación</h3></li>
                        <li>Montevideo</li>
                        <li>Canelones</li>
                        <li>Maldonado</li>
                        <li>Rivera</li>
                    </ul>
                </li>
            </ul>
            <div className="container my-3">
                {error && <p className="text-danger">{error}</p>}
                {criterio && resultados.length === 0 && !error && <p>No se encontraron clientes para "{criterio}".</p>}
                <div className="row">
                    {resultados
                        .filter((cliente) => cliente.id !== user?.id)
                        .map((cliente) => (
                        <div key={cliente.id} className="col-12 mb-3">
                            <div className="card d-flex flex-column flex-sm-row align-items-center p-3 text-center text-sm-start">
                                <Link to={`/dashboard/perfil/${cliente.id}`} className="d-flex flex-column flex-sm-row align-items-center">
                                    <img
                                        src={cliente.fotoPerfil || `https://picsum.photos/150/100?random=${cliente.id}`}
                                        className="rounded mb-2 mb-sm-0 me-sm-3"
                                        alt={`Imagen de ${cliente.nombre}`}
                                        style={{ width: "150px", height: "100px", objectFit: "cover" }}
                                    />
                                    <div>
                                        <h5 className="mb-1">{cliente.nombre}</h5>
                                    </div>
                                </Link>
                                <button
                                    className="btn btn-primary mt-2 mt-sm-0 ms-sm-auto"
                                    disabled={agregados.includes(cliente.id)}
                                    onClick={() => handleAgregar(cliente.id)}
                                >
                                    {agregados.includes(cliente.id) ? "Agregado" : "Agregar"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default BuscadorAmigos;
