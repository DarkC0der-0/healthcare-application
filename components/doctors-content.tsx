"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Filter, MapPin, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { placeholderImages } from "@/utils/placeholder-images"

export function DoctorsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [specialty, setSpecialty] = useState("all")
  const [availability, setAvailability] = useState("all")

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      location: "New York, NY",
      distance: "2.5 miles away",
      rating: 4.9,
      reviews: 124,
      availability: "Available Today",
      avatar: placeholderImages.doctors[0],
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      location: "New York, NY",
      distance: "3.2 miles away",
      rating: 4.8,
      reviews: 98,
      availability: "Available Tomorrow",
      avatar: placeholderImages.doctors[1],
    },
    {
      id: 3,
      name: "Dr. Emily Wilson",
      specialty: "Neurologist",
      location: "New York, NY",
      distance: "1.8 miles away",
      rating: 4.7,
      reviews: 87,
      availability: "Available Today",
      avatar: placeholderImages.doctors[2],
    },
    {
      id: 4,
      name: "Dr. David Lee",
      specialty: "Pediatrician",
      location: "New York, NY",
      distance: "4.1 miles away",
      rating: 4.9,
      reviews: 156,
      availability: "Available Today",
      avatar: placeholderImages.doctors[3],
    },
    {
      id: 5,
      name: "Dr. Jessica Martinez",
      specialty: "Orthopedic Surgeon",
      location: "New York, NY",
      distance: "3.7 miles away",
      rating: 4.8,
      reviews: 112,
      availability: "Available in 2 Days",
      avatar: placeholderImages.doctors[4],
    },
    {
      id: 6,
      name: "Dr. Robert Taylor",
      specialty: "Ophthalmologist",
      location: "New York, NY",
      distance: "2.9 miles away",
      rating: 4.6,
      reviews: 78,
      availability: "Available Tomorrow",
      avatar: placeholderImages.doctors[5],
    },
  ]

  // Filter doctors based on search query, specialty, and availability
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = specialty === "all" || doctor.specialty === specialty
    const matchesAvailability =
      availability === "all" ||
      (availability === "today" && doctor.availability === "Available Today") ||
      (availability === "tomorrow" && doctor.availability === "Available Tomorrow")

    return matchesSearch && matchesSpecialty && matchesAvailability
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Find Doctors</h1>
        <p className="text-gray-500">Search for healthcare professionals near you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search by name or specialty..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={specialty} onValueChange={setSpecialty}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              <SelectItem value="Cardiologist">Cardiologist</SelectItem>
              <SelectItem value="Dermatologist">Dermatologist</SelectItem>
              <SelectItem value="Neurologist">Neurologist</SelectItem>
              <SelectItem value="Pediatrician">Pediatrician</SelectItem>
              <SelectItem value="Orthopedic Surgeon">Orthopedic Surgeon</SelectItem>
              <SelectItem value="Ophthalmologist">Ophthalmologist</SelectItem>
            </SelectContent>
          </Select>
          <Select value={availability} onValueChange={setAvailability}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Availability</SelectItem>
              <SelectItem value="today">Available Today</SelectItem>
              <SelectItem value="tomorrow">Available Tomorrow</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                    <AvatarFallback>{doctor.name.substring(4, 6)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-lg">{doctor.name}</h3>
                    <p className="text-gray-500">{doctor.specialty}</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm ml-1">
                        {doctor.rating} ({doctor.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <MapPin className="h-3 w-3 mr-1" />
                      {doctor.distance}
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <Badge
                    variant="outline"
                    className={
                      doctor.availability === "Available Today"
                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                        : doctor.availability === "Available Tomorrow"
                          ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                          : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                    }
                  >
                    {doctor.availability}
                  </Badge>
                </div>
              </div>
              <div className="flex border-t">
                <Button variant="ghost" className="flex-1 rounded-none h-12" asChild>
                  <Link href={`/doctors/${doctor.id}`}>View Profile</Link>
                </Button>
                <div className="w-px bg-gray-200" />
                <Button
                  variant="ghost"
                  className="flex-1 rounded-none h-12 text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50"
                  asChild
                >
                  <Link href={`/appointments/book?doctor=${doctor.id}`}>Book Appointment</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium">No doctors found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>
      )}

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
