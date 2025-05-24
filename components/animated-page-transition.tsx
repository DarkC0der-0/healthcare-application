"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

interface AnimatedPageTransitionProps {
  children: ReactNode
  className?: string
}

export function AnimatedPageTransition({ children, className = "" }: AnimatedPageTransitionProps) {
  const variants = {
    hidden: { opacity: 0 },
    enter: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  }

  return (
    <motion.div variants={variants} initial="hidden" animate="enter" exit="exit" className={className}>
      {children}
    </motion.div>
  )
}
