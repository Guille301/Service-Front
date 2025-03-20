import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const social = [
    { id: 1, name: "Juan Pérez", image: "https://picsum.photos/150/100?random=11" },
    { id: 2, name: "María López", image: "https://picsum.photos/150/100?random=12" },
    { id: 3, name: "Carlos Gómez", image: "https://picsum.photos/150/100?random=13" },
    { id: 4, name: "Ana Martínez", image: "https://picsum.photos/150/100?random=14" },
    { id: 5, name: "Luis Fernández", image: "https://picsum.photos/150/100?random=15" },
    { id: 6, name: "Sofía Ramírez", image: "https://picsum.photos/150/100?random=16" },
    { id: 7, name: "Diego Torres", image: "https://picsum.photos/150/100?random=17" },
    { id: 8, name: "Valentina Ríos", image: "https://picsum.photos/150/100?random=18" },
    { id: 9, name: "Martín Castro", image: "https://picsum.photos/150/100?random=19" },
    { id: 10, name: "Camila Herrera", image: "https://picsum.photos/150/100?random=20" },
];

function BuscadorAmigos() {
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
                <div className="row">
                    {social.map((social) => (
                        <div key={social.id} className="col-12 mb-3">
                            <div className="card d-flex flex-row align-items-center p-3">
                                <Link to="/dashboard/perfil">
                                    <img
                                        src={social.image}
                                        className="rounded me-3"
                                        alt={`Imagen de ${social.title}`}
                                        style={{ width: "150px", height: "100px", objectFit: "cover" }}
                                    />
                                    <div>
                                        <h5 className="mb-1">{social.name}</h5>
                                    </div>
                                </Link>
                                <button className="btn btn-primary">
                                    Agregar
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
