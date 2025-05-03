"use client";
import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Link, Users, Palette, RefreshCw, Award, Share2, Smartphone } from 'lucide-react';

const OneLinkFeatureCards = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const mainControls = useAnimation();
  const borderControls = useAnimation();
  const descControls = useAnimation();
  const cardsControls = useAnimation();
  
  const title = "OneLink Features: All Your Pitching Needs, Covered";

  const featureCards = [
    {
      icon: <Link color="#3b82f6" size={24} />,
      title: "All-in-One Portfolio",
      description: "Showcase your startup's pitch, financials, updates, and more in a single, shareable link."
    },
    {
      icon: <Users color="#10b981" size={24} />,
      title: "Effortless Investor Access",
      description: "Investors can easily view everything they need without sifting through multiple documents."
    },
    {
      icon: <Palette color="#f97316" size={24} />,
      title: "Customizable Design",
      description: "Tailor your OneLink to reflect your brand and create a professional image."
    },
    {
      icon: <RefreshCw color="#8b5cf6" size={24} />,
      title: "Real-Time Updates",
      description: "Keep your investors in the loop with instant updates to your OneLink."
    },
    {
      icon: <Award color="#ec4899" size={24} />,
      title: "Professional Presentation",
      description: "Present your startup in a polished, organized format that grabs investor attention."
    },
    {
      icon: <Share2 color="#f59e0b" size={24} />,
      title: "Seamless Sharing",
      description: "Share your OneLink quickly via email, social media, or directly with investors."
    },
    {
      icon: <Smartphone color="#06b6d4" size={24} />,
      title: "Mobile-Friendly",
      description: "Access and share your OneLink from anywhere, making it easy to connect with investors on the go."
    }
  ];

  // Animation sequence control
  useEffect(() => {
    if (isInView) {
      const sequence = async () => {
        // Step 1: Animate heading
        await mainControls.start("visible");
        
        // Step 2: Fade in border
        await borderControls.start("visible");
        
        // Step 3: Slide up description
        await descControls.start("visible");
        
        // Step 4: After description animation completes, start cards animation
        await cardsControls.start("visible");
      };
      
      sequence();
    }
  }, [isInView, mainControls, borderControls, descControls, cardsControls]);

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

  // Border animation - fade in
  const borderVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  // Cards container variants
  const cardsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  // Individual card variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <div ref={ref} className="flex flex-col items-center px-4  text-white">
      <div className="mb-12">   
        {/* Heading with word-by-word animation */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate={mainControls}
          className="text-4xl md:text-5xl font-bold text-center flex flex-wrap justify-center gap-2"
        >
          {/* Use map technique with keys for word animation */}
          {title.split(" ").map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              className={word === "Pitching"
                ? "text-transparent bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text inline-flex items-center align-middle leading-relaxed pb-1"
                : "inline-flex items-center align-middle leading-relaxed"}
            >
              {word}
              {index < title.split(" ").length - 1 ? " " : ""}
            </motion.span>
          ))}
        </motion.h1>

        {/* Border animation - fade in */}
        <div className="w-3/4 md:w-1/2 mx-auto h-1 rounded-full overflow-hidden mt-2">
          <motion.div
            variants={borderVariants}
            initial="hidden"
            animate={borderControls}
            className="h-1 w-full rounded-full bg-gradient-to-r from-black via-orange-500 to-black"
          />
        </div>

        {/* Description text with line-by-line animation */}
        <motion.div
          variants={{
            hidden: { opacity: 1 },
            visible: {
              opacity: 1,
              transition: { 
                staggerChildren: 0.15,
                delayChildren: 0.2
              },
            },
          }}
          initial="hidden"
          animate={descControls}
          className="text-gray-400 text-center max-w-3xl mx-auto mt-6"
        >
          {[
            "After onboarding, access our premium resources designed to accelerate your growth and",
            "raise funds more effectively. Each resource is tailored to help startups from ideation to scaling."
          ].map((line, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: "easeOut" },
                },
              }}
              className="text-gray-400 text-center my-1"
            >
              {line}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Feature Cards Section */}
      <motion.div 
        variants={cardsContainerVariants}
        initial="hidden"
        animate={cardsControls}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4"
      >
        {featureCards.map((card, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ 
              scale: 1.03, 
              boxShadow: `0 0 15px rgba(249, 115, 22, 0.4)`,
              transition: { duration: 0.2 }
            }}
            className="bg-black rounded-lg p-5 border border-orange-500 flex flex-col"
          >
            <div className="flex items-center justify-center bg-gray-800 rounded-full w-12 h-12 mb-4">
              {card.icon}
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">{card.title}</h3>
            <p className="text-gray-400 text-sm">{card.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default OneLinkFeatureCards;