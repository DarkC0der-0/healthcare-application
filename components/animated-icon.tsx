"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

interface AnimatedIconProps {
  icon: ReactNode
  text?: string
  color?: string
  hoverColor?: string
  size?: "sm" | "md" | "lg"
  onClick?: () => void
  className?: string
}

export function AnimatedIcon({
  icon,
  text,
  color = "bg-cyan-100",
  hoverColor = "bg-cyan-200",
  size = "md",
  onClick,
  className = "",
}: AnimatedIconProps) {
  const sizeClasses = {
    sm: "p-2",
    md: "p-3",
    lg: "p-4",
  }

  const iconSizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }

  return (
    <motion.div
      className={`flex flex-col items-center ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`${color} ${sizeClasses[size]} rounded-full cursor-pointer transition-colors hover:${hoverColor}`}
        onClick={onClick}
        whileHover={{
          rotate: [0, -10, 10, -10, 0],
          transition: { duration: 0.5 },
        }}
      >
        <motion.div className={`text-cyan-700 ${iconSizeClasses[size]}`}>{icon}</motion.div>
      </motion.div>
      {text && <span className="mt-2 text-sm text-gray-600">{text}</span>}
    </motion.div>
  )
}
