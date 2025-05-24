"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Check, ChevronLeft, Clock, MapPin, MessageSquare, Phone, Video } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { format, addDays } from "date-fns"

export function BookAppointmentForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const doctorId = searchParams.get("doctor")

  const [step, setStep] = useState(1)
  const [date, setDate] = useState<Date>(new Date())
  const [timeSlot, setTimeSlot] = useState<string>("")
  const [appointmentType, setAppointmentType] = useState<string>("in-person")
  const [reason, setReason] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Mock data for doctors
  const doctors = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      location: "New York Medical Center, NY",
      rating: 4.9,
      reviews: 124,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: "2",
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      location: "City Hospital, NY",
      rating: 4.8,
      reviews: 98,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: "3",
      name: "Dr. Emily Wilson",
      specialty: "Neurologist",
      location: "Central Medical Clinic, NY",
      rating: 4.7,
      reviews: 87,
      avatar: "/placeholder-user.jpg",
    },
  ]

  // Find the selected doctor or use the first one as default
  const selectedDoctor = doctorId ? doctors.find((d) => d.id === doctorId) : doctors[0]

  // Mock time slots
  const timeSlots = [
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
  ]

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleSubmit = () => {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/appointments/confirmation")
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => router.push("/appointments")}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Appointments
        </Button>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Book an Appointment</h1>
        <p className="text-gray-500">Schedule a visit with a healthcare professional</p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 1 ? "bg-cyan-600 text-white" : "bg-gray-200 text-gray-500"
            }`}
          >
            {step > 1 ? <Check className="h-4 w-4" /> : "1"}
          </div>
          <span className={step >= 1 ? "font-medium" : "text-gray-500"}>Select Date & Time</span>
        </div>
        <div className="hidden sm:block w-16 h-0.5 bg-gray-200"></div>
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 2 ? "bg-cyan-600 text-white" : "bg-gray-200 text-gray-500"
            }`}
          >
            {step > 2 ? <Check className="h-4 w-4" /> : "2"}
          </div>
          <span className={step >= 2 ? "font-medium" : "text-gray-500"}>Appointment Details</span>
        </div>
        <div className="hidden sm:block w-16 h-0.5 bg-gray-200"></div>
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 3 ? "bg-cyan-600 text-white" : "bg-gray-200 text-gray-500"
            }`}
          >
            3
          </div>
          <span className={step >= 3 ? "font-medium" : "text-gray-500"}>Confirm & Book</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Date & Time</CardTitle>
                <CardDescription>Choose your preferred appointment date and time</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Select Date</h3>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(date) => date && setDate(date)}
                    disabled={(date) =>
                      date < new Date() || date > addDays(new Date(), 30) || date.getDay() === 0 || date.getDay() === 6
                    }
                    className="rounded-md border"
                  />
                </div>
                <div>
                  <h3 className="font-medium mb-4">Available Time Slots for {format(date, "EEEE, MMMM d, yyyy")}</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={timeSlot === time ? "default" : "outline"}
                        className={timeSlot === time ? "bg-cyan-600 hover:bg-cyan-700" : ""}
                        onClick={() => setTimeSlot(time)}
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                  Back
                </Button>
                <Button onClick={handleNext} disabled={!timeSlot} className="bg-cyan-600 hover:bg-cyan-700">
                  Next
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Appointment Details</CardTitle>
                <CardDescription>Provide additional information about your visit</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Appointment Type</h3>
                  <RadioGroup
                    value={appointmentType}
                    onValueChange={setAppointmentType}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="in-person" id="in-person" className="peer sr-only" />
                      <Label
                        htmlFor="in-person"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-cyan-600 [&:has([data-state=checked])]:border-cyan-600"
                      >
                        <MapPin className="h-6 w-6 mb-2" />
                        <div className="font-medium">In-Person Visit</div>
                        <div className="text-sm text-gray-500 text-center mt-1">Visit the doctor at their office</div>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="virtual" id="virtual" className="peer sr-only" />
                      <Label
                        htmlFor="virtual"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-cyan-600 [&:has([data-state=checked])]:border-cyan-600"
                      >
                        <Video className="h-6 w-6 mb-2" />
                        <div className="font-medium">Virtual Visit</div>
                        <div className="text-sm text-gray-500 text-center mt-1">Consult with the doctor online</div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Reason for Visit</h3>
                  <Textarea
                    placeholder="Please describe your symptoms or reason for the appointment..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="min-h-[120px]"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!appointmentType || !reason}
                  className="bg-cyan-600 hover:bg-cyan-700"
                >
                  Next
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Confirm & Book</CardTitle>
                <CardDescription>Review your appointment details before confirming</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-4">Appointment Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Doctor:</span>
                      <span className="font-medium">{selectedDoctor?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Specialty:</span>
                      <span>{selectedDoctor?.specialty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span>{format(date, "EEEE, MMMM d, yyyy")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Time:</span>
                      <span>{timeSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Type:</span>
                      <span>{appointmentType === "in-person" ? "In-Person Visit" : "Virtual Visit"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span>{selectedDoctor?.location}</span>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-2">Reason for Visit</h3>
                  <p className="text-gray-700">{reason}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-4">Payment Information</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Consultation Fee:</span>
                      <span>$150.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Insurance Coverage:</span>
                      <span>-$120.00</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-medium">
                      <span>Your Payment:</span>
                      <span>$30.00</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  Back
                </Button>
                <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-cyan-600 hover:bg-cyan-700">
                  {isSubmitting ? "Booking..." : "Confirm & Book"}
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Selected Doctor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src={selectedDoctor?.avatar || "/placeholder.svg"} alt={selectedDoctor?.name} />
                  <AvatarFallback>{selectedDoctor?.name.substring(4, 6)}</AvatarFallback>
                </Avatar>
                <h3 className="font-medium text-lg">{selectedDoctor?.name}</h3>
                <p className="text-gray-500">{selectedDoctor?.specialty}</p>
                <div className="flex items-center mt-1">
                  <svg
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm ml-1">
                    {selectedDoctor?.rating} ({selectedDoctor?.reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center mt-1 text-sm text-gray-500">
                  <MapPin className="h-3 w-3 mr-1" />
                  {selectedDoctor?.location}
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`tel:+1234567890`}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Office
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`/online-consult?doctor=${selectedDoctor?.id}`}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send Message
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
          {step === 1 && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 mb-4">
                  If you need assistance with booking your appointment, our support team is here to help.
                </p>
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
