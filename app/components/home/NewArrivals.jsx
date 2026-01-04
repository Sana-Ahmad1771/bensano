"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { getNewArrivalsProduct } from "@/app/services/api";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Share2, ArrowRight, Zap, Check } from "lucide-react";
const letters = ["A", "r", "r", "i", "v", "a", "l", "'", "s"];

const NewArrivals = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [shareState, setShareState] = useState({}); // Track share state per product

  const actionIcons = [
    { icon: Eye, label: "Quick View", color: "text-blue-600" },
    { icon: Share2, label: "Share Product", color: "text-purple-600" },
  ];

  // Enhanced Share Function with better fallbacks
  const handleShare = async (product, event) => {
    event.preventDefault();
    event.stopPropagation();

    const productUrl = `${window.location.origin}/product/${product.slug}`;
    const shareText = `Check out ${product.Name} on our store!`;

    try {
      // Web Share API (mobile devices)
      if (navigator.share) {
        await navigator.share({
          title: product.Name,
          text: shareText,
          url: productUrl,
        });
      }
      // Clipboard API fallback
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(productUrl);
        setShareState((prev) => ({ ...prev, [product.id]: "copied" }));

        // Reset after 2 seconds
        setTimeout(() => {
          setShareState((prev) => ({ ...prev, [product.id]: "" }));
        }, 2000);
      }
      // Final fallback
      else {
        // Copy to clipboard using legacy method
        const textArea = document.createElement("textarea");
        textArea.value = productUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);

        setShareState((prev) => ({ ...prev, [product.id]: "copied" }));
        setTimeout(() => {
          setShareState((prev) => ({ ...prev, [product.id]: "" }));
        }, 2000);
      }
    } catch (error) {
      console.log("Sharing failed", error);
      // If everything fails, open in new window with share text
      window.open(
        `mailto:?subject=${encodeURIComponent(
          product.Name
        )}&body=${encodeURIComponent(shareText + " " + productUrl)}`,
        "_blank"
      );
    }
  };

  // Quick View Handler (placeholder)
  const handleQuickView = (product, event) => {
    event.preventDefault();
    event.stopPropagation();
    console.log("Quick view:", product.Name);
    // You can implement modal logic here
  };

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const data = await getNewArrivalsProduct();
        const arrivalInside = data.data.flatMap((product) => product.products);
        setNewArrivals(arrivalInside);
      } catch (error) {
        console.error("Error fetching new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNewArrivals();
  }, []);

  return (
    <section className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-12 lg:py-24 overflow-hidden">
      <h2 className="text-center text-light-black text-4xl lg:text-5xl font-semibold font-primary capitalize">
        New{" "}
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
                className="relative inline-block text-primary"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 20,
                    scale: 0.8,
                  },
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
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
        </strong>{" "}
      </h2>

      <motion.div
        className="flex items-center justify-center gap-2 mt-4 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Zap className="w-5 h-5 text-yellow-500" />
        <p className="text-grey text-center text-lg">
          Fresh products just added to our collection
        </p>
        <Zap className="w-5 h-5 text-yellow-500" />
      </motion.div>

      <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6 mt-8">
        {loading
          ? [...Array(4)].map((_, index) => (
              <div
                key={index}
                className="bg-white py-10 px-6 rounded-xl shadow border border-whiteborder flex flex-col items-center"
              >
                <Skeleton width={160} height={228} />
                <Skeleton width={150} height={24} className="mt-8" />
              </div>
            ))
          : newArrivals.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative"
                onHoverStart={() => setHoveredProduct(product.id)}
                onHoverEnd={() => setHoveredProduct(null)}
              >
                <Link href={`/product/${product.slug}`}>
                  <motion.article
                    className="px-6 py-10 gap-8 bg-white rounded-xl shadow-lg border border-gray-4 flex flex-col justify-center items-center cursor-pointer relative overflow-hidden group"
                    whileHover="hovered"
                    initial="rest"
                    animate="rest"
                    variants={{
                      rest: {},
                      hovered: {},
                    }}
                  >
                    {/* NEW BADGE */}
                    <div className="absolute top-4 left-4 z-20">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="bg-gradient-to-r from-primary to-red-color text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1"
                      >
                        <Zap className="w-3 h-3" />
                        NEW
                      </motion.div>
                    </div>

                    {/* IMAGE */}
                    <motion.div
                      className="w-full mx-auto flex justify-center items-center relative z-10"
                      variants={{
                        rest: { scale: 1 },
                        hovered: { scale: 1.05 },
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={`${process.env.NEXT_PUBLIC_API_URL}${product.Image[0].url}`}
                        alt={product.Name}
                        className="object-contain h-[228px]"
                        width={160}
                        height={228}
                      />
                    </motion.div>

                    {/* PRODUCT NAME */}
                    <div className="text-center relative z-10">
                      <h2 className="text-light-black text-center text-lg font-semibold font-primary capitalize mb-3">
                        {product.Name}
                      </h2>
                    </div>

                    {/* RIGHT SIDEBAR ACTION ICONS */}
                    <motion.div
                      className="absolute cursor-default right-0 top-1/2 transform -translate-y-1/2 z-20"
                      initial={{ x: 50, opacity: 0 }}
                      animate={{
                        x: hoveredProduct === product.id ? 0 : 50,
                        opacity: hoveredProduct === product.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="bg-white/95 backdrop-blur-sm rounded-l-2xl shadow-2xl border border-l-0 border-whiteborder py-4 px-2 flex flex-col gap-4">
                        {actionIcons.map((action, actionIndex) => (
                          <motion.button
                            key={action.label}
                            onClick={(e) => {
                              if (action.label === "Share Product") {
                                handleShare(product, e);
                              } else if (action.label === "Quick View") {
                                handleQuickView(product, e);
                              }
                            }}
                            className={`p-3 rounded-xl cursor-pointer bg-white shadow-md border border-gray-4 hover:shadow-lg transition-all duration-200 group relative ${
                              shareState[product.id] === "copied" &&
                              action.label === "Share Product"
                                ? "text-green-600"
                                : action.color
                            }`}
                            whileHover={{
                              scale: 1.1,
                              backgroundColor: "rgb(249 250 251)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{
                              x: hoveredProduct === product.id ? 0 : 20,
                              opacity: hoveredProduct === product.id ? 1 : 0,
                            }}
                            transition={{
                              duration: 0.2,
                              delay:
                                hoveredProduct === product.id
                                  ? actionIndex * 0.1
                                  : 0,
                            }}
                          >
                            {/* Show checkmark when copied, otherwise show icon */}
                            {shareState[product.id] === "copied" &&
                            action.label === "Share Product" ? (
                              <Check className="w-5 h-5" />
                            ) : (
                              <action.icon className="w-5 h-5" />
                            )}

                            {/* Tooltip */}
                            <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                              {shareState[product.id] === "copied" &&
                              action.label === "Share Product"
                                ? "Link Copied!"
                                : action.label}
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>

                    {/* VIEW DETAILS BUTTON */}
                    <motion.div
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{
                        y: hoveredProduct === product.id ? 0 : 20,
                        opacity: hoveredProduct === product.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.button
                        className="bg-primary text-white px-1 2xl:px-6 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg hover:bg-secondary hover:text-primary transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  </motion.article>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  );
};

export default NewArrivals;
