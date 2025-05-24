"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Download, Search, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AuditActionType } from "@/lib/hipaa-compliance"
import { format } from "date-fns"

// Mock audit log data
const auditLogs = [
  {
    id: "1",
    userId: "user-123",
    action: AuditActionType.LOGIN,
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T10:30:00"),
  },
  {
    id: "2",
    userId: "user-123",
    action: AuditActionType.VIEW_RECORD,
    resourceId: "record-456",
    resourceType: "MEDICAL_RECORD",
    details: "Viewed annual physical examination record",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T10:35:00"),
  },
  {
    id: "3",
    userId: "user-123",
    action: AuditActionType.DOWNLOAD_RECORD,
    resourceId: "record-456",
    resourceType: "MEDICAL_RECORD",
    details: "Downloaded annual physical examination record",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T10:40:00"),
  },
  {
    id: "4",
    userId: "user-123",
    action: AuditActionType.SEND_MESSAGE,
    resourceId: "doctor-789",
    resourceType: "MESSAGE",
    details: "Sent message to Dr. Sarah Johnson",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T11:15:00"),
  },
  {
    id: "5",
    userId: "user-123",
    action: AuditActionType.BOOK_APPOINTMENT,
    resourceId: "appointment-101",
    resourceType: "APPOINTMENT",
    details: "Booked appointment with Dr. Sarah Johnson for May 25, 2023",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T11:30:00"),
  },
  {
    id: "6",
    userId: "user-123",
    action: AuditActionType.LOGOUT,
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    timestamp: new Date("2023-05-20T12:45:00"),
  },
  {
    id: "7",
    userId: "user-123",
    action: AuditActionType.LOGIN,
    ipAddress: "192.168.1.2",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_4 like Mac OS X) AppleWebKit/605.1.15",
    timestamp: new Date("2023-05-21T09:10:00"),
  },
  {
    id: "8",
    userId: "user-123",
    action: AuditActionType.UPDATE_RECORD,
    resourceId: "profile-123",
    resourceType: "PROFILE",
    details: "Updated contact information",
    ipAddress: "192.168.1.2",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_4 like Mac OS X) AppleWebKit/605.1.15",
    timestamp: new Date("2023-05-21T09:20:00"),
  },
]

interface AuditLogViewerProps {
  userId: string
}

export function AuditLogViewer({ userId }: AuditLogViewerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [actionFilter, setActionFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("all")

  // Filter logs based on search query, action type, and date
  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false ||
      log.resourceType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false

    const matchesAction = actionFilter === "all" || log.action === actionFilter

    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "today" && isToday(log.timestamp)) ||
      (dateFilter === "week" && isThisWeek(log.timestamp)) ||
      (dateFilter === "month" && isThisMonth(log.timestamp))

    return matchesSearch && matchesAction && matchesDate
  })

  // Simple date helper functions
  function isToday(date: Date): boolean {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  function isThisWeek(date: Date): boolean {
    const now = new Date()
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
    return date >= weekStart
  }

  function isThisMonth(date: Date): boolean {
    const now = new Date()
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  }

  // Get action display name
  function getActionDisplayName(action: AuditActionType): string {
    return action
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ")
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
    <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Shield className="h-6 w-6 text-cyan-600" />
            Audit Log
          </h1>
          <p className="text-gray-500">View activity and access to your health information</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Log
        </Button>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search audit logs..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Action Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            {Object.values(AuditActionType).map((action) => (
              <SelectItem key={action} value={action}>
                {getActionDisplayName(action)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>Records of access and actions related to your health information</CardDescription>
          </CardHeader>
          <CardContent>
            {filteredLogs.length > 0 ? (
              <div className="space-y-4">
                {filteredLogs.map((log) => (
                  <div key={log.id} className="border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{getActionDisplayName(log.action)}</span>
                          {log.resourceType && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                              {log.resourceType.replace("_", " ")}
                            </span>
                          )}
                        </div>
                        {log.details && <p className="text-sm text-gray-700 mt-1">{log.details}</p>}
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                          <span>IP: {log.ipAddress}</span>
                          <span>
                            Device:{" "}
                            {log.userAgent.includes("iPhone")
                              ? "iPhone"
                              : log.userAgent.includes("Android")
                                ? "Android"
                                : "Desktop"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="h-3 w-3" />
                        <span>{format(log.timestamp, "MMM d, yyyy 'at' h:mm a")}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Shield className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium">No audit logs found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
