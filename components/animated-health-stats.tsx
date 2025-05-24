"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/animated-counter"
import { AnimatedProgress } from "@/components/animated-progress"
import { Heart, Activity, Moon, Droplet } from "lucide-react"

export function AnimatedHealthStats() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Overview</CardTitle>
        <CardDescription>Your current health metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-red-100 p-3 rounded-full">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-medium">Heart Rate</h3>
                <div className="flex items-baseline">
                  <AnimatedCounter from={0} to={72} duration={2} className="text-2xl font-bold" />
                  <span className="text-sm text-gray-500 ml-1">bpm</span>
                </div>
              </div>
            </div>
            <AnimatedProgress value={72} max={200} color="#ef4444" label="Resting Heart Rate" delay={0.2} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">Daily Activity</h3>
                <div className="flex items-baseline">
                  <AnimatedCounter
                    from={0}
                    to={8547}
                    duration={2}
                    formatter={(value) => value.toLocaleString()}
                    className="text-2xl font-bold"
                  />
                  <span className="text-sm text-gray-500 ml-1">steps</span>
                </div>
              </div>
            </div>
            <AnimatedProgress value={8547} max={10000} color="#3b82f6" label="Steps Goal" delay={0.3} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-indigo-100 p-3 rounded-full">
                <Moon className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-medium">Sleep</h3>
                <div className="flex items-baseline">
                  <AnimatedCounter
                    from={0}
                    to={7.5}
                    duration={2}
                    formatter={(value) => value.toFixed(1)}
                    className="text-2xl font-bold"
                  />
                  <span className="text-sm text-gray-500 ml-1">hours</span>
                </div>
              </div>
            </div>
            <AnimatedProgress value={7.5} max={9} color="#6366f1" label="Sleep Quality" delay={0.4} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-cyan-100 p-3 rounded-full">
                <Droplet className="h-6 w-6 text-cyan-600" />
              </div>
              <div>
                <h3 className="font-medium">Hydration</h3>
                <div className="flex items-baseline">
                  <AnimatedCounter
                    from={0}
                    to={1.8}
                    duration={2}
                    formatter={(value) => value.toFixed(1)}
                    className="text-2xl font-bold"
                  />
                  <span className="text-sm text-gray-500 ml-1">liters</span>
                </div>
              </div>
            </div>
            <AnimatedProgress value={1.8} max={2.5} color="#0891b2" label="Daily Water Intake" delay={0.5} />
          </motion.div>
        </motion.div>
      </CardContent>
    </Card>
  )
}
