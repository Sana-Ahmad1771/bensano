"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const letters = ["H", "e", "a", "l", "t", "h", "c", "a", "r", "e"];

export default function SaferEnvironment() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Add animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.2 },
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Map scroll progress to vertical movement
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      ref={containerRef}
      className="w-full relative overflow-hidden py-10 lg:pt-40"
    >
      {/* MAIN WRAPPER */}
      <div className="relative max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-16 h-[750px] ">
        <div className="relative z-30 flex flex-col lg:flex-row items-center lg:items-start">
          {/* ABSOLUTE LEFT IMAGE WITH PARALLAX EFFECT */}
          <div className="hidden lg:block border border-primary absolute left-0 top-1/2 -translate-y-1/2 w-[55%] h-[750px] rounded-4xl overflow-hidden z-0">
            <motion.div
              className="relative w-full h-[130%] top-[-15%]"
              style={{ y }}
            >
              <Image
                src="/images/bensan-7.jpg"
                alt="about"
                fill
                className="object-cover"
              />
            </motion.div>
            {/* 30 Years Badge - Top left Corner */}
            <div className="absolute -top-4 -left-4 w-40 h-40 bg-primary rounded-2xl shadow-2xl p-6 flex flex-col items-center justify-center">
              <div className="text-center">
                <div className="text-white text-4xl font-bold">09</div>
                <div className="text-white text-lg font-semibold">Years Of</div>
                <div className="text-white text-lg font-semibold">
                  Experience
                </div>
              </div>
            </div>
            {/* FLOATING TEXT BOX AT BOTTOM OF IMAGE */}
            <div className="absolute bottom-0 left-0 border border-white/40 bg-primary text-white p-6 max-w-[50%] rounded-tr-4xl shadow-lg text-sm leading-relaxed">
              Headquartered in Abu Dhabi UAE, SafeCare is a domestic for-profit
              corporation providing quality medical and dental infection control
              and prevention products across the globe under the Bensan and
              Denfiz brands. Safecare operates subsidiaries across the UK, USA,
              Germany, and China.
            </div>
          </div>

          {/* RIGHT CONTENT BOX - Pushed to right */}
          <div className="relative z-30 bg-secondary text-light-black px-3 py-6 lg:py-9 lg:px-6 rounded-4xl w-full lg:w-[55%] shadow-xl lg:ml-auto">
            <div className="flex flex-col lg:gap-5">
              <h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary capitalize mb-7">
                Building Safer{" "}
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
                Environments Together
              </h2>

              {/* Cards Section */}
              <div className="flex flex-col lg:flex-row gap-5">
                {/* First Card */}
                <motion.div
                  variants={fadeInUp}
                  className="bg-primary p-6 rounded-3xl shadow-xl border border-white/20 flex-1"
                >
                  <h2 className="text-white text-3xl lg:text-4xl font-semibold font-primary capitalize mb-4">
                    Our mission
                  </h2>
                  <p className="mb-4 text-white/90">
                    is to transform our company into an admired,
                    customer-friendly, and innovative medical solutions
                    provider.
                  </p>
                </motion.div>

                {/* Second Card */}
                <motion.div
                  variants={fadeInUp}
                  className="bg-primary p-6 rounded-3xl shadow-xl border border-white/20 flex-1"
                >
                  <h2 className="text-white text-3xl lg:text-4xl font-semibold font-primary capitalize mb-4">
                    Safecare
                  </h2>
                  <p className="mb-4 text-white/90">
                    Medical Industries exists to improve the quality of human
                    life by providing affordable, reliable, and innovative
                    products.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
