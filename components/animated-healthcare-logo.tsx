"use client"

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface AnimatedHealthcareLogoProps {
  className?: string
}

const AnimatedHealthcareLogo: React.FC<AnimatedHealthcareLogoProps> = ({ className = "" }) => {
  // SVG animation variants
  const pulseVariants = {
    initial: { scale: 1 },
    animate: { 
      scale: [1, 1.05, 1],
      transition: { 
        repeat: Infinity, 
        duration: 2,
        ease: "easeInOut"
      }
    }
  }

  const rotateVariants = {
    initial: { rotate: 0 },
    animate: { 
      rotate: 360,
      transition: { 
        repeat: Infinity, 
        duration: 20,
        ease: "linear"
      }
    }
  }

  const pathVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { 
      pathLength: 1, 
      opacity: 1,
      transition: { 
        duration: 2,
        ease: "easeInOut"
      }
    }
  }

  const floatVariants = {
    initial: { y: 0 },
    animate: { 
      y: [0, -5, 0, 5, 0],
      transition: { 
        repeat: Infinity, 
        duration: 5,
        ease: "easeInOut"
      }
    }
  }

  const fadeInVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 1
      }
    }
  }

  return (
    <motion.div 
      className={`w-32 h-32 ${className}`}
      initial="initial"
      animate="animate"
      variants={floatVariants}
    >
      <svg 
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background circle */}
        <motion.circle 
          cx="50" 
          cy="50" 
          r="45" 
          fill="#0088cc"
          variants={pulseVariants}
        />

        {/* DNA helix representation */}
        <motion.g variants={rotateVariants}>
          <motion.path
            d="M35,25 Q50,50 35,75"
            stroke="white"
            strokeWidth="2"
            fill="none"
            variants={pathVariants}
          />
          <motion.path
            d="M65,25 Q50,50 65,75"
            stroke="white"
            strokeWidth="2"
            fill="none"
            variants={pathVariants}
          />
          
          {/* DNA rungs */}
          <motion.path
            d="M35,30 L65,30"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            variants={pathVariants}
          />
          <motion.path
            d="M35,40 L65,40"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            variants={pathVariants}
          />
          <motion.path
            d="M35,50 L65,50"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            variants={pathVariants}
          />
          <motion.path
            d="M35,60 L65,60"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            variants={pathVariants}
          />
          <motion.path
            d="M35,70 L65,70"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            variants={pathVariants}
          />
        </motion.g>

        {/* Heartbeat line */}
        <motion.path
          d="M25,50 L35,50 L40,35 L45,65 L50,50 L55,50 L60,40 L65,60 L70,50 L75,50"
          stroke="#ffffff"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset="200"
          animate={{ 
            strokeDashoffset: 0,
            transition: {
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
              repeatType: "reverse"
            }
          }}
        />

        {/* Medical cross */}
        <motion.g variants={fadeInVariants}>
          <motion.rect
            x="45"
            y="20"
            width="10"
            height="25"
            rx="2"
            fill="#ffffff"
            variants={pulseVariants}
          />
          <motion.rect
            x="37.5"
            y="27.5"
            width="25"
            height="10"
            rx="2"
            fill="#ffffff"
            variants={pulseVariants}
          />
        </motion.g>

        {/* Pulsing circles representing molecules */}
        <motion.circle
          cx="35"
          cy="30"
          r="3"
          fill="#ffffff"
          animate={{ 
            r: [3, 4, 3],
            opacity: [0.7, 1, 0.7],
            transition: { 
              repeat: Infinity, 
              duration: 1.5,
              ease: "easeInOut",
              delay: 0.2
            }
          }}
        />
        <motion.circle
          cx="65"
          cy="40"
          r="3"
          fill="#ffffff"
          animate={{ 
            r: [3, 4, 3],
            opacity: [0.7, 1, 0.7],
            transition: { 
              repeat: Infinity, 
              duration: 1.5,
              ease: "easeInOut",
              delay: 0.5
            }
          }}
        />
        <motion.circle
          cx="35"
          cy="60"
          r="3"
          fill="#ffffff"
          animate={{ 
            r: [3, 4, 3],
            opacity: [0.7, 1, 0.7],
            transition: { 
              repeat: Infinity, 
              duration: 1.5,
              ease: "easeInOut",
              delay: 0.8
            }
          }}
        />
        <motion.circle
          cx="65"
          cy="70"
          r="3"
          fill="#ffffff"
          animate={{ 
            r: [3, 4, 3],
            opacity: [0.7, 1, 0.7],
            transition: { 
              repeat: Infinity, 
              duration: 1.5,
              ease: "easeInOut",
              delay: 1.1
            }
          }}
        />
      </svg>
    </motion.div>
  )
}

export default AnimatedHealthcareLogo
