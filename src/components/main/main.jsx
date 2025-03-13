import { Link } from "react-router-dom";
import Banner from "../carrusel/banner";
import Carrusel from "../carrusel/carrusel";
import CarruselSocial from "../carrusel/social";

function Main() {
    return (
        <main className="main">
            <Banner />
            <h2>Recomendados</h2>
            <Carrusel />
            <h2>Belleza</h2>
            <Carrusel />
            <h2>Legales</h2>
            <Carrusel />
            <h2>Reparaciones</h2>
            <Carrusel />
            <div className="carrusel-social">
                <h2>Personas que quizas conozcas</h2>
                <Link to="/social/resultados">Conocer más...</Link>
            </div>
            <CarruselSocial />
        </main>
    );
}

export default Main;