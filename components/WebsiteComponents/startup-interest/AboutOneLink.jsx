"use client";
import React, { useRef, useEffect } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

const AboutOneLink = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();
  const borderControls = useAnimation();
  const descControls = useAnimation();
  
  const firstLine = "OneLink: Your Complete Startup Pitch in a";
  const secondLine = "Single Link";

  // Animation sequence control
  useEffect(() => {
    if (isInView) {
      const sequence = async () => {
        await mainControls.start("visible");
        await borderControls.start("visible");
        await descControls.start("visible");
      };
      
      sequence();
    }
  }, [isInView, mainControls, borderControls, descControls]);

  // Container variants for heading text
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1,
        when: "beforeChildren",
      },
    },
  };

  // Individual word animations
  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  // Border animation - fade in instead of drawing
  const borderVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  // Description lines container variant
  const descContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.2
      },
    },
  };

  // Description line item variant
  const descLineVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div ref={ref} className="flex flex-col items-center px-2 md:px-4 container mx-auto w-full">
      <div className="w-full max-w-2xl md:max-w-5xl mx-auto">
        <motion.div className="flex flex-col items-center">
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate={mainControls}
            className="text-4xl md:text-5xl font-bold text-center text-white"
          >
            {firstLine.split(" ").map((word, index, arr) => (
              <motion.span key={index}>
                <motion.span variants={wordVariants} className="inline-block mr-2">
                  {word}
                </motion.span>
                {word === "pitch" && index < arr.length - 1 && (
                  <br className="block md:hidden" />
                )}
              </motion.span>
            ))}
          </motion.h1>

          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate={mainControls}
            className="text-4xl md:text-5xl font-bold text-center mt-1"
          >
            <motion.span
              className="text-transparent leading-relaxed bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text inline-block whitespace-pre"
            >
              {secondLine.split(" ").map((word, index) => (
                <motion.span key={index} variants={wordVariants} className="inline-block mr-2">
                  {word}
                </motion.span>
              ))}
            </motion.span>
          </motion.h1>
        </motion.div>

        <div className="w-11/12 md:w-3/4 lg:w-1/2 mx-auto h-1 rounded-full overflow-hidden mt-2 md:mt-6 lg:mt-3 mb-6">
          <motion.div
            variants={borderVariants}
            initial="hidden"
            animate={borderControls}
            className="h-1 w-full rounded-full bg-gradient-to-r from-black via-orange-500 to-black"
          />
        </div>

        <motion.div
          variants={descContainerVariants}
          initial="hidden"
          animate={descControls}
          className="my-5 flex flex-col items-center justify-center"
        >
          <div className="px-2 md:px-8 max-w-full">
            {[
              "OneLink transforms how you connect with investors. It's your all-in-one",
              "digital pitch, consolidating your company's vision, pitch deck, financials,",
              "and progress updates into one sleek, easy-to-share link."
            ].map((line, idx) => (
              <motion.div
                key={idx}
                variants={descLineVariants}
                className="text-gray-400 text-center text-sm sm:text-base my-1 leading-relaxed"
              >
                {line}
              </motion.div>
            ))}
            
            <div className="h-6"></div>
            
            {[
              "No more juggling multiple files or back-and-forth emails. OneLink ensures",
              "investors have everything they need in a clear, professional format, all at",
              "their fingertips. Take control of your investor communication and leave a",
              "lasting impression."
            ].map((line, idx) => (
              <motion.div
                key={idx + 100}
                variants={descLineVariants}
                className="text-gray-400 text-center text-sm sm:text-base my-1 leading-relaxed"
              >
                {line}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutOneLink;