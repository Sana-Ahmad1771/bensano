"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { getTopSellingProducts } from "@/app/services/api";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
const letters = ["P", "r", "o", "d", "u", "c", "t", "s"];

const TopSelling = () => {
  const [topSellingProducts, setTopSellingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  useEffect(() => {
    const fetchTopSellingProducts = async () => {
      try {
        const data = await getTopSellingProducts();
        const insideProducts = data.data.flatMap((product) => product.products);
        setTopSellingProducts(insideProducts);
      } catch (error) {
        console.error("Error fetching top selling products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTopSellingProducts();
  }, []);

  return (
    <section className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-16 overflow-hidden">
      <h2 className="text-light-black text-center text-4xl lg:text-5xl font-semibold font-primary mb-5 capitalize">
        Top selling{" "}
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
        </strong>
      </h2>

      {/* Products Grid */}
      <div className="py-12">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
          {loading ? (
            [...Array(6)].map((_, index) => (
              <div
                key={index}
                className="bg-white py-8 px-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center hover:shadow-xl transition-all duration-300"
              >
                <Skeleton width={160} height={228} />
                <Skeleton width={150} height={24} className="mt-6" />
                <Skeleton width={120} height={20} className="mt-2" />
              </div>
            ))
          ) : (
            <AnimatePresence>
              {topSellingProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ margin: "0px 0px -5% 0px", once: true }}
                  onHoverStart={() => setHoveredProduct(product.id)}
                  onHoverEnd={() => setHoveredProduct(null)}
                >
                  <Link href={`/product/${product.slug}`}>
                    <article className="bg-secondary pb-8 px-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center hover:shadow-2xl transition-all duration-300 hover:border-primary/30 h-full">
                      {/* Product Image Container with Hanging Background */}
                      <div className="relative w-full h-[250px] mb-6 flex items-center justify-center">
                        {/* Colored Background */}
                        <motion.div
                          initial={{ y: -50, opacity: 0, scaleY: 0 }}
                          whileInView={{ y: 0, opacity: 1, scaleY: 1 }}
                          transition={{
                            duration: 0.8,
                            ease: [0.25, 0.46, 0.45, 0.94],
                            delay: index * 0.1 + 0.3,
                          }}
                          className="absolute top-0 transform w-[280px] h-[180px] bg-primary rounded-br-[60px] rounded-bl-[60px] shadow-lg z-0"
                          style={{
                            transformOrigin: "top center",
                            clipPath:
                              "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 15% 100%, 0 85%)",
                          }}
                        />

                        {/* Product Image */}
                        <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
                          <motion.div
                            className="w-full h-full flex items-center justify-center"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Image
                              src={`${process.env.NEXT_PUBLIC_API_URL}${product.Image[0].url}`}
                              alt={product.Name}
                              className="w-full h-full object-contain transition-all duration-300 !bg-transparent"
                              width={280}
                              height={200}
                              priority={index < 3}
                            />
                          </motion.div>

                          {/* Hover Overlay */}
                          <motion.div
                            className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                            initial={false}
                            animate={{
                              opacity: hoveredProduct === product.id ? 0.1 : 0,
                            }}
                          />
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="text-center flex-1 flex flex-col">
                        <h3 className="text-light-black text-xl font-bold font-primary capitalize mb-2 line-clamp-2">
                          {product.Name}
                        </h3>

                        {/* CTA Button */}
                        <motion.div
                          className="flex items-center justify-center gap-2 text-primary font-semibold text-sm mt-auto pt-4"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span>View Product Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

export default TopSelling;
