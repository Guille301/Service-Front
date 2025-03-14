import { Link } from "react-router-dom";
import Banner from "../../components/carrusel/carruselBanner/carruselBanner";
import Carrusel from "../../components/carrusel/carruselServicios/carruselServicios";
import CarruselSocial from "../../components/carrusel/carruselAmigos/carruselAmigos";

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