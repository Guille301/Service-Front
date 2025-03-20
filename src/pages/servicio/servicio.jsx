import { Link } from "react-router-dom";

function Servicio() {
    return (
        <div className="contenedor-servicio">
            <div className="posicion-servicio">
                <div className="posicion-titulo">
                    <img
                        src="https://picsum.photos/300/200?random=3"
                    />
                    <div className="titulo-servicio">
                        <h2>Cambio de focos a domicilio</h2>
                        <h4>Lo recomienda: Susanita, Gimenita</h4>
                        <p><span className="stars">★★★★</span>(20)</p>
                        <Link to="/dashboard/perfilpro"><h3>Juan Perez</h3></Link>
                    </div>
                </div>
                <div className="botones-servicio">
                    <button className="btn btn-primary">
                        <a href="#descripcion">
                            Descripción</a>
                    </button>
                    <button className="btn btn-primary">
                        <a href="#descripcion">
                            Fotos</a>
                    </button>
                    <button className="btn btn-primary">
                        <a href="#descripcion">
                            Servicios</a>
                    </button>
                    <button className="btn btn-primary">
                        <a href="#descripcion">
                            Opiniones</a>
                    </button>
                    <button className="btn btn-primary">
                        <a href="#descripcion">
                            Preguntas</a>
                    </button>
                </div>
                <h5 id="descripcion">Descripción</h5>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro reiciendis quisquam incidunt expedita non doloremque magnam eos quia in itaque saepe temporibus aliquam deleniti veritatis, quaerat repellat laborum eaque eum laboriosam facilis similique aperiam architecto. Molestias ex nostrum cumque ad maiores eum ducimus? Ea modi, repudiandae doloribus vero sed similique nisi omnis, sit iste exercitationem soluta quisquam accusamus quam expedita fugiat reiciendis corrupti sapiente perspiciatis provident et ratione. Ab quasi, nam autem maiores totam aliquam et repudiandae esse cumque amet, vero quis eveniet quas atque, earum provident iure ex ad a debitis laboriosam ut fugit mollitia! Enim nam temporibus nesciunt.</p>
                <div className="caracteristicas">
                    <div className="caracteristicas-a">
                        <h5>Caracteristicas</h5>
                        <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt" viewBox="0 0 16 16">
                            <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
                            <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                        </svg> Montevideo, Uruguay</p>
                        <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock" viewBox="0 0 16 16">
                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                        </svg> Puntual</p>
                        <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cash-coin" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M11 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8m5-4a5 5 0 1 1-10 0 5 5 0 0 1 10 0" />
                            <path d="M9.438 11.944c.047.596.518 1.06 1.363 1.116v.44h.375v-.443c.875-.061 1.386-.529 1.386-1.207 0-.618-.39-.936-1.09-1.1l-.296-.07v-1.2c.376.043.614.248.671.532h.658c-.047-.575-.54-1.024-1.329-1.073V8.5h-.375v.45c-.747.073-1.255.522-1.255 1.158 0 .562.378.92 1.007 1.066l.248.061v1.272c-.384-.058-.639-.27-.696-.563h-.668zm1.36-1.354c-.369-.085-.569-.26-.569-.522 0-.294.216-.514.572-.578v1.1zm.432.746c.449.104.655.272.655.569 0 .339-.257.571-.709.614v-1.195z" />
                            <path d="M1 0a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h4.083q.088-.517.258-1H3a2 2 0 0 0-2-2V3a2 2 0 0 0 2-2h10a2 2 0 0 0 2 2v3.528c.38.34.717.728 1 1.154V1a1 1 0 0 0-1-1z" />
                            <path d="M9.998 5.083 10 5a2 2 0 1 0-3.132 1.65 6 6 0 0 1 3.13-1.567" />
                        </svg> Barato</p>
                        <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-patch-check" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M10.354 6.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7 8.793l2.646-2.647a.5.5 0 0 1 .708 0" />
                            <path d="m10.273 2.513-.921-.944.715-.698.622.637.89-.011a2.89 2.89 0 0 1 2.924 2.924l-.01.89.636.622a2.89 2.89 0 0 1 0 4.134l-.637.622.011.89a2.89 2.89 0 0 1-2.924 2.924l-.89-.01-.622.636a2.89 2.89 0 0 1-4.134 0l-.622-.637-.89.011a2.89 2.89 0 0 1-2.924-2.924l.01-.89-.636-.622a2.89 2.89 0 0 1 0-4.134l.637-.622-.011-.89a2.89 2.89 0 0 1 2.924-2.924l.89.01.622-.636a2.89 2.89 0 0 1 4.134 0l-.715.698a1.89 1.89 0 0 0-2.704 0l-.92.944-1.32-.016a1.89 1.89 0 0 0-1.911 1.912l.016 1.318-.944.921a1.89 1.89 0 0 0 0 2.704l.944.92-.016 1.32a1.89 1.89 0 0 0 1.912 1.911l1.318-.016.921.944a1.89 1.89 0 0 0 2.704 0l.92-.944 1.32.016a1.89 1.89 0 0 0 1.911-1.912l-.016-1.318.944-.921a1.89 1.89 0 0 0 0-2.704l-.944-.92.016-1.32a1.89 1.89 0 0 0-1.912-1.911z" />
                        </svg> +100 trabajos</p>
                        <p></p>
                    </div>
                    <div className="caracteristicas-b">
                        <h5>Horarios</h5>
                        <p>Lun a Mar de 12 a 16hs</p>
                        <h5>Metodos de pago</h5>
                        <p>Efectivo o beso</p>
                        <h5>Redes Sociales</h5>
                        <p>Facebook</p>
                    </div>
                </div>
                <div className="botones-servicio trato">
                    <Link to="/dashboard/contratacion">
                        <button className="btn btn-primary">
                            Contratar
                        </button>
                    </Link>
                    <button className="btn btn-primary">
                        Preguntar
                    </button>
                </div>
                <h5>Comentarios</h5>
                <textarea type="text" name="" id="" />
                <div className="comentarios">
                    <p>Me robo todos los focos de la casa</p>
                    <span className="stars">★</span>
                </div>
                <div className="comentarios">
                    <p>Me robo el perro</p>
                    <span className="stars">★</span>
                </div>
                <div className="comentarios">
                    <p>Intento besar a mi abuela</p>
                    <span className="stars">★★★★★</span>
                </div>
            </div>
        </div>
    )
}

export default Servicio;