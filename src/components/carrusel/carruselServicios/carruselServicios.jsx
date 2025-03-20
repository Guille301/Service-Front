import React from 'react';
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
    objectFit: 'cover',
  },
};

const Carrusel = () => {
  return (
    <div style={styles.carouselContainer}>
      <h2>Recomendados</h2>
      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >


        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=1"
              alt="Slide 1"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=2"
              alt="Slide 2"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=3"
              alt="Slide 3"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=4"
              alt="Slide 4"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=5"
              alt="Slide 5"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=6"
              alt="Slide 6"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
      </Swiper>

      <h2>Belleza</h2>

      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=1"
              alt="Slide 1"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=2"
              alt="Slide 2"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=3"
              alt="Slide 3"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=4"
              alt="Slide 4"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=5"
              alt="Slide 5"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=6"
              alt="Slide 6"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
      </Swiper>

      <h2>Legales</h2>

      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=1"
              alt="Slide 1"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=2"
              alt="Slide 2"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=3"
              alt="Slide 3"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=4"
              alt="Slide 4"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=5"
              alt="Slide 5"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=6"
              alt="Slide 6"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
      </Swiper>

      <h2>Reparaciones</h2>

      <Swiper
        spaceBetween={0}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Autoplay]}
      >
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=1"
              alt="Slide 1"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=2"
              alt="Slide 2"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=3"
              alt="Slide 3"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=4"
              alt="Slide 4"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=5"
              alt="Slide 5"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link to="/dashboard/servicio">
            <img
              src="https://picsum.photos/300/200?random=6"
              alt="Slide 6"
              style={styles.slideImage}
            />
            <h5>Mecanico</h5>
            <p>Mecanico automotriz, trabajamos con todo tipo de vehiculo</p>
            <p>$ 399/h</p>
          </Link>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Carrusel;