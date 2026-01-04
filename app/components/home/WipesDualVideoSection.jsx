"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import {
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";

const letters = ["T", "r", "u", "s", "t", "e", "d"];

export default function WipesDualVideoSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: true });

  const [fullscreenVideo, setFullscreenVideo] = useState(null);
  const [videoStates, setVideoStates] = useState([
    { isPlaying: false, isMuted: true },
    { isPlaying: false, isMuted: true },
  ]);

  const videoRefs = [useRef(null), useRef(null)];

  const openFullscreen = (videoSrc) => setFullscreenVideo(videoSrc);
  const closeFullscreen = () => setFullscreenVideo(null);

  // Prevent body scroll when fullscreen is open
  useEffect(() => {
    if (fullscreenVideo) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.touchAction = "auto";
    }
  }, [fullscreenVideo]);

  useEffect(() => {
    const handleEscape = (e) => e.key === "Escape" && closeFullscreen();
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const togglePlayPause = (index, e) => {
    if (e) e.stopPropagation();
    const video = videoRefs[index].current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setVideoStates((prev) =>
        prev.map((state, i) =>
          i === index ? { ...state, isPlaying: true } : state
        )
      );
    } else {
      video.pause();
      setVideoStates((prev) =>
        prev.map((state, i) =>
          i === index ? { ...state, isPlaying: false } : state
        )
      );
    }
  };

  const toggleMute = (index, e) => {
    if (e) e.stopPropagation();
    const video = videoRefs[index].current;
    if (!video) return;

    video.muted = !video.muted;
    setVideoStates((prev) =>
      prev.map((state, i) =>
        i === index ? { ...state, isMuted: video.muted } : state
      )
    );
  };

  const handleVideoClick = (index, e) => {
    const video = videoRefs[index].current;
    if (!video) return;

    // Only pause if video is playing
    if (!video.paused) {
      video.pause();
      setVideoStates((prev) =>
        prev.map((state, i) =>
          i === index ? { ...state, isPlaying: false } : state
        )
      );
    }
  };

  const handleVideoEnded = (index) => {
    setVideoStates((prev) =>
      prev.map((state, i) =>
        i === index ? { ...state, isPlaying: false } : state
      )
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 relative z-30">
        <div className="rounded-2xl lg:py-12 py-5 px-3 lg:px-6 bg-secondary relative overflow-hidden">
          {/* Background Shapes */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="absolute -top-4 right-0 w-[370px] h-[180px] lg:block hidden bg-secondary rounded-bl-[70px] rounded-tr-2xl shadow-lg"
          />
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="absolute -top-4 right-0 w-[360px] h-[170px] lg:block hidden bg-primary rounded-bl-[60px] rounded-tr-2xl"
          />

          {/* Heading */}
          <motion.div
            className="mb-14 flex flex-col lg:flex-row justify-between items-start gap-6 relative z-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex-1">
              <h2 className="text-light-black text-4xl lg:text-5xl font-semibold font-primary mb-5 capitalize leading-snug">
                Safe. Gentle <br />
                <strong className="tracking-wide inline-block">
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
                        className="inline-block text-primary"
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
                for Every Use.
              </h2>

              <p className="mt-4 max-w-3xl text-gray-700 mb-6 leading-relaxed text-base">
                From AquaWipes to our premium wipes collection, our products are
                designed to meet the highest standards of modern healthcare —
                safe for skin, gentle for all ages, and manufactured with
                uncompromising quality.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 relative z-30">
              <Link href={"/product"}>
                <motion.button
                  aria-label="view all Bensano products"
                  className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-white bg-primary lg:text-primary rounded-md font-bold lg:bg-secondary hover:bg-white transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  All Products
                </motion.button>
              </Link>
              <Link href={"/where"}>
                <motion.button
                  aria-label="Find where to buy Bensano products"
                  className="w-fit cursor-pointer px-4 lg:px-6 py-3 text-white bg-primary lg:text-primary rounded-md font-bold lg:bg-secondary hover:bg-white transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Where to Buy
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Videos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-20">
            {[
              { src: "/videos/aquawipesld.mp4", title: "AquaWipes" },
              {
                src: "/videos/bensanwipescollection.mp4",
                title: "Bensan Wipes Collection",
              },
            ].map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="relative rounded-3xl border border-primary overflow-hidden shadow-lg bg-gray-100 h-[400px] group"
                onClick={(e) => handleVideoClick(idx, e)}
              >
                <video
                  ref={videoRefs[idx]}
                  src={video.src}
                  loop
                  muted={videoStates[idx]?.isMuted}
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-500 cursor-pointer"
                  onEnded={() => handleVideoEnded(idx)}
                />

                {/* Play/Pause Button with Glowing Effect */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="relative">
                    {/* Secondary Color Glow */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      initial={{ opacity: 0, scale: 1 }}
                      animate={{
                        opacity: videoStates[idx]?.isPlaying ? 0 : 0.7,
                        scale: videoStates[idx]?.isPlaying ? 0 : 1.1,
                        boxShadow: videoStates[idx]?.isPlaying
                          ? "0 0 0 0 rgba(107, 114, 128, 0)"
                          : [
                              "0 0 0 0 rgba(107, 114, 128, 0.5)",
                              "0 0 0 20px rgba(107, 114, 128, 0)",
                              "0 0 0 0 rgba(107, 114, 128, 0.5)",
                            ],
                      }}
                      transition={{
                        opacity: { duration: 0.3 },
                        scale: { duration: 0.3 },
                        boxShadow: {
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 0.7,
                          delay: 0.3,
                        },
                      }}
                      style={{
                        backgroundColor: "transparent",
                      }}
                    />

                    {/* Play Button */}
                    <motion.button
                      onClick={(e) => togglePlayPause(idx, e)}
                      className="relative flex items-center justify-center w-20 h-20 rounded-full bg-white/95 hover:bg-white shadow-xl backdrop-blur-sm border border-primary cursor-pointer"
                      whileHover={{
                        scale: 1.15,
                        backgroundColor: "rgba(255, 255, 255, 1)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 1, scale: 1 }}
                      animate={{
                        opacity: videoStates[idx]?.isPlaying ? 0 : 1,
                        scale: videoStates[idx]?.isPlaying ? 0 : 1,
                      }}
                      transition={{
                        opacity: { duration: 0.3 },
                        scale: { duration: 0.3 },
                      }}
                    >
                      <div className="relative z-10">
                        {videoStates[idx]?.isPlaying ? (
                          <Pause size={32} className="text-primary" />
                        ) : (
                          <Play size={32} className="text-primary ml-1" />
                        )}
                      </div>
                    </motion.button>
                  </div>
                </div>

                {/* Video Control Buttons at Bottom */}
                <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
                  {/* Mute/Unmute Button */}
                  <motion.button
                    onClick={(e) => toggleMute(idx, e)}
                    className="border border-white/40 text-white px-4 py-1 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {videoStates[idx]?.isMuted ? (
                      <VolumeX size={18} />
                    ) : (
                      <Volume2 size={18} />
                    )}
                  </motion.button>

                  {/* Expand Button */}
                  <motion.button
                    onClick={() => openFullscreen(video.src)}
                    className="border border-white/40 text-white px-4 py-1 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Maximize2 size={18} />
                  </motion.button>
                </div>

                {/* Video Title */}
                <motion.div
                  className="absolute top-4 left-4 flex items-center gap-1 border border-white/40 text-primary px-4 py-1 text-sm rounded-md backdrop-blur-xl bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.25)] transition z-10"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <p className="text-[16px] font-medium">{video.title}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {fullscreenVideo && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center px-4 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Click outside */}
          <div className="absolute inset-0" onClick={closeFullscreen} />

          <div className="relative w-full max-w-6xl z-50">
            <motion.video
              src={fullscreenVideo}
              autoPlay
              loop
              muted
              controls
              className="w-full h-[70vh] md:h-[80vh] object-contain rounded-lg shadow-2xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
            />
            <motion.button
              onClick={closeFullscreen}
              className="absolute cursor-pointer top-0 right-2 border border-white/40 text-white px-4 py-2 rounded-md backdrop-blur-xl bg-white/20 hover:bg-white/30 transition flex items-center gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Minimize2 size={20} />
              Close
            </motion.button>
          </div>
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={closeFullscreen}
          />
        </motion.div>
      )}
    </section>
  );
}
