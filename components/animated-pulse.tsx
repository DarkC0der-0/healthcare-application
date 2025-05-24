"use client"

import { motion } from "framer-motion"

interface AnimatedPulseProps {
  color?: string
  size?: number
  duration?: number
  className?: string
}

export function AnimatedPulse({
  color = "rgba(0, 180, 216, 0.4)",
  size = 100,
  duration = 2,
  className = "",
}: AnimatedPulseProps) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="absolute rounded-full"
        style={{
          backgroundColor: color,
          width: size,
          height: size,
          left: -size / 2,
          top: -size / 2,
        }}
        animate={{
          scale: [0.1, 1.2, 0.1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: duration,
          ease: "easeInOut",
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          backgroundColor: color,
          width: size,
          height: size,
          left: -size / 2,
          top: -size / 2,
        }}
        animate={{
          scale: [0.1, 1.5, 0.1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          duration: duration,
          ease: "easeInOut",
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          delay: duration / 3,
        }}
      />
    </div>
  )
}
