import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import banner1 from '../../../assets/banner1.png'
import banner2 from '../../../assets/banner2.png'
import banner3 from '../../../assets/banner3.png'

const styles = {
  carouselContainer: {
    width: '100%',
    maxWidth: '100vw',
    margin: '0',
  },
  slideImage: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  },
};

const Banner = () => {
  return (
    <div style={styles.carouselContainer}>
      <Swiper
        spaceBetween={40}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Pagination, Autoplay]}
      >
        <SwiperSlide>
            <img
              src={banner1}
              alt="Slide 1"
              style={styles.slideImage}
            />
          </SwiperSlide>
        <SwiperSlide>
            <img
              src={banner2}
              alt="Slide 2"
              style={styles.slideImage}
            />
          </SwiperSlide>
        <SwiperSlide>
            <img
              src={banner3}
              alt="Slide 3"
              style={styles.slideImage}
            />
          </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;