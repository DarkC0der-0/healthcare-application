"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, FileText, ChevronRight, ChevronLeft, Plus } from "lucide-react"

interface TimelineEvent {
  id: string
  title: string
  date: string
  time?: string
  type: string
  description: string
  icon: React.ReactNode
  status?: string
}

interface AnimatedTimelineProps {
  events?: TimelineEvent[]
  title?: string
  description?: string
  className?: string
}

export function AnimatedTimeline({
  events: propEvents,
  title = "Medical Timeline",
  description = "Track your medical history and upcoming appointments",
  className = "",
}: AnimatedTimelineProps) {
  const [activeFilter, setActiveFilter] = useState("all")
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 3 })
  const timelineRef = useRef<HTMLDivElement>(null)

  // Default events if none provided
  const defaultEvents: TimelineEvent[] = [
    {
      id: "1",
      title: "Annual Physical Examination",
      date: "May 10, 2023",
      time: "10:00 AM",
      type: "appointment",
      description: "Routine annual physical examination with Dr. Sarah Johnson.",
      icon: <Calendar className="h-5 w-5" />,
      status: "completed",
    },
    {
      id: "2",
      title: "Blood Test Results",
      date: "May 12, 2023",
      type: "result",
      description: "Received blood test results. All values within normal range.",
      icon: <FileText className="h-5 w-5" />,
      status: "normal",
    },
    {
      id: "3",
      title: "Prescription Refill",
      date: "May 15, 2023",
      type: "medication",
      description: "Refilled prescription for Lisinopril 10mg.",
      icon: <FileText className="h-5 w-5" />,
      status: "active",
    },
    {
      id: "4",
      title: "Cardiology Consultation",
      date: "May 20, 2023",
      time: "2:30 PM",
      type: "appointment",
      description: "Consultation with Dr. Michael Chen regarding heart health.",
      icon: <Calendar className="h-5 w-5" />,
      status: "upcoming",
    },
    {
      id: "5",
      title: "Vaccination",
      date: "May 25, 2023",
      time: "11:15 AM",
      type: "procedure",
      description: "Scheduled for annual flu vaccination.",
      icon: <Calendar className="h-5 w-5" />,
      status: "upcoming",
    },
    {
      id: "6",
      title: "Dermatology Follow-up",
      date: "June 5, 2023",
      time: "9:00 AM",
      type: "appointment",
      description: "Follow-up appointment with Dr. Emily Wilson for eczema treatment.",
      icon: <Calendar className="h-5 w-5" />,
      status: "upcoming",
    },
    {
      id: "7",
      title: "MRI Scan",
      date: "June 10, 2023",
      time: "3:45 PM",
      type: "procedure",
      description: "Scheduled for MRI scan of the knee.",
      icon: <Calendar className="h-5 w-5" />,
      status: "upcoming",
    },
  ]

  const events = propEvents || defaultEvents

  // Filter events based on active filter
  const filteredEvents = events.filter((event) => {
    if (activeFilter === "all") return true
    return event.type === activeFilter
  })

  // Visible events based on range
  const visibleEvents = filteredEvents.slice(visibleRange.start, visibleRange.end)

  // Handle navigation
  const handleNext = () => {
    if (visibleRange.end < filteredEvents.length) {
      setVisibleRange({
        start: visibleRange.start + 1,
        end: visibleRange.end + 1,
      })
    }
  }

  const handlePrev = () => {
    if (visibleRange.start > 0) {
      setVisibleRange({
        start: visibleRange.start - 1,
        end: visibleRange.end - 1,
      })
    }
  }

  // Reset visible range when filter changes
  useEffect(() => {
    setVisibleRange({ start: 0, end: 3 })
  }, [activeFilter])

  // Get status badge color
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "upcoming":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "normal":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "abnormal":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "active":
        return "bg-cyan-100 text-cyan-800 hover:bg-cyan-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  // Get icon background color
  const getIconBgColor = (type: string) => {
    switch (type) {
      case "appointment":
        return "bg-blue-100"
      case "result":
        return "bg-green-100"
      case "medication":
        return "bg-purple-100"
      case "procedure":
        return "bg-yellow-100"
      default:
        return "bg-gray-100"
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Tabs value={activeFilter} onValueChange={setActiveFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="appointment">Appointments</TabsTrigger>
              <TabsTrigger value="result">Results</TabsTrigger>
              <TabsTrigger value="medication">Medications</TabsTrigger>
              <TabsTrigger value="procedure">Procedures</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="flex justify-between items-center mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              disabled={visibleRange.start === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              disabled={visibleRange.end >= filteredEvents.length}
              className="gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div ref={timelineRef} className="relative">
            {/* Timeline line */}
            <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-gray-200" />

            <AnimatePresence mode="popLayout">
              {visibleEvents.length > 0 ? (
                visibleEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="relative pl-12 pb-8 last:pb-0"
                  >
                    {/* Timeline dot */}
                    <motion.div
                      className={`absolute left-0 w-[45px] h-[45px] rounded-full flex items-center justify-center ${getIconBgColor(
                        event.type,
                      )}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: index * 0.1 + 0.2 }}
                    >
                      {event.icon}
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h3 className="font-medium">{event.title}</h3>
                        {event.status && (
                          <Badge variant="outline" className={getStatusColor(event.status)}>
                            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{event.date}</span>
                        </div>
                        {event.time && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            <span>{event.time}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-700">{event.description}</p>
                    </motion.div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 bg-gray-50 rounded-lg"
                >
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No events found</h3>
                  <p className="text-gray-500 mt-1">Try selecting a different filter</p>
                  <Button variant="outline" className="mt-4 gap-2">
                    <Plus className="h-4 w-4" />
                    Add Event
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {filteredEvents.length > 3 && (
            <div className="flex justify-center mt-6">
              <div className="flex gap-1">
                {Array.from({ length: Math.ceil(filteredEvents.length / 3) }).map((_, i) => {
                  const isActive = visibleRange.start === i * 3
                  return (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      className={`w-8 h-8 p-0 rounded-full ${
                        isActive ? "bg-cyan-600 text-white hover:bg-cyan-700" : ""
                      }`}
                      onClick={() => setVisibleRange({ start: i * 3, end: i * 3 + 3 })}
                    >
                      {i + 1}
                    </Button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
