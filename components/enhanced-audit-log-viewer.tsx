"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Download, Filter, Search, RefreshCw } from "lucide-react"
import { AuditEventType, type AuditLogEntry, getAuditLogs } from "@/lib/audit-logger"
import { motion, AnimatePresence } from "framer-motion"

export function EnhancedAuditLogViewer() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [filters, setFilters] = useState({
    userId: "",
    eventType: "",
    resourceType: "",
    startDate: "",
    endDate: "",
    status: "",
  })
  const [showFilters, setShowFilters] = useState(false)
  const [startDate, setStartDate] = useState<Date | undefined>()
  const [endDate, setEndDate] = useState<Date | undefined>()

  // Load audit logs
  useEffect(() => {
    fetchLogs()
  }, [activeTab])

  const fetchLogs = async () => {
    setLoading(true)
    try {
      // Prepare filters based on active tab and filter form
      const queryFilters: any = { ...filters }

      if (activeTab === "access") {
        queryFilters.eventType = [
          AuditEventType.LOGIN,
          AuditEventType.LOGOUT,
          AuditEventType.VIEW_RECORD,
          AuditEventType.FAILED_LOGIN,
        ]
      } else if (activeTab === "data") {
        queryFilters.eventType = [
          AuditEventType.CREATE_RECORD,
          AuditEventType.UPDATE_RECORD,
          AuditEventType.DELETE_RECORD,
        ]
      } else if (activeTab === "security") {
        queryFilters.eventType = [
          AuditEventType.PASSWORD_CHANGE,
          AuditEventType.EMERGENCY_ACCESS,
          AuditEventType.SYSTEM_ERROR,
        ]
      }

      if (startDate) {
        queryFilters.startDate = startDate.toISOString()
      }

      if (endDate) {
        queryFilters.endDate = endDate.toISOString()
      }

      const auditLogs = await getAuditLogs(queryFilters)
      setLogs(auditLogs)
    } catch (error) {
      console.error("Failed to fetch audit logs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const clearFilters = () => {
    setFilters({
      userId: "",
      eventType: "",
      resourceType: "",
      startDate: "",
      endDate: "",
      status: "",
    })
    setStartDate(undefined)
    setEndDate(undefined)
  }

  const applyFilters = () => {
    fetchLogs()
  }

  const exportLogs = () => {
    // Create CSV content
    const headers = "Timestamp,User ID,Role,Event Type,Resource Type,Resource ID,Action,IP Address,Status,Details\n"
    const csvContent = logs.reduce((content, log) => {
      return (
        content +
        `"${log.timestamp}","${log.userId}","${log.userRole}","${log.eventType}","${log.resourceType}","${log.resourceId}","${log.action}","${log.ipAddress}","${log.status}","${log.details || ""}"\n`
      )
    }, headers)

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `audit-logs-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getEventTypeBadgeColor = (eventType: string) => {
    switch (eventType) {
      case AuditEventType.LOGIN:
      case AuditEventType.LOGOUT:
        return "bg-blue-100 text-blue-800"
      case AuditEventType.VIEW_RECORD:
        return "bg-green-100 text-green-800"
      case AuditEventType.CREATE_RECORD:
      case AuditEventType.UPDATE_RECORD:
        return "bg-purple-100 text-purple-800"
      case AuditEventType.DELETE_RECORD:
        return "bg-red-100 text-red-800"
      case AuditEventType.FAILED_LOGIN:
      case AuditEventType.SYSTEM_ERROR:
        return "bg-red-100 text-red-800"
      case AuditEventType.EMERGENCY_ACCESS:
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    return status === "SUCCESS" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle>Security Audit Logs</CardTitle>
            <CardDescription>Comprehensive audit trail for HIPAA compliance</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm" onClick={fetchLogs}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={exportLogs}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="all">All Logs</TabsTrigger>
            <TabsTrigger value="access">Access Logs</TabsTrigger>
            <TabsTrigger value="data">Data Modifications</TabsTrigger>
            <TabsTrigger value="security">Security Events</TabsTrigger>
          </TabsList>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-medium mb-4">Filter Audit Logs</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="userId">User ID</Label>
                      <Input
                        id="userId"
                        placeholder="Filter by user ID"
                        value={filters.userId}
                        onChange={(e) => handleFilterChange("userId", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="eventType">Event Type</Label>
                      <Select
                        value={filters.eventType}
                        onValueChange={(value) => handleFilterChange("eventType", value)}
                      >
                        <SelectTrigger id="eventType">
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Events</SelectItem>
                          <SelectItem value={AuditEventType.LOGIN}>Login</SelectItem>
                          <SelectItem value={AuditEventType.LOGOUT}>Logout</SelectItem>
                          <SelectItem value={AuditEventType.VIEW_RECORD}>View Record</SelectItem>
                          <SelectItem value={AuditEventType.CREATE_RECORD}>Create Record</SelectItem>
                          <SelectItem value={AuditEventType.UPDATE_RECORD}>Update Record</SelectItem>
                          <SelectItem value={AuditEventType.DELETE_RECORD}>Delete Record</SelectItem>
                          <SelectItem value={AuditEventType.FAILED_LOGIN}>Failed Login</SelectItem>
                          <SelectItem value={AuditEventType.EMERGENCY_ACCESS}>Emergency Access</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resourceType">Resource Type</Label>
                      <Input
                        id="resourceType"
                        placeholder="Filter by resource type"
                        value={filters.resourceType}
                        onChange={(e) => handleFilterChange("resourceType", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
                        <SelectTrigger id="status">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="SUCCESS">Success</SelectItem>
                          <SelectItem value="FAILURE">Failure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" onClick={clearFilters}>
                      Clear
                    </Button>
                    <Button onClick={applyFilters}>Apply Filters</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <TabsContent value={activeTab} className="m-0">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-500">No audit logs found matching your criteria.</p>
                <Button variant="outline" className="mt-4" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="rounded-md border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">Timestamp</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>Resource</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {logs.map((log, index) => (
                        <motion.tr
                          key={`${log.timestamp}-${index}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                          className="border-b"
                        >
                          <TableCell className="font-mono text-xs">
                            {new Date(log.timestamp).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{log.userId}</div>
                            <div className="text-xs text-gray-500">{log.userRole}</div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getEventTypeBadgeColor(log.eventType)}>
                              {log.eventType.replace(/_/g, " ")}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{log.resourceType}</div>
                            <div className="text-xs text-gray-500 truncate max-w-[120px]">{log.resourceId}</div>
                          </TableCell>
                          <TableCell>{log.action}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadgeColor(log.status)}>{log.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            {log.details && (
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Search className="h-4 w-4" />
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                  <div className="space-y-2">
                                    <h4 className="font-medium">Details</h4>
                                    <p className="text-sm">{log.details}</p>
                                    {log.reason && (
                                      <>
                                        <h4 className="font-medium">Reason</h4>
                                        <p className="text-sm">{log.reason}</p>
                                      </>
                                    )}
                                    <div className="text-xs text-gray-500">
                                      <div>IP: {log.ipAddress}</div>
                                      <div className="truncate">{log.userAgent}</div>
                                    </div>
                                  </div>
                                </PopoverContent>
                              </Popover>
                            )}
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
