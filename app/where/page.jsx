"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  ExternalLink,
  Check,
  ShoppingBag,
} from "lucide-react";

// ------------------------- Constants -------------------------
const jurhyLinks = {
  allProducts: "https://jurhy.com/bensano",
  bodyCare: "https://jurhy.com/category/body-care",
  handHygiene: "https://jurhy.com/category/hand-hygiene",
  woundCare: "https://jurhy.com/category/wound-care",
  disinfection: "https://jurhy.com/category/disinfection",
  surgicalPrep: "https://jurhy.com/category/surgical-preparation",
  dentalCare: "https://jurhy.com/category/dental-care",
  instrumentCare: "https://jurhy.com/category/instrument-care",
};

const letters = ["B", "u", "y"];

const steps = [
  {
    number: "1",
    title: "Browse Products",
    description:
      "Explore our product categories to find the medical solutions you need.",
    icon: "🔍",
  },
  {
    number: "2",
    title: "Click 'Buy on Jurhy'",
    description:
      "Each product page has a direct link to purchase securely on Jurhy.",
    icon: "🛒",
  },
  {
    number: "3",
    title: "Checkout & Delivery",
    description: "Complete your purchase with fast delivery across the UAE.",
    icon: "🚚",
  },
];

const categories = [
  { name: "All Products", icon: "🛒", color: "bg-blue-100 text-blue-800" },
  { name: "Body Care", icon: "🛁", color: "bg-green-100 text-green-800" },
  { name: "Hand Hygiene", icon: "🧴", color: "bg-yellow-100 text-yellow-800" },
  { name: "Wound Care", icon: "🩹", color: "bg-red-100 text-red-800" },
  {
    name: "Surface Disinfection",
    icon: "🧼",
    color: "bg-purple-100 text-purple-800",
  },
  {
    name: "Surgical Preparation",
    icon: "🏥",
    color: "bg-indigo-100 text-indigo-800",
  },
  { name: "Dental Care", icon: "🦷", color: "bg-teal-100 text-teal-800" },
  { name: "Instrument Care", icon: "🔧", color: "bg-gray-100 text-gray-800" },
];

const jurhyFeatures = [
  "Secure online ordering with multiple payment options",
  "Fast and reliable delivery across the UAE",
  "Dedicated customer support for healthcare professionals",
  "Bulk ordering capabilities for hospitals and clinics",
  "Real-time order tracking and management",
  "Trusted eCommerce platform with proven reliability",
];

// ------------------------- Motion Variants -------------------------
const letterVariant = {
  hidden: { opacity: 0, y: 20, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 },
  },
};

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const stepVariant = (index) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: index * 0.1 },
  },
});

// ------------------------- Main Component -------------------------
const WhereToBuyPage = () => {
  return (
    <section className="min-h-screen bg-white text-light-black">
      {/* Hero/Breadcrumb Section */}
      <div className="relative overflow-hidden pb-4">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-3">
          <div className="bg-primary rounded-3xl text-white py-6 px-3 lg:px-10 w-full flex flex-col lg:flex-row items-center justify-between">
            <motion.h1
              className="text-lg md:text-xl font-semibold"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              Where to Buy
            </motion.h1>

            <motion.div
              className="flex items-center gap-2 text-sm md:text-base"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link
                href="/"
                className="flex items-center gap-1 hover:text-gray-200 transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <span className="text-gray-300">{">"}</span>
              <span className="text-gray-300">Where to Buy</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 pb-10">
        <motion.div
          className=" bg-secondary py-10 rounded-2xl mb-12 flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header with animated text */}
          <div className="text-center py-7">
            <h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary capitalize mb-6">
              Where To{" "}
              <strong className="tracking-wide">
                <motion.div
                  className="relative inline-block text-primary"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.8 }}
                  variants={containerVariant}
                >
                  {letters.map((letter, index) => (
                    <motion.span
                      key={index}
                      className="relative inline-block"
                      variants={letterVariant}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </strong>{" "}
              Bensano Products
            </h2>

            <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto">
              Bensano products are available exclusively through our trusted
              eCommerce partner,
              <span className="font-semibold text-primary">
                {" "}
                Jurhy Online Store
              </span>
              . Enjoy secure checkout and fast delivery across the UAE.
            </p>
          </div>
          {/* Main Action Card */}
          <motion.div
            className="bg-primary max-w-[1000px] rounded-3xl p-6 md:p-8 lg:p-10 border border-gray-200 shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:w-2/3">
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                  Shop All Products on Jurhy
                </h3>
                <p className="text-white/90 mb-6">
                  Browse our complete range of medical products designed for
                  healthcare professionals. From infection control to patient
                  care, find everything you need in one place.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.a
                    href={jurhyLinks.allProducts}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-secondary text-primary rounded-md font-semibold hover:bg-white transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingBag size={20} /> Visit Jurhy Store{" "}
                    <ExternalLink size={18} />
                  </motion.a>

                  <motion.a
                    href="/product"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-secondary text-primary border border-primary rounded-md font-semibold hover:bg-white transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Browse Products <ChevronRight size={18} />
                  </motion.a>
                </div>
              </div>

              <div className="lg:w-1/3 flex justify-center">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                  <div className="text-5xl mb-4 text-center">🏪</div>
                  <h4 className="text-lg font-semibold text-center text-primary">
                    Exclusive Online Partner
                  </h4>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* How to Buy Steps */}
        <div className="py-16">
          <h3 className="text-3xl font-semibold text-center mb-10 text-light-black">
            How to Buy in 3 Simple Steps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="bg-secondary rounded-2xl p-6 border border-gray-200 hover:border-primary/30 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                variants={stepVariant(index)}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {step.number}
                  </div>
                  <div className="text-3xl">{step.icon}</div>
                </div>
                <h4 className="text-xl font-semibold mb-3 text-light-black">
                  {step.title}
                </h4>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Category Grid */}
        <div className="py-16">
          <h3 className="text-3xl font-semibold text-center mb-10 text-light-black">
            Shop by Category on Jurhy
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.a
                key={index}
                href={
                  jurhyLinks[category.name.toLowerCase().replace(/ /g, "")] ||
                  jurhyLinks.allProducts
                }
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="bg-secondary rounded-xl p-5 border border-gray-200 hover:border-primary hover:shadow-md transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {category.icon}
                    </div>
                    <h4 className="font-semibold text-light-black group-hover:text-primary transition-colors">
                      {category.name}
                    </h4>
                    <div className="mt-2 text-sm text-primary font-bold flex items-center gap-1">
                      Shop Now <ExternalLink size={12} />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Why Jurhy Section */}
        <div className="bg-primary rounded-3xl p-6 md:p-8 lg:p-10 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Why We Partner with Jurhy
              </h3>
              <div className="space-y-4">
                {jurhyFeatures.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} className="text-white" />
                    </div>
                    <p className="text-white/90">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-white rounded-xl border border-primary/20">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Note:</span> For wholesale
                  inquiries, institutional purchasing, or international
                  distribution, please contact us at{" "}
                  <a
                    href="mailto:sales@bensano.com"
                    className="text-primary hover:underline"
                  >
                    sales@bensano.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center space-y-6">
              <div className="w-full max-w-md p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <h4 className="text-xl font-semibold text-center text-primary mb-4">
                  Fast & Secure Shopping
                </h4>
                <motion.a
                  href={jurhyLinks.allProducts}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-md"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="bg-primary text-white p-4 rounded-xl text-center font-semibold hover:bg-primary/90 transition-colors">
                    Start Shopping on Jurhy{" "}
                    <ExternalLink className="inline-block ml-2" size={18} />
                  </div>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhereToBuyPage;
