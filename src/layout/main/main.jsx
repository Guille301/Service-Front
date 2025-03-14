import Banner from "../../components/carrusel/carruselBanner/carruselBanner";
import Carrusel from "../../components/carrusel/carruselServicios/carruselServicios";
import CarruselAmigos from "../../components/carrusel/carruselAmigos/carruselAmigos";

function Main() {
    return (
        <main className="main">
            <Banner />
            <Carrusel />
            <CarruselAmigos />
        </main>
    );
}

export default Main;