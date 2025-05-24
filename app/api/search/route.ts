import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const query = searchParams.get("q") || ""
    const type = searchParams.get("type") || "all"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const skip = (page - 1) * limit

    const results: any = {}

    if (type === "all" || type === "doctors") {
      // Search for doctors
      const doctors = await prisma.user.findMany({
        where: {
          role: "DOCTOR",
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { profile: { specialization: { contains: query, mode: "insensitive" } } },
          ],
        },
        include: {
          profile: true,
        },
        take: type === "all" ? 5 : limit,
        skip: type === "all" ? 0 : skip,
      })

      results.doctors = doctors.map((doctor) => ({
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.profile?.specialization,
        profileImage: doctor.profile?.profileImage,
      }))

      if (type === "doctors") {
        const total = await prisma.user.count({
          where: {
            role: "DOCTOR",
            OR: [
              { name: { contains: query, mode: "insensitive" } },
              { profile: { specialization: { contains: query, mode: "insensitive" } } },
            ],
          },
        })

        results.pagination = {
          total,
          pages: Math.ceil(total / limit),
          page,
          limit,
        }
      }
    }

    if (type === "all" || type === "appointments") {
      // Search for appointments
      const appointments = await prisma.appointment.findMany({
        where: {
          OR: [
            { reason: { contains: query, mode: "insensitive" } },
            { notes: { contains: query, mode: "insensitive" } },
          ],
        },
        include: {
          doctor: true,
          patient: true,
        },
        take: type === "all" ? 5 : limit,
        skip: type === "all" ? 0 : skip,
      })

      results.appointments = appointments.map((appointment) => ({
        id: appointment.id,
        doctorName: appointment.doctor.name,
        patientName: appointment.patient.name,
        date: appointment.date,
        status: appointment.status,
        type: appointment.type,
      }))

      if (type === "appointments") {
        const total = await prisma.appointment.count({
          where: {
            OR: [
              { reason: { contains: query, mode: "insensitive" } },
              { notes: { contains: query, mode: "insensitive" } },
            ],
          },
        })

        results.pagination = {
          total,
          pages: Math.ceil(total / limit),
          page,
          limit,
        }
      }
    }

    if (type === "all" || type === "prescriptions") {
      // Search for prescriptions
      const prescriptions = await prisma.prescription.findMany({
        where: {
          OR: [
            { medication: { contains: query, mode: "insensitive" } },
            { instructions: { contains: query, mode: "insensitive" } },
          ],
        },
        include: {
          doctor: true,
          patient: true,
        },
        take: type === "all" ? 5 : limit,
        skip: type === "all" ? 0 : skip,
      })

      results.prescriptions = prescriptions.map((prescription) => ({
        id: prescription.id,
        doctorName: prescription.doctor.name,
        patientName: prescription.patient.name,
        medication: prescription.medication,
        status: prescription.status,
      }))

      if (type === "prescriptions") {
        const total = await prisma.prescription.count({
          where: {
            OR: [
              { medication: { contains: query, mode: "insensitive" } },
              { instructions: { contains: query, mode: "insensitive" } },
            ],
          },
        })

        results.pagination = {
          total,
          pages: Math.ceil(total / limit),
          page,
          limit,
        }
      }
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error("Error searching:", error)
    return NextResponse.json({ error: "Failed to perform search" }, { status: 500 })
  }
}
