import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link, useNavigate } from 'react-router-dom';
import amigos from '../../assets/amigos.png'
import { listarAmigosPropios, listarAmigosRecomendados, agregarAmigo } from "../../Service/AmigoApi";
import { useAuth } from "../../context/AuthContext";

const styles = {
    slideImage: {
        width: '250px',
        height: '250px',
        objectFit: 'cover',
        borderRadius: '50%',
    },
};

function Social() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [criterio, setCriterio] = useState("");
    const [propios, setPropios] = useState([]);
    const [recomendados, setRecomendados] = useState([]);
    const [error, setError] = useState(null);

    const cargar = () => {
        if (user?.tipoUsuario !== "cliente") return;
        listarAmigosPropios(user.id).then(setPropios).catch((err) => setError(err.message));
        listarAmigosRecomendados(user.id).then(setRecomendados).catch((err) => setError(err.message));
    };

    useEffect(() => {
        cargar();
    }, [user]);

    const handleBuscar = (e) => {
        e.preventDefault();
        navigate(`/dashboard/social/resultados?criterio=${encodeURIComponent(criterio)}`);
    };

    const handleAgregar = async (amigoId) => {
        try {
            await agregarAmigo(user.id, amigoId);
            cargar();
        } catch (err) {
            setError(err.message);
        }
    };

    if (user?.tipoUsuario !== "cliente") {
        return <p>Esta pantalla es para clientes. Iniciá sesión con tu cuenta de cliente para ver y agregar amigos.</p>;
    }

    return (
        <div className="social">
            <form className="d-flex" role="search" onSubmit={handleBuscar}>
                <input
                    className="form-control me-2"
                    type="search"
                    placeholder="Busca a un amigo"
                    aria-label="Search"
                    value={criterio}
                    onChange={(e) => setCriterio(e.target.value)}
                />
                <button className="btn btn-outline-success" type="submit">Buscar</button>
            </form>
            {error && <p className="text-danger">{error}</p>}

            <h2 className="h2-tus-amigos">Tus amigos</h2>
            {propios.length === 0 ? (
                <p>Todavía no tenés amigos agregados.</p>
            ) : (
                <Swiper spaceBetween={10} slidesPerView={4} navigation autoplay={{ delay: 3000 }} loop={propios.length > 4} modules={[Navigation, Autoplay]}>
                    {propios.map(persona => (
                        <SwiperSlide className="contenedor-social" key={persona.id}>
                            <Link to={`/dashboard/perfil/${persona.amigoId}`}>
                                <img
                                    src={persona.fotoPerfil || `https://picsum.photos/150/100?random=${persona.amigoId}`}
                                    className="me-3"
                                    alt={`Imagen de ${persona.nombre}`}
                                    style={styles.slideImage}
                                />
                                <div>
                                    <h5 className="mb-1">{persona.nombre}</h5>
                                </div>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}

            <h2 className="h2-tus-amigos">Amigos recomendados</h2>
            {recomendados.length === 0 ? (
                <p>No hay recomendaciones por ahora.</p>
            ) : (
                <Swiper spaceBetween={10} slidesPerView={4} navigation autoplay={{ delay: 3000 }} loop={recomendados.length > 4} modules={[Navigation, Autoplay]}>
                    {recomendados.map(persona => (
                        <SwiperSlide className="contenedor-social" key={persona.amigoId}>
                            <Link to={`/dashboard/perfil/${persona.amigoId}`}>
                                <img
                                    src={persona.fotoPerfil || `https://picsum.photos/150/100?random=${persona.amigoId}`}
                                    className="me-3"
                                    alt={`Imagen de ${persona.nombre}`}
                                    style={styles.slideImage}
                                />
                                <div>
                                    <h5 className="mb-1">{persona.nombre}</h5>
                                </div>
                            </Link>
                            <button className="btn btn-outline-primary btn-agregar" type="button" onClick={() => handleAgregar(persona.amigoId)}>Agregar</button>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
            <img src={amigos} alt="¿Por que buscar amigos?" />
        </div>
    );
}

export default Social;
