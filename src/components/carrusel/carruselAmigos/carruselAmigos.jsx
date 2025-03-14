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
        width: '250px',
        height: '250px',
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
                        <div className="carrusel-social">
                            <h2>Personas que quizas conozcas</h2>
                            <Link to="/social/resultados">Conocer más...</Link>
                        </div>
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
        </div>
    );
}

export default CarruselAmigos;
