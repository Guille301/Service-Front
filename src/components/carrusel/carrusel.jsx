import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

const styles = {
  carouselContainer: {
    width: '100%',
    maxWidth: '100vw',
    margin: '0 auto',
  },
  slideImage: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
    borderRadius: '8px',
  },
};

const Carrusel = () => {
  return (
    <div style={styles.carouselContainer}>
      <Swiper
        spaceBetween={40}
        slidesPerView={4}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Pagination, Autoplay]}
      >
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=1"
              alt="Slide 1"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=2"
              alt="Slide 2"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=3"
              alt="Slide 3"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=4"
              alt="Slide 4"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=5"
              alt="Slide 5"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
        <SwiperSlide>
          <Link to="/servicio">
            <img
              src="https://picsum.photos/300/200?random=6"
              alt="Slide 6"
              style={styles.slideImage}
            />
          </Link>
          </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Carrusel;