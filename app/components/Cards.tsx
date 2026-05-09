"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function cardFunction() {
  return (
    <div className="px-4 pt-15 pb-15">
      <Swiper 
        modules={[Autoplay]}
        slidesPerView={1.1}
        spaceBetween={20}

      
        speed={4000}
        autoplay={{
          delay: 0,                
          disableOnInteraction: true, 
        }}

    
        centeredSlides={false}
        resistance={true}
        resistanceRatio={0}
        loop={true}

        breakpoints={{
          640: { slidesPerView: 1.3 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2.5 },
        }}
      >
        <SwiperSlide className="pb-4" >
          <div className="bg-[#8B1E2D] text-white p-6 rounded-xl cards border-t-4 border-[#015A9C]">
            <h2 className="text-2xl font-bold mb-4">ABOVE ALL PERSONNEL</h2>
            <p>
              Has earned and maintained an outstanding reputation for honesty
              and being a quality provider in St. Louis and Missouri.
            </p>
          </div>
        </SwiperSlide>

      <SwiperSlide className="pb-4" >
          <div className="bg-white text-[#8B1E2D] p-6 rounded-xl cards border-t-4 border-[#015A9C]">
            <h2 className="text-2xl font-bold mb-4">ABOVE ALL PERSONNEL</h2>
            <p>
              100% female‑owned, locally operated since 1995 with 70+ years of
              combined staffing experience.
            </p>
          </div>
        </SwiperSlide>

        <SwiperSlide className="pb-4" >
          <div className="bg-[#8B1E2D] text-white p-6 rounded-xl cards border-t-4 border-[#015A9C]">
            <h2 className="text-2xl font-bold mb-4">ABOVE ALL PERSONNEL</h2>
            <p>
              We tailor our services to each client’s unique needs with unmatched
              flexibility.
            </p>
          </div>
        </SwiperSlide>

       <SwiperSlide className="pb-4" >
          <div className="bg-white text-[#8B1E2D] p-6 rounded-xl cards border-t-4 border-[#015A9C]  ">
            <h2 className="text-2xl font-bold mb-4">ABOVE ALL PERSONNEL</h2>
            <p>
              Centrally located at 2228 S. Big Bend Blvd. for easy access across
              St. Louis and Illinois.
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
