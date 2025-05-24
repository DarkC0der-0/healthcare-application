import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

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
        bio: "Dr. Johnson is a board-certified cardiologist with over 15 years of experience. She specializes in preventive cardiology and heart disease management.",
        education: [
          "MD, Harvard Medical School",
          "Residency, Massachusetts General Hospital",
          "Fellowship, Cleveland Clinic",
        ],
        languages: ["English", "Spanish"],
        image: "/placeholder.svg?height=300&width=300&text=Dr.+Johnson",
      },
      {
        id: "doc2",
        name: "Dr. Michael Chen",
        specialty: "Neurology",
        hospital: "University Medical Center",
        rating: 4.9,
        reviewCount: 98,
        availability: ["Tuesday", "Thursday", "Saturday"],
        bio: "Dr. Chen is a neurologist specializing in movement disorders and neurodegenerative diseases. He has been practicing for 12 years and is actively involved in clinical research.",
        education: ["MD, Johns Hopkins University", "Residency, UCSF Medical Center", "Fellowship, Mayo Clinic"],
        languages: ["English", "Mandarin"],
        image: "/placeholder.svg?height=300&width=300&text=Dr.+Chen",
      },
      {
        id: "doc3",
        name: "Dr. Emily Rodriguez",
        specialty: "Pediatrics",
        hospital: "Children's Hospital",
        rating: 4.7,
        reviewCount: 156,
        availability: ["Monday", "Tuesday", "Thursday", "Friday"],
        bio: "Dr. Rodriguez is a compassionate pediatrician dedicated to providing comprehensive care for children from birth through adolescence. She has a special interest in childhood development and preventive care.",
        education: ["MD, Stanford University", "Residency, Children's Hospital of Philadelphia"],
        languages: ["English", "Spanish"],
        image: "/placeholder.svg?height=300&width=300&text=Dr.+Rodriguez",
      },
    ]

    const doctor = doctors.find((doc) => doc.id === id)

    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 })
    }

    return NextResponse.json(doctor)
  } catch (error) {
    console.error("Error fetching doctor:", error)
    return NextResponse.json({ error: "Failed to fetch doctor" }, { status: 500 })
  }
}
