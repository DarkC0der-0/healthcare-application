"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "./animated-card"
import { AnimatedNotification } from "./animated-notification"
import { Bell, Calendar, Clock, FileText, MessageSquare, Pill, Settings, AlertCircle, Info, X } from "lucide-react"

// Sample notification data
const sampleNotifications = [
  {
    id: "notif1",
    type: "appointment",
    title: "Appointment Reminder",
    message: "Your appointment with Dr. Sarah Johnson is tomorrow at 10:00 AM.",
    date: "2023-05-19T10:00:00",
    isRead: false,
    priority: "high",
    actions: [
      { label: "View Details", action: "view_appointment" },
      { label: "Reschedule", action: "reschedule" },
    ],
  },
  {
    id: "notif2",
    type: "medication",
    title: "Medication Reminder",
    message: "Time to take your Amoxicillin (500mg).",
    date: "2023-05-18T08:00:00",
    isRead: true,
    priority: "medium",
    actions: [
      { label: "Mark as Taken", action: "mark_taken" },
      { label: "Snooze", action: "snooze" },
    ],
  },
  {
    id: "notif3",
    type: "lab",
    title: "Lab Results Available",
    message: "Your recent blood work results are now available.",
    date: "2023-05-17T14:30:00",
    isRead: false,
    priority: "medium",
    actions: [{ label: "View Results", action: "view_results" }],
  },
  {
    id: "notif4",
    type: "message",
    title: "New Message from Dr. Chen",
    message: "Dr. Chen has sent you a message regarding your recent visit.",
    date: "2023-05-16T11:15:00",
    isRead: true,
    priority: "low",
    actions: [{ label: "Read Message", action: "read_message" }],
  },
  {
    id: "notif5",
    type: "system",
    title: "Profile Update Required",
    message: "Please update your insurance information in your profile.",
    date: "2023-05-15T09:00:00",
    isRead: false,
    priority: "high",
    actions: [{ label: "Update Profile", action: "update_profile" }],
  },
]

export function NotificationSystem({ userId }) {
  const [notifications, setNotifications] = useState(sampleNotifications)
  const [activeTab, setActiveTab] = useState("all")
  const [notificationPreferences, setNotificationPreferences] = useState({
    email: true,
    sms: true,
    push: true,
    appointmentReminders: true,
    medicationReminders: true,
    labResults: true,
    messages: true,
    systemUpdates: false,
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const filteredNotifications = notifications.filter((notification) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !notification.isRead
    return notification.type === activeTab
  })

  const markAsRead = (notificationId) => {
    setNotifications(notifications.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })))
  }

  const deleteNotification = (notificationId) => {
    setNotifications(notifications.filter((n) => n.id !== notificationId))
  }

  const handleNotificationAction = (notificationId, action) => {
    // Mark as read when any action is taken
    markAsRead(notificationId)

    // In a real app, you would handle different actions here
    console.log(`Action ${action} for notification ${notificationId}`)

    // For demo purposes, let's simulate some actions
    if (action === "mark_taken") {
      // Update the notification message
      setNotifications(
        notifications.map((n) =>
          n.id === notificationId
            ? {
                ...n,
                message: "Marked as taken: Amoxicillin (500mg)",
                actions: [{ label: "View Medication", action: "view_medication" }],
              }
            : n,
        ),
      )
    }
  }

  const getNotificationIcon = (type, priority) => {
    switch (type) {
      case "appointment":
        return <Calendar className={`h-5 w-5 ${priority === "high" ? "text-red-500" : "text-blue-500"}`} />
      case "medication":
        return <Pill className="h-5 w-5 text-purple-500" />
      case "lab":
        return <FileText className="h-5 w-5 text-green-500" />
      case "message":
        return <MessageSquare className="h-5 w-5 text-blue-500" />
      case "system":
        return priority === "high" ? (
          <AlertCircle className="h-5 w-5 text-red-500" />
        ) : (
          <Info className="h-5 w-5 text-gray-500" />
        )
      default:
        return <Bell className="h-5 w-5" />
    }
  }

  // Simulate receiving a new notification after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotification = {
        id: "notif" + (notifications.length + 1),
        type: "appointment",
        title: "Appointment Confirmed",
        message: "Your appointment with Dr. Williams has been confirmed for May 25th at 2:30 PM.",
        date: new Date().toISOString(),
        isRead: false,
        priority: "medium",
        actions: [
          { label: "Add to Calendar", action: "add_to_calendar" },
          { label: "View Details", action: "view_appointment" },
        ],
      }

      setNotifications([newNotification, ...notifications])

      // Show browser notification if enabled
      if (notificationPreferences.push && "Notification" in window) {
        if (Notification.permission === "granted") {
          new Notification("Healthcare App", {
            body: newNotification.message,
            icon: "/placeholder.svg?height=64&width=64",
          })
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission()
        }
      }
    }, 10000)

    return () => clearTimeout(timer)
  }, [notifications, notificationPreferences.push])

  return (
    <AnimatedCard>
      <Card className="w-full">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount} new
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>Stay updated with your appointments, medications, and more</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setActiveTab("settings")}>
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread {unreadCount > 0 && `(${unreadCount})`}</TabsTrigger>
              <TabsTrigger value="appointment">Appointments</TabsTrigger>
              <TabsTrigger value="medication">Medications</TabsTrigger>
            </TabsList>

            <TabsContent value="settings">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Notification Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications" className="font-medium">
                          Email Notifications
                        </Label>
                        <p className="text-sm text-gray-500">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={notificationPreferences.email}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, email: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="sms-notifications" className="font-medium">
                          SMS Notifications
                        </Label>
                        <p className="text-sm text-gray-500">Receive notifications via text message</p>
                      </div>
                      <Switch
                        id="sms-notifications"
                        checked={notificationPreferences.sms}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, sms: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-notifications" className="font-medium">
                          Push Notifications
                        </Label>
                        <p className="text-sm text-gray-500">Receive notifications in your browser</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={notificationPreferences.push}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, push: checked })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Notification Types</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="appointment-reminders" className="font-medium">
                          Appointment Reminders
                        </Label>
                        <p className="text-sm text-gray-500">Notifications about upcoming appointments</p>
                      </div>
                      <Switch
                        id="appointment-reminders"
                        checked={notificationPreferences.appointmentReminders}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, appointmentReminders: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="medication-reminders" className="font-medium">
                          Medication Reminders
                        </Label>
                        <p className="text-sm text-gray-500">Reminders to take your medications</p>
                      </div>
                      <Switch
                        id="medication-reminders"
                        checked={notificationPreferences.medicationReminders}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, medicationReminders: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="lab-results" className="font-medium">
                          Lab Results
                        </Label>
                        <p className="text-sm text-gray-500">Notifications when lab results are available</p>
                      </div>
                      <Switch
                        id="lab-results"
                        checked={notificationPreferences.labResults}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, labResults: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="messages" className="font-medium">
                          Messages
                        </Label>
                        <p className="text-sm text-gray-500">
                          Notifications for new messages from healthcare providers
                        </p>
                      </div>
                      <Switch
                        id="messages"
                        checked={notificationPreferences.messages}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, messages: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="system-updates" className="font-medium">
                          System Updates
                        </Label>
                        <p className="text-sm text-gray-500">Notifications about system updates and maintenance</p>
                      </div>
                      <Switch
                        id="system-updates"
                        checked={notificationPreferences.systemUpdates}
                        onCheckedChange={(checked) =>
                          setNotificationPreferences({ ...notificationPreferences, systemUpdates: checked })
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6">Save Preferences</Button>
              </div>
            </TabsContent>

            {["all", "unread", "appointment", "medication"].includes(activeTab) && (
              <TabsContent value={activeTab}>
                {filteredNotifications.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                    <h3 className="text-lg font-medium">No notifications</h3>
                    <p className="text-gray-500">
                      {activeTab === "unread"
                        ? "You have no unread notifications"
                        : activeTab === "all"
                          ? "You have no notifications"
                          : `You have no ${activeTab} notifications`}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-sm text-gray-500">
                        {filteredNotifications.length}{" "}
                        {filteredNotifications.length === 1 ? "notification" : "notifications"}
                      </div>
                      {unreadCount > 0 && (
                        <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                          Mark all as read
                        </Button>
                      )}
                    </div>

                    <div className="space-y-4">
                      {filteredNotifications.map((notification) => (
                        <AnimatedNotification key={notification.id}>
                          <div
                            className={`border rounded-lg p-4 relative ${
                              !notification.isRead ? "bg-blue-50 border-blue-200" : ""
                            }`}
                          >
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute top-2 right-2 h-6 w-6"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>

                            <div className="flex gap-3">
                              <div className="mt-1">
                                {getNotificationIcon(notification.type, notification.priority)}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <h4 className="font-medium">
                                    {notification.title}
                                    {!notification.isRead && (
                                      <span className="ml-2 inline-block h-2 w-2 rounded-full bg-blue-500"></span>
                                    )}
                                  </h4>
                                </div>
                                <p className="text-gray-600 mt-1">{notification.message}</p>
                                <div className="flex items-center text-xs text-gray-500 mt-2">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {new Date(notification.date).toLocaleString()}
                                </div>

                                {notification.actions && notification.actions.length > 0 && (
                                  <div className="flex gap-2 mt-3">
                                    {notification.actions.map((action) => (
                                      <Button
                                        key={action.action}
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleNotificationAction(notification.id, action.action)}
                                      >
                                        {action.label}
                                      </Button>
                                    ))}
                                    {!notification.isRead && (
                                      <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                                        Mark as read
                                      </Button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </AnimatedNotification>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            )}
          </Tabs>
        </CardContent>
        <CardFooter className="text-xs text-gray-500">
          <div className="w-full flex justify-between items-center">
            <div>Notification settings apply to all devices</div>
            <Button variant="link" size="sm" className="text-xs p-0 h-auto" onClick={() => setActiveTab("settings")}>
              Manage preferences
            </Button>
          </div>
        </CardFooter>
      </Card>
    </AnimatedCard>
  )
}
