import React, { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const OnboardingForm = () => {
  const [formRef, formInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [gradientRef, gradientInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const formControls = useAnimation()
  const gradientControls = useAnimation()

  useEffect(() => {
    if (formInView) {
      formControls.start('visible')
    }
  }, [formControls, formInView])

  useEffect(() => {
    if (gradientInView) {
      gradientControls.start('visible')
    }
  }, [gradientControls, gradientInView])

  // Animation variants
  const formVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  const gradientVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        duration: 0.8,
        ease: 'easeOut',
        delayChildren: 0.8,
        staggerChildren: 0.1
      }
    }
  }

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  return (
    <div className="w-full mt-12 px-4 sm:px-6 md:px-8 lg:px-10 overflow-hidden">
      <motion.div
        ref={formRef}
        initial="hidden"
        animate={formControls}
        variants={formVariants}
        className="w-full max-w-[1130px] mx-auto"
      >
        <iframe 
          className="w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[850px] rounded-lg" 
          src="https://www.thecapitalhub.in/datahub/forms/wtl/742dac90dbb28b4bc7ca371b8ed9f4b9" 
          frameBorder="0" 
          sandbox="allow-top-navigation allow-forms allow-scripts allow-same-origin allow-popups" 
          allowFullScreen
        />
      </motion.div>

      <motion.div
        ref={gradientRef}
        initial="hidden"
        animate={gradientControls}
        variants={gradientVariants}
        className="bg-gradient-to-r from-transparent via-orange-500 to-transparent my-6 sm:my-8 md:my-10 w-full max-w-[1130px] mx-auto h-[80px] sm:h-[90px] md:h-[100px] rounded-lg relative overflow-hidden flex items-center justify-center"
      >
        <motion.h2 
          className="text-2xl sm:text-3xl md:text-4xl font-bold flex justify-center items-center text-white z-10 w-full text-center px-4"
          variants={textVariants}
        >
          {"OneLink, One Chance—Create Yours Now!".split('').map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.05 * index
                  }
                }
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h2>
      </motion.div>
    </div>
  )
}

export default OnboardingForm