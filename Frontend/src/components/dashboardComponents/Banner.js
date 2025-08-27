import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import useBannerData from 'hook/useBannerData';

const Banner = () => {
    const { banners, loadingBanner } = useBannerData();
 if (loadingBanner) {
    return (
      <div className="flex justify-center items-center text-[#429B39] p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
      </div>
    );
  }

  if (!banners || banners.length === 0) {
    return null;
  }
  return (
    
    <div className="relative md:max-w-8xl mx-auto px-4 sm:px-4 lg:px-8 pt-4 md:pb-4 pb-0">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          nextEl: '.custom-next',
          prevEl: '.custom-prev',
        }}
        loop={true}
        speed={800}
        spaceBetween={0}
        slidesPerView={1}
        className="w-full h-[150px] sm:h-[220px] md:h-[300px] lg:h-[400px] rounded-2xl shadow-xl"
      >
        {banners.map((slide) => (
          <SwiperSlide key={slide.banner_id}>
            <div className="relative w-full h-full">
              <img
                src= {`${process.env.REACT_APP_API_BASE_URL}/${slide.image_path}`}
                alt={slide.title}
                className="w-full h-full object-fit"
                draggable="false"
                loading="lazy"
              />
              {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-white text-xl sm:text-2xl font-medium">
                  {slide.title}
                </h3>
              </div> */}
            </div>
          </SwiperSlide>
        ))}

        <button
          className="custom-prev absolute left-4 top-1/2 z-10 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 shadow-lg"
          aria-label="Previous slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          className="custom-next absolute right-4 top-1/2 z-10 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 shadow-lg"
          aria-label="Next slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </Swiper>
    </div>
  );
};
export default Banner;
