function PerfilPro() {
    return (
        <div className="contenedor-perfilpro">
            <section className="encabezado-perfilpro">
                <figure>
                    <img className="img-perfilpro" src="https://homesolution.net/pe/uploads/avatar/min/36452.jpg" alt="Foto de perfil de Juan Perez" />
                    <figcaption>
                        <h2>Juan Perez</h2>
                        <h3>Profesión: Albañil</h3>
                        <h3>Zona: Sayago</h3>
                        <h3>Sugerido por: Ana y Pedro</h3>
                        <h3>
                            4,4 Estrellas
                            <span className="stars" aria-label="4.4 estrellas">★★★★</span>
                        </h3>
                        <h3>Descripción:</h3>
                        <p>Soy albañil desde los 12 años, recibido de la MICA (mi casa), tengo 20 años de experiencia.</p>
                    </figcaption>
                </figure>
            </section>

            <hr />

            <section>
                <h2>Imágenes y videos de trabajos:</h2>
                <div>
                    <img src="https://picsum.photos/300/200?random=1" alt="Trabajo 1" />
                    <img src="https://picsum.photos/300/200?random=2" alt="Trabajo 2" />
                    <img src="https://picsum.photos/300/200?random=3" alt="Trabajo 3" />
                    <img src="https://picsum.photos/300/200?random=4" alt="Trabajo 4" />
                </div>
            </section>

            <section>
                <h2>Servicios</h2>
                <div>
                    <img src="https://picsum.photos/300/200?random=5" alt="Servicio 1" />
                    <img src="https://picsum.photos/300/200?random=6" alt="Servicio 2" />
                    <img src="https://picsum.photos/300/200?random=7" alt="Servicio 3" />
                </div>
            </section>

            <section>
                <h2>Comentarios</h2>
                <ul className="comentarios">
                    <li>
                        <p>Es carero</p>
                        <span className="stars" aria-label="3 estrellas">★★★</span>
                    </li>
                    <li>
                        <p>Es malísimo</p>
                        <span className="stars" aria-label="1 estrella">★</span>
                    </li>
                    <li>
                        <p>Intentó besar a mi abuela</p>
                        <span className="stars" aria-label="5 estrellas">★★★★★</span>
                    </li>
                </ul>
            </section>

            <button className="btn btn-clasificar-perfil ms-auto" aria-label="Clasificar perfil">
                Clasificar
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star" viewBox="0 0 16 16">
                    <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />
                </svg>
            </button>
        </div>
    );
}

export default PerfilPro;
