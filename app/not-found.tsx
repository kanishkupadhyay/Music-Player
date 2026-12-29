"use client";

import { motion } from "framer-motion";

const musicalNotes = ["🎵", "🎶", "🎼", "🎧", "🎤"];

const NotFoundPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gray-50 dark:bg-gray-900 overflow-hidden"
    >
      {/* Floating musical notes */}
      {musicalNotes.map((note, idx) => (
        <motion.div
          key={idx}
          initial={{ y: 100 + idx * 20, x: -50 }}
          animate={{ y: [-50, -200], x: [0, 50] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 4 + idx,
            ease: "easeInOut",
            delay: idx * 0.5,
          }}
          className="absolute text-3xl md:text-4xl"
          style={{ left: `${20 * idx + 10}%` }}
        >
          {note}
        </motion.div>
      ))}

      {/* Main 404 text */}
      <motion.h1
        className="text-9xl font-extrabold text-indigo-600 select-none"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        404
      </motion.h1>

      <h2 className="mt-6 text-3xl font-semibold text-gray-900 dark:text-gray-100">
        Oops! Page Not Found
      </h2>

      <p className="mt-4 max-w-md text-gray-600 dark:text-gray-300">
        The page you are looking for doesn’t exist or has been moved. Maybe the music stopped here! 🎵
      </p>

      <button
        onClick={() => window.history.back()}
        className="mt-8 rounded-md bg-indigo-600 px-6 py-3 text-white font-semibold shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      >
        Go Back
      </button>
    </motion.div>
  );
};

export default NotFoundPage;