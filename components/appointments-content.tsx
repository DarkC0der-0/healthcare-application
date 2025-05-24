"use client"

import { useState } from "react"
import Link from "next/link"
import { CalendarIcon, Filter, Plus, Search } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

export function AppointmentsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [date, setDate] = useState<Date>()
  const [status, setStatus] = useState("all")

  const appointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "May 20, 2023",
      time: "10:00 AM",
      type: "In-person",
      status: "Upcoming",
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "Dermatologist",
      date: "May 25, 2023",
      time: "2:30 PM",
      type: "Virtual",
      status: "Upcoming",
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 3,
      doctor: "Dr. Emily Wilson",
      specialty: "Neurologist",
      date: "May 15, 2023",
      time: "11:15 AM",
      type: "In-person",
      status: "Completed",
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 4,
      doctor: "Dr. David Lee",
      specialty: "Pediatrician",
      date: "May 10, 2023",
      time: "9:00 AM",
      type: "Virtual",
      status: "Completed",
      avatar: "/placeholder-user.jpg",
    },
    {
      id: 5,
      doctor: "Dr. Jessica Martinez",
      specialty: "Orthopedic Surgeon",
      date: "May 5, 2023",
      time: "3:45 PM",
      type: "In-person",
      status: "Cancelled",
      avatar: "/placeholder-user.jpg",
    },
  ]

  // Filter appointments based on search query, date, and status
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDate = !date || appointment.date === format(date, "MMMM d, yyyy")
    const matchesStatus = status === "all" || appointment.status.toLowerCase() === status.toLowerCase()

    return matchesSearch && matchesDate && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
          <p className="text-gray-500">Manage your upcoming and past appointments</p>
        </div>
        <Button className="bg-cyan-600 hover:bg-cyan-700" asChild>
          <Link href="/appointments/book">
            <Plus className="h-4 w-4 mr-2" />
            Book Appointment
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search appointments..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full sm:w-[240px] justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>All Appointments</CardTitle>
              <CardDescription>View and manage all your appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAppointments.length > 0 ? (
                <div className="space-y-4">
                  {filteredAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <Avatar>
                          <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                          <AvatarFallback>{appointment.doctor.substring(4, 6)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{appointment.doctor}</h4>
                          <p className="text-sm text-gray-500">{appointment.specialty}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className={
                                appointment.type === "Virtual"
                                  ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                  : "bg-purple-100 text-purple-800 hover:bg-purple-100"
                              }
                            >
                              {appointment.type}
                            </Badge>
                            <Badge
                              variant={appointment.status === "Upcoming" ? "default" : "outline"}
                              className={
                                appointment.status === "Upcoming"
                                  ? "bg-green-100 text-green-800 hover:bg-green-100"
                                  : appointment.status === "Completed"
                                    ? "bg-gray-100 text-gray-800 hover:bg-gray-100"
                                    : "bg-red-100 text-red-800 hover:bg-red-100"
                              }
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end gap-2">
                        <div className="text-sm font-medium">{appointment.date}</div>
                        <div className="text-sm text-gray-500">{appointment.time}</div>
                        <div className="flex gap-2 mt-2">
                          {appointment.status === "Upcoming" && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                                asChild
                              >
                                <Link href={`/appointments/${appointment.id}`}>View Details</Link>
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-red-600 border-red-600 hover:bg-red-50"
                              >
                                Cancel
                              </Button>
                            </>
                          )}
                          {appointment.status === "Completed" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              asChild
                            >
                              <Link href={`/appointments/${appointment.id}`}>View Summary</Link>
                            </Button>
                          )}
                          {appointment.status === "Cancelled" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              asChild
                            >
                              <Link href="/appointments/book">Rebook</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium">No appointments found</h3>
                  <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                  <Button className="mt-4 bg-cyan-600 hover:bg-cyan-700" asChild>
                    <Link href="/appointments/book">Book an Appointment</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="upcoming" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAppointments.filter((a) => a.status === "Upcoming").length > 0 ? (
                <div className="space-y-4">
                  {filteredAppointments
                    .filter((a) => a.status === "Upcoming")
                    .map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <Avatar>
                            <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                            <AvatarFallback>{appointment.doctor.substring(4, 6)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{appointment.doctor}</h4>
                            <p className="text-sm text-gray-500">{appointment.specialty}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant="outline"
                                className={
                                  appointment.type === "Virtual"
                                    ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                    : "bg-purple-100 text-purple-800 hover:bg-purple-100"
                                }
                              >
                                {appointment.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end gap-2">
                          <div className="text-sm font-medium">{appointment.date}</div>
                          <div className="text-sm text-gray-500">{appointment.time}</div>
                          <div className="flex gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              asChild
                            >
                              <Link href={`/appointments/${appointment.id}`}>View Details</Link>
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50">
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium">No upcoming appointments</h3>
                  <p className="text-gray-500 mt-1">Book an appointment to get started</p>
                  <Button className="mt-4 bg-cyan-600 hover:bg-cyan-700" asChild>
                    <Link href="/appointments/book">Book an Appointment</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Completed Appointments</CardTitle>
              <CardDescription>Your past appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAppointments.filter((a) => a.status === "Completed").length > 0 ? (
                <div className="space-y-4">
                  {filteredAppointments
                    .filter((a) => a.status === "Completed")
                    .map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <Avatar>
                            <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                            <AvatarFallback>{appointment.doctor.substring(4, 6)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{appointment.doctor}</h4>
                            <p className="text-sm text-gray-500">{appointment.specialty}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant="outline"
                                className={
                                  appointment.type === "Virtual"
                                    ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                    : "bg-purple-100 text-purple-800 hover:bg-purple-100"
                                }
                              >
                                {appointment.type}
                              </Badge>
                              <Badge variant="outline" className="bg-gray-100 text-gray-800 hover:bg-gray-100">
                                {appointment.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end gap-2">
                          <div className="text-sm font-medium">{appointment.date}</div>
                          <div className="text-sm text-gray-500">{appointment.time}</div>
                          <div className="flex gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              asChild
                            >
                              <Link href={`/appointments/${appointment.id}`}>View Summary</Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium">No completed appointments</h3>
                  <p className="text-gray-500 mt-1">Your completed appointments will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="cancelled" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Cancelled Appointments</CardTitle>
              <CardDescription>Your cancelled appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAppointments.filter((a) => a.status === "Cancelled").length > 0 ? (
                <div className="space-y-4">
                  {filteredAppointments
                    .filter((a) => a.status === "Cancelled")
                    .map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <Avatar>
                            <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                            <AvatarFallback>{appointment.doctor.substring(4, 6)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{appointment.doctor}</h4>
                            <p className="text-sm text-gray-500">{appointment.specialty}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant="outline"
                                className={
                                  appointment.type === "Virtual"
                                    ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                    : "bg-purple-100 text-purple-800 hover:bg-purple-100"
                                }
                              >
                                {appointment.type}
                              </Badge>
                              <Badge variant="outline" className="bg-red-100 text-red-800 hover:bg-red-100">
                                {appointment.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end gap-2">
                          <div className="text-sm font-medium">{appointment.date}</div>
                          <div className="text-sm text-gray-500">{appointment.time}</div>
                          <div className="flex gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              asChild
                            >
                              <Link href="/appointments/book">Rebook</Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium">No cancelled appointments</h3>
                  <p className="text-gray-500 mt-1">Your cancelled appointments will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
