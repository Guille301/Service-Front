const Contratacion = () => {
    return (
        <div className="contratacion-posicion">
            <div className="contratacion-tamaño">
                <div className="contratacion-detalles">
                    <h3>Limpieza de cucharas</h3>
                    <div>
                        <img
                            src="https://picsum.photos/300/200?random=3"
                        />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, molestias.</p>
                    </div>
                </div>
                <div className="contratacion-valores">
                    <h3>Elegir Dia</h3>
                    <label for="datetime">Selecciona fecha y hora:</label>
                    <input type="datetime-local" id="datetime" name="datetime" />
                    <label for="lugar">Lugar</label>
                    <input type="text" id="lugar" name="lugar" />
                    <label for="datos">Datos</label>
                    <input type="text" id="datos" name="datos" />
                    <button className="btn btn-primary">
                        Contratar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Contratacion;
