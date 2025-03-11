import Banner from "../carrusel/banner";
import Carrusel from "../carrusel/carrusel";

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
        </main>
    );
}

export default Main;