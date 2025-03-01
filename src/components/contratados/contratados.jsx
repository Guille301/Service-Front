const products = [
    { id: 1, title: "Servicio 1", description: "Descripción del producto 1", fecha: "10 de diciembre", estado: "En Espera", image: "https://picsum.photos/150/100?random=1" },
    { id: 2, title: "Servicio 2", description: "Descripción del producto 2", fecha: "20 de mayo", estado: "En Espera", image: "https://picsum.photos/150/100?random=2" },
    { id: 3, title: "Servicio 3", description: "Descripción del producto 3", fecha: "10 de febrero", estado: "Finalizado", image: "https://picsum.photos/150/100?random=3" },
];

function Contratados() {
    return (
        <div className="container my-3">
            <div className="row">
                {products.map((product) => (
                    <div key={product.id} className="col-12 mb-3">
                        <div className="card d-flex flex-row align-items-center p-3">
                            <img
                                src={product.image}
                                className="rounded me-3"
                                alt={`Imagen de ${product.title}`}
                                style={{ width: "150px", height: "100px", objectFit: "cover" }}
                            />
                            <div>
                                <h5 className="mb-1">{product.title}</h5>
                                <p className="mb-0 text-muted">{product.description}</p>
                                <p className="mb-0 text-muted">{product.fecha}</p>
                                <p className="mb-0 text-muted">{product.estado}</p>
                            </div>

                            <button disabled={product.estado === "En Espera"} className="btn btn-primary ms-auto">
                                Clasificar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Contratados;

