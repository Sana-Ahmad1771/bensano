"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "@/public/images/Logo.svg";
import InfoAction from "./InfoAction";
import MegaMenu from "./MegaMenu";
import { IoCallOutline, IoMenu, IoChevronDown } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCategories } from "@/app/context/CategoryContext";
import MarqueeSlider from "./MarqueeSlider";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const headerVariants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut", delay: 0.2 },
    },
  };

  const mobileMenuVariants = {
    hidden: { x: "-100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      x: "-100%",
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  const mobileLinkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  // Fallback to static list of category names if categories from context haven't loaded yet.
  const staticProductCategoryNames = [
    "All Products",
    "Body Care",
    "Dental",
    "High-Level Instrument Disinfections",
    "Instrument Reprocessing",
    "Others",
    "Skin & Hands",
    "Surface Disinfection",
    "Surgical Site Preparation",
    "Wound Care",
  ];

  const { categories, loading } = useCategories();

  // Build mobile categories list using context when available so we don't duplicate entries.
  const contextCategories = (categories || []).map((c) => ({
    name: c.name,
    slug: c.slug,
  }));
  const hasAllInContext = contextCategories.some(
    (c) =>
      c.slug === "all-products" ||
      (c.name || "").toLowerCase() === "all products"
  );
  const productCategories = contextCategories.length
    ? hasAllInContext
      ? contextCategories
      : [{ name: "All Products", slug: "all-products" }, ...contextCategories]
    : staticProductCategoryNames.map((name) => ({
        name,
        slug:
          name === "All Products"
            ? "all-products"
            : name
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .trim()
                .replace(/\s+/g, "-"),
      }));

  return (
    <>
      {/* Marquee */}
      <MarqueeSlider />
      {/* Navbar start Here */}
      <motion.header
        className="sticky top-0 left-0 w-full z-40"
        initial="hidden"
        animate="visible"
        variants={headerVariants}
      >
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-3 relative">
          <div className="px-3 sm:px-6 lg:px-10 py-2 border border-whiteborder shadow rounded-2xl lg:rounded-3xl bg-white">
            {/* Contact Info - Top Section */}
            <div className="lg:flex hidden items-center justify-start pt-2">
              <div className="flex items-center justify-between gap-5 w-full text-primary">
                <div className="flex items-center gap-2">
                  <InfoAction
                    icon={<IoCallOutline />}
                    trigger="tel:+97125067333"
                    action="Call : "
                    message=" +97125067333"
                  />
                  <InfoAction
                    icon={<MdOutlineEmail />}
                    trigger="mailto:info@bensano.com"
                    action=""
                    message="info@bensano.com"
                  />
                </div>
                <Link href="/where">
                  <motion.button
                    className="w-fit px-4 cursor-pointer lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-secondary hover:text-primary transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Where to Buy
                  </motion.button>
                </Link>
              </div>
            </div>
            <hr className="mt-2 mb-1 border border-black/10 hidden lg:block" />

            {/* Main Navigation */}
            <nav className="flex justify-between items-center py-3 bg-white relative">
              {/* Left Navigation */}
              <ul className="lg:flex items-center gap-11 hidden">
                <li>
                  <Link
                    href="/about"
                    aria-label="About"
                    className="text-primary text-[13px] font-semibold font-primary capitalize hover:text-light-black transition-colors duration-200"
                  >
                    About
                  </Link>
                </li>
                <li
                  className="relative"
                  onMouseEnter={() => setIsProductsMenuOpen(true)}
                  onMouseLeave={() => setIsProductsMenuOpen(false)}
                >
                  <div className="flex items-center gap-1 cursor-pointer group ">
                    <Link
                      href="/product"
                      aria-label="Product"
                      className="text-primary text-[13px] group-hover:text-light-black font-semibold font-primary capitaliz transition-colors duration-200"
                    >
                      Products
                    </Link>
                    <IoChevronDown
                      className={`text-primary group-hover:text-light-black transition-transform duration-200 ${
                        isProductsMenuOpen ? "rotate-180" : ""
                      }`}
                      size={16}
                    />
                  </div>

                  {/* Imported Mega Menu Component */}
                  <MegaMenu
                    isOpen={isProductsMenuOpen}
                    onClose={() => setIsProductsMenuOpen(false)}
                  />
                </li>
                <li>
                  <Link
                    href="/who-we-serve"
                    aria-label="who we serve"
                    className="text-primary text-[13px] font-semibold font-primary capitalize hover:text-light-black transition-colors duration-200"
                  >
                    Who We Serve
                  </Link>
                </li>
              </ul>

              {/* Center Logo */}
              <Link
                href="/"
                aria-label="Bensan Logo"
                className="absolute left-1/2 transform -translate-x-1/2"
              >
                <Image
                  src={Logo}
                  alt="Bensan Logo"
                  aria-label="Bensan Logo"
                  priority
                  className=""
                />
              </Link>

              {/* Right Navigation */}
              <ul className="items-center gap-11 hidden lg:flex">
                <li>
                  <Link
                    href="/blogs"
                    aria-label="Blogs"
                    className="text-primary text-[13px] font-semibold font-primary capitalize hover:text-light-black transition-colors duration-200"
                  >
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resource-center"
                    aria-label="Resource Center"
                    className="text-primary text-[13px] font-semibold font-primary capitalize hover:text-light-black transition-colors duration-200"
                  >
                    Resource Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    aria-label="Contact"
                    className="text-primary text-[13px] font-semibold font-primary capitalize hover:text-light-black transition-colors duration-200"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button onClick={toggleMenu} aria-label="Toggle mobile menu">
                  {isOpen ? (
                    <IoMdClose
                      size={28}
                      className="text-primary"
                      aria-label="Menu Close Icon"
                    />
                  ) : (
                    <IoMenu
                      size={28}
                      className="text-primary"
                      aria-label="Menu Open Icon"
                    />
                  )}
                </button>
              </div>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 p-6 lg:hidden overflow-y-auto"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex justify-between items-center mb-8">
              <Link
                href="/"
                className="flex items-center"
                onClick={handleLinkClick}
              >
                <Image
                  src={Logo}
                  alt="Bensan Logo"
                  width={120}
                  height={40}
                  className="h-8 w-32 object-contain"
                />
              </Link>
              <button onClick={toggleMenu} aria-label="Close mobile menu">
                <IoMdClose size={24} />
              </button>
            </div>

            <motion.div
              className="mb-6 pb-6 border-b border-gray-200"
              variants={mobileLinkVariants}
            >
              <div className="flex flex-col gap-3">
                <InfoAction
                  icon={<IoCallOutline />}
                  trigger="tel:+97125067333"
                  action="Call : "
                  message=" +97125067333"
                />
                <InfoAction
                  icon={<MdOutlineEmail />}
                  trigger="mailto:info@bensano.com"
                  action=""
                  message="info@bensano.com"
                />
              </div>
            </motion.div>

            <motion.nav
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <ul className="flex flex-col gap-2 text-base font-normal font-primary text-black">
                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <Link
                    href="/"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Home
                  </Link>
                </motion.li>
                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <Link
                    href="/about"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    About Us
                  </Link>
                </motion.li>
                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <Link
                    href="/who-we-serve"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Who We Serve
                  </Link>
                </motion.li>

                {/* Products with submenu in mobile */}
                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <details className="group">
                    <summary className="flex justify-between items-center cursor-pointer list-none">
                      <span className="hover:text-primary transition-colors duration-200">
                        Products
                      </span>
                      <IoChevronDown className="text-gray-500 group-open:rotate-180 transition-transform duration-200" />
                    </summary>
                    <div className="mt-2 pl-4 space-y-2">
                      <div className="border-l-2 border-gray-200 pl-4">
                        <h4 className="text-sm font-semibold text-gray-900 mt-4 mb-3">
                          Shop by Category
                        </h4>
                        <div className="space-y-2">
                          {productCategories.map((category, index) => {
                            const slug =
                              category.slug ||
                              (category.name === "All Products"
                                ? "all-products"
                                : category.name
                                    .toLowerCase()
                                    .replace(/[^a-z0-9\s-]/g, "")
                                    .trim()
                                    .replace(/\s+/g, "-"));
                            const label = category.name || category;
                            return (
                              <Link
                                key={index}
                                href={`/category/${slug}`}
                                className="block py-2 px-3 text-sm bg-gray-50 hover:bg-primary hover:text-white rounded-md transition-colors duration-200"
                                onClick={handleLinkClick}
                              >
                                {label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </details>
                </motion.li>

                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <Link
                    href="/blogs"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Blogs
                  </Link>
                </motion.li>
                <motion.li
                  variants={mobileLinkVariants}
                  className="py-3 border-b border-gray-200"
                >
                  <Link
                    href="/resource-center"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Resource Center
                  </Link>
                </motion.li>
                <motion.li variants={mobileLinkVariants} className="py-3">
                  <Link
                    href="/contact"
                    className="hover:text-primary cursor-pointer block transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    Contact Us
                  </Link>
                </motion.li>
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
