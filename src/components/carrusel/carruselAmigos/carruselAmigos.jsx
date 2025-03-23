import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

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

function CarruselAmigos() {
    return (
        <div style={styles.carouselContainer}>
            <div className="carrusel-social">
                <h2>Personas que quizas conozcas</h2>
                <Link to="/social">Conocer más...</Link>
            </div>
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
                        <button className="btn-agregar" type="submit">
                            Agregar
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-plus-lg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                            </svg>
                        </button>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default CarruselAmigos;
