"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { AiFillInstagram } from "react-icons/ai";
import { IoLogoFacebook } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin, FaLocationDot } from "react-icons/fa6";
import { IoCall, IoMailSharp } from "react-icons/io5";
import SocialMedia from "@/app/components/common/SocialMedia";
import ContactInfo from "@/app/components/common/ContactInfo";
import { sendEmail } from "@/app/services/api";
import aboutbg from "@/public/images/team3.jpg";
const letters = ["G", "e", "t"];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    setSubmitStatus(null);

    try {
      const response = await sendEmail(formData);
      if (response.success) {
        setStatus("Thank you for Contacting Us! We'll get back to you soon.");
        setSubmitStatus({
          type: "success",
          message: "Thank you for Contacting Us! We'll get back to you soon.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => {
          setSubmitStatus(null);
        }, 3000);
      } else {
        setStatus("Failed to send email. Please try again.");
        setSubmitStatus({
          type: "error",
          message: "Failed to send email. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setStatus("Failed to send email. Please try again.");
      setSubmitStatus({
        type: "error",
        message: "Failed to send email. Please try again.",
      });
    }
  };

  return (
    <>
      <div className="relative overflow-x-hidden w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative pt-16 sm:pt-20 md:pt-24 py-40 sm:py-60 md:py-80 bg-secondary rounded-2xl sm:rounded-3xl"
          style={{
            backgroundImage: `url(${aboutbg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-secondary/85 rounded-2xl sm:rounded-3xl"></div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative z-30 text-light-black text-center text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold font-primary capitalize px-4"
          >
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
                    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                  },
                }}
              >
                {letters.map((letter, index) => (
                  <motion.span
                    key={index}
                    className="relative inline-block text-primary"
                    variants={{
                      hidden: { opacity: 0, y: 20, scale: 0.8 },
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
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.div>
            </strong>{" "}
            In Touch With Us
          </motion.h1>
        </motion.div>

        {/* Contact Form Section */}
        <div className="w-full mx-auto px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-primary/90 relative -top-32 sm:-top-40 md:-top-48 lg:-top-52 grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl border border-primary shadow p-1 md:p-8 gap-6 "
          >
            {/* Contact Information Card */}
            <div className="lg:col-span-3 col-span-full bg-white/90 border border-primary p-3 rounded-xl sm:rounded-2xl">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="relative bg-contact-card rounded-lg sm:rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-primary bg-opacity-50"></div>
                <div className="relative px-2 py-8 sm:py-10 md:py-11">
                  <h2 className="text-white text-base sm:text-lg font-semibold font-primary capitalize">
                    Contact Information
                  </h2>
                  <p className="text-white text-xs sm:text-sm font-normal font-primary mt-1 sm:mt-2">
                    Your questions and feedback are important to us.
                  </p>
                  <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8 md:mt-9">
                    <ContactInfo
                      icon={<FaLocationDot />}
                      info="Safecare Medical Industries KHIA-8-18 Abu Dhabi UAE"
                      className={"text-white text-xs sm:text-sm"}
                    />
                    <ContactInfo
                      icon={<IoCall />}
                      info="+97125067333"
                      className={"text-white text-xs sm:text-sm"}
                    />
                    <ContactInfo
                      icon={<IoMailSharp />}
                      info="info@bensano.com"
                      className={"text-white text-xs sm:text-sm"}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-6 sm:mt-8 text-center flex flex-col items-center pb-2"
              >
                <h2 className="text-light-black text-base sm:text-lg font-semibold font-primary capitalize">
                  Follow us on social media
                </h2>
                <div className="flex gap-3 sm:gap-4 mt-3 sm:mt-4">
                  <SocialMedia
                    icon={<AiFillInstagram size={24} />}
                    className="p-1.5 sm:p-2"
                  />
                  <SocialMedia
                    icon={<IoLogoFacebook size={24} />}
                    className="p-1.5 sm:p-2"
                  />
                  <SocialMedia
                    icon={<FaTwitter size={24} />}
                    className="p-1.5 sm:p-2"
                  />
                  <SocialMedia
                    icon={<FaLinkedin size={24} />}
                    className="p-1.5 sm:p-2"
                  />
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="lg:col-span-9 col-span-full lg:ml-6 xl:ml-10 flex flex-col bg-white justify-center border border-primary rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8"
            >
              <div>
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="text-center text-light-black text-xl sm:text-2xl md:text-3xl font-semibold font-primary capitalize"
                >
                  Send us your query anytime!
                </motion.h2>
                {submitStatus && (
                  <div
                    className={`mb-4 p-3 sm:p-4 rounded-md text-center mx-2 sm:mx-4 md:mx-6 lg:mx-8 xl:mx-20 mt-3 sm:mt-4 ${
                      submitStatus.type === "success"
                        ? "bg-[#f0fdf4] text-[#15803d] font-primary font-semibold border border-[#bbf7d0] text-sm sm:text-base"
                        : "bg-[#fef2f2] text-red-color border border-red-color text-sm sm:text-base"
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}
              </div>

              <motion.form
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8 md:mt-10"
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-12 sm:h-[54px] p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/60 justify-start items-center gap-2.5 inline-flex outline-none text-grey text-sm sm:text-base font-normal font-primary capitalize placeholder:text-sm sm:placeholder:text-base"
                  placeholder="Name"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-12 sm:h-[54px] p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/60 justify-start items-center gap-2.5 inline-flex outline-none text-grey text-sm sm:text-base font-normal font-primary capitalize placeholder:text-sm sm:placeholder:text-base"
                  placeholder="Email"
                  required
                />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full h-12 sm:h-[54px] p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/60 justify-start items-center gap-2.5 inline-flex outline-none text-grey text-sm sm:text-base font-normal font-primary capitalize placeholder:text-sm sm:placeholder:text-base"
                  placeholder="Phone no."
                />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full h-12 sm:h-[54px] p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/60 justify-start items-center gap-2.5 inline-flex outline-none text-grey text-sm sm:text-base font-normal font-primary capitalize placeholder:text-sm sm:placeholder:text-base"
                  placeholder="Subject"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  cols="30"
                  rows="4"
                  className="w-full sm:col-span-2 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/60 justify-start items-center gap-2.5 inline-flex outline-none text-grey text-sm sm:text-base font-normal font-primary capitalize placeholder:text-sm sm:placeholder:text-base"
                  placeholder="Message"
                  required
                ></textarea>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-[184px] sm:col-span-2 h-12 px-4 py-2.5 bg-[#a8366f] rounded-lg sm:rounded-xl justify-center items-center gap-3 inline-flex cursor-pointer mx-auto"
                >
                  <div className="text-white text-base sm:text-lg font-semibold font-primary capitalize">
                    Submit
                  </div>
                </motion.button>
              </motion.form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
