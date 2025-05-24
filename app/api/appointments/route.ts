import { NextResponse } from "next/server"
import { logAuditEvent, AuditEventType } from "@/lib/audit-logger"

export async function GET(request: Request) {
  try {
    // In a real app, this would fetch from a database
    const appointments = [
      {
        id: "apt1",
        patientId: "pat1",
        doctorId: "doc1",
        date: "2023-06-15T10:00:00",
        status: "confirmed",
        type: "checkup",
        notes: "Regular checkup appointment",
      },
      {
        id: "apt2",
        patientId: "pat2",
        doctorId: "doc2",
        date: "2023-06-16T14:30:00",
        status: "pending",
        type: "followup",
        notes: "Follow-up after treatment",
      },
      {
        id: "apt3",
        patientId: "pat1",
        doctorId: "doc3",
        date: "2023-06-18T09:15:00",
        status: "confirmed",
        type: "consultation",
        notes: "Initial consultation",
      },
    ]

    // Log audit event
    await logAuditEvent({
      userId: "current-user", // In a real app, get from auth session
      userRole: "Patient",
      eventType: AuditEventType.VIEW_RECORD,
      resourceType: "Appointments",
      resourceId: "all",
      action: "View Appointments",
      ipAddress: "127.0.0.1",
      userAgent: "API Client",
      status: "SUCCESS",
    })

    return NextResponse.json(appointments)
  } catch (error) {
    console.error("Error fetching appointments:", error)
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Validate appointment data
    if (!data.doctorId || !data.date || !data.type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In a real app, this would save to a database
    const newAppointment = {
      id: `apt${Date.now()}`,
      patientId: "current-user", // In a real app, get from auth session
      ...data,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    // Log audit event
    await logAuditEvent({
      userId: "current-user", // In a real app, get from auth session
      userRole: "Patient",
      eventType: AuditEventType.CREATE_RECORD,
      resourceType: "Appointment",
      resourceId: newAppointment.id,
      action: "Create Appointment",
      ipAddress: "127.0.0.1",
      userAgent: "API Client",
      status: "SUCCESS",
    })

    return NextResponse.json(newAppointment, { status: 201 })
  } catch (error) {
    console.error("Error creating appointment:", error)
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 })
  }
}
