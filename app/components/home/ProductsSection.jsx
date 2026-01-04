"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

const data = [
  {
    title: "Surgical Site Preparation",
    desc: "High-performance products designed to reduce infection risks in surgical environments.",
    img: "/images/doc-1.jpg",
  },
  {
    title: "Dental Care",
    desc: "Advanced cleaning solutions for dental tools and hygiene maintenance.",
    img: "/images/doc-3.jpg",
  },
  {
    title: "Wound Care",
    desc: "Solution for the cleaning and disinfection of non-intact skin (cuts, burns, etc).",
    img: "/images/doc-2.jpg",
  },
  {
    title: "Skin & Hands",
    desc: "Premium-grade disinfectants ensuring maximum protection for healthcare personnel.",
    img: "/images/doc-4.jpg",
  },
  {
    title: "Instrument Care",
    desc: "Reliable solutions for instrument cleaning, lubrication and maintenance.",
    img: "/images/about1.jpg",
  },
];

const letters = ["P", "r", "o", "d", "u", "c", "t", "s"];

export default function ProductsSection() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Smooth animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const mobileCardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const desktopCardVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: index % 2 === 0 ? -50 : 50,
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      },
    }),
  };

  return (
    <motion.section
      className="bg-primary py-20 mt-20 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24">
        {/* HEADER */}
        <motion.div
          className="flex md:flex-row flex-col justify-between items-start sm:items-center gap-6 mb-12"
          variants={headerVariants}
        >
          <h2 className="text-white text-4xl lg:text-5xl font-semibold font-primary capitalize">
            Our{" "}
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
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 12,
                        },
                      },
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.div>
            </strong>{" "}
            Categories
          </h2>

          <motion.div
            className="flex gap-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href={"/product"}>
              <motion.button
                aria-label="view all products of Bensano"
                className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-primary rounded-md font-bold bg-secondary hover:bg-white transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All Products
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

        {/* CARDS CONTAINER */}
        <div className="mt-12">
          {/* Mobile Layout */}
          {isMobile && (
            <motion.div
              className="space-y-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >
              {data.map((item, index) => (
                <motion.div
                  key={index}
                  variants={mobileCardVariants}
                  className="rounded-3xl overflow-hidden bg-white shadow-lg"
                >
                  {/* IMAGE CONTAINER */}
                  <div className="bg-primary w-[120px] h-[120px] rounded-br-[100px] overflow-hidden relative">
                    <div className="absolute bg-primary w-[125px] h-[125px] rounded-br-[100px] "></div>
                    <div className="relative w-full h-full">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className="object-cover rounded-br-[100px]"
                      />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-light-black mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-base mb-6">
                      {item.desc}
                    </p>
                    <motion.button
                      className="w-fit px-4 lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-secondary hover:text-primary transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Where to Buy
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Desktop Layout - Fixed smooth animations */}
          {!isMobile && (
            <div className="relative">
              <motion.div
                className="flex gap-2 sm:gap-2 xl:gap-5 h-[450px]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                {data.map((item, index) => (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={desktopCardVariants}
                    onMouseEnter={() => setActive(index)}
                    className={`
                      relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out
                      ${active === index ? "w-[60%]" : "w-[15%]"}
                    `}
                  >
                    {/* Background Image - No conflicting animations */}
                    <div className="absolute inset-0">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out"
                        style={{
                          transform:
                            active === index ? "scale(1.1)" : "scale(1)",
                        }}
                      />
                    </div>

                    {/* Side Title for inactive cards */}
                    {active !== index && (
                      <motion.div
                        className="absolute -bottom-7 left-15 backdrop-blur-[20px] `bg-[linear-gradient(116deg,_#efefef59_10.92%,_#ffffff14_96.4%)]`
                         font-bold text-lg rounded-xl tracking-wide border border-white/50 text-white origin-top-left translate-x-[-46px] min-w-[260px] h-[46px] py-1 px-3"
                        initial={{ opacity: 0, rotate: -95 }}
                        whileInView={{
                          opacity: 1,
                          rotate: -90,
                          transition: {
                            delay: 0.5 + index * 0.1,
                            duration: 0.4,
                          },
                        }}
                      >
                        {item.title}
                      </motion.div>
                    )}

                    {/* Expanded Content - Smooth coordinated reveal */}
                    {active === index && (
                      <motion.div
                        className="absolute inset-0 bg-white/95 rounded-3xl flex flex-col"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* IMAGE BOX */}
                        <motion.div
                          className="relative w-[205px] h-[205px]"
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: -0, opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.6 }}
                        >
                          <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            className="object-cover rounded-br-[90px]"
                          />
                        </motion.div>

                        {/* Content with staggered animation */}
                        <div className="flex-1 p-8">
                          <motion.p
                            className="text-grey text-lg font-semibold font-primary capitalize mb-2"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                          >
                            Bensan
                          </motion.p>

                          <motion.h3
                            className="text-3xl font-bold mb-4 text-light-black"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.3 }}
                          >
                            {item.title}
                          </motion.h3>

                          <motion.p
                            className="text-gray-700 mb-6 leading-relaxed text-base"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.3 }}
                          >
                            {item.desc}
                          </motion.p>

                          <motion.div
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.3 }}
                          >
                            <Link href={"/where"}>
                              <motion.button
                                className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-secondary hover:text-primary transition-colors duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Where to Buy
                              </motion.button>
                            </Link>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </motion.div>

              {/* Hover Info Button - Positioned relative to cards container */}
              <motion.div
                className="absolute -bottom-20 right-4 flex items-center gap-1 border border-white/50 text-white backdrop-blur-[20px] bg-[linear-gradient(116deg,_#efefef59_10.92%,_#ffffff14_96.4%)] px-4 py-2 text-sm rounded-t-md z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <p className="text-[16px]">Hover over cards for more info</p>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
