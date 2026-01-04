"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";

const letters = ["P", "r", "o", "u", "d"];

export default function ProudSection() {
  const videoRef = useRef(null);
  const modalVideoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePausePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPaused(false);
    } else {
      videoRef.current.pause();
      setIsPaused(true);
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Handle body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isModalOpen) closeModal();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isModalOpen]);

  return (
    <>
      {/* MAIN SECTION */}
      <section className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-16 2xl:py-24 overflow-hidden">
        <div className="px-1">
          <h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary mb-10 capitalize">
            Things we are{" "}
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
            of at Bensan
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* VIDEO CARD */}
            <motion.div
              className="relative rounded-3xl overflow-hidden bg-secondary h-[450px]"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-4 left-4 z-20">
                <Image
                  src="/images/logo.svg"
                  width={120}
                  height={60}
                  alt="Logo"
                  className="object-contain"
                />
              </div>

              <motion.button
                onClick={openModal}
                className="absolute cursor-pointer top-4 right-4 z-20 border border-white/40 text-white px-3 py-2 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Maximize2 size={18} />
              </motion.button>

              <video
                ref={videoRef}
                src="/videos/aquawipesld.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover rounded-3xl"
              />

              <div className="absolute bottom-5 right-5 flex items-center gap-3 z-30">
                <motion.button
                  onClick={handlePausePlay}
                  className="border border-white/40 text-white px-4 py-1 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isPaused ? <Play size={18} /> : <Pause size={18} />}
                </motion.button>

                <motion.button
                  onClick={handleMuteToggle}
                  className="border border-white/40 text-white px-4 py-1 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </motion.button>
              </div>
            </motion.div>

            {/* CONTENT */}
            <motion.div
              className="text-lg"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                Providing trusted, high-performance products to meet the demands
                of modern healthcare. From surgical site preparation to skin &
                hand care and dental solutions, Bensano delivers innovative,
                safe, and easy-to-use products designed for healthcare
                professionals.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our comprehensive portfolio includes wound care, instrument
                disinfection, and surface disinfection systems. Each solution is
                developed with medical expertise to ensure efficacy and patient
                safety in clinical environments.
              </p>
              <Link href="/about">
                <motion.button
                  aria-label="Learn more about Bensano"
                  className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-white rounded-md font-bold bg-primary hover:bg-secondary hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </Link>
              {/* Certification Badges */}
              <div className="mt-8 flex flex-wrap gap-4 ">
                {[
                  "/images/cert-ce.avif",
                  "/images/cert-gmp.avif",
                  "/images/cert-iso.avif",
                  "/images/cert-sfda.avif",
                ].map((badge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-center"
                  >
                    <Image
                      src={badge}
                      alt={`Badge ${index + 1}`}
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
      {isModalOpen && (
        <motion.div
          className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[9999] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="relative w-full max-w-6xl">
            <motion.video
              ref={modalVideoRef}
              src="/videos/aquawipesld.mp4"
              autoPlay
              loop
              muted={isMuted}
              controls
              className="w-full h-[75vh] object-contain rounded-2xl shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
            />

            <motion.button
              onClick={closeModal}
              className="absolute cursor-pointer -top-5 right-2 border border-white/40 text-white px-4 py-2 rounded-md backdrop-blur-xl bg-white/20 hover:bg-white/30 transition flex items-center gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Minimize2 size={20} />
              Close
            </motion.button>
          </div>

          <div
            className="absolute inset-0 -z-10 cursor-pointer"
            onClick={closeModal}
          />
        </motion.div>
      )}
    </>
  );
}
