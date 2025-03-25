import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServiciosBelleza,fetchServiciosReparaciones,fetchServiciosMecanicos } from '../../../app/thunks/serviciosThunks';


const styles = {
  carouselContainer: {
    width: '100%',
    maxWidth: '50vw',
    margin: '0 auto',
  },
  slideImage: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  },
};

const Carrusel = () => {

  const dispatch = useDispatch();
  const { belleza,reparaciones,mecanico ,loading, error } = useSelector((state) => state.servicios);

  useEffect(() => {
    dispatch(fetchServiciosBelleza());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchServiciosReparaciones());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchServiciosMecanicos());
  }, [dispatch]);

  if (loading) return <div>Cargando servicios de belleza...</div>;
  if (error) return <div>Error: {error}</div>;

















  return (
    <div style={styles.carouselContainer}>




      
          <h2>Belleza</h2>

          <Swiper
            spaceBetween={0}
            slidesPerView={4}
            navigation
            autoplay={{ delay: 3000 }}
            loop={true}
            modules={[Navigation, Autoplay]}
          >
            {belleza.map((servicio, index) => (
                    <SwiperSlide key={servicio.nombre || index}>
                      <Link to="/dashboard/servicio">
                        {servicio.fotoServicio ? (
                          <img
                            src={`data:image/jpeg;base64,${servicio.fotoServicio}`}
                            alt={servicio.nombre}
                            style={styles.slideImage}
                          />
                        ) : (
                          <img
                            src={`https://picsum.photos/300/200?random=${index}`}
                            alt={servicio.nombre}
                            style={styles.slideImage}
                          />
                        )}
                        <h5>{servicio.nombre}</h5>
                        <p>{servicio.descripcion || 'Descripción no disponible'}</p>
                        <p>$ {servicio.precio}/h</p>
                      </Link>
                    </SwiperSlide>
                  ))}
            </Swiper>


            <h2>Reparaciones del hogar</h2>
      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >
        {reparaciones.map((servicio, index) => ( 
          <SwiperSlide key={servicio.nombre || index}>
            <Link to="/dashboard/servicio">
              {servicio.fotoServicio ? (
                <img
                  src={`data:image/jpeg;base64,${servicio.fotoServicio}`}
                  alt={servicio.nombre}
                  style={styles.slideImage}
                />
              ) : (
                <img
                  src={`https://picsum.photos/300/200?random=${index}`}
                  alt={servicio.nombre}
                  style={styles.slideImage}
                />
              )}
              <h5>{servicio.nombre}</h5>
              <p>{servicio.descripcion || 'Descripción no disponible'}</p>
              <p>$ {servicio.precio}/h</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>


      <h2>Mecanico</h2>
      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >
        {mecanico.map((servicio, index) => ( 
          <SwiperSlide key={servicio.nombre || index}>
            <Link to="/dashboard/servicio">
              {servicio.fotoServicio ? (
                <img
                  src={`data:image/jpeg;base64,${servicio.fotoServicio}`}
                  alt={servicio.nombre}
                  style={styles.slideImage}
                />
              ) : (
                <img
                  src={`https://picsum.photos/300/200?random=${index}`}
                  alt={servicio.nombre}
                  style={styles.slideImage}
                />
              )}
              <h5>{servicio.nombre}</h5>
              <p>{servicio.descripcion || 'Descripción no disponible'}</p>
              <p>$ {servicio.precio}/h</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>











   






















    </div>
  );
};

export default Carrusel;