"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock data for health metrics
const heartRateData = [
  { day: "Mon", value: 72 },
  { day: "Tue", value: 75 },
  { day: "Wed", value: 70 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 82 },
  { day: "Sat", value: 68 },
  { day: "Sun", value: 71 },
]

const bloodPressureData = [
  { day: "Mon", systolic: 120, diastolic: 80 },
  { day: "Tue", systolic: 122, diastolic: 82 },
  { day: "Wed", systolic: 119, diastolic: 79 },
  { day: "Thu", systolic: 125, diastolic: 83 },
  { day: "Fri", systolic: 130, diastolic: 85 },
  { day: "Sat", systolic: 118, diastolic: 78 },
  { day: "Sun", systolic: 121, diastolic: 81 },
]

const sleepData = [
  { day: "Mon", value: 7.2 },
  { day: "Tue", value: 6.8 },
  { day: "Wed", value: 7.5 },
  { day: "Thu", value: 6.5 },
  { day: "Fri", value: 6.0 },
  { day: "Sat", value: 8.2 },
  { day: "Sun", value: 7.8 },
]

const activityData = [
  { day: "Mon", steps: 8500, calories: 320 },
  { day: "Tue", steps: 7200, calories: 280 },
  { day: "Wed", steps: 9100, calories: 350 },
  { day: "Thu", steps: 6800, calories: 260 },
  { day: "Fri", steps: 7500, calories: 290 },
  { day: "Sat", steps: 10200, calories: 380 },
  { day: "Sun", steps: 5500, calories: 210 },
]

const healthDistributionData = [
  { name: "Exercise", value: 35 },
  { name: "Diet", value: 30 },
  { name: "Sleep", value: 20 },
  { name: "Stress Management", value: 15 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"]

export function AnimatedChart() {
  const [activeTab, setActiveTab] = useState("heart-rate")
  const [isAnimated, setIsAnimated] = useState(false)

  useEffect(() => {
    setIsAnimated(false)
    const timer = setTimeout(() => setIsAnimated(true), 100)
    return () => clearTimeout(timer)
  }, [activeTab])

  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Health Metrics</CardTitle>
        <CardDescription>Track your health metrics over time</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="heart-rate">Heart Rate</TabsTrigger>
            <TabsTrigger value="blood-pressure">Blood Pressure</TabsTrigger>
            <TabsTrigger value="sleep">Sleep</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="distribution">Health Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="heart-rate">
            <motion.div
              variants={chartVariants}
              initial="hidden"
              animate={isAnimated ? "visible" : "hidden"}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={heartRateData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis domain={[60, 90]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#00b4d8"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </TabsContent>

          <TabsContent value="blood-pressure">
            <motion.div
              variants={chartVariants}
              initial="hidden"
              animate={isAnimated ? "visible" : "hidden"}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bloodPressureData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis domain={[70, 140]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="systolic"
                    stroke="#0077b6"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                  <Line
                    type="monotone"
                    dataKey="diastolic"
                    stroke="#00b4d8"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </TabsContent>

          <TabsContent value="sleep">
            <motion.div
              variants={chartVariants}
              initial="hidden"
              animate={isAnimated ? "visible" : "hidden"}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sleepData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis domain={[5, 9]} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#0077b6"
                    fill="#00b4d8"
                    fillOpacity={0.3}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </TabsContent>

          <TabsContent value="activity">
            <motion.div
              variants={chartVariants}
              initial="hidden"
              animate={isAnimated ? "visible" : "hidden"}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" orientation="left" stroke="#0077b6" />
                  <YAxis yAxisId="right" orientation="right" stroke="#00b4d8" />
                  <Tooltip />
                  <Bar
                    yAxisId="left"
                    dataKey="steps"
                    fill="#0077b6"
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="calories"
                    fill="#00b4d8"
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </TabsContent>

          <TabsContent value="distribution">
            <motion.div
              variants={chartVariants}
              initial="hidden"
              animate={isAnimated ? "visible" : "hidden"}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  >
                    {healthDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
