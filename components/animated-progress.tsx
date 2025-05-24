"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"

interface AnimatedProgressProps {
  value: number
  max?: number
  color?: string
  height?: number
  label?: string
  showValue?: boolean
  delay?: number
  className?: string
}

export function AnimatedProgress({
  value,
  max = 100,
  color = "#00b4d8",
  height = 8,
  label,
  showValue = true,
  delay = 0,
  className = "",
}: AnimatedProgressProps) {
  const [progress, setProgress] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setProgress(value)
      }, delay * 1000)
      return () => clearTimeout(timer)
    }
  }, [isInView, value, delay])

  const percentage = (progress / max) * 100

  return (
    <div ref={ref} className={`space-y-2 ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label && <span className="text-sm font-medium">{label}</span>}
          {showValue && (
            <motion.span
              className="text-sm text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.5, delay: delay + 0.5 }}
            >
              {progress}/{max}
            </motion.span>
          )}
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full overflow-hidden" style={{ height: `${height}px` }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: 1,
            delay: delay,
            ease: "easeOut",
          }}
        />
      </div>
    </div>
  )
}
