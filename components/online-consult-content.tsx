"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Camera,
  ChevronRight,
  FileText,
  ImageIcon,
  Mic,
  Paperclip,
  Phone,
  Search,
  Send,
  Video,
  X,
  MessageSquare,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/hooks/use-toast"

// Mock data for doctors
const doctors = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    avatar: "/placeholder-user.jpg",
    status: "online",
    lastActive: "Active now",
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    avatar: "/placeholder-user.jpg",
    status: "offline",
    lastActive: "Last active 2h ago",
  },
  {
    id: "3",
    name: "Dr. Emily Wilson",
    specialty: "Neurologist",
    avatar: "/placeholder-user.jpg",
    status: "online",
    lastActive: "Active now",
  },
  {
    id: "4",
    name: "Dr. David Lee",
    specialty: "Pediatrician",
    avatar: "/placeholder-user.jpg",
    status: "offline",
    lastActive: "Last active 5h ago",
  },
  {
    id: "5",
    name: "Dr. Jessica Martinez",
    specialty: "Orthopedic Surgeon",
    avatar: "/placeholder-user.jpg",
    status: "online",
    lastActive: "Active now",
  },
]

// Mock conversation data
const conversations = [
  {
    doctorId: "1",
    messages: [
      {
        id: "1",
        sender: "doctor",
        content: "Hello John, how can I help you today?",
        timestamp: "10:30 AM",
        read: true,
      },
      {
        id: "2",
        sender: "patient",
        content: "Hi Dr. Johnson, I've been experiencing chest pain for the past few days.",
        timestamp: "10:32 AM",
        read: true,
      },
      {
        id: "3",
        sender: "doctor",
        content: "I'm sorry to hear that. Can you describe the pain? Is it sharp, dull, or pressure-like?",
        timestamp: "10:35 AM",
        read: true,
      },
      {
        id: "4",
        sender: "patient",
        content: "It's more of a pressure feeling in the center of my chest. Sometimes it radiates to my left arm.",
        timestamp: "10:38 AM",
        read: true,
      },
      {
        id: "5",
        sender: "doctor",
        content: "That's concerning. Have you experienced any shortness of breath, sweating, or nausea with the pain?",
        timestamp: "10:40 AM",
        read: true,
      },
      {
        id: "6",
        sender: "patient",
        content: "Yes, sometimes I feel short of breath, especially when climbing stairs.",
        timestamp: "10:42 AM",
        read: true,
      },
      {
        id: "7",
        sender: "doctor",
        content:
          "Given your symptoms, I recommend you come in for an in-person evaluation as soon as possible. These symptoms could indicate a heart issue that needs prompt attention. Would you like to schedule an appointment for today?",
        timestamp: "10:45 AM",
        read: true,
      },
    ],
  },
  {
    doctorId: "2",
    messages: [
      {
        id: "1",
        sender: "doctor",
        content: "Hello John, what skin concerns can I help you with today?",
        timestamp: "Yesterday",
        read: true,
      },
      {
        id: "2",
        sender: "patient",
        content: "Hi Dr. Chen, I've noticed a rash on my arm that's been there for about a week.",
        timestamp: "Yesterday",
        read: true,
      },
    ],
  },
  {
    doctorId: "3",
    messages: [
      {
        id: "1",
        sender: "patient",
        content: "Hello Dr. Wilson, I've been having frequent headaches lately.",
        timestamp: "2 days ago",
        read: true,
      },
    ],
  },
]

export function OnlineConsultContent() {
  const searchParams = useSearchParams()
  const initialDoctorId = searchParams.get("doctor") || "1"

  const [activeTab, setActiveTab] = useState("messages")
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId)
  const [searchQuery, setSearchQuery] = useState("")
  const [message, setMessage] = useState("")
  const [showNewConsultDialog, setShowNewConsultDialog] = useState(false)
  const [consultType, setConsultType] = useState("message")
  const [consultReason, setConsultReason] = useState("")
  const [showVideoCall, setShowVideoCall] = useState(false)
  const [showAttachmentOptions, setShowAttachmentOptions] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Find the selected doctor
  const selectedDoctor = doctors.find((doctor) => doctor.id === selectedDoctorId)

  // Find the conversation with the selected doctor
  const conversation = conversations.find((conv) => conv.doctorId === selectedDoctorId) || {
    doctorId: selectedDoctorId,
    messages: [],
  }

  // Filter doctors based on search query
  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Scroll to bottom of messages when conversation changes
  useEffect(() => {
    scrollToBottom()
  }, [selectedDoctorId, conversation.messages.length])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = () => {
    if (!message.trim()) return

    // Add new message to the conversation
    const newMessage = {
      id: Date.now().toString(),
      sender: "patient",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    }

    // Find the conversation index
    const conversationIndex = conversations.findIndex((conv) => conv.doctorId === selectedDoctorId)

    if (conversationIndex !== -1) {
      // Add message to existing conversation
      conversations[conversationIndex].messages.push(newMessage as any)
    } else {
      // Create new conversation
      conversations.push({
        doctorId: selectedDoctorId,
        messages: [newMessage as any],
      })
    }

    // Clear message input
    setMessage("")

    // Simulate doctor response after a delay
    setTimeout(() => {
      const doctorResponse = {
        id: Date.now().toString(),
        sender: "doctor",
        content: "Thank you for your message. I'll review it and get back to you soon.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: false,
      }

      const updatedConversationIndex = conversations.findIndex((conv) => conv.doctorId === selectedDoctorId)
      conversations[updatedConversationIndex].messages.push(doctorResponse as any)

      // Force re-render
      setMessage(" ")
      setTimeout(() => setMessage(""), 0)
    }, 2000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleNewConsult = () => {
    setShowNewConsultDialog(false)

    if (consultType === "video") {
      setShowVideoCall(true)
    } else {
      toast({
        title: "Consultation Request Sent",
        description: "Your doctor will respond to your request soon.",
      })
    }
  }

  const handleAttachmentClick = () => {
    setShowAttachmentOptions(!showAttachmentOptions)
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      toast({
        title: "File Attached",
        description: `${file.name} has been attached to your message.`,
      })
      setShowAttachmentOptions(false)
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

  const messageVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: {
        duration: 0.2,
      },
    },
  }

  return (
    <motion.div className="h-[calc(100vh-10rem)]" initial="hidden" animate="visible" variants={containerVariants}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold tracking-tight">Online Consultation</h1>
          <p className="text-gray-500">Connect with healthcare professionals virtually</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={() => setShowNewConsultDialog(true)}>
            <Video className="h-4 w-4 mr-2" />
            New Consultation
          </Button>
        </motion.div>
      </div>

      <motion.div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 h-full" variants={itemVariants}>
        <Card className="h-full flex flex-col">
          <CardHeader className="pb-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Search doctors..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            <Tabs defaultValue="messages" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="messages">Messages</TabsTrigger>
                <TabsTrigger value="doctors">Doctors</TabsTrigger>
              </TabsList>
              <TabsContent value="messages" className="mt-4 space-y-2">
                {conversations.length > 0 ? (
                  conversations.map((conv) => {
                    const doctor = doctors.find((d) => d.id === conv.doctorId)
                    const lastMessage = conv.messages[conv.messages.length - 1]

                    if (!doctor) return null

                    return (
                      <motion.div
                        key={conv.doctorId}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
                          selectedDoctorId === conv.doctorId ? "bg-cyan-50" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedDoctorId(conv.doctorId)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="relative">
                          <Avatar>
                            <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                            <AvatarFallback>{doctor.name.substring(4, 6)}</AvatarFallback>
                          </Avatar>
                          <span
                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                              doctor.status === "online" ? "bg-green-500" : "bg-gray-400"
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between">
                            <h4 className="font-medium truncate">{doctor.name}</h4>
                            <span className="text-xs text-gray-500">{lastMessage.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-500 truncate">
                            {lastMessage.sender === "patient" ? "You: " : ""}
                            {lastMessage.content}
                          </p>
                        </div>
                      </motion.div>
                    )
                  })
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No conversations yet</p>
                    <Button variant="link" className="mt-2" onClick={() => setActiveTab("doctors")}>
                      Start a new conversation
                    </Button>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="doctors" className="mt-4 space-y-2">
                {filteredDoctors.map((doctor) => (
                  <motion.div
                    key={doctor.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
                      selectedDoctorId === doctor.id ? "bg-cyan-50" : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedDoctorId(doctor.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                        <AvatarFallback>{doctor.name.substring(4, 6)}</AvatarFallback>
                      </Avatar>
                      <span
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                          doctor.status === "online" ? "bg-green-500" : "bg-gray-400"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{doctor.name}</h4>
                      <div className="flex items-center">
                        <p className="text-sm text-gray-500 truncate">{doctor.specialty}</p>
                        <span className="mx-1 text-gray-300">•</span>
                        <p className="text-xs text-gray-500">{doctor.lastActive}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="h-full flex flex-col">
          {selectedDoctor ? (
            <>
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={selectedDoctor.avatar || "/placeholder.svg"} alt={selectedDoctor.name} />
                    <AvatarFallback>{selectedDoctor.name.substring(4, 6)}</AvatarFallback>
                  </Avatar>
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      selectedDoctor.status === "online" ? "bg-green-500" : "bg-gray-400"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <CardTitle>{selectedDoctor.name}</CardTitle>
                  <CardDescription>
                    {selectedDoctor.specialty} • {selectedDoctor.lastActive}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => setShowVideoCall(true)}>
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <FileText className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 bg-gray-50">
                <div className="space-y-4">
                  {conversation.messages.map((msg, index) => (
                    <motion.div
                      key={msg.id}
                      className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}`}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={messageVariants}
                      custom={index}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          msg.sender === "patient" ? "bg-cyan-600 text-white" : "bg-white border border-gray-200"
                        }`}
                      >
                        <p>{msg.content}</p>
                        <div
                          className={`text-xs mt-1 flex justify-end ${
                            msg.sender === "patient" ? "text-cyan-100" : "text-gray-500"
                          }`}
                        >
                          {msg.timestamp}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <div className="relative w-full">
                  <Textarea
                    placeholder="Type your message..."
                    className="pr-24 min-h-[60px] resize-none"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <div className="absolute right-2 bottom-2 flex items-center gap-1">
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={handleAttachmentClick}
                      >
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <AnimatePresence>
                        {showAttachmentOptions && (
                          <motion.div
                            className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-lg border p-2 flex gap-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                          >
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={handleFileUpload}
                            >
                              <ImageIcon className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={handleFileUpload}
                            >
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={() => setShowAttachmentOptions(false)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                      <Mic className="h-4 w-4" />
                    </Button>
                    <Button
                      className="h-8 w-8 rounded-full bg-cyan-600 hover:bg-cyan-700 p-0"
                      onClick={handleSendMessage}
                      disabled={!message.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              <div className="bg-gray-100 p-6 rounded-full mb-4">
                <MessageSquare className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium mb-2">No conversation selected</h3>
              <p className="text-gray-500 mb-6">Select a doctor from the list to start a conversation</p>
              <Button variant="outline" onClick={() => setActiveTab("doctors")}>
                Browse Doctors
              </Button>
            </div>
          )}
        </Card>
      </motion.div>

      {/* New Consultation Dialog */}
      <Dialog open={showNewConsultDialog} onOpenChange={setShowNewConsultDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Start New Consultation</DialogTitle>
            <DialogDescription>Choose how you would like to consult with a healthcare professional</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <RadioGroup
              value={consultType}
              onValueChange={setConsultType}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="message" id="message" className="peer sr-only" />
                <Label
                  htmlFor="message"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-cyan-600 [&:has([data-state=checked])]:border-cyan-600"
                >
                  <MessageSquare className="h-6 w-6 mb-2" />
                  <div className="font-medium">Text Message</div>
                  <div className="text-sm text-gray-500 text-center mt-1">Send a message to your doctor</div>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="video" id="video" className="peer sr-only" />
                <Label
                  htmlFor="video"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-cyan-600 [&:has([data-state=checked])]:border-cyan-600"
                >
                  <Video className="h-6 w-6 mb-2" />
                  <div className="font-medium">Video Call</div>
                  <div className="text-sm text-gray-500 text-center mt-1">Start a video consultation</div>
                </Label>
              </div>
            </RadioGroup>

            <div className="space-y-2">
              <Label htmlFor="consultReason">Reason for Consultation</Label>
              <Textarea
                id="consultReason"
                placeholder="Briefly describe your symptoms or reason for consultation..."
                value={consultReason}
                onChange={(e) => setConsultReason(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewConsultDialog(false)}>
              Cancel
            </Button>
            <Button
              className="bg-cyan-600 hover:bg-cyan-700"
              onClick={handleNewConsult}
              disabled={!consultReason.trim()}
            >
              Start Consultation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Video Call Dialog */}
      <Dialog open={showVideoCall} onOpenChange={setShowVideoCall}>
        <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden">
          <div className="relative bg-black h-[500px] flex items-center justify-center">
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
                onClick={() => setShowVideoCall(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="text-white text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-col items-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={selectedDoctor?.avatar || "/placeholder.svg"} alt={selectedDoctor?.name} />
                    <AvatarFallback>{selectedDoctor?.name?.substring(4, 6)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-medium">{selectedDoctor?.name}</h3>
                  <p className="text-gray-400 mb-6">{selectedDoctor?.specialty}</p>

                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                  >
                    <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full">
                      <span className="animate-pulse w-3 h-3 bg-green-500 rounded-full"></span>
                      <span>Connecting...</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-300 rounded-lg overflow-hidden border-2 border-white">
              {/* Self view */}
              <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                <Camera className="h-8 w-8 text-gray-500" />
              </div>
            </div>

            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700 rounded-full h-12 w-12"
              >
                <Mic className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700 rounded-full h-12 w-12"
              >
                <Video className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                className="bg-red-600 hover:bg-red-700 rounded-full h-12 w-12"
                onClick={() => setShowVideoCall(false)}
              >
                <Phone className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
