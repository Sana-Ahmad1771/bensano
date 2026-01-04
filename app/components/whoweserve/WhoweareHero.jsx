import React from "react";
import { Home } from "lucide-react";
import Link from "next/link";
import * as motion from "framer-motion/client";

const WhoweareHero = () => {
  return (
    <section className="relative overflow-hidden pb-4">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-3">
        <div className="bg-primary rounded-3xl text-white py-6 px-3 lg:px-10 w-full flex flex-col lg:flex-row items-center justify-between">
          {/* Page Title */}
          <motion.h1
            className="text-lg md:text-xl font-semibold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Who We Are
          </motion.h1>

          {/* Breadcrumb Navigation */}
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
            <span className="text-gray-300">Who We Are</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhoweareHero;
