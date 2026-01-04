import React from "react";
import * as motion from "framer-motion/client";
import gpaImg from "@/public/images/gpaImg.jpg";
import Image from "next/image";

const GPA = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.7,
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };
  return (
    <>
      <motion.div
        className="flex flex-col lg:flex-row-reverse justify-between items-center gap-12 max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={itemVariants}>
          <Image
            src={gpaImg}
            alt="Endoscopy"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          />
        </motion.div>
        <motion.div
          className="flex flex-col gap-10"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="text-light-black border-l-4 border-primary pl-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold font-primary capitalize">
            General Patient Areas
          </h2>
          <p className="w-full sm:max-w-[800px] text-light-black text-lg font-normal font-primary leading-[27px]">
            General patient areas are key points for nosocomial infection
            transmission. Bensan surface disinfectant provides a multi-tiered
            approach to break the transmission chain, addressing risks at their
            source, including floors, infrastructure, and medical instruments.{" "}
          </p>
        </motion.div>
      </motion.div>
    </>
  );
};

export default GPA;
