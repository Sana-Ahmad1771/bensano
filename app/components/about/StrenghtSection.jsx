"use client";
import React from "react";
import { motion } from "framer-motion";

const letters = ["I", "n", "n", "o", "v", "a", "t", "i", "o", "n"];

export default function StrengthSection() {
  const stats = [
    {
      number: "2016",
      title: "Established since 2016",
      description: "Based in UAE",
    },
    {
      number: "50+",
      title: "Sold in 50+ countries",
      description: "Global presence",
    },
    {
      number: "300+",
      title: "300+ Employees",
      description: "Around the world",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const rotateVariants = {
    animate: {
      rotate: [0, -5, 0, 5, 0],
      transition: { duration: 10, ease: "easeInOut", repeat: Infinity },
    },
  };

  const rotateVariants2 = {
    animate: {
      rotate: [0, 3, 0, -3, 0],
      transition: { duration: 10, ease: "easeInOut", repeat: Infinity },
    },
  };

  return (
    <div className="bg-white w-full py-12 sm:py-16">
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
        <div className="flex flex-col items-center gap-10 pb-16">
          {/* HEADER */}
          <motion.div
            className="w-full flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-3 lg:gap-8 mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-light-black capitalize text-4xl lg:text-5xl font-semibold font-primary leading-tight"
              variants={itemVariants}
            >
              Our strength lies in <br className="lg:block hidden"/>
              <strong className="tracking-wide">
                <motion.span
                  className="inline-block text-primary"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.8 }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.07 },
                    },
                  }}
                >
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 15, scale: 0.9 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: {
                            type: "spring",
                            stiffness: 120,
                            damping: 10,
                          },
                        },
                      }}
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.span>
              </strong>{" "}
              and reliability
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg text-gray-700 font-primary leading-relaxed max-w-[550px] text-center lg:text-left"
              variants={itemVariants}
            >
              Bensano is committed to developing advanced infection control
              solutions that meet the highest standards of safety and efficacy
              for healthcare professionals worldwide.
            </motion.p>
          </motion.div>

          {/* RESPONSIVE GRID */}
          <motion.div
            className="
              grid 
              grid-cols-1 
              sm:grid-cols-2 
              md:grid-cols-3 
              gap-6 sm:gap-8 lg:gap-10 
              w-full max-w-7xl mx-auto
            "
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="
                  bg-light-black relative overflow-hidden
                  rounded-[30px]
                  aspect-square
                  w-full 
                  max-w-[320px] 
                  mx-auto
                  flex items-center justify-center
                "
                whileHover={{ y: -5, scale: 1.03 }}
                variants={itemVariants}
              >
                {/* ROTATING BG */}
                <motion.div
                  className={`
                    absolute inset-0 rounded-[30px]
                    ${index % 3 === 2 ? "bg-light-black" : "bg-primary"}
                  `}
                  variants={index % 3 === 2 ? rotateVariants2 : rotateVariants}
                  animate="animate"
                />

                {/* CONTENT */}
                <div className="relative z-10 text-center px-4">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-primary mb-3">
                    {stat.number}
                  </h3>
                  <h4 className="text-[16px] sm:text-[18px] font-semibold text-white font-primary mb-1">
                    {stat.title}
                  </h4>
                  <p className="text-white/80 text-sm sm:text-base">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
