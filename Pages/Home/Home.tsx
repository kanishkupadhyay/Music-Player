"use client";

import "./Home.scss";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const musicalNotes = ["🎵", "🎶", "🎼", "🎧", "🎤"];

const dummyPlaylists = [
  {
    title: "Top Hits",
    cover:
      "https://freedesignfile.com/upload/2016/10/Cheering-crowd-at-a-rock-concert-HD-picture-01.jpg",
  },
  {
    title: "Chill Vibes",
    cover:
      "https://cdn.pixabay.com/photo/2017/08/01/14/51/concert-2566002_1280.jpg",
  },
  {
    title: "Workout Beats",
    cover:
      "https://img.freepik.com/premium-photo/asian-man-sportsman-fit-body-wearing-white-headphone-using-mobile-phone-listen-music-while-resting-before-running-exercising-fitness-gym-sport-healthy-running-fitness-gym-concept_39704-5231.jpg?w=1480",
  },
  {
    title: "Romantic Songs",
    cover:
      "https://c4.wallpaperflare.com/wallpaper/370/474/368/one-last-love-song-wallpaper-preview.jpg",
  },
];
const fullText = "Welcome to Musicify 🎵";

const HomePage = () => {
  const texts = [
    "Welcome to Musicify 🎵",
    "Feel The Beat 🎧",
    "Enjoy The Rhythm 🎶",
    "Discover New Hits 🎤",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.slice(0, displayText.length + 1));

        if (displayText === currentText) {
          setTimeout(() => setIsDeleting(true), 1000); // pause before delete
        }
      } else {
        setDisplayText(currentText.slice(0, displayText.length - 1));

        if (displayText === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex]);
  return (
    <div className="page-container relative min-h-screen overflow-hidden bg-gray-50 px-4 py-20">
      {/* Floating musical notes */}
      {musicalNotes.map((note, idx) => (
        <motion.div
          key={idx}
          initial={{ y: 100 + idx * 20, x: -50 }}
          animate={{ y: [-50, -300], x: [0, 50] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4 + idx,
            ease: "easeInOut",
            delay: idx * 0.5,
          }}
          className="absolute text-3xl md:text-4xl opacity-70"
          style={{ left: `${20 * idx + 5}%` }}
        >
          {note}
        </motion.div>
      ))}

      {/* Header */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-indigo-600 text-center mb-12 select-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 className="text-5xl md:text-6xl font-extrabold text-indigo-600 text-center mb-12 select-none">
          {displayText}
          <span className="animate-pulse">|</span>
        </motion.h1>
      </motion.h1>

      {/* Featured Playlists */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto card-wrapper">
        {dummyPlaylists.map((playlist, idx) => (
          <motion.div
            key={idx}
            className="relative bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={playlist.cover}
              alt={playlist.title}
              width={300}
              height={300}
              className="object-cover w-full h-64"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold text-lg">
                {playlist.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-gray-700 text-lg mb-4">
          Discover, listen and enjoy your favorite music anytime, anywhere!
        </p>
        <button className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition">
          Explore Now
        </button>
      </motion.div>
      {musicalNotes.map((note, idx) => (
        <motion.div
          key={idx}
          initial={{ y: 100 + idx * 20, x: -50 }}
          animate={{ y: [-50, -300], x: [0, 50] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4 + idx,
            ease: "easeInOut",
            delay: idx * 0.5,
          }}
          className="absolute text-3xl md:text-4xl opacity-70"
          style={{ left: `${20 * idx + 5}%` }}
        >
          {note}
        </motion.div>
      ))}
    </div>
  );
};

export default HomePage;
