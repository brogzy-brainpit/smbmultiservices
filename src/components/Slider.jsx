"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/effect-cards";

// import clsx from "clsx";

const Slider = () => {
  const images = [
    { src: "/images/man01.jpg", category:"architecture",alt: "Illustrations by my fav AarzooAly",bg:"#000",col:"#fff",},
    { src: "/images/man02.jpg", category:"construction",alt: "Illustrations by my fav AarzooAly",bg:"#eee",col:"#000", },
    { src: "/images/man04.jpg",category:"engineering", alt: "Illustrations by my fav AarzooAly",bg:"#000",col:"#fff", },
  
  ];

  return (
    <div className="flex h-svh w-full items-center justify-center overflow-hidden bg-[#7e4811]">
      <Carousel_003 className="" images={images} showPagination loop />
    </div>
  );
};

export { Slider };

const Carousel_003 = ({
  images,
  className,
  showPagination = false,
  showNavigation = true,
  loop = false,
  autoplay = true,
  spaceBetween = 0,
}) => {
  const css = `
  .Carousal_003 {
    width: 400px;
    height: 350px;
    padding-bottom: 50px !important;
  }
  
  .Carousal_003 .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 700px;
  }

  .swiper-pagination-bullet {
    background-color: #000 !important;
  }
`;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.5,
      }}
      className={"relative w-full px-5"}
    >
      <style jsx>{css}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <Swiper
        
          spaceBetween={spaceBetween}
          autoplay={
            autoplay
              ? {
                  delay: 1500,
                  disableOnInteraction: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          coverflowEffect={{
            rotate: 40,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={
            showNavigation
              ? {
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }
              : false
          }
          className="Carousal_003"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              
              <div className="h-full rounded-3xl" style={{backgroundColor:image.bg}}>
                  <div>
                    {image.alt}
                  </div>
                  <div>
                    <h2 className="font-custom text-heading2">

                  {image.category}
                    </h2>

                  </div>
              </div>
            </SwiperSlide>
          ))}

          {/* {showNavigation && (
            <div>
              <div className="swiper-button-next after:hidden">
                <ChevronRightIcon className="h-6 w-6 text-white" />
              </div>
              <div className="swiper-button-prev after:hidden">
                <ChevronLeftIcon className="h-6 w-6 text-white" />
              </div>
            </div>
          )} */}
        </Swiper>
      </motion.div>
    </motion.div>
  );
};

