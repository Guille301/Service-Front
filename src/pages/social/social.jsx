import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import amigos from '../../assets/amigos.png'

const styles = {
    carouselContainer: {
        width: '100%',
        maxWidth: '50vw',
        margin: '0 auto',
    },
    slideImage: {
        width: '100%',
        height: 'auto',
        aspectRatio: '1 / 1',
        objectFit: 'cover',
        borderRadius: '50%',
    },
};

const social = [
    { id: 1, name: "Juan Pérez", image: "https://picsum.photos/150/100?random=11" },
    { id: 2, name: "María López", image: "https://picsum.photos/150/100?random=12" },
    { id: 3, name: "Carlos Gómez", image: "https://picsum.photos/150/100?random=13" },
    { id: 4, name: "Ana Martínez", image: "https://picsum.photos/150/100?random=14" },
    { id: 5, name: "Luis Fernández", image: "https://picsum.photos/150/100?random=15" },
    { id: 6, name: "Sofía Ramírez", image: "https://picsum.photos/150/100?random=16" },
    { id: 7, name: "Diego Torres", image: "https://picsum.photos/150/100?random=17" },
    { id: 8, name: "Valentina Ríos", image: "https://picsum.photos/150/100?random=18" },
    { id: 9, name: "Martín Castro", image: "https://picsum.photos/150/100?random=19" },
    { id: 10, name: "Camila Herrera", image: "https://picsum.photos/150/100?random=20" },
];

const recomendados = [
    { id: 1, name: "Tito Pérez", image: "https://picsum.photos/150/100?random=1" },
    { id: 2, name: "Pepe López", image: "https://picsum.photos/150/100?random=2" },
    { id: 3, name: "Carla Gómez", image: "https://picsum.photos/150/100?random=3" },
    { id: 4, name: "Josema Martínez", image: "https://picsum.photos/150/100?random=4" },
    { id: 5, name: "Mica Fernández", image: "https://picsum.photos/150/100?random=5" },
    { id: 6, name: "Juansito Ramírez", image: "https://picsum.photos/150/100?random=6" },
    { id: 7, name: "Lala Torres", image: "https://picsum.photos/150/100?random=7" },
    { id: 8, name: "Valen Ríos", image: "https://picsum.photos/150/100?random=8" },
    { id: 9, name: "Martu Castro", image: "https://picsum.photos/150/100?random=9" },
    { id: 10, name: "Lorenzo Herrera", image: "https://picsum.photos/150/100?random=10" },
];

function Social() {
    return (
        <div className="social">
            <form className="d-flex" role="search">
                <input className="barra-social" type="search" placeholder="Busca a un amigo" aria-label="Search" />
                <Link to="/social/resultados"><button className="btn-social" type="submit"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                                </svg></button></Link>
            </form>
            <h2 className="h2-tus-amigos">Tus amigos</h2>
            <Swiper
                spaceBetween={10}
                slidesPerView={4}
                navigation
                autoplay={{ delay: 3000 }}
                loop={true}
                modules={[Navigation, Autoplay]}
            >
                {social.map(person => (
                    <SwiperSlide className="contenedor-social" key={person.id}>
                        <Link to="/perfil">
                            <img
                                src={person.image}
                                className="me-3"
                                alt={`Imagen de ${person.name}`}
                                style={styles.slideImage}
                            />
                            <div>
                                <h5 className="mb-1">{person.name}</h5>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <h2 className="h2-tus-amigos">Amigos recomendados</h2>
            <Swiper
                spaceBetween={10}
                slidesPerView={4}
                navigation
                autoplay={{ delay: 3000 }}
                loop={true}
                modules={[Navigation, Autoplay]}
            >
                {recomendados.map(person => (
                    <SwiperSlide className="contenedor-social" key={person.id}>
                        <Link to="/perfil">
                            <img
                                src={person.image}
                                className="me-3"
                                alt={`Imagen de ${person.name}`}
                                style={styles.slideImage}
                            />
                            <div>
                                <h5 className="mb-1">{person.name}</h5>
                            </div>
                        </Link>
                        <button className="btn-agregar" type="submit">
                            Agregar
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-plus-lg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                            </svg>
                        </button>
                    </SwiperSlide>
                ))}
            </Swiper>
            <img src={amigos} alt="¿Por que buscar amigos?" />
        </div>
    );
}

export default Social;
