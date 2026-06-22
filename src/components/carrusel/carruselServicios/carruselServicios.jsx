import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

import { useEffect, useState } from 'react';
import { filtroServicios } from '../../../Service/ServiciosApi';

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

const resolveImagen = (fotoServicio, index) => {
  if (!fotoServicio) return `https://picsum.photos/300/200?random=${index}`;
  return fotoServicio.startsWith('http') ? fotoServicio : `data:image/jpeg;base64,${fotoServicio}`;
};

// Junta los servicios por su categoria real (la que escribio el prestador al publicarlos)
// y devuelve los grupos ordenados alfabeticamente por nombre de categoria.
const agruparPorCategoria = (servicios) => {
  const grupos = new Map();
  for (const servicio of servicios) {
    const categoria = (servicio.categorias || 'Otros').trim() || 'Otros';
    if (!grupos.has(categoria)) grupos.set(categoria, []);
    grupos.get(categoria).push(servicio);
  }
  return [...grupos.entries()].sort(([a], [b]) => a.localeCompare(b));
};

const CarruselDeCategoria = ({ titulo, servicios }) => (
  <>
    <h2>{titulo}</h2>
    <Swiper
      spaceBetween={24}
      slidesPerView={4}
      navigation
      autoplay={{ delay: 3000 }}
      loop={servicios.length > 4}
      modules={[Navigation, Autoplay]}
    >
      {servicios.map((servicio, index) => (
        <SwiperSlide key={servicio.id}>
          <Link to={`/dashboard/servicio/${servicio.id}`}>
            <img
              src={resolveImagen(servicio.fotoServicio, index)}
              alt={servicio.nombre}
              style={styles.slideImage}
            />
            <h5>{servicio.nombre}</h5>
            <p>{servicio.descripcion || 'Descripción no disponible'}</p>
            <p>$ {servicio.precio}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  </>
);

const Carrusel = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    filtroServicios({})
      .then((servicios) => setCategorias(agruparPorCategoria(servicios)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando servicios...</div>;
  if (error) return <div>Error: {error}</div>;
  if (categorias.length === 0) return <div>Todavía no hay servicios publicados.</div>;

  return (
    <div style={styles.carouselContainer}>
      {categorias.map(([categoria, servicios]) => (
        <CarruselDeCategoria key={categoria} titulo={categoria} servicios={servicios} />
      ))}
    </div>
  );
};

export default Carrusel;
