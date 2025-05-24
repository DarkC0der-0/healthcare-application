"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, Clock, MapPin, MessageSquare, Phone, Star, ThumbsUp, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { placeholderImages } from "@/utils/placeholder-images"

interface DoctorProfileProps {
  doctorId: string
}

export function DoctorProfile({ doctorId }: DoctorProfileProps) {
  const [activeTab, setActiveTab] = useState("about")

  // Mock data for a doctor
  const doctor = {
    id: Number.parseInt(doctorId),
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    location: "New York Medical Center, NY",
    distance: "2.5 miles away",
    rating: 4.9,
    reviews: 124,
    experience: "15+ years",
    education: [
      "MD, Harvard Medical School",
      "Residency, Massachusetts General Hospital",
      "Fellowship, Cleveland Clinic",
    ],
    languages: ["English", "Spanish"],
    about:
      "Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating various heart conditions. She specializes in preventive cardiology, heart failure management, and cardiac imaging. Dr. Johnson is committed to providing personalized care and helping patients maintain heart health through lifestyle modifications and appropriate medical interventions.",
    services: [
      "Cardiac Consultation",
      "Echocardiography",
      "Stress Testing",
      "Holter Monitoring",
      "Cardiac Rehabilitation",
      "Preventive Cardiology",
    ],
    availability: {
      monday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
      tuesday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
      wednesday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
      thursday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
      friday: ["9:00 AM", "10:00 AM", "11:00 AM"],
    },
    avatar: placeholderImages.doctors[0],
    medicalImages: {
      xray: placeholderImages.medicalImages.xray,
      mri: placeholderImages.medicalImages.mri,
    },
    patientReviews: [
      {
        id: 1,
        name: "John Smith",
        date: "May 10, 2023",
        rating: 5,
        comment:
          "Dr. Johnson was very thorough and took the time to explain everything to me. She answered all my questions and made me feel at ease.",
        avatar: placeholderImages.patients[0],
      },
      {
        id: 2,
        name: "Emily Davis",
        date: "April 28, 2023",
        rating: 5,
        comment:
          "Excellent doctor! Very knowledgeable and caring. The office staff was also very friendly and efficient.",
        avatar: placeholderImages.patients[1],
      },
      {
        id: 3,
        name: "Michael Brown",
        date: "April 15, 2023",
        rating: 4,
        comment:
          "Dr. Johnson is very professional and knowledgeable. The wait time was a bit long, but the care was worth it.",
        avatar: placeholderImages.patients[2],
      },
    ],
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => window.history.back()} className="hidden md:flex">
            Back
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">Doctor Profile</h1>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none gap-2" asChild>
            <Link href={`/online-consult?doctor=${doctor.id}`}>
              <MessageSquare className="h-4 w-4" />
              Message
            </Link>
          </Button>
          <Button className="flex-1 md:flex-none gap-2 bg-cyan-600 hover:bg-cyan-700" asChild>
            <Link href={`/appointments/book?doctor=${doctor.id}`}>
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col items-center md:items-start gap-4">
              <Avatar className="h-24 w-24 md:h-32 md:w-32">
                <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                <AvatarFallback>{doctor.name.substring(4, 6)}</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-medium">{doctor.rating}</span>
                  <span className="text-gray-500">({doctor.reviews} reviews)</span>
                </div>
                <div className="flex items-center mt-1 text-sm text-gray-500 justify-center md:justify-start">
                  <MapPin className="h-3 w-3 mr-1" />
                  {doctor.distance}
                </div>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold">{doctor.name}</h2>
              <p className="text-gray-500">{doctor.specialty}</p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                <Badge variant="outline" className="bg-blue-50 text-blue-700">
                  {doctor.experience} Experience
                </Badge>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  Board Certified
                </Badge>
                <Badge variant="outline" className="bg-purple-50 text-purple-700">
                  Top Rated
                </Badge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <div className="bg-cyan-100 p-2 rounded-full">
                    <User className="h-4 w-4 text-cyan-700" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Patients</p>
                    <p className="font-medium">2,500+</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-cyan-100 p-2 rounded-full">
                    <ThumbsUp className="h-4 w-4 text-cyan-700" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Satisfaction</p>
                    <p className="font-medium">98%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-cyan-100 p-2 rounded-full">
                    <MapPin className="h-4 w-4 text-cyan-700" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium">{doctor.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-cyan-100 p-2 rounded-full">
                    <Phone className="h-4 w-4 text-cyan-700" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Contact</p>
                    <p className="font-medium">(212) 555-1234</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="about" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="availability">Availability</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>
        <TabsContent value="about" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>About Dr. Sarah Johnson</CardTitle>
              <CardDescription>Professional background and qualifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Biography</h3>
                <p className="text-gray-700">{doctor.about}</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Education & Training</h3>
                <ul className="space-y-2">
                  {doctor.education.map((edu, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="bg-cyan-100 p-1 rounded-full mt-0.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-3 h-3 text-cyan-700"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang, index) => (
                    <Badge key={index} variant="outline">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="services" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Services Offered</CardTitle>
              <CardDescription>Medical services and procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctor.services.map((service, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-cyan-100 p-2 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 text-cyan-700"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium">{service}</h4>
                      <p className="text-sm text-gray-500">
                        {index % 2 === 0 ? "In-person & Virtual" : "In-person only"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <h3 className="font-medium mb-4">Insurance Accepted</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">Blue Cross</p>
                  </div>
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">Aetna</p>
                  </div>
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">Cigna</p>
                  </div>
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">UnitedHealthcare</p>
                  </div>
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">Medicare</p>
                  </div>
                  <div className="border rounded-lg p-4 flex items-center justify-center">
                    <p className="font-medium">Medicaid</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="availability" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Availability</CardTitle>
              <CardDescription>Available appointment slots</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium mb-3">Monday</h3>
                    <div className="space-y-2">
                      {doctor.availability.monday.map((time, index) => (
                        <Button key={index} variant="outline" className="w-full justify-start" asChild>
                          <Link href={`/appointments/book?doctor=${doctor.id}&time=${time}&day=monday`}>
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Tuesday</h3>
                    <div className="space-y-2">
                      {doctor.availability.tuesday.map((time, index) => (
                        <Button key={index} variant="outline" className="w-full justify-start" asChild>
                          <Link href={`/appointments/book?doctor=${doctor.id}&time=${time}&day=tuesday`}>
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Wednesday</h3>
                    <div className="space-y-2">
                      {doctor.availability.wednesday.map((time, index) => (
                        <Button key={index} variant="outline" className="w-full justify-start" asChild>
                          <Link href={`/appointments/book?doctor=${doctor.id}&time=${time}&day=wednesday`}>
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Thursday</h3>
                    <div className="space-y-2">
                      {doctor.availability.thursday.map((time, index) => (
                        <Button key={index} variant="outline" className="w-full justify-start" asChild>
                          <Link href={`/appointments/book?doctor=${doctor.id}&time=${time}&day=thursday`}>
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-3">Friday</h3>
                    <div className="space-y-2">
                      {doctor.availability.friday.map((time, index) => (
                        <Button key={index} variant="outline" className="w-full justify-start" asChild>
                          <Link href={`/appointments/book?doctor=${doctor.id}&time=${time}&day=friday`}>
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-center mt-6">
                  <Button className="bg-cyan-600 hover:bg-cyan-700" asChild>
                    <Link href={`/appointments/book?doctor=${doctor.id}`}>Book Appointment</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Patient Reviews</CardTitle>
              <CardDescription>
                {doctor.reviews} reviews with an average rating of {doctor.rating}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-50 p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold text-cyan-700">{doctor.rating}</div>
                    <div className="flex justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(doctor.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">{doctor.reviews} reviews</div>
                  </div>
                  <div className="flex-1">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium w-8">5 ★</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-cyan-600 h-2 rounded-full w-[85%]"></div>
                        </div>
                        <div className="text-sm text-gray-500 w-8">85%</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium w-8">4 ★</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-cyan-600 h-2 rounded-full w-[10%]"></div>
                        </div>
                        <div className="text-sm text-gray-500 w-8">10%</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium w-8">3 ★</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-cyan-600 h-2 rounded-full w-[5%]"></div>
                        </div>
                        <div className="text-sm text-gray-500 w-8">5%</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium w-8">2 ★</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-cyan-600 h-2 rounded-full w-[0%]"></div>
                        </div>
                        <div className="text-sm text-gray-500 w-8">0%</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium w-8">1 ★</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-cyan-600 h-2 rounded-full w-[0%]"></div>
                        </div>
                        <div className="text-sm text-gray-500 w-8">0%</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6 mt-8">
                  {doctor.patientReviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                          <AvatarFallback>{review.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{review.name}</h4>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <div className="flex mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="mt-2 text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <Button variant="outline">View All Reviews</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
