const Notificacion = () => {
    return (
        <div className="notificacion-posicion">
            <div className="notificacion-tamaño">
                <p>El cliente JUAN PEREZ quiere solicitar su servicio de COLOCADOR DE BOMBILLAS. </p>
                <p>Fecha y hora : Lunes 10 de marzo a las 8:00 P.M.</p>
                <p>Lugar : Av.italia 1400</p>
                <p>Datos adicionales : Vivo en un apartamento , numero 365</p>
                <p>¿Aceptar servicio?</p>
                <div>
                    <button className="btn btn-outline-primary respuesta">
                        Si
                    </button>
                    <button className="btn btn-primary respuesta">
                        No
                    </button>
                </div>
                <p>Contactar cliente</p>
                <button className="btn btn-primary">
                    Enviar mensaje a cliente
                </button>
            </div>
        </div>
    );
};

export default Notificacion;
