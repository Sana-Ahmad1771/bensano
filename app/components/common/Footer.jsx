"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "@/public/images/Logo.svg";
import { AiFillInstagram } from "react-icons/ai";
import { IoLogoFacebook } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin, FaLocationDot } from "react-icons/fa6";
import { IoCall, IoMailSharp } from "react-icons/io5";
import SocialMedia from "./SocialMedia";
import ContactInfo from "./ContactInfo";
import Link from "next/link";
import * as motion from "framer-motion/client";
import { subscribeNewsletter } from "@/app/services/api";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  const validEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!validEmail(email)) {
      setStatus({ state: "error", message: "Enter a valid email" });
      return;
    }
    setLoading(true);
    setStatus({ state: "idle", message: "" });
    try {
      const result = await subscribeNewsletter(email);
      if (result.ok) {
        setStatus({ state: "success", message: "Subscribed!" });
        setEmail("");
      } else {
        if (result.code === "already") {
          setStatus({ state: "success", message: "Already subscribed" });
        } else {
          setStatus({
            state: "error",
            message: result.message || "Subscription failed",
          });
        }
      }
    } catch (err) {
      setStatus({ state: "error", message: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeInOut" },
  };

  const staggerChildren = {
    animate: {
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <footer className="bg-secondary pt-16">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24">
        <motion.div
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-12 grid-cols-1 xs:gap-12 sm:gap-14"
        >
          {/* LOGO + SUBSCRIBE */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-5 md:col-span-6 flex flex-col gap-6"
          >
            <Image src={Logo} alt="Bensan Logo" priority />

            <p className="text-light-black text-lg font-semibold font-primary">
              Get all the latest information on your email
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`w-[281px] h-12 px-4 py-3.5 outline-none rounded-xl border ${
                  status.state === "error"
                    ? "border-red-400"
                    : "border-border-color/25"
                } text-light-black text-sm font-primary`}
                placeholder="Enter Your Email"
              />

              <motion.button
                aria-label="subscribe for latest information on your email"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={loading}
                className="px-4 cursor-pointer lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-white hover:text-primary transition-colors"
              >
                {loading ? "Please wait…" : "Subscribe"}
              </motion.button>
            </form>

            {status.message && (
              <p
                className={`text-sm ${
                  status.state === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="flex gap-2.5">
              <SocialMedia
                icon={<AiFillInstagram size={24} className="text-primary" />}
                className="bg-white p-2 rounded-full"
              />
              <SocialMedia
                icon={<IoLogoFacebook size={24} className="text-primary" />}
                className="bg-white p-2 rounded-full"
              />
              <SocialMedia
                icon={<FaTwitter size={24} className="text-primary" />}
                className="bg-white p-2 rounded-full"
              />
              <SocialMedia
                icon={<FaLinkedin size={24} className="text-primary" />}
                className="bg-white p-2 rounded-full"
              />
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-2 md:col-span-6 flex flex-col gap-4"
          >
            <h2 className="text-light-black text-lg font-semibold font-primary">
              Quick Links
            </h2>

            <ul className="flex flex-col gap-4">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Product", href: "/product" },
                { name: "Resource Center", href: "/resource-center" },
              ].map((item, i) => (
                <li key={i} className="flex items-center relative">
                  {/* Text (hover target) */}
                  <Link
                    href={item.href}
                    className="peer text-grey text-base font-primary transition-all duration-300 hover:pl-2 hover:underline cursor-pointer"
                  >
                    {item.name}
                  </Link>

                  {/* hover dot */}
                  <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-primary opacity-0 scale-0 peer-hover:opacity-100 peer-hover:scale-100 transition-all duration-300" />
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SUPPORT */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-2 md:col-span-6 flex flex-col gap-4"
          >
            <h2 className="text-light-black text-lg font-semibold font-primary">
              Support
            </h2>

            <ul className="flex flex-col gap-4">
              {[
                { name: "Privacy policy", href: "/privacy-policy" },
                { name: "Cookie policy", href: "/cookie-policy" },
                { name: "Contact", href: "/contact" },
              ].map((item, i) => (
                <li key={i} className="flex items-center relative">
                  <Link
                    href={item.href}
                    className="peer text-grey text-base font-primary transition-all duration-300 hover:pl-2 hover:underline cursor-pointer"
                  >
                    {item.name}
                  </Link>
                  <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-primary opacity-0 scale-0 peer-hover:opacity-100 peer-hover:scale-100 transition-all duration-300" />
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT INFO */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-3 md:col-span-6 flex flex-col gap-4"
          >
            <h2 className="text-light-black text-lg font-semibold font-primary">
              Contact Info
            </h2>

            <div className="flex flex-col gap-[18px]">
              <ContactInfo
                icon={<FaLocationDot className="text-primary" />}
                info="Safecare Medical Industries KHIA-8-18 Abu Dhabi UAE"
                className={"text-grey"}
              />

              <Link href="tel:+97125067333">
                <ContactInfo
                  icon={<IoCall className="text-primary" />}
                  info="+97125067333"
                  className="text-grey hover:text-primary transition-colors"
                />
              </Link>

              <Link href="mailto:info@bensano.com">
                <ContactInfo
                  icon={<IoMailSharp className="text-primary" />}
                  info="info@bensano.com"
                  className="text-grey hover:text-primary transition-colors"
                />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* COPYRIGHT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-grey text-sm font-primary text-center py-4 mt-16 border-t border-hr-line">
            Copyright ©{currentYear} Bensan | All rights reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
