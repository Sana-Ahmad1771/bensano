"use client";
import Image from "next/image";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { useRef } from "react";
import * as motion from "framer-motion/client";
const letters = ["C", "u", "s", "t", "o", "m", "e", "r", "'", "s"];

export default function Testimonials() {
  const swiperRef = useRef(null);
  const testimonials = [
    {
      img: "/images/Customer1.jpg",
      name: "Eleea ",
      role: "CEO of MarkMan Pvt. Ltd.",
      text: "Using Bensan's innovative products has greatly improved our infection control processes. Their ease of use and focus on safety ensures our team works efficiently and confidently.",
    },
    {
      img: "/images/Customer1.jpg",
      name: "Thomson",
      role: "CEO of LakMan Pvt. Ltd.",
      text: "Using Bensan's innovative products has greatly improved our infection control processes. Their ease of use and focus on safety ensures our team works efficiently and confidently.",
    },
    {
      img: "/images/Customer1.jpg",
      name: "Gordo",
      role: "Customer",
      text: "Using Bensan's innovative products has greatly improved our infection control processes. Their ease of use and focus on safety ensures our team works efficiently and confidently.",
    },
    {
      img: "/images/Customer1.jpg",
      name: "Reid E Butt",
      role: "Customer",
      text: "Using Bensan's innovative products has greatly improved our infection control processes. Their ease of use and focus on safety ensures our team works efficiently and confidently.",
    },
    {
      img: "/images/Customer1.jpg",
      name: "Watson ",
      role: "Customer",
      text: "Using Bensan's innovative products has greatly improved our infection control processes. Their ease of use and focus on safety ensures our team works efficiently and confidently.",
    },
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Shape Background - Fixed */}
      <div className="absolute inset-0 opacity-10 z-0">
        <Image
          src="/images/shapesbg.jpg"
          fill
          alt="shape Background"
          className="object-cover"
          priority
        />
      </div>

      <div className=" max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 text-center text-white relative z-10">
        <div className="">
          {/* heading */}
          <h2 className="text-white  text-4xl lg:text-5xl text-center font-semibold font-primary mb-5 capitalize ">
            What Our{" "}
            <strong className="tracking-wide">
              <motion.div
                className="relative inline-block"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.8 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.1,
                    },
                  },
                }}
              >
                {letters.map((letter, index) => (
                  <motion.span
                    key={index}
                    className="relative inline-block"
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 20,
                        scale: 0.8,
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 12,
                        },
                      },
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.div>
            </strong>{" "}
            Say?
          </h2>

          {/* Navigation Arrows Container */}
          <div className="relative">
            {/* Slider */}
            <Swiper
              ref={swiperRef}
              modules={[Autoplay, Navigation]}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              loop={true}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
              }}
              className="mt-14 pb-10"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index} className="rounded-2xl">
                  {/* Main Card */}
                  <div className="relative z-40 lg:px-6 py-6 px-3 bg-white rounded-2xl b shadow-lg overflow-hidden text-left h-full border border-gray-200">
                    {/* Quote Background */}
                    <Image
                      src="/images/quote.svg"
                      width={180}
                      height={180}
                      alt="Quote Background"
                      className="absolute bottom-0 right-0 opacity-10 z-10"
                    />

                    {/* User Info */}
                    <div className="relative z-40 flex items-center rounded-2xl justify-start gap-3 mb-4 bg-secondary w-full h-20 px-4 overflow-hidden border border-primary/30">
                      <Image
                        src={item.img}
                        width={55}
                        height={55}
                        alt={item.name}
                        className="rounded-full shrink-0"
                      />
                      <div className="flex flex-col justify-center">
                        <h4 className="text-light-black font-semibold leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-primary text-sm leading-tight">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    {/* Testimonial Text */}
                    <p className="relative z-40 text-gray-600 text-sm leading-6 mb-4">
                      {item.text}
                    </p>

                    {/* Stars */}
                    <div className="relative z-40 flex gap-1 text-yellow-500">
                      {Array(5)
                        .fill(0)
                        .map((_, i) => (
                          <FaStar key={i} size={14} />
                        ))}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Arrows */}
            <button className="custom-prev absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-50 bg-white/90 hover:bg-white text-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110">
              <FaChevronLeft size={20} />
            </button>

            <button className="custom-next absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-50 bg-white/90 hover:bg-white text-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110">
              <FaChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
