"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import InnovationIcon from "@/public/images/Innovation.svg";
import EasyToUseIcon from "@/public/images/EasyToUseIcon.svg";
import SafetyIcon from "@/public/images/SafetyIcon.svg";
import SustainabilityIcon from "@/public/images/SustainabilityIcon.svg";

export default function FeaturesBar() {
  const features = [
    {
      icon: <Image src={InnovationIcon} alt="Innovation" className="w-8 h-8" />,
      label: "Innovation",
    },
    {
      icon: <Image src={EasyToUseIcon} alt="Ease of Use" className="w-8 h-8" />,
      label: "Ease of Use",
    },
    {
      icon: <Image src={SafetyIcon} alt="Safety and Compliance" className="w-8 h-8" />,
      label: "Safety and Compliance",
    },
    {
      icon: <Image src={SustainabilityIcon} alt="Sustainability" className="w-8 h-8" />,
      label: "Sustainability",
    },
    {
      icon: <Check className="w-5 h-5 text-primary" />,
      label: "Made in UAE",
    },
  ];

  return (
    <section className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 pt-10 overflow-hidden">
      <motion.div 
        className="px-3 lg:px-10 py-10 bg-white border border-whiteborder rounded-2xl flex items-center justify-between gap-6 flex-wrap"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {features.map((item, idx) => (
          <motion.div
            key={idx}
            className="flex items-center gap-2 text-light-black text-sm sm:text-base lg:text-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 0.5, 
              delay: idx * 0.1,
            }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: idx * 0.1 + 0.2,
              }}
              viewport={{ once: true }}
            >
              {item.icon}
            </motion.div>
            <span className="font-medium">{item.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}