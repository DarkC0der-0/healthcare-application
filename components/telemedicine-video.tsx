"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { AnimatedCard } from "./animated-card"
import { AnimatedIcon } from "./animated-icon"
import { Video, Mic, MicOff, VideoOff, Phone, Users, Volume2, ScreenShare, MonitorStop } from "lucide-react"

export function TelemedicineVideo({ appointmentId, doctorName, patientName, onEndCall }) {
  const [callStatus, setCallStatus] = useState("waiting") // waiting, connecting, active, ended
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [activeTab, setActiveTab] = useState("video")
  const [volume, setVolume] = useState([75])
  const [participants, setParticipants] = useState([
    { id: 1, name: doctorName || "Dr. Smith", role: "Doctor", isConnected: false },
    { id: 2, name: patientName || "John Doe", role: "Patient", isConnected: true },
  ])
  const [messages, setMessages] = useState([
    { id: 1, sender: "System", text: "Waiting for doctor to join...", timestamp: new Date().toISOString() },
  ])
  const [newMessage, setNewMessage] = useState("")

  const localVideoRef = useRef(null)
  const remoteVideoRef = useRef(null)
  const chatContainerRef = useRef(null)

  // Simulate doctor joining after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCallStatus("connecting")

      const connectingTimer = setTimeout(() => {
        setCallStatus("active")
        setParticipants((prev) => prev.map((p) => (p.role === "Doctor" ? { ...p, isConnected: true } : p)))
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "System",
            text: `${doctorName || "Dr. Smith"} has joined the call`,
            timestamp: new Date().toISOString(),
          },
        ])
      }, 2000)

      return () => clearTimeout(connectingTimer)
    }, 5000)

    return () => clearTimeout(timer)
  }, [doctorName])

  // Scroll chat to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages])

  // Simulate accessing camera (in a real app, this would use WebRTC)
  useEffect(() => {
    if (localVideoRef.current && !isVideoOff) {
      // In a real app, this would be:
      // navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      //   .then(stream => {
      //     localVideoRef.current.srcObject = stream
      //   })

      // For demo purposes, we'll just show a placeholder
      const canvas = document.createElement("canvas")
      canvas.width = 640
      canvas.height = 480
      const ctx = canvas.getContext("2d")

      if (ctx) {
        // Draw a placeholder "video"
        const drawPlaceholder = () => {
          if (!localVideoRef.current || isVideoOff) return

          ctx.fillStyle = "#f0f4f8"
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          ctx.fillStyle = "#64748b"
          ctx.font = "24px sans-serif"
          ctx.textAlign = "center"
          ctx.fillText("Your camera", canvas.width / 2, canvas.height / 2)

          // Create a "fake" video stream from the canvas
          localVideoRef.current.srcObject = canvas.captureStream()

          requestAnimationFrame(drawPlaceholder)
        }

        drawPlaceholder()
      }
    }
  }, [isVideoOff])

  // Simulate remote video
  useEffect(() => {
    if (remoteVideoRef.current && callStatus === "active") {
      const canvas = document.createElement("canvas")
      canvas.width = 640
      canvas.height = 480
      const ctx = canvas.getContext("2d")

      if (ctx) {
        // Draw a placeholder "video"
        const drawPlaceholder = () => {
          if (!remoteVideoRef.current || callStatus !== "active") return

          ctx.fillStyle = "#f0f4f8"
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          ctx.fillStyle = "#64748b"
          ctx.font = "24px sans-serif"
          ctx.textAlign = "center"
          ctx.fillText(`${doctorName || "Dr. Smith"}'s camera`, canvas.width / 2, canvas.height / 2)

          // Create a "fake" video stream from the canvas
          remoteVideoRef.current.srcObject = canvas.captureStream()

          requestAnimationFrame(drawPlaceholder)
        }

        drawPlaceholder()
      }
    }
  }, [callStatus, doctorName])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        sender: patientName || "You",
        text: newMessage,
        timestamp: new Date().toISOString(),
      },
    ])

    setNewMessage("")

    // Simulate doctor response after 2 seconds
    if (callStatus === "active") {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: doctorName || "Dr. Smith",
            text: "Thank you for sharing. Let me review your symptoms.",
            timestamp: new Date().toISOString(),
          },
        ])
      }, 2000)
    }
  }

  const handleEndCall = () => {
    setCallStatus("ended")

    // In a real app, you would clean up WebRTC connections here

    if (onEndCall) {
      setTimeout(() => {
        onEndCall()
      }, 2000)
    }
  }

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing)

    // In a real app, this would use the Screen Capture API:
    // if (!isScreenSharing) {
    //   navigator.mediaDevices.getDisplayMedia({ video: true })
    //     .then(stream => {
    //       // Handle screen sharing stream
    //     })
    // } else {
    //   // Stop screen sharing
    // }
  }

  return (
    <AnimatedCard>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Telemedicine Consultation
          </CardTitle>
          <CardDescription>
            {callStatus === "waiting" && "Waiting for your doctor to join..."}
            {callStatus === "connecting" && "Connecting to your doctor..."}
            {callStatus === "active" && `In call with ${doctorName || "Dr. Smith"}`}
            {callStatus === "ended" && "Call ended"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {callStatus === "ended" ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <AnimatedIcon>
                <Phone className="h-16 w-16 text-green-500 mb-4" />
              </AnimatedIcon>
              <h3 className="text-xl font-semibold mb-2">Call Completed</h3>
              <p className="text-gray-500 mb-6">
                Your telemedicine consultation has ended. A summary will be added to your medical records.
              </p>
              <Button onClick={() => (window.location.href = "/appointments")}>Return to Appointments</Button>
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="video">Video</TabsTrigger>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="participants">Participants</TabsTrigger>
              </TabsList>

              <TabsContent value="video" className="space-y-4">
                <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  {/* Remote video (doctor) */}
                  <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />

                  {/* Local video (patient) - picture-in-picture */}
                  <div className="absolute bottom-4 right-4 w-1/4 aspect-video bg-gray-200 rounded overflow-hidden shadow-lg">
                    <video
                      ref={localVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className={`w-full h-full object-cover ${isVideoOff ? "hidden" : ""}`}
                    />
                    {isVideoOff && (
                      <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white">
                        <VideoOff className="h-8 w-8" />
                      </div>
                    )}
                  </div>

                  {/* Status indicator */}
                  {callStatus === "waiting" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white">
                      <div className="text-center">
                        <div className="animate-pulse mb-4">
                          <Users className="h-16 w-16 mx-auto" />
                        </div>
                        <p className="text-xl font-medium">Waiting for doctor to join...</p>
                      </div>
                    </div>
                  )}

                  {callStatus === "connecting" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white">
                      <div className="text-center">
                        <div className="mb-4">
                          <div className="animate-spin h-16 w-16 border-4 border-t-transparent border-white rounded-full mx-auto"></div>
                        </div>
                        <p className="text-xl font-medium">Connecting...</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                  <Button
                    variant={isMuted ? "destructive" : "secondary"}
                    size="icon"
                    onClick={() => setIsMuted(!isMuted)}
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </Button>

                  <Button
                    variant={isVideoOff ? "destructive" : "secondary"}
                    size="icon"
                    onClick={() => setIsVideoOff(!isVideoOff)}
                    title={isVideoOff ? "Turn on camera" : "Turn off camera"}
                  >
                    {isVideoOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                  </Button>

                  <Button
                    variant={isScreenSharing ? "destructive" : "secondary"}
                    size="icon"
                    onClick={toggleScreenShare}
                    title={isScreenSharing ? "Stop sharing" : "Share screen"}
                  >
                    {isScreenSharing ? <MonitorStop className="h-5 w-5" /> : <ScreenShare className="h-5 w-5" />}
                  </Button>

                  <Button variant="destructive" onClick={handleEndCall} title="End call">
                    <Phone className="h-5 w-5 mr-2" /> End Call
                  </Button>
                </div>

                <div className="flex items-center space-x-4 pt-2">
                  <Volume2 className="h-5 w-5 text-gray-500" />
                  <Slider value={volume} max={100} step={1} onValueChange={setVolume} className="flex-1" />
                </div>
              </TabsContent>

              <TabsContent value="chat">
                <div ref={chatContainerRef} className="h-[400px] overflow-y-auto border rounded-lg p-4 mb-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`mb-4 ${message.sender === "System" ? "text-center" : ""}`}>
                      {message.sender !== "System" && <div className="font-semibold">{message.sender}</div>}
                      <div
                        className={`p-3 rounded-lg ${
                          message.sender === "System"
                            ? "bg-gray-100 text-gray-500 text-sm inline-block"
                            : message.sender === (patientName || "You")
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-200"
                        }`}
                      >
                        {message.text}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Button type="submit">Send</Button>
                </form>
              </TabsContent>

              <TabsContent value="participants">
                <div className="space-y-4">
                  {participants.map((participant) => (
                    <div key={participant.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">{participant.name}</div>
                        <div className="text-sm text-gray-500">{participant.role}</div>
                      </div>
                      <div
                        className={`flex items-center ${participant.isConnected ? "text-green-500" : "text-gray-400"}`}
                      >
                        <div
                          className={`h-2 w-2 rounded-full mr-2 ${participant.isConnected ? "bg-green-500" : "bg-gray-400"}`}
                        ></div>
                        {participant.isConnected ? "Connected" : "Waiting"}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
        <CardFooter className="text-xs text-gray-500">
          <div className="w-full flex justify-between items-center">
            <div>Appointment ID: {appointmentId || "APT12345"}</div>
            <div className="flex items-center">
              <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
              Secure encrypted connection
            </div>
          </div>
        </CardFooter>
      </Card>
    </AnimatedCard>
  )
}
