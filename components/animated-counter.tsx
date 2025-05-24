"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView, useAnimation } from "framer-motion"

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  delay?: number
  formatter?: (value: number) => string
  className?: string
}

export function AnimatedCounter({
  from,
  to,
  duration = 2,
  delay = 0,
  formatter = (value) => value.toString(),
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(from)
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay },
      })

      let startTime: number | null = null
      let animationFrame: number

      const updateCount = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
        const currentCount = Math.floor(from + progress * (to - from))

        setCount(currentCount)

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCount)
        }
      }

      animationFrame = requestAnimationFrame(updateCount)

      return () => cancelAnimationFrame(animationFrame)
    }
  }, [isInView, controls, from, to, duration, delay])

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={controls} className={className}>
      {formatter(count)}
    </motion.div>
  )
}
