function PerfilPro() {
    return (
        <div className="contenedor-perfilpro">
            <div>
                <img src="https://homesolution.net/pe/uploads/avatar/min/36452.jpg" alt="" />
                <div>
                    <h2>Juan Perez</h2>
                    <h3>Profesion: Albañil</h3>
                    <h3>Zona: Sayago</h3>
                </div>
            </div>
            <h3>Sugerido por: Ana y Pedro</h3>
            <h3>4,4 Estrellas
                <span className="stars">★★★★</span>
            </h3>
            <h3>Datos : Soy albañil desde los 12 años , recibido de la MICA (mi casa), tengo 20 años de experiencia</h3>
            <h2>Imagenes y videos de trabajos: </h2>
            <img src="" alt="" /><img src="" alt="" /><img src="" alt="" /><img src="" alt="" />
            <h2>Servicios</h2>
            <img src="" alt="" /><img src="" alt="" /><img src="" alt="" />
            <h2>Comentarios</h2>
            <div className="comentarios">
                <p>Es carero</p>
                <span className="stars">★★★</span>
            </div>
            <div className="comentarios">
                <p>Es malisimo</p>
                <span className="stars">★</span>
            </div>
            <div className="comentarios">
                <p>Intento besar a mi abuela</p>
                <span className="stars">★★★★★</span>
            </div>


            <button className="btn btn-primary ms-auto">
                Clasificar
            </button>
        </div>
    )
}

export default PerfilPro;