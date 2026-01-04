import React from "react";
import * as motion from "framer-motion/client";
import cssd1 from "@/public/images/cssd1.jpg";
import Image from "next/image";

const CSSD = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.7, staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  // ⭐ ALL CARDS DATA HERE
  const cardData = [
    {
      title: "Sterilization Wrap :",
      desc: "Our sterilization wrap offers durable, high-quality protection and comes in various sizes and thicknesses to meet your needs.",
    },
    {
      title: "Sterilization Pouches:",
      desc: "Our sterilization pouches are durable, securely sealed, and available in various sizes.",
    },
    {
      title: "Sterilization Indicators :",
      desc: "Our sterilization indicators are accurate, easy to use, and available in paper, chemical, and biological formats.",
    },
    {
      title: "Reprocessing Products :",
      desc: "Our reprocessing products, including detergents, disinfectants, and lubricants, ensure quick and effective cleaning.",
    },
    {
      title: "Packaging and Labeling :",
      desc: "We offer packaging and labeling products, including labels, tape, and bags, to keep your instruments organized.",
    },
  ];

  return (
    <section className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-16">
      <motion.div
        className="flex flex-col lg:flex-row justify-center items-center gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={itemVariants}>
          <Image
            src={cssd1}
            alt="CSSD"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          />
        </motion.div>
        <motion.div
          className="flex flex-col gap-10 lg:max-w-[50%]"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="text-light-black border-l-4 border-primary pl-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold font-primary capitalize">
            Central Sterile Supply Department (CSSD)
          </h2>
          <p className="text-light-black text-lg font-normal font-primary leading-[27px]">
            The Central Sterile Supply Department (CSSD) ensures safe cleaning,
            reprocessing, storage, and distribution of sterile and non-sterile
            instruments to prevent cross-infections and optimize patient safety.
            Using quality chemical cleaners, CSSD enhances equipment integrity,
            instrument longevity, and safe handling. We provide reliable
            consumables to meet all your sterile processing needs.
          </p>
        </motion.div>
      </motion.div>
      {/* CARDS USING MAP FUNCTION */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 justify-center items-center gap-6 mt-12 "
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {cardData.map((card, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex flex-col gap-6 px-3 lg:px-6 py-10 h-full w-full bg-white shadow-lg transition-all duration-700 hover:bg-primary group border border-primary rounded-2xl hover:scale-105"
          >
            <h2 className="text-light-black transition-colors duration-700 group-hover:text-white text-[22px] font-semibold font-primary capitalize leading-[33px]">
              {card.title}
            </h2>

            <p className="text-light-black transition-colors duration-700 group-hover:text-white text-lg font-normal font-primary leading-[27px]">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CSSD;
