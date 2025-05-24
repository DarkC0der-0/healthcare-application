"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Calendar, Clock, FileText, MessageSquare, Search, User, Users, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatedCard } from "@/components/animated-card"
import { AnimatedList } from "@/components/animated-list"
import { AnimatedScrollReveal } from "@/components/animated-scroll-reveal"
import { AnimatedHealthStats } from "@/components/animated-health-stats"
import { AnimatedChart } from "@/components/animated-chart"
import { AnimatedPulse } from "@/components/animated-pulse"

export function DashboardContent() {
  const [searchQuery, setSearchQuery] = useState("")

  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Today, 10:00 AM",
      avatar: "/placeholder-user.jpg",
      status: "Confirmed",
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "Dermatologist",
      date: "Tomorrow, 2:30 PM",
      avatar: "/placeholder-user.jpg",
      status: "Pending",
    },
    {
      id: 3,
      doctor: "Dr. Emily Wilson",
      specialty: "Neurologist",
      date: "May 25, 11:15 AM",
      avatar: "/placeholder-user.jpg",
      status: "Confirmed",
    },
  ]

  const quickActions = [
    { name: "Find Doctor", icon: <Users />, href: "/doctors", color: "bg-blue-100" },
    { name: "Appointments", icon: <Calendar />, href: "/appointments", color: "bg-green-100" },
    { name: "Medical Records", icon: <FileText />, href: "/patient-records", color: "bg-purple-100" },
    { name: "Online Consult", icon: <MessageSquare />, href: "/online-consult", color: "bg-yellow-100" },
    { name: "My Profile", icon: <User />, href: "/profile", color: "bg-pink-100" },
    { name: "Availability", icon: <Clock />, href: "/availability", color: "bg-indigo-100" },
  ]

  const topDoctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      rating: 4.9,
      reviews: 124,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      rating: 4.8,
      reviews: 98,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 3,
      name: "Dr. Emily Wilson",
      specialty: "Neurologist",
      rating: 4.7,
      reviews: 87,
      avatar: "/placeholder-user.jpg",
    },
  ]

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
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      <motion.div
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-gray-500">Welcome back, John Doe</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </motion.div>

      <AnimatedScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <Link key={action.name} href={action.href}>
              <AnimatedCard delay={index * 0.05}>
                <div className="p-4 flex items-center gap-4">
                  <div className={`${action.color} p-3 rounded-full`}>
                    <motion.div
                      className="h-5 w-5 text-gray-700"
                      whileHover={{ rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    >
                      {action.icon}
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="font-medium">{action.name}</h3>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 ml-auto" />
                </div>
              </AnimatedCard>
            </Link>
          ))}
        </div>
      </AnimatedScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AnimatedScrollReveal className="lg:col-span-2" direction="left" threshold={0.2}>
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>You have {upcomingAppointments.length} upcoming appointments</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/appointments">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <AnimatedList
                items={upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar>
                          <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                          <AvatarFallback>{appointment.doctor.substring(4, 6)}</AvatarFallback>
                        </Avatar>
                        {appointment.status === "Confirmed" && (
                          <AnimatedPulse size={40} className="absolute top-0 left-0" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">{appointment.doctor}</h4>
                        <p className="text-sm text-gray-500">{appointment.specialty}</p>
                        <p className="text-sm text-gray-500">{appointment.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={appointment.status === "Confirmed" ? "default" : "outline"}
                        className={
                          appointment.status === "Confirmed"
                            ? "bg-green-100 text-green-800 hover:bg-green-100"
                            : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                        }
                      >
                        {appointment.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                staggerDelay={0.1}
                className="space-y-4"
              />
            </CardContent>
          </Card>
        </AnimatedScrollReveal>

        <AnimatedScrollReveal direction="right" threshold={0.2}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Top Doctors</CardTitle>
              <CardDescription>Highly rated healthcare professionals</CardDescription>
            </CardHeader>
            <CardContent>
              <AnimatedList
                items={topDoctors.map((doctor) => (
                  <div key={doctor.id} className="flex items-center gap-4 mb-4 last:mb-0">
                    <Avatar>
                      <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                      <AvatarFallback>{doctor.name.substring(4, 6)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{doctor.name}</h4>
                      <p className="text-sm text-gray-500">{doctor.specialty}</p>
                      <div className="flex items-center mt-1">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                        >
                          <svg
                            className="w-4 h-4 text-yellow-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </motion.div>
                        <span className="text-sm text-gray-500 ml-1">
                          {doctor.rating} ({doctor.reviews} reviews)
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/doctors/${doctor.id}`}>View</Link>
                    </Button>
                  </div>
                ))}
                staggerDelay={0.1}
              />
              <Button variant="link" className="mt-4 w-full" asChild>
                <Link href="/doctors">View all doctors</Link>
              </Button>
            </CardContent>
          </Card>
        </AnimatedScrollReveal>
      </div>

      <AnimatedScrollReveal direction="up" threshold={0.1} delay={0.2}>
        <AnimatedHealthStats />
      </AnimatedScrollReveal>

      <AnimatedScrollReveal direction="up" threshold={0.1} delay={0.3}>
        <AnimatedChart />
      </AnimatedScrollReveal>

      <AnimatedScrollReveal direction="up" threshold={0.1} delay={0.4}>
        <Card>
          <CardHeader>
            <CardTitle>Health Records</CardTitle>
            <CardDescription>Your recent medical records and test results</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="records">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="records">Medical Records</TabsTrigger>
                <TabsTrigger value="tests">Test Results</TabsTrigger>
                <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
              </TabsList>
              <TabsContent value="records" className="pt-4">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Annual Physical Examination</h4>
                        <p className="text-sm text-gray-500">Dr. Sarah Johnson • May 10, 2023</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Cardiology Consultation</h4>
                        <p className="text-sm text-gray-500">Dr. Michael Chen • March 15, 2023</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="tests" className="pt-4">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Blood Test Results</h4>
                        <p className="text-sm text-gray-500">Lab Corp • April 28, 2023</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">X-Ray Results</h4>
                        <p className="text-sm text-gray-500">City Hospital • February 12, 2023</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="prescriptions" className="pt-4">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Amoxicillin 500mg</h4>
                        <p className="text-sm text-gray-500">Dr. Emily Wilson • May 5, 2023</p>
                        <p className="text-sm text-gray-500">Take 1 capsule 3 times daily for 10 days</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Refill
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Lisinopril 10mg</h4>
                        <p className="text-sm text-gray-500">Dr. Sarah Johnson • March 20, 2023</p>
                        <p className="text-sm text-gray-500">Take 1 tablet daily</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Refill
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </AnimatedScrollReveal>
    </motion.div>
  )
}
