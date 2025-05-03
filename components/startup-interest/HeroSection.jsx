"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import AnimatedHeroBackground from "../AnimatedHeroBackground";
import CustomButton from "../Shared/CustomButton";

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Start animations after component mounts
        setIsVisible(true);
    }, []);

    // Text animation variants
    const titleVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.6 } }
    };

    const textRevealVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    };

    const wordsVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: (custom) => ({
            opacity: 1,
            scale: 1,
            transition: {
                delay: custom * 0.2,
                duration: 0.5,
                type: "spring",
                stiffness: 200,
                damping: 10
            }
        })
    };

    const fadeInVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: (custom) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: 1.2 + (custom * 0.2),
                duration: 0.7,
                ease: "easeOut"
            }
        })
    };

    return (
        <section className="relative lg:min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
            {/* Animated background */}
            <AnimatedHeroBackground />
            <div className="absolute inset-0 bg-black/40 -z-10" />
            <div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

            <motion.div
                className="relative z-10 max-w-6xl mx-auto text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >

                <motion.h1
                    className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
                    variants={titleVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                >
                    <motion.span>Unlock the Power of Networking:</motion.span>{" "}
                    <br />
                    <motion.div className="mt-2 inline-flex flex-wrap justify-center items-center gap-2">
                        <motion.span
                            variants={textRevealVariants}
                            initial="hidden"
                            animate={isVisible ? "visible" : "hidden"}
                            transition={{ delay: 0.6 }}
                        >
                            Capital Hub for
                        </motion.span>{" "}

                        <motion.span
                            variants={wordsVariants}
                            initial="hidden"
                            animate={isVisible ? "visible" : "hidden"}
                            custom={1}
                            className="text-orange-500 inline-block"
                        >
                            Startups
                        </motion.span>{" "}

                        <motion.span
                            variants={wordsVariants}
                            initial="hidden"
                            animate={isVisible ? "visible" : "hidden"}
                            custom={1.5}
                            className="inline-block"
                        >
                            and
                        </motion.span>{" "}

                        <motion.span
                            variants={wordsVariants}
                            initial="hidden"
                            animate={isVisible ? "visible" : "hidden"}
                            custom={2}
                            className="text-lime-400 inline-block"
                        >
                            Investors
                        </motion.span>
                    </motion.div>
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl mb-4 max-w-3xl mx-auto text-gray-400"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    custom={0}
                >
                    Capital Hub is a dynamic platform that connects startups with investors, streamlining fundraising for faster growth
                </motion.p>

                <motion.p
                    className="text-base md:text-lg mb-4 max-w-2xl mx-auto text-gray-400"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    custom={1}
                >
                    We empower entrepreneurs and give investors exclusive access to vetted opportunities, </motion.p>

                <motion.p
                    className="text-base md:text-lg mb-8 max-w-2xl mx-auto text-gray-400"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    custom={2}
                >
                    with smart tools, seamless compliance, and strategic partnerships to fuel success.</motion.p>

                <motion.div
                    variants={fadeInVariants}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    custom={3}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <button></button>
                </motion.div>
            </motion.div>
        </section>
    );
}
