"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Camera, Mic, MicOff, Phone, Video, VideoOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "@/hooks/use-toast"

interface TelehealthWaitingRoomProps {
  sessionId: string
}

export function TelehealthWaitingRoom({ sessionId }: TelehealthWaitingRoomProps) {
  const router = useRouter()
  const [isVideoEnabled, setIsVideoEnabled] = useState(true)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [waitTime, setWaitTime] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const [doctorInfo, setDoctorInfo] = useState({
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    avatar: "/placeholder-user.jpg",
  })

  // Simulate increasing wait time
  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTime((prev) => prev + 1)
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  // Simulate doctor joining after 2-5 minutes
  useEffect(() => {
    const timeout = setTimeout(
      () => {
        setIsReady(true)
        toast({
          title: "Doctor is ready",
          description: `${doctorInfo.name} is ready to see you now.`,
        })
      },
      Math.floor(Math.random() * (300000 - 120000) + 120000),
    ) // 2-5 minutes

    return () => clearTimeout(timeout)
  }, [doctorInfo.name])

  const formatWaitTime = (minutes: number) => {
    if (minutes < 1) {
      return "Less than a minute"
    } else if (minutes === 1) {
      return "1 minute"
    } else {
      return `${minutes} minutes`
    }
  }

  const handleJoinSession = () => {
    router.push(`/telehealth/session/${sessionId}`)
  }

  const handleLeaveWaitingRoom = () => {
    if (confirm("Are you sure you want to leave the waiting room? Your appointment will be cancelled.")) {
      router.push("/appointments")
    }
  }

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <motion.div className="w-full max-w-4xl" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants} className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Telehealth Waiting Room</h1>
          <p className="text-gray-500">
            {isReady ? "Your doctor is ready to see you now" : "Please wait for your doctor to join the session"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden">
              <div className="bg-black h-[300px] md:h-[400px] relative flex items-center justify-center">
                {isVideoEnabled ? (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <Camera className="h-12 w-12 text-gray-500" />
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src="/placeholder-user.jpg" alt="Your avatar" />
                      <AvatarFallback>YA</AvatarFallback>
                    </Avatar>
                    <p className="text-white">Camera is off</p>
                  </div>
                )}

                <div className="absolute bottom-4 right-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700 rounded-full h-10 w-10"
                    onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                  >
                    {isAudioEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700 rounded-full h-10 w-10"
                    onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                  >
                    {isVideoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                  </Button>
                </div>
              </div>
              <CardFooter className="flex justify-between p-4">
                <Button variant="outline" onClick={handleLeaveWaitingRoom} className="text-red-600">
                  <Phone className="h-4 w-4 mr-2 rotate-135" />
                  Leave Waiting Room
                </Button>
                <Button className="bg-green-600 hover:bg-green-700" onClick={handleJoinSession} disabled={!isReady}>
                  {isReady ? "Join Session Now" : "Waiting for Doctor..."}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Appointment Details</CardTitle>
                <CardDescription>Your telehealth appointment information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={doctorInfo.avatar || "/placeholder.svg"} alt={doctorInfo.name} />
                    <AvatarFallback>{doctorInfo.name.substring(4, 6)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{doctorInfo.name}</h3>
                    <p className="text-sm text-gray-500">{doctorInfo.specialty}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Appointment ID:</span>
                    <span>{sessionId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span>{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Status:</span>
                    <span className={isReady ? "text-green-600 font-medium" : "text-yellow-600 font-medium"}>
                      {isReady ? "Ready to Join" : "In Waiting Room"}
                    </span>
                  </div>
                  {!isReady && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Estimated Wait:</span>
                      <span>{formatWaitTime(waitTime)}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Waiting Room Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="bg-cyan-100 text-cyan-800 rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      1
                    </span>
                    <span>Ensure you're in a quiet, well-lit environment with minimal background noise.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-cyan-100 text-cyan-800 rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      2
                    </span>
                    <span>Have your list of symptoms, questions, and any medications ready to discuss.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-cyan-100 text-cyan-800 rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      3
                    </span>
                    <span>Test your camera and microphone before the doctor joins.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-cyan-100 text-cyan-800 rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      4
                    </span>
                    <span>Ensure your device is charged or plugged in for the duration of the appointment.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
