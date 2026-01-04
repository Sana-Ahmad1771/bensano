"use client";
import Image from "next/image";
const letters = ["S", "a", "f", "e", "c", "a", "r", "e"];
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Map scroll progress to vertical movement for parallax
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      ref={containerRef}
      className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24"
    >
      <div className="bg-secondary grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start py-8 md:py-12 px-2 sm:px-4 md:px-6 lg:px-10 rounded-3xl">
        {/* LEFT CONTENT */}
        <div className="w-full">
          <h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary capitalize mb-5 sm:mb-7">
            About{" "}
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
            Medical Industries
          </h2>
          <p className="capitalize text-gray-800 tracking-wider text-base sm:text-lg mb-3 sm:mb-5">
            Safecare Medical Industries was conceived and established in the
            year of 2016 by Bin Ali Group. The goal is to give a different
            dimension to the medical industries across the Middle East.
          </p>
          <p className="mb-3 sm:mb-4 text-gray-600 text-sm sm:text-base">
            With a production area of 6000 square meters, we manufacture our
            products in a controlled environment called clean room of class
            10000 (ISO 7) and 100000 (ISO 8). Patient-centric care is important
            for health and quick recovery. Bensan and Denfiz products are
            designed to break the chain of nosocomial infections, accelerate
            recovery and provide premium care for healthcare staff and patients
            while protecting sensitive equipment. Our complete range of
            infection control products fits all patient ecosystems including
            hospitals, dentists, nursing homes, home care and domestic use. All
            Bensan and Denfiz listed products are developed and manufactured in
            our state-of-the-art facility in Abu Dhabi and are marketed globally
            through our subsidiaries and distribution partners.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full relative h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] xl:h-[500px]">
          {/* MAIN VIDEO CONTAINER */}
          <div className="relative w-full h-full ">
            {/* VIDEO CARD */}
            <div className="absolute border border-primary inset-0 w-[70%] lg:w-[75%] ml-auto bg-white rounded-2xl sm:rounded-4xl shadow-xl overflow-hidden">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/videos/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* TOP SMALL IMAGE */}
            <motion.div
              className="absolute border border-primary top-0 left-3 lg:top-4 xl:top-6 lg:-left-8 xl:-left-5 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 rounded-2xl overflow-hidden shadow-lg z-10"
              style={{ y: y1 }}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/bensan-11.jpg"
                  alt="Safecare Medical Industries facility"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 112px, (max-width: 1280px) 128px, 144px"
                />
              </div>
            </motion.div>

            {/* BOTTOM LARGE IMAGE */}
            <motion.div
              className="absolute border border-primary bottom-0 left-0 lg:bottom-6 xl:bottom-8 lg:-left-12 xl:-left-5 md:w-[300px] md:h-[300px] lg:w-60 lg:h-60 w-30 h-40 sm:w-[300px] sm:h-[300px]  rounded-2xl overflow-hidden shadow-lg z-10"
              style={{ y: y2 }}
            >
              <div className="relative w-full h-full">
                <Image
                  src="/images/about2.jpg"
                  alt="Safecare Medical Industries products"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, (max-width: 1024px) 144px, (max-width: 1280px) 160px, 176px"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
