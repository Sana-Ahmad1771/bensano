"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function HeroSectionTwo() {
  const [isMounted, setIsMounted] = useState(false);
  const [isSwiperReady, setIsSwiperReady] = useState(false);
  const swiperRef = useRef(null);
  const productImages = [
    "/images/products.png",
    "/images/products2.png",
    "/images/wipe1.webp",
    "/images/wipe2.webp",
    "/images/wipe3.webp",
    "/images/wipe4.webp",
    "/images/wipe5.webp",
  ];

  const letters = ["I", "n", "f", "e", "c", "t", "i", "o", "n"];

  useEffect(() => {
    setIsMounted(true);

    // Start autoplay after container animation completes
    const timer = setTimeout(() => {
      if (swiperRef.current && swiperRef.current.autoplay) {
        swiperRef.current.autoplay.start();
        setIsSwiperReady(true);
      }
    }, 1500); // Adjust this delay to match your container animation timing

    return () => clearTimeout(timer);
  }, []);

  const handleSwiperInit = (swiper) => {
    swiperRef.current = swiper;

    // Immediately pause autoplay on initialization
    if (swiper.autoplay) {
      swiper.autoplay.stop();
    }
  };

  return (
    <section className="relative max-h-[1000px] max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 rounded-xl overflow-hidden">
      <div className="relative z-30 h-[590px] sm:h-[460px] lg:h-[700px] w-full rounded-2xl shadow border border-whiteborder overflow-hidden flex flex-col lg:flex-row items-center bg-secondary">
        {/* Logo (top-left) */}
        <div className="absolute top-4 right-4 z-20">
          <Image
            src="/images/logo.svg"
            width={120}
            height={60}
            alt="bensano Logo"
            className="object-contain"
            loading="lazy"
          />
        </div>
        {/* Background Video */}
        <video
          className="absolute inset-0 z-10 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        >
          <source src="/videos/video.mp4" type="video/mp4" />
        </video>

        {/* Base Layer */}
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.1,
          }}
          className="absolute inset-0 z-20 max-w-[670px] lg:max-w-[770px] lg:w-[62%] max-h-[340px] sm:max-h-[300px] lg:max-h-[610px] sm:h-[60%] lg:h-[540px] bg-secondary rounded-br-[100px] sm:rounded-br-[150px] lg:rounded-br-[290px] shadow-2xl"
        ></motion.div>

        {/* Top Layer - Accent */}
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.3,
          }}
          className="absolute inset-0 z-30 max-w-[660px] lg:max-w-[760px] lg:w-[61%] max-h-[330px] sm:max-h-[290px] lg:max-h-[600px] sm:h-[58%] lg:h-[529px] bg-linear-to-br from-primary to-primary/90 rounded-br-[100px] sm:rounded-br-[150px] lg:rounded-br-[290px] shadow-lg"
        ></motion.div>

        {/* CONTENT SECTION WITH TOP ENTRANCE */}
        <div className="relative z-40 w-full lg:w-[55%] h-full lg:px-10 px-3 top-10 lg:top-0 flex items-start ">
          <motion.div
            initial={{ opacity: 0, y: -80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.33, 1, 0.68, 1],
              delay: 0.6,
            }}
            className="w-full max-w-2xl space-y-2 lg:space-y-6 absolute lg:top-24"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-white text-3xl sm:text-4xl lg:text-6xl font-medium font-primary capitalize"
            >
              Revolutionizing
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
                      viewport={{ once: false, amount: 0.8 }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </strong>{" "}
              Control for a Safer Tomorrow<sup>*</sup>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="text-white/95 pr-2 sm:pr-4 text-[16px] text-lg leading-relaxed max-w-lg font-light"
            >
              Providing Trusted, High-Performance Products to Meet the Demands
              of Modern Healthcare.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="flex gap-3"
            >
              <Link href="/about">
                <motion.button
                  aria-label="Learn more about Bensano"
                  className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-primary rounded-md font-bold bg-secondary hover:bg-white transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </Link>
              <Link href={"/where"}>
                <motion.button
                  aria-label="Find where to buy Bensano products"
                  className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-primary rounded-md font-bold bg-secondary hover:bg-white transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Where to Buy
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* FLOATING PRODUCT SWIPER - BOTTOM ENTRANCE */}
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.9,
          }}
          whileHover={{
            y: -5,
            scale: 1.02,
            transition: { duration: 0.3 },
          }}
          className="absolute bottom-2 sm:bottom-4 lg:bottom-6 xl:bottom-10 right-2 sm:right-4 lg:right-6 xl:right-10 p-0 w-[120px] sm:w-40 md:w-[200px] lg:w-[260px] xl:w-[320px] h-[100px] sm:h-[130px] md:h-40 lg:h-[180px] xl:h-[200px] rounded-[20px] sm:rounded-3xl lg:rounded-[27px] border border-white/50 text-white backdrop-blur-[20px] bg-[linear-gradient(116deg,_#efefef59_10.92%,_#ffffff14_96.4%)] overflow-visible flex items-center z-40 transition-all duration-500"
        >
          {/* Products Badge - Floating half above */}
          <div className="absolute -top-4 sm:-top-5 lg:-top-7 left-[70%] transform -translate-x-1/2 z-50">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: 1.1,
                type: "spring",
                stiffness: 200,
              }}
              className="border border-white/40 text-primary px-2 py-1 text-sm rounded-md backdrop-blur-xl bg-white transition z-10 sm:px-4 sm:py-2 sm:text-sm font-bold shadow-lg whitespace-nowrap"
            >
              Products
            </motion.div>
          </div>

          {/* Only render Swiper after component is mounted */}
          {isMounted && (
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              loop={true}
              speed={900}
              autoplay={{
                delay: 1300,
                disableOnInteraction: false,
                waitForTransition: true,
                // Disable autoplay initially - it will be started manually
              }}
              onInit={handleSwiperInit}
              className="w-full h-full relative z-30"
            >
              {productImages.map((img, index) => (
                <SwiperSlide key={index} className="!bg-transparent">
                  <Image
                    src={img}
                    alt="product"
                    fill
                    className="h-full w-full object-contain object-center"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </motion.div>
      </div>
    </section>
  );
}
