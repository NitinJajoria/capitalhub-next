"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const initialBlobs = [
  { color: "#00ff9d", x: "-30%", y: "-10%" },
  { color: "#ff6b00", x: "40%", y: "-20%" },
  { color: "#009dff", x: "10%", y: "30%" },
  { color: "#ffe600", x: "-20%", y: "40%" },
];

export default function AnimatedHeroBackground() {
  const [blobs, setBlobs] = useState(initialBlobs);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true); 

    const interval = setInterval(() => {
      setBlobs((prevBlobs) =>
        prevBlobs.map((blob) => ({
          ...blob,
          x: `${Math.random() * 140 - 30}%`,
          y: `${Math.random() * 140 - 30}%`,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!hasMounted) return null; 

  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute w-[60vw] h-[60vw] rounded-full"
          style={{
            background: blob.color,
            filter: "blur(100px)",
            opacity: 0.3,
          }}
          animate={{
            x: blob.x,
            y: blob.y,
          }}
          transition={{
            duration: 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
