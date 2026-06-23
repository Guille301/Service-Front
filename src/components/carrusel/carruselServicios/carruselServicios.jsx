import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

import { useEffect, useState } from 'react';
import { filtroServicios } from '../../../Service/ServiciosApi';

const UMBRAL_CARRUSEL_PROPIO = 4;

const styles = {
  carouselContainer: {
    width: '100%',
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  slideImage: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  },
};

// Menos slides por vista en pantallas chicas, para que no queden apretadas.
const breakpointsServicios = {
  0: { slidesPerView: 1, spaceBetween: 16 },
  576: { slidesPerView: 2, spaceBetween: 16 },
  768: { slidesPerView: 3, spaceBetween: 20 },
  992: { slidesPerView: 4, spaceBetween: 24 },
};

const resolveImagen = (fotoServicio, index) => {
  if (!fotoServicio) return `https://picsum.photos/300/200?random=${index}`;
  return fotoServicio.startsWith('http') ? fotoServicio : `data:image/jpeg;base64,${fotoServicio}`;
};

// Junta los servicios por su categoria real (la que escribio el prestador al publicarlos).
const agruparPorCategoria = (servicios) => {
  const grupos = new Map();
  for (const servicio of servicios) {
    const categoria = (servicio.categorias || 'Otros').trim() || 'Otros';
    if (!grupos.has(categoria)) grupos.set(categoria, []);
    grupos.get(categoria).push(servicio);
  }
  return grupos;
};

// Separa las categorias que ya juntaron mas de UMBRAL_CARRUSEL_PROPIO servicios (esas
// se muestran en su propio carrusel) del resto, que van todas mezcladas en uno general.
const separarPorTamañoDeCategoria = (servicios) => {
  const grupos = agruparPorCategoria(servicios);
  const categoriasPropias = [];
  const serviciosGenerales = [];

  for (const [categoria, lista] of grupos) {
    if (lista.length > UMBRAL_CARRUSEL_PROPIO) {
      categoriasPropias.push([categoria, lista]);
    } else {
      serviciosGenerales.push(...lista);
    }
  }

  categoriasPropias.sort(([a], [b]) => a.localeCompare(b));
  return { serviciosGenerales, categoriasPropias };
};

const CarruselDeCategoria = ({ titulo, servicios }) => (
  <>
    <h2>{titulo}</h2>
    <Swiper
      breakpoints={breakpointsServicios}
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
            <span className="badge bg-secondary">{servicio.categorias}</span>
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
  const [serviciosGenerales, setServiciosGenerales] = useState([]);
  const [categoriasPropias, setCategoriasPropias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    filtroServicios({})
      .then((servicios) => {
        const { serviciosGenerales, categoriasPropias } = separarPorTamañoDeCategoria(servicios);
        setServiciosGenerales(serviciosGenerales);
        setCategoriasPropias(categoriasPropias);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando servicios...</div>;
  if (error) return <div>Error: {error}</div>;
  if (serviciosGenerales.length === 0 && categoriasPropias.length === 0) {
    return <div>Todavía no hay servicios publicados.</div>;
  }

  return (
    <div style={styles.carouselContainer}>
      {serviciosGenerales.length > 0 && (
        <CarruselDeCategoria titulo="Servicios" servicios={serviciosGenerales} />
      )}
      {categoriasPropias.map(([categoria, servicios]) => (
        <CarruselDeCategoria key={categoria} titulo={categoria} servicios={servicios} />
      ))}
    </div>
  );
};

export default Carrusel;
