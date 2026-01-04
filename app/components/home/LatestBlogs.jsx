"use client";
import React, { useState, useEffect } from "react";
import Blogs from "@/app/components/blogs/Blogs";
import { getLatestBlogs } from "@/app/services/api";
import { motion } from "framer-motion";
import Link from "next/link";
const letters = ["B", "l", "o", "g", "s"];

const LatestBlogs = ({ limit = 3 }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatest = async () => {
      setLoading(true);
      try {
        const data = await getLatestBlogs(limit);
        setBlogs(data.data || []);
      } catch (e) {
        console.error("Error fetching latest blogs:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchLatest();
  }, [limit]);

  return (
    <section className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 my-12">
      <div className="flex items-center justify-between mb-6">
        <motion.h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary capitalize">
          Latest{" "}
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
        </motion.h2>
        <Link
          aria-label="View All Bensano Blogs"
          href="/blogs"
          className="w-[120px] md:w-fit px-4 lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-secondary hover:text-primary transition-colors duration-300"
        >
          View All
        </Link>
      </div>
      {/* blogs*/}
      <Blogs
        blogs={blogs}
        loading={loading}
        containerClass={
          "mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3 place-items-stretch px-0 max-w-full"
        }
        imageClass={
          "object-cover w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        }
        skeletonHeight={224}
      />
    </section>
  );
};

export default LatestBlogs;
