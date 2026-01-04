"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCategories } from "@/app/context/CategoryContext";

const MegaMenu = ({ isOpen, onClose }) => {
  const [hoveredCategory, setHoveredCategory] = useState("All Products");
  const { categories, loading } = useCategories();

  const megaMenuVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: { duration: 0.15, ease: "easeIn" },
    },
  };

  // Merge categories from context with an optional "All Products" entry.
  // If the backend (Strapi) already contains 'All Products' we should not add a duplicate.
  const contextCategories = (categories || []).map((c) => ({ name: c.name, slug: c.slug }));
  const hasAllInContext = contextCategories.some((c) => {
    return c.slug === "all-products" || (c.name || "").toLowerCase() === "all products";
  });
  const productCategories = hasAllInContext
    ? contextCategories
    : [{ name: "All Products", slug: "all-products" }, ...contextCategories];

  // Map each category to its image
  const categoryImages = {
    "All Products": "/images/megamenu-products.jpg",
    "Body Care": "/images/wipe1.webp",
    Dental: "/images/wipe2.webp",
    "High-Level Instrument Disinfections": "/images/wipe3.webp",
    "Instrument Reprocessing": "/images/wipe4.webp",
    Others: "/images/wipe5.webp",
    "Skin & Hands": "/images/products.png",
    "Surface Disinfection": "/images/products2.png",
    "Surgical Site Preparation": "/images/wipe4.webp",
    "Wound Care":"/images/megamenu-products.png",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute top-full left-0 mt-2 w-[900px] bg-white shadow-2xl border border-gray-200 rounded-lg overflow-hidden z-50"
          variants={megaMenuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="p-6">
            <h3 className="text-lg border-b border-gray-200 font-bold text-gray-900 mb-4">
              Shop by Category
            </h3>
            <div className="flex gap-6 items-start">
              {/* Product Categories Grid - Left Side */}
              <div className="grid grid-cols-4 gap-4 flex-1">
                {productCategories.map((category, index) => (
                  <Link
                    key={index}
                    href={`/category/${category.slug}`}
                    className="flex items-center justify-center text-center p-3 bg-gray-50 border border-gray-100 hover:bg-primary hover:text-white rounded-md transition-all duration-200 text-sm font-medium min-h-[60px]"
                    onMouseEnter={() => setHoveredCategory(category.name)}
                    onClick={onClose}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              {/* Image - Right Side */}
              <div className="shrink-0 w-[250px] h-[250px] relative">
                <Image
                  src={categoryImages[hoveredCategory] || "/images/placeholder.png"}
                  alt={hoveredCategory}
                  fill
                  className="rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
