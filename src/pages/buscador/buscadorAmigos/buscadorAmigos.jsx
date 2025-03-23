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
        <main className="resultados">
            <nav className="filtro-resultados" aria-label="Filtro de ubicación">
                <h2>Ubicación</h2>
                <ul>
                    {['Montevideo', 'Canelones', 'Maldonado', 'Rivera'].map((ciudad) => (
                        <li key={ciudad}>{ciudad}</li>
                    ))}
                </ul>
            </nav>

            <section className="container my-3 resultados-resultados" aria-labelledby="titulo-resultados">
                <h2 id="titulo-resultados">Resultados de la búsqueda</h2>

                <div>
                    {social.map((amigo) => (
                        <article
                            key={amigo.id}
                            className="col-12 mb-3"
                            aria-labelledby={`amigo-${amigo.id}`}
                        >
                            <div className="card d-flex flex-row align-items-center p-3">
                                <Link to="/perfil" className="d-flex align-items-center">
                                    <figure className="m-0">
                                        <img
                                            src={amigo.image}
                                            className="rounded me-3 img-resultados"
                                            alt={`Foto de perfil de ${amigo.name}`}
                                            style={{ width: "150px", height: "100px", objectFit: "cover" }}
                                        />
                                    </figure>
                                    <div>
                                        <h3 id={`amigo-${amigo.id}`} className="mb-1 nombre-resultados">{amigo.name}</h3>
                                    </div>
                                </Link>
                                <button className="btn-resultados" aria-label={`Agregar a ${amigo.name}`}>
                                    Agregar <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-lg" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                                    </svg>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default BuscadorAmigos;
