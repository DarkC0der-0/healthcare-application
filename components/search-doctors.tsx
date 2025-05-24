"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "./animated-card"
import { AnimatedList } from "./animated-list"
import { Search, MapPin, Star, Calendar, Clock, Filter } from "lucide-react"
import Link from "next/link"

// Sample specialties
const specialties = [
  "All Specialties",
  "Cardiology",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Neurology",
  "Obstetrics & Gynecology",
  "Oncology",
  "Ophthalmology",
  "Orthopedics",
  "Pediatrics",
  "Psychiatry",
  "Pulmonology",
  "Radiology",
  "Urology",
]

export function SearchDoctors() {
  const [searchQuery, setSearchQuery] = useState("")
  const [specialty, setSpecialty] = useState("All Specialties")
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtersVisible, setFiltersVisible] = useState(false)

  useEffect(() => {
    // Simulate API call to fetch doctors
    const fetchDoctors = async () => {
      setLoading(true)
      try {
        // In a real app, this would be an API call
        // const response = await fetch(`/api/doctors?name=${searchQuery}&specialty=${specialty !== "All Specialties" ? specialty : ""}`)
        // const data = await response.json()

        // For now, use mock data
        const mockDoctors = [
          {
            id: "doc1",
            name: "Dr. Sarah Johnson",
            specialty: "Cardiology",
            hospital: "City General Hospital",
            rating: 4.8,
            reviewCount: 124,
            availability: ["Monday", "Wednesday", "Friday"],
            image: "/placeholder.svg?height=200&width=200&text=Dr.+Johnson",
          },
          {
            id: "doc2",
            name: "Dr. Michael Chen",
            specialty: "Neurology",
            hospital: "University Medical Center",
            rating: 4.9,
            reviewCount: 98,
            availability: ["Tuesday", "Thursday", "Saturday"],
            image: "/placeholder.svg?height=200&width=200&text=Dr.+Chen",
          },
          {
            id: "doc3",
            name: "Dr. Emily Rodriguez",
            specialty: "Pediatrics",
            hospital: "Children's Hospital",
            rating: 4.7,
            reviewCount: 156,
            availability: ["Monday", "Tuesday", "Thursday", "Friday"],
            image: "/placeholder.svg?height=200&width=200&text=Dr.+Rodriguez",
          },
          {
            id: "doc4",
            name: "Dr. James Wilson",
            specialty: "Orthopedics",
            hospital: "Sports Medicine Clinic",
            rating: 4.6,
            reviewCount: 87,
            availability: ["Wednesday", "Friday", "Saturday"],
            image: "/placeholder.svg?height=200&width=200&text=Dr.+Wilson",
          },
          {
            id: "doc5",
            name: "Dr. Aisha Patel",
            specialty: "Dermatology",
            hospital: "Skin & Wellness Center",
            rating: 4.9,
            reviewCount: 112,
            availability: ["Monday", "Thursday", "Friday"],
            image: "/placeholder.svg?height=200&width=200&text=Dr.+Patel",
          },
        ]

        // Filter by search query and specialty
        let filteredDoctors = mockDoctors

        if (searchQuery) {
          filteredDoctors = filteredDoctors.filter((doctor) =>
            doctor.name.toLowerCase().includes(searchQuery.toLowerCase()),
          )
        }

        if (specialty !== "All Specialties") {
          filteredDoctors = filteredDoctors.filter((doctor) => doctor.specialty === specialty)
        }

        setDoctors(filteredDoctors)
      } catch (error) {
        console.error("Error fetching doctors:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [searchQuery, specialty])

  return (
    <AnimatedCard>
      <Card>
        <CardHeader>
          <CardTitle>Find a Doctor</CardTitle>
          <CardDescription>Search for healthcare providers by name, specialty, or location</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search by doctor name"
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={specialty} onValueChange={setSpecialty}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Select specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => setFiltersVisible(!filtersVisible)}>
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            {filtersVisible && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Availability</label>
                  <Select defaultValue="any">
                    <SelectTrigger>
                      <SelectValue placeholder="Any day" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any day</SelectItem>
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="tuesday">Tuesday</SelectItem>
                      <SelectItem value="wednesday">Wednesday</SelectItem>
                      <SelectItem value="thursday">Thursday</SelectItem>
                      <SelectItem value="friday">Friday</SelectItem>
                      <SelectItem value="saturday">Saturday</SelectItem>
                      <SelectItem value="sunday">Sunday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rating</label>
                  <Select defaultValue="any">
                    <SelectTrigger>
                      <SelectValue placeholder="Any rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any rating</SelectItem>
                      <SelectItem value="4.5">4.5+ stars</SelectItem>
                      <SelectItem value="4">4+ stars</SelectItem>
                      <SelectItem value="3.5">3.5+ stars</SelectItem>
                      <SelectItem value="3">3+ stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Distance</label>
                  <Select defaultValue="any">
                    <SelectTrigger>
                      <SelectValue placeholder="Any distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any distance</SelectItem>
                      <SelectItem value="5">Within 5 miles</SelectItem>
                      <SelectItem value="10">Within 10 miles</SelectItem>
                      <SelectItem value="25">Within 25 miles</SelectItem>
                      <SelectItem value="50">Within 50 miles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
              </div>
            ) : doctors.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-500">No doctors found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("")
                    setSpecialty("All Specialties")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <AnimatedList>
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-shrink-0">
                        <img
                          src={doctor.image || "/placeholder.svg"}
                          alt={doctor.name}
                          className="w-24 h-24 rounded-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                          <h3 className="text-lg font-medium">{doctor.name}</h3>
                          <div className="flex items-center mt-1 md:mt-0">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            <span className="font-medium">{doctor.rating}</span>
                            <span className="text-gray-500 text-sm ml-1">({doctor.reviewCount} reviews)</span>
                          </div>
                        </div>
                        <Badge className="mt-1">{doctor.specialty}</Badge>
                        <div className="flex items-center mt-2 text-gray-600">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{doctor.hospital}</span>
                        </div>
                        <div className="mt-2">
                          <p className="text-sm text-gray-500">Available on:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {doctor.availability.map((day) => (
                              <Badge key={day} variant="outline" className="text-xs">
                                {day}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="mt-4 flex flex-col sm:flex-row gap-2">
                          <Link href={`/doctors/${doctor.id}`} passHref>
                            <Button variant="outline" className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              View Profile
                            </Button>
                          </Link>
                          <Link href={`/appointments/book?doctorId=${doctor.id}`} passHref>
                            <Button className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Book Appointment
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </AnimatedList>
            )}
          </div>
        </CardContent>
      </Card>
    </AnimatedCard>
  )
}
