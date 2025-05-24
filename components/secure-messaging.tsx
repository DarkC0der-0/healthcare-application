"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Lock, FileText, ImageIcon, X, CheckCircle2, Archive, MessageSquare, Paperclip } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { secureLocalStorage } from "@/lib/secure-storage"
import { logAuditEvent, AuditEventType } from "@/lib/audit-logger"

// Mock data for conversations
const mockConversations = [
  {
    id: "1",
    recipient: {
      id: "dr-smith",
      name: "Dr. Smith",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Cardiologist",
    },
    lastMessage: {
      text: "Your test results look good. Let's discuss in our next appointment.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
      isRead: true,
      sender: "dr-smith",
    },
    unreadCount: 0,
  },
  {
    id: "2",
    recipient: {
      id: "dr-johnson",
      name: "Dr. Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Neurologist",
    },
    lastMessage: {
      text: "Please complete the pre-appointment questionnaire.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      isRead: false,
      sender: "dr-johnson",
    },
    unreadCount: 2,
  },
  {
    id: "3",
    recipient: {
      id: "dr-patel",
      name: "Dr. Patel",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Dermatologist",
    },
    lastMessage: {
      text: "I've sent you the prescription. Let me know if you have any questions.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
      isRead: true,
      sender: "dr-patel",
    },
    unreadCount: 0,
  },
]

// Mock messages for a conversation
const mockMessages = [
  {
    id: "m1",
    text: "Hello, how can I help you today?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    sender: "dr-smith",
    isRead: true,
    attachments: [],
  },
  {
    id: "m2",
    text: "I've been experiencing some chest pain and shortness of breath.",
    timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    sender: "user",
    isRead: true,
    attachments: [],
  },
  {
    id: "m3",
    text: "I'd like to run some tests. I've ordered an ECG and blood work. Please schedule these as soon as possible.",
    timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    sender: "dr-smith",
    isRead: true,
    attachments: [
      {
        id: "a1",
        name: "Lab_Order.pdf",
        type: "application/pdf",
        size: "245 KB",
      },
    ],
  },
  {
    id: "m4",
    text: "Thank you, I'll schedule them right away.",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    sender: "user",
    isRead: true,
    attachments: [],
  },
  {
    id: "m5",
    text: "Your test results look good. Let's discuss in our next appointment.",
    timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
    sender: "dr-smith",
    isRead: true,
    attachments: [
      {
        id: "a2",
        name: "Test_Results.pdf",
        type: "application/pdf",
        size: "1.2 MB",
      },
    ],
  },
  {
    id: "m6",
    text: "Thank you, I'll schedule them right away.",
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    sender: "user",
    isRead: true,
    attachments: [],
  },
  {
    id: "m7",
    text: "Your test results look good. Let's discuss in our next appointment.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    sender: "dr-smith",
    isRead: true,
    attachments: [
      {
        id: "a2",
        name: "Test_Results.pdf",
        type: "application/pdf",
        size: "1.2 MB",
      },
    ],
  },
]

export function SecureMessaging() {
  const [activeTab, setActiveTab] = useState("inbox")
  const [conversations, setConversations] = useState(mockConversations)
  const [activeConversation, setActiveConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [attachments, setAttachments] = useState([])
  const [isEncrypted, setIsEncrypted] = useState(true)
  const [showEncryptionBanner, setShowEncryptionBanner] = useState(false)

  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)

  // Load conversations and messages
  useEffect(() => {
    // In a real app, we would fetch these from an API
    // For now, we'll use our mock data

    // Simulate loading encrypted data from storage
    try {
      // Check if we have stored conversations
      const storedConversations = secureLocalStorage.getItem("secure_conversations")
      if (storedConversations) {
        setConversations(storedConversations)
      } else {
        // Store our mock data
        secureLocalStorage.setItem("secure_conversations", mockConversations)
      }

      // Log audit event for accessing messages
      logAuditEvent({
        userId: "current-user",
        userRole: "Patient",
        eventType: AuditEventType.VIEW_RECORD,
        resourceType: "Messages",
        resourceId: "all",
        action: "View Messages",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
      })
    } catch (error) {
      console.error("Error loading conversations:", error)
    }
  }, [])

  // Load messages when conversation changes
  useEffect(() => {
    if (activeConversation) {
      // In a real app, we would fetch messages for this conversation
      // For now, we'll use our mock data

      try {
        // Check if we have stored messages for this conversation
        const conversationKey = `secure_messages_${activeConversation.id}`
        const storedMessages = secureLocalStorage.getItem(conversationKey)

        if (storedMessages) {
          setMessages(storedMessages)
        } else {
          // Store our mock data
          secureLocalStorage.setItem(conversationKey, mockMessages)
          setMessages(mockMessages)
        }

        // Mark conversation as read
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === activeConversation.id
              ? { ...conv, unreadCount: 0, lastMessage: { ...conv.lastMessage, isRead: true } }
              : conv,
          ),
        )

        // Log audit event for viewing a specific conversation
        logAuditEvent({
          userId: "current-user",
          userRole: "Patient",
          eventType: AuditEventType.VIEW_RECORD,
          resourceType: "Conversation",
          resourceId: activeConversation.id,
          action: "View Conversation",
          ipAddress: "127.0.0.1",
          userAgent: navigator.userAgent,
          status: "SUCCESS",
        })
      } catch (error) {
        console.error("Error loading messages:", error)
      }
    }
  }, [activeConversation])

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  // Show encryption banner briefly when conversation is opened
  useEffect(() => {
    if (activeConversation) {
      setShowEncryptionBanner(true)
      const timer = setTimeout(() => {
        setShowEncryptionBanner(false)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [activeConversation])

  const handleConversationSelect = (conversation) => {
    setActiveConversation(conversation)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() && attachments.length === 0) return

    try {
      // Create new message
      const newMsg = {
        id: `m${Date.now()}`,
        text: newMessage.trim(),
        timestamp: new Date().toISOString(),
        sender: "user",
        isRead: true,
        attachments: attachments.map((att) => ({
          id: att.id,
          name: att.name,
          type: att.type,
          size: att.size,
        })),
      }

      // Add to messages
      const updatedMessages = [...messages, newMsg]
      setMessages(updatedMessages)

      // Update conversation
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? {
                ...conv,
                lastMessage: {
                  text: newMessage.trim() || `Sent ${attachments.length} attachment(s)`,
                  timestamp: new Date().toISOString(),
                  isRead: true,
                  sender: "user",
                },
              }
            : conv,
        ),
      )

      // Store encrypted messages
      const conversationKey = `secure_messages_${activeConversation.id}`
      secureLocalStorage.setItem(conversationKey, updatedMessages)

      // Log audit event
      logAuditEvent({
        userId: "current-user",
        userRole: "Patient",
        eventType: AuditEventType.CREATE_RECORD,
        resourceType: "Message",
        resourceId: newMsg.id,
        action: "Send Message",
        ipAddress: "127.0.0.1",
        userAgent: navigator.userAgent,
        status: "SUCCESS",
        details: `Message sent to ${activeConversation.recipient.name}`,
      })

      // Clear input
      setNewMessage("")
      setAttachments([])
    } catch (error) {
      console.error("Error sending message:", error)
      // Show error notification
    }
  }

  const handleAttachFile = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)

    // Process files
    const newAttachments = files.map((file) => ({
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      name: file.name,
      type: file.type,
      size: formatFileSize(file.size),
    }))

    setAttachments((prev) => [...prev, ...newAttachments])

    // Reset file input
    e.target.value = null
  }

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id))
  }

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B"
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB"
    else return (bytes / 1048576).toFixed(1) + " MB"
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()

    // Today
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }

    // Yesterday
    const yesterday = new Date(now)
    yesterday.setDate(yesterday.getDate() - 1)
    if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    }

    // This week
    const daysDiff = Math.floor((now - date) / (1000 * 60 * 60 * 24))
    if (daysDiff < 7) {
      return date.toLocaleDateString([], { weekday: "short" })
    }

    // Older
    return date.toLocaleDateString([], { month: "short", day: "numeric" })
  }

  return (
    <Card className="w-full h-[700px] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Secure Messaging</CardTitle>
            <CardDescription>End-to-end encrypted communication with your healthcare providers</CardDescription>
          </div>
          <div className="flex items-center">
            <Lock className="h-4 w-4 text-green-600 mr-1" />
            <span className="text-xs text-green-600 font-medium">Encrypted</span>
          </div>
        </div>
      </CardHeader>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="px-4">
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="inbox">Inbox</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="inbox" className="flex-1 flex flex-col m-0 p-0">
          <div className="flex flex-1 overflow-hidden">
            {/* Conversations list */}
            <div className={`w-full md:w-80 border-r ${activeConversation ? "hidden md:block" : ""}`}>
              <div className="p-4 border-b">
                <Input placeholder="Search messages..." />
              </div>
              <ScrollArea className="h-[calc(700px-10.5rem)]">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                      activeConversation?.id === conversation.id ? "bg-cyan-50" : ""
                    }`}
                    onClick={() => handleConversationSelect(conversation)}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarImage
                          src={conversation.recipient.avatar || "/placeholder.svg"}
                          alt={conversation.recipient.name}
                        />
                        <AvatarFallback>{conversation.recipient.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-medium truncate">{conversation.recipient.name}</div>
                          <div className="text-xs text-gray-500">
                            {formatTimestamp(conversation.lastMessage.timestamp)}
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">{conversation.recipient.role}</div>
                        <div className="text-sm truncate mt-1">
                          {conversation.lastMessage.sender !== "user" && "Dr: "}
                          {conversation.lastMessage.text}
                        </div>
                      </div>
                    </div>
                    {conversation.unreadCount > 0 && (
                      <div className="flex justify-end mt-1">
                        <Badge variant="default" className="bg-cyan-600">
                          {conversation.unreadCount} new
                        </Badge>
                      </div>
                    )}
                  </div>
                ))}
              </ScrollArea>
            </div>

            {/* Conversation detail */}
            {activeConversation ? (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={() => setActiveConversation(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <Avatar>
                      <AvatarImage
                        src={activeConversation.recipient.avatar || "/placeholder.svg"}
                        alt={activeConversation.recipient.name}
                      />
                      <AvatarFallback>{activeConversation.recipient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{activeConversation.recipient.name}</div>
                      <div className="text-xs text-gray-500">{activeConversation.recipient.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Button variant="ghost" size="icon">
                      <Lock className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <AnimatePresence>
                  {showEncryptionBanner && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-green-50 border-b border-green-100 p-2 flex items-center justify-center"
                    >
                      <Lock className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-xs text-green-700">End-to-end encrypted conversation</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] ${
                            message.sender === "user"
                              ? "bg-cyan-600 text-white rounded-tl-lg rounded-tr-lg rounded-bl-lg"
                              : "bg-gray-100 text-gray-800 rounded-tl-lg rounded-tr-lg rounded-br-lg"
                          }`}
                        >
                          <div className="p-3">
                            <p>{message.text}</p>

                            {message.attachments.length > 0 && (
                              <div className="mt-2 space-y-2">
                                {message.attachments.map((attachment) => (
                                  <div
                                    key={attachment.id}
                                    className={`flex items-center gap-2 p-2 rounded ${
                                      message.sender === "user" ? "bg-cyan-700" : "bg-gray-200"
                                    }`}
                                  >
                                    {attachment.type.includes("image") ? (
                                      <ImageIcon
                                        className={`h-4 w-4 ${message.sender === "user" ? "text-white" : "text-gray-700"}`}
                                      />
                                    ) : (
                                      <FileText
                                        className={`h-4 w-4 ${message.sender === "user" ? "text-white" : "text-gray-700"}`}
                                      />
                                    )}
                                    <div className="flex-1 min-w-0">
                                      <div
                                        className={`text-xs font-medium truncate ${message.sender === "user" ? "text-white" : "text-gray-700"}`}
                                      >
                                        {attachment.name}
                                      </div>
                                      <div
                                        className={`text-xs ${message.sender === "user" ? "text-cyan-200" : "text-gray-500"}`}
                                      >
                                        {attachment.size}
                                      </div>
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className={
                                        message.sender === "user" ? "text-white hover:text-white hover:bg-cyan-800" : ""
                                      }
                                    >
                                      {/* Download button implementation */}
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <div
                            className={`px-3 py-1 text-xs flex items-center ${
                              message.sender === "user" ? "text-cyan-200 justify-end" : "text-gray-500"
                            }`}
                          >
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            {message.sender === "user" && <CheckCircle2 className="h-3 w-3 ml-1" />}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {attachments.length > 0 && (
                  <div className="p-3 border-t">
                    <div className="flex flex-wrap gap-2">
                      {attachments.map((attachment) => (
                        <div key={attachment.id} className="bg-gray-100 rounded-lg p-2 flex items-center gap-2">
                          {attachment.type.includes("image") ? (
                            <ImageIcon className="h-4 w-4 text-gray-700" />
                          ) : (
                            <FileText className="h-4 w-4 text-gray-700" />
                          )}
                          <span className="text-xs">{attachment.name}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-5 w-5"
                            onClick={() => removeAttachment(attachment.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3 border-t">
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handleAttachFile}>
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Input
                      placeholder="Type a secure message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                    />
                    <Button onClick={handleSendMessage}>
                      <Send className="h-4 w-4 mr-2" />
                      Send
                    </Button>
                    <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleFileChange} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center p-6">
                  <div className="bg-gray-100 p-4 rounded-full inline-block mb-4">
                    <MessageSquare className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">Select a Conversation</h3>
                  <p className="text-gray-500 text-sm">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="archived" className="flex-1 m-0 p-0">
          <div className="flex items-center justify-center h-full bg-gray-50">
            <div className="text-center p-6">
              <div className="bg-gray-100 p-4 rounded-full inline-block mb-4">
                <Archive className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium mb-1">No Archived Messages</h3>
              <p className="text-gray-500 text-sm">Messages you archive will appear here</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
