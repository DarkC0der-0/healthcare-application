"use client"

import Link from "next/link"
import { Calendar, CheckCircle, Download, Home, MessageSquare, Share } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function AppointmentConfirmation() {
  // Mock appointment data
  const appointment = {
    id: "APT12345",
    doctor: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    date: "Monday, May 25, 2023",
    time: "10:00 AM",
    type: "In-Person Visit",
    location: "New York Medical Center, NY",
    instructions:
      "Please arrive 15 minutes before your appointment time. Bring your insurance card and a list of current medications.",
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Appointment Confirmed!</h1>
        <p className="text-gray-500 mt-2">Your appointment has been successfully scheduled.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appointment Details</CardTitle>
          <CardDescription>Reference ID: {appointment.id}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Doctor</h3>
                <p className="font-medium">{appointment.doctor}</p>
                <p className="text-sm text-gray-500">{appointment.specialty}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Date & Time</h3>
                <p className="font-medium">{appointment.date}</p>
                <p className="text-sm text-gray-500">{appointment.time}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Appointment Type</h3>
                <p className="font-medium">{appointment.type}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Location</h3>
                <p className="font-medium">{appointment.location}</p>
              </div>
            </div>
          </div>
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Instructions</h3>
            <p className="text-gray-700">{appointment.instructions}</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
          <Button variant="outline" className="w-full sm:w-auto gap-2">
            <Calendar className="h-4 w-4" />
            Add to Calendar
          </Button>
          <Button variant="outline" className="w-full sm:w-auto gap-2">
            <Download className="h-4 w-4" />
            Download Details
          </Button>
          <Button variant="outline" className="w-full sm:w-auto gap-2">
            <Share className="h-4 w-4" />
            Share
          </Button>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <div className="bg-cyan-100 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <span className="font-medium text-cyan-700">1</span>
              </div>
              <div>
                <h3 className="font-medium">Complete Pre-Visit Forms</h3>
                <p className="text-sm text-gray-500">
                  Fill out any required forms before your appointment to save time.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-cyan-100 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <span className="font-medium text-cyan-700">2</span>
              </div>
              <div>
                <h3 className="font-medium">Prepare Your Questions</h3>
                <p className="text-sm text-gray-500">
                  Make a list of questions or concerns you want to discuss with your doctor.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-cyan-100 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <span className="font-medium text-cyan-700">3</span>
              </div>
              <div>
                <h3 className="font-medium">Arrive Early</h3>
                <p className="text-sm text-gray-500">
                  Plan to arrive 15 minutes before your scheduled appointment time.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Need to Make Changes?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-500">
              If you need to reschedule or cancel your appointment, please do so at least 24 hours in advance.
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-2" asChild>
                <Link href="/appointments">
                  <Calendar className="h-4 w-4" />
                  Manage Appointments
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2" asChild>
                <Link href="/online-consult">
                  <MessageSquare className="h-4 w-4" />
                  Message Your Doctor
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2" asChild>
                <Link href="/dashboard">
                  <Home className="h-4 w-4" />
                  Return to Dashboard
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
