"use client"
import React from 'react'
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Search, BarChart3, Users, Briefcase, ChevronDown } from 'lucide-react';

const SimpleStep = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const containerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    
    // Check if we're on mobile
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        // Check on initial render
        checkIfMobile();
        
        // Add event listener for window resize
        window.addEventListener('resize', checkIfMobile);
        
        // Cleanup
        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);
    
    const cardData = [
        {
          id: 1,
          title: "Create Your Profile",
          description: "Set up your startup profile in minutes and connect with the right investors.",
          icon: <Zap className="text-orange-500" size={24} />
        },
        {
          id: 2,
          title: "Build Documents with OneLink",
          description: "Share all your key documents, pitch decks, and updates with just one link.",
          icon: <Search className="text-blue-500" size={24} />
        },
        {
          id: 3,
          title: "Explore 1000+ Investors & 500+ VCs",
          description: "Discover a vast network of investors and venture capitalists ready to fuel your expansion.",
          icon: <BarChart3 className="text-green-500" size={24} />
        },
        {
          id: 4,
          title: "Connect with Mentors & Investors",
          description: "Gain insights from industry experts and build valuable relationships with mentors and investors.",
          icon: <Users className="text-purple-500" size={24} />
        },
        {
          id: 5,
          title: "Raise Investments Efficiently",
          description: "Reach the right investors and raise funding with ease to take your startup to the next level.",
          icon: <Briefcase className="text-pink-500" size={24} />
        }
    ];
    
    // Container animation for when cards are being dealt like in a casino
    const containerVariants = {
        stacked: {},
        expanded: {
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.05
            }
        }
    };
    
    // Card variants with proper grid alignment
    const cardVariants = {
        stacked: (i) => ({
            x: 0,
            y: i * 6,
            scale: 1 - i * 0.01,
            opacity: 1 - i * 0.08,
            rotateZ: 0,
            zIndex: 5 - i,
            width: '100%',
            transition: { type: "spring", stiffness: 300, damping: 24 }
        }),
        expanded: (i) => {
            return {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
                rotateZ: 0,
                transition: { 
                    type: "spring", 
                    stiffness: 500, 
                    damping: 25,
                    duration: 0.3,
                    delay: i * 0.1
                }
            };
        }
    };

    // Track when mouse enters the container to trigger expansion
    const handleContainerHover = () => {
        if (!isExpanded && !isMobile) {
            setIsExpanded(true);
        }
    };
    
    // Handle button click for mobile
    const handleExpandClick = () => {
        setIsExpanded(true);
    };

    return (
        <div className="mt-12 px-4 container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                Our Simple <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-200">5-Step process</span>
            </h1>
           
            <div className="flex flex-col items-center justify-center py-8">
                <div 
                    className="relative w-full max-w-6xl mx-auto"
                    ref={containerRef}
                    onMouseEnter={handleContainerHover}
                >
                    {!isExpanded && !isMobile && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-16 z-50"
                        >
                            <div className="text-orange-300 mb-2">Hover here to reveal all steps</div>
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="text-2xl text-orange-500"
                            >
                                ↓
                            </motion.div>
                        </motion.div>
                    )}
                    
                    {!isExpanded && isMobile && (
                        <motion.button
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            onClick={handleExpandClick}
                            className="bg-gradient-to-r from-orange-600 to-orange-400 text-white px-6 py-3 rounded-full font-medium flex items-center justify-center mx-auto mb-8 shadow-lg hover:shadow-orange-500/30"
                        >
                            <span>Show All Steps</span>
                            <ChevronDown className="ml-2" size={18} />
                        </motion.button>
                    )}

                    <motion.div
                        className={`
                          ${isExpanded ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col items-center'} 
                          relative
                        `}
                        variants={containerVariants}
                        initial="stacked"
                        animate={isExpanded ? "expanded" : "stacked"}
                    >
                        {cardData.map((card, index) => (
                            <motion.div
                                key={card.id}
                                custom={index}
                                variants={cardVariants}
                                className={`
                                    rounded-lg overflow-hidden bg-black border border-orange-500 shadow-md
                                    ${isExpanded ? 'w-full h-auto' : 'w-full max-w-md h-auto'}
                                    ${!isExpanded && index > 0 ? 'absolute top-0 left-0 right-0 mx-auto' : ''}
                                `}
                                whileHover={
                                    isExpanded ? 
                                    { 
                                        scale: 1.03,
                                        boxShadow: '0 0 15px rgba(249, 115, 22, 0.4)',
                                        transition: { duration: 0.2 }
                                    } : {}
                                }
                                onHoverStart={() => setIsHovering(card.id)}
                                onHoverEnd={() => setIsHovering(null)}
                            >
                                <div className="p-5 flex flex-col sm:flex-row items-start gap-4">
                                    <div className="flex items-center justify-center bg-gray-800 rounded-full w-12 h-12 shrink-0">
                                        {card.icon}
                                    </div>
                                    <div className="text-left">
                                        <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                                        <p className="text-gray-400 text-sm">{card.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-8 text-center"
                        >
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default SimpleStep