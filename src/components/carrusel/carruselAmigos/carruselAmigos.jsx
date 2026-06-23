import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import { listarAmigosRecomendados } from "../../../Service/AmigoApi";
import { useAuth } from "../../../context/AuthContext";

const styles = {
    carouselContainer: {
        width: '100%',
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 1rem',
    },
};

// Menos slides por vista en pantallas chicas, para que no queden apretadas.
const breakpointsAmigos = {
    0: { slidesPerView: 2, spaceBetween: 8 },
    576: { slidesPerView: 3, spaceBetween: 10 },
    992: { slidesPerView: 4, spaceBetween: 10 },
};

function CarruselAmigos() {
    const { user } = useAuth();
    const [recomendados, setRecomendados] = useState([]);

    useEffect(() => {
        if (user?.tipoUsuario !== "cliente") return;
        listarAmigosRecomendados(user.id)
            .then(setRecomendados)
            .catch((err) => console.error("Error al listar amigos recomendados:", err.message));
    }, [user]);

    if (recomendados.length === 0) return null;

    return (
        <div style={styles.carouselContainer}>
            <div className="carrusel-social">
                <h2>Personas que quizas conozcas</h2>
                <Link to="/dashboard/social">Conocer más...</Link>
            </div>
            <Swiper
                breakpoints={breakpointsAmigos}
                navigation
                autoplay={{ delay: 3000 }}
                loop={recomendados.length > 4}
                modules={[Navigation, Autoplay]}
            >
                {recomendados.map(persona => (
                    <SwiperSlide className="contenedor-social" key={persona.amigoId}>
                        <Link to={`/dashboard/perfil/${persona.amigoId}`}>
                            <img
                                src={persona.fotoPerfil || "https://picsum.photos/150/100?random=" + persona.amigoId}
                                className="me-3 avatar-amigo"
                                alt={`Imagen de ${persona.nombre}`}
                            />
                            <div>
                                <h5 className="mb-1">{persona.nombre}</h5>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default CarruselAmigos;
