import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    // In a real app, this would fetch from a database
    const doctors = [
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

    // Handle search query
    const { searchParams } = new URL(request.url)
    const specialty = searchParams.get("specialty")
    const name = searchParams.get("name")

    let filteredDoctors = doctors

    if (specialty) {
      filteredDoctors = filteredDoctors.filter((doc) => doc.specialty.toLowerCase().includes(specialty.toLowerCase()))
    }

    if (name) {
      filteredDoctors = filteredDoctors.filter((doc) => doc.name.toLowerCase().includes(name.toLowerCase()))
    }

    return NextResponse.json(filteredDoctors)
  } catch (error) {
    console.error("Error fetching doctors:", error)
    return NextResponse.json({ error: "Failed to fetch doctors" }, { status: 500 })
  }
}
