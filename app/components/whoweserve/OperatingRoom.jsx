"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import opr1 from "@/public/images/opr1.jpg";
import opr2 from "@/public/images/opr2.jpg";
import opr3 from "@/public/images/opr3.jpg";
import opr4 from "@/public/images/opr4.jpg";
const letters = ["S", "o", "l", "u", "t", "i", "o", "n", "s"];

export default function OperatingRoom() {
  const cards = [
    {
      image: opr1,
      title: "Surgical Drapes & Gowns",
      description:
        "Our OR consumables include drapes, gowns, covers, wraps, pouches, and cleaning solutions, ensuring contamination protection.",
    },
    {
      image: opr2,
      title: "Sterilization Wraps",
      description:
        "Maintaining hygiene and safety in the operating room is essential for successful surgical procedures and patient outcomes.",
    },
    {
      image: opr3,
      title: "Cleaning Solutions",
      description:
        "Additional services include instrument/equipment repair, custom packaging, and OR staff training programs.",
    },
    {
      image: opr4,
      title: "Protection Equipment",
      description:
        "We provide high-quality OR products with excellent service. Contact us for details or a custom quotation.",
    },
  ];

  // Animation variants for continuous animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: custom * 0.15,
      },
    }),
  };

  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center rounded-3xl bg-secondary px-3 sm:px-6 lg:px-10 py-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* LEFT CONTENT */}
          <div>
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1635] leading-tight mb-6">
                Operating Room <br />
                <strong className="tracking-wide">
                  <motion.div
                    className="relative inline-block"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5, margin: "-50px" }}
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
                        className="inline-block text-primary"
                        variants={{
                          hidden: { opacity: 0, y: 20, scale: 0.8 },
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
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </motion.div>
                </strong>{" "}
              </h2>

              <motion.p
                className="text-gray-600 mb-4 text-sm sm:text-base md:text-lg leading-relaxed"
                variants={itemVariants}
              >
                In the operating room, surgeons and nurses play a vital role in
                preventing infections. Safecare's Bensan disinfection line
                ensures top-quality reprocessing and complete infection control
                for safe surgical environments.
              </motion.p>

              <motion.p
                className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed"
                variants={itemVariants}
              >
                Our sterile consumables and protective barriers meet global
                safety standards to ensure the highest level of patient
                protection.
              </motion.p>
            </motion.div>
          </div>

          {/* RIGHT CARDS GRID */}
          <div className="relative z-30 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2, margin: "-50px" }}
                variants={cardVariants}
                className={`bg-primary shadow-md p-4 flex flex-col items-center text-center border border-gray-100 min-h-[220px] 
                ${index === 0 ? "rounded-tl-3xl" : ""} 
                ${index === 1 ? "rounded-tr-3xl" : ""} 
                ${index === 2 ? "rounded-bl-3xl" : ""} 
                ${index === 3 ? "rounded-br-3xl" : ""}`}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                  transition: { type: "spring", stiffness: 300, damping: 15 },
                }}
              >
                <motion.div className="w-16 h-16 bg-white rounded-full p-3 mb-4 flex items-center justify-center">
                  <Image
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain"
                  />
                </motion.div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {card.title}
                </h3>

                <p className="text-white/90 text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
