"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function HeroText() {
  const words = ["IQ", "NOTE:", "Where", "Every", "Idea", "Finds", "Its", "Page!"];
  const [showBlackBg, setShowBlackBg] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowBlackBg(false), words.length ); // Remove black background after animation
  }, []);

  return (
    <div className="banner">
      {showBlackBg && (
        <div className="absolute inset-0 bg-black z-10 transition-opacity duration-1000"></div>
      )}
      <h1 className="text-white text-xl font-bold font-[cursive] relative z-30 pb-10 mb-60 ml-60">
        {words.map((word, index) => (
          <motion.span
            key={index}
            className="inline-block mx-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.2}}
          >
            {word}
          </motion.span>
        ))}
      </h1>
    </div>
  );
}
