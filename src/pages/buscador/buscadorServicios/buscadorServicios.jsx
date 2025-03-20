import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const products = [
    { id: 1, title: "Producto 1", description: "Descripción del producto 1", image: "https://picsum.photos/150/100?random=1" },
    { id: 2, title: "Producto 2", description: "Descripción del producto 2", image: "https://picsum.photos/150/100?random=2" },
    { id: 3, title: "Producto 3", description: "Descripción del producto 3", image: "https://picsum.photos/150/100?random=3" },
    { id: 4, title: "Producto 4", description: "Descripción del producto 4", image: "https://picsum.photos/150/100?random=4" },
    { id: 5, title: "Producto 5", description: "Descripción del producto 5", image: "https://picsum.photos/150/100?random=5" },
    { id: 6, title: "Producto 6", description: "Descripción del producto 6", image: "https://picsum.photos/150/100?random=6" },
    { id: 7, title: "Producto 7", description: "Descripción del producto 7", image: "https://picsum.photos/150/100?random=7" },
    { id: 8, title: "Producto 8", description: "Descripción del producto 8", image: "https://picsum.photos/150/100?random=8" },
    { id: 9, title: "Producto 9", description: "Descripción del producto 9", image: "https://picsum.photos/150/100?random=9" },
    { id: 10, title: "Producto 10", description: "Descripción del producto 10", image: "https://picsum.photos/150/100?random=10" },
];

function Buscador() {
    return (
        <div className="resultados">
            <ul>
                <li>
                    <ul>
                        <li><h3>Precio</h3></li>
                        <li>De mayor precio</li>
                        <li>De menor precio</li>
                    </ul>
                </li>
                <li>
                    <ul>
                        <li><h3>Antiguedad</h3></li>
                        <li>1 año</li>
                        <li>5 años</li>
                        <li>+10 años</li>
                    </ul>
                </li>
                <li>
                    <ul>
                        <li><h3>Ubicación</h3></li>
                        <li>Montevideo</li>
                        <li>Canelones</li>
                        <li>Maldonado</li>
                        <li>Rivera</li>
                    </ul>
                </li>
                <li>
                    <ul>
                        <li><h3>Descripción</h3></li>
                        <li>A Domicilio</li>
                        <li>Canelones</li>
                        <li>Maldonado</li>
                        <li>Rivera</li>
                    </ul>
                </li>
            </ul>
            <div className="container my-3">
                <div className="row">
                    {products.map((product) => (
                        <div key={product.id} className="col-12 mb-3">
                            <div className="card d-flex flex-row align-items-center p-3">
                                <Link to="/dashboard/servicio" className="d-flex flex-row align-items-center text-decoration-none text-dark">
                                    <img
                                        src={product.image}
                                        className="rounded me-3"
                                        alt={`Imagen de ${product.title}`}
                                        style={{ width: "150px", height: "100px", objectFit: "cover" }}
                                    />
                                    <div>
                                        <h5 className="mb-1">{product.title}</h5>
                                        <p className="mb-0 text-muted">{product.description}</p>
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