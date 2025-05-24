"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CalendarIcon, ChevronLeft, ChevronRight, Clock, Plus, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import { format, addDays, startOfWeek, addWeeks, subWeeks, parseISO } from "date-fns"

// Mock data for available time slots
const initialAvailability = {
  monday: [
    { id: "mon-1", start: "09:00", end: "10:00" },
    { id: "mon-2", start: "10:30", end: "11:30" },
    { id: "mon-3", start: "13:00", end: "14:00" },
    { id: "mon-4", start: "14:30", end: "15:30" },
  ],
  tuesday: [
    { id: "tue-1", start: "09:00", end: "10:00" },
    { id: "tue-2", start: "10:30", end: "11:30" },
    { id: "tue-3", start: "13:00", end: "14:00" },
  ],
  wednesday: [
    { id: "wed-1", start: "09:00", end: "10:00" },
    { id: "wed-2", start: "10:30", end: "11:30" },
    { id: "wed-3", start: "13:00", end: "14:00" },
    { id: "wed-4", start: "14:30", end: "15:30" },
  ],
  thursday: [
    { id: "thu-1", start: "09:00", end: "10:00" },
    { id: "thu-2", start: "10:30", end: "11:30" },
    { id: "thu-3", start: "13:00", end: "14:00" },
  ],
  friday: [
    { id: "fri-1", start: "09:00", end: "10:00" },
    { id: "fri-2", start: "10:30", end: "11:30" },
  ],
  saturday: [],
  sunday: [],
}

// Mock data for appointments
const appointments = [
  {
    id: "1",
    patientName: "John Doe",
    date: "2023-05-22",
    time: "10:30 - 11:30",
    type: "In-person",
    status: "Confirmed",
  },
  {
    id: "2",
    patientName: "Jane Smith",
    date: "2023-05-22",
    time: "14:30 - 15:30",
    type: "Virtual",
    status: "Confirmed",
  },
  {
    id: "3",
    patientName: "Michael Johnson",
    date: "2023-05-23",
    time: "09:00 - 10:00",
    type: "In-person",
    status: "Confirmed",
  },
  {
    id: "4",
    patientName: "Emily Davis",
    date: "2023-05-24",
    time: "13:00 - 14:00",
    type: "Virtual",
    status: "Confirmed",
  },
  {
    id: "5",
    patientName: "Robert Wilson",
    date: "2023-05-26",
    time: "10:30 - 11:30",
    type: "In-person",
    status: "Confirmed",
  },
]

// Time options for select
const timeOptions = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
]

export function AvailabilityContent() {
  const [date, setDate] = useState<Date>(new Date())
  const [weekStart, setWeekStart] = useState<Date>(startOfWeek(new Date(), { weekStartsOn: 1 }))
  const [availability, setAvailability] = useState(initialAvailability)
  const [showAddSlotDialog, setShowAddSlotDialog] = useState(false)
  const [selectedDay, setSelectedDay] = useState<string>("monday")
  const [newSlotStart, setNewSlotStart] = useState("09:00")
  const [newSlotEnd, setNewSlotEnd] = useState("10:00")
  const [isEditing, setIsEditing] = useState(false)
  const [showBlockTimeDialog, setShowBlockTimeDialog] = useState(false)
  const [blockDate, setBlockDate] = useState<Date | undefined>(new Date())
  const [blockAllDay, setBlockAllDay] = useState(false)
  const [blockStart, setBlockStart] = useState("09:00")
  const [blockEnd, setBlockEnd] = useState("17:00")
  const [blockedDates, setBlockedDates] = useState<string[]>([])
  const [blockedTimeSlots, setBlockedTimeSlots] = useState<{ date: string; start: string; end: string }[]>([])

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
  const dayLabels = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  const handlePreviousWeek = () => {
    setWeekStart(subWeeks(weekStart, 1))
  }

  const handleNextWeek = () => {
    setWeekStart(addWeeks(weekStart, 1))
  }

  const handleAddTimeSlot = () => {
    if (newSlotStart >= newSlotEnd) {
      toast({
        title: "Invalid time range",
        description: "End time must be after start time.",
        variant: "destructive",
      })
      return
    }

    const newSlot = {
      id: `${selectedDay}-${Date.now()}`,
      start: newSlotStart,
      end: newSlotEnd,
    }

    setAvailability({
      ...availability,
      [selectedDay]: [...availability[selectedDay as keyof typeof availability], newSlot],
    })

    setShowAddSlotDialog(false)
    toast({
      title: "Time slot added",
      description: `Added ${newSlotStart} - ${newSlotEnd} to ${selectedDay}.`,
    })
  }

  const handleRemoveTimeSlot = (day: string, slotId: string) => {
    setAvailability({
      ...availability,
      [day]: availability[day as keyof typeof availability].filter((slot) => slot.id !== slotId),
    })

    toast({
      title: "Time slot removed",
      description: `Removed time slot from ${day}.`,
    })
  }

  const handleSaveAvailability = () => {
    setIsEditing(false)
    toast({
      title: "Availability saved",
      description: "Your availability settings have been updated.",
    })
  }

  const handleBlockTime = () => {
    if (!blockDate) return

    if (blockAllDay) {
      setBlockedDates([...blockedDates, format(blockDate, "yyyy-MM-dd")])
    } else {
      if (blockStart >= blockEnd) {
        toast({
          title: "Invalid time range",
          description: "End time must be after start time.",
          variant: "destructive",
        })
        return
      }

      setBlockedTimeSlots([
        ...blockedTimeSlots,
        {
          date: format(blockDate, "yyyy-MM-dd"),
          start: blockStart,
          end: blockEnd,
        },
      ])
    }

    setShowBlockTimeDialog(false)
    toast({
      title: "Time blocked",
      description: blockAllDay
        ? `Blocked entire day on ${format(blockDate, "MMMM d, yyyy")}`
        : `Blocked ${blockStart} - ${blockEnd} on ${format(blockDate, "MMMM d, yyyy")}`,
    })
  }

  const handleUnblockDate = (date: string) => {
    setBlockedDates(blockedDates.filter((d) => d !== date))
    toast({
      title: "Date unblocked",
      description: `Unblocked ${format(parseISO(date), "MMMM d, yyyy")}`,
    })
  }

  const handleUnblockTimeSlot = (index: number) => {
    setBlockedTimeSlots(blockedTimeSlots.filter((_, i) => i !== index))
    toast({
      title: "Time slot unblocked",
      description: "Time slot has been unblocked.",
    })
  }

  const isDateBlocked = (date: Date) => {
    return blockedDates.includes(format(date, "yyyy-MM-dd"))
  }

  const getAppointmentsForDate = (date: string) => {
    return appointments.filter((appointment) => appointment.date === date)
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold tracking-tight">Availability</h1>
          <p className="text-gray-500">Manage your availability for appointments</p>
        </motion.div>
        <motion.div variants={itemVariants} className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleSaveAvailability}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Availability</Button>
          )}
          <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={() => setShowBlockTimeDialog(true)}>
            <Clock className="h-4 w-4 mr-2" />
            Block Time
          </Button>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="weekly">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="weekly">Weekly Schedule</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          </TabsList>

          <TabsContent value="weekly" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Availability</CardTitle>
                <CardDescription>Set your regular weekly availability for appointments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {days.map((day, index) => (
                  <div key={day} className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{dayLabels[index]}</h3>
                      {isEditing && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedDay(day)
                            setShowAddSlotDialog(true)
                          }}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Time Slot
                        </Button>
                      )}
                    </div>

                    {availability[day as keyof typeof availability].length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {availability[day as keyof typeof availability].map((slot) => (
                          <div key={slot.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 text-gray-500 mr-2" />
                              <span>
                                {slot.start} - {slot.end}
                              </span>
                            </div>
                            {isEditing && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleRemoveTimeSlot(day, slot.id)}
                              >
                                <X className="h-4 w-4 text-gray-500" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No availability set for {dayLabels[index]}</p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendar" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Calendar View</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handlePreviousWeek}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm">
                      {format(weekStart, "MMM d")} - {format(addDays(weekStart, 6), "MMM d, yyyy")}
                    </span>
                    <Button variant="outline" size="sm" onClick={handleNextWeek}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription>View your schedule and appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-4">
                  {Array.from({ length: 7 }).map((_, index) => {
                    const currentDate = addDays(weekStart, index)
                    const formattedDate = format(currentDate, "yyyy-MM-dd")
                    const dayAppointments = getAppointmentsForDate(formattedDate)
                    const isBlocked = isDateBlocked(currentDate)

                    return (
                      <div
                        key={index}
                        className={`border rounded-lg overflow-hidden ${isBlocked ? "bg-gray-100" : ""}`}
                      >
                        <div className="bg-gray-50 p-2 text-center border-b">
                          <p className="font-medium">{format(currentDate, "EEE")}</p>
                          <p className="text-lg">{format(currentDate, "d")}</p>
                        </div>
                        <div className="p-2 h-48 overflow-y-auto">
                          {isBlocked ? (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                              <p className="text-gray-500 text-sm">Blocked</p>
                              {isEditing && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="mt-2"
                                  onClick={() => handleUnblockDate(formattedDate)}
                                >
                                  Unblock
                                </Button>
                              )}
                            </div>
                          ) : dayAppointments.length > 0 ? (
                            <div className="space-y-2">
                              {dayAppointments.map((appointment) => (
                                <div
                                  key={appointment.id}
                                  className="text-xs p-1 bg-cyan-50 border border-cyan-200 rounded"
                                >
                                  <p className="font-medium">{appointment.time}</p>
                                  <p>{appointment.patientName}</p>
                                  <p className="text-gray-500">{appointment.type}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 text-sm text-center mt-4">No appointments</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Blocked Time</CardTitle>
                <CardDescription>Dates and time slots you've blocked off</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-2">Blocked Dates</h3>
                    {blockedDates.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {blockedDates.map((date) => (
                          <div key={date} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                            <div className="flex items-center">
                              <CalendarIcon className="h-4 w-4 text-gray-500 mr-2" />
                              <span>{format(parseISO(date), "MMMM d, yyyy")}</span>
                            </div>
                            {isEditing && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleUnblockDate(date)}
                              >
                                <X className="h-4 w-4 text-gray-500" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No blocked dates</p>
                    )}
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Blocked Time Slots</h3>
                    {blockedTimeSlots.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {blockedTimeSlots.map((slot, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                            <div>
                              <div className="flex items-center">
                                <CalendarIcon className="h-4 w-4 text-gray-500 mr-2" />
                                <span>{format(parseISO(slot.date), "MMMM d, yyyy")}</span>
                              </div>
                              <div className="flex items-center mt-1 ml-6">
                                <Clock className="h-4 w-4 text-gray-500 mr-2" />
                                <span>
                                  {slot.start} - {slot.end}
                                </span>
                              </div>
                            </div>
                            {isEditing && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleUnblockTimeSlot(index)}
                              >
                                <X className="h-4 w-4 text-gray-500" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No blocked time slots</p>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={() => setShowBlockTimeDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Block Time Off
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Add Time Slot Dialog */}
      <Dialog open={showAddSlotDialog} onOpenChange={setShowAddSlotDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Time Slot</DialogTitle>
            <DialogDescription>Add a new available time slot for {selectedDay}.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Select value={newSlotStart} onValueChange={setNewSlotStart}>
                  <SelectTrigger id="startTime">
                    <SelectValue placeholder="Select start time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={`start-${time}`} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Select value={newSlotEnd} onValueChange={setNewSlotEnd}>
                  <SelectTrigger id="endTime">
                    <SelectValue placeholder="Select end time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={`end-${time}`} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddSlotDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddTimeSlot} className="bg-cyan-600 hover:bg-cyan-700">
              Add Time Slot
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Block Time Dialog */}
      <Dialog open={showBlockTimeDialog} onOpenChange={setShowBlockTimeDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Block Time Off</DialogTitle>
            <DialogDescription>Block a date or time slot when you're unavailable.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Select Date</Label>
              <Calendar mode="single" selected={blockDate} onSelect={setBlockDate} className="rounded-md border" />
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="block-all-day" checked={blockAllDay} onCheckedChange={setBlockAllDay} />
              <Label htmlFor="block-all-day">Block entire day</Label>
            </div>

            {!blockAllDay && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="blockStartTime">Start Time</Label>
                  <Select value={blockStart} onValueChange={setBlockStart}>
                    <SelectTrigger id="blockStartTime">
                      <SelectValue placeholder="Select start time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeOptions.map((time) => (
                        <SelectItem key={`block-start-${time}`} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="blockEndTime">End Time</Label>
                  <Select value={blockEnd} onValueChange={setBlockEnd}>
                    <SelectTrigger id="blockEndTime">
                      <SelectValue placeholder="Select end time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeOptions.map((time) => (
                        <SelectItem key={`block-end-${time}`} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBlockTimeDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleBlockTime} className="bg-cyan-600 hover:bg-cyan-700">
              Block Time
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
