"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, Home, Menu, MessageSquare, User, Users, FileText, LogOut, X, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AnimatedNotification } from "@/components/animated-notification"
import { AppProviders } from "@/components/app-providers"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationCount, setNotificationCount] = useState(3)
  const pathname = usePathname()
  const router = useRouter()

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Doctors", href: "/doctors", icon: Users },
    { name: "Appointments", href: "/appointments", icon: Calendar },
    { name: "Availability", href: "/availability", icon: Clock },
    { name: "Patient Records", href: "/patient-records", icon: FileText },
    { name: "Online Consult", href: "/online-consult", icon: MessageSquare },
    { name: "Profile", href: "/profile", icon: User },
  ]

  // Show a notification after a delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleNotificationClose = () => {
    setShowNotification(false)
    setNotificationCount(Math.max(0, notificationCount - 1))
  }

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  }

  const navItemVariants = {
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <motion.div
        className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg md:hidden"
        variants={sidebarVariants}
        initial="closed"
        animate={sidebarOpen ? "open" : "closed"}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b">
          <div className="flex items-center">
            <div className="bg-cyan-600 p-2 rounded-full mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z" />
              </svg>
            </div>
            <span className="text-lg font-semibold">HealthCare</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="px-2 py-4">
          <div className="flex flex-col items-center p-4 mb-6">
            <Avatar className="w-16 h-16 mb-2">
              <AvatarImage src="/placeholder-user.jpg" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <h3 className="font-medium">John Doe</h3>
            <p className="text-sm text-gray-500">Patient</p>
          </div>
          <nav className="space-y-1">
            <AnimatePresence>
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={navItemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  custom={index}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center px-4 py-3 text-sm font-medium rounded-md",
                      pathname === item.href ? "bg-cyan-50 text-cyan-600" : "text-gray-700 hover:bg-gray-100",
                    )}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon
                      className={cn("mr-3 h-5 w-5", pathname === item.href ? "text-cyan-600" : "text-gray-500")}
                    />
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </nav>
          <div className="mt-auto pt-6 px-4">
            <Button
              variant="outline"
              className="w-full justify-start text-gray-700"
              onClick={() => {
                // Handle logout
                router.push("/login")
              }}
            >
              <LogOut className="mr-3 h-5 w-5 text-gray-500" />
              Logout
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-white border-r">
            <div className="flex items-center flex-shrink-0 px-4 mb-5">
              <div className="bg-cyan-600 p-2 rounded-full mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z" />
                </svg>
              </div>
              <span className="text-lg font-semibold">HealthCare</span>
            </div>
            <div className="flex flex-col items-center px-4 mb-6">
              <Avatar className="w-16 h-16 mb-2">
                <AvatarImage src="/placeholder-user.jpg" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <h3 className="font-medium">John Doe</h3>
              <p className="text-sm text-gray-500">Patient</p>
            </div>
            <nav className="flex-1 px-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200",
                    pathname === item.href ? "bg-cyan-50 text-cyan-600" : "text-gray-700 hover:bg-gray-100",
                  )}
                >
                  <item.icon
                    className={cn("mr-3 h-5 w-5", pathname === item.href ? "text-cyan-600" : "text-gray-500")}
                  />
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="pt-6 px-4">
              <Button
                variant="outline"
                className="w-full justify-start text-gray-700"
                onClick={() => {
                  // Handle logout
                  router.push("/login")
                }}
              >
                <LogOut className="mr-3 h-5 w-5 text-gray-500" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="md:hidden -ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none"
                >
                  <span className="sr-only">Open sidebar</span>
                  <Menu className="h-6 w-6" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Button variant="ghost" size="icon" className="relative" onClick={() => setShowNotification(true)}>
                    <Bell className="h-5 w-5" />
                    {notificationCount > 0 && (
                      <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {notificationCount}
                      </span>
                    )}
                  </Button>
                </div>
                <div className="flex-shrink-0">
                  <Link href="/appointments/book">
                    <Button variant="default" className="bg-cyan-600 hover:bg-cyan-700">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="py-6">
            <div className="px-4 sm:px-6 lg:px-8">{children}</div>
          </div>
        </main>
      </div>

      {/* Notification */}
      {showNotification && (
        <AnimatedNotification
          title="Appointment Reminder"
          message="You have an appointment with Dr. Sarah Johnson tomorrow at 10:00 AM."
          type="info"
          duration={5000}
          onClose={handleNotificationClose}
        />
      )}
    </div>
  )
}
