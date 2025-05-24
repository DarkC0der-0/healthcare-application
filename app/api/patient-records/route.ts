import { NextResponse } from "next/server"
import { logAuditEvent, AuditEventType } from "@/lib/audit-logger"

export async function GET(request: Request) {
  try {
    // In a real app, this would fetch from a database
    const patientRecords = [
      {
        id: "rec1",
        patientId: "pat1",
        date: "2023-05-10T09:30:00",
        doctorId: "doc1",
        doctorName: "Dr. Sarah Johnson",
        type: "Examination",
        diagnosis: "Hypertension",
        notes: "Patient presents with elevated blood pressure. Prescribed medication and lifestyle changes.",
        vitals: {
          bloodPressure: "140/90",
          heartRate: 82,
          temperature: 98.6,
          respiratoryRate: 16,
          oxygenSaturation: 98,
        },
        medications: [
          {
            name: "Lisinopril",
            dosage: "10mg",
            frequency: "Once daily",
            duration: "30 days",
          },
        ],
      },
      {
        id: "rec2",
        patientId: "pat1",
        date: "2023-04-15T14:00:00",
        doctorId: "doc3",
        doctorName: "Dr. Emily Rodriguez",
        type: "Follow-up",
        diagnosis: "Upper Respiratory Infection",
        notes: "Patient showing improvement. Continue current treatment plan.",
        vitals: {
          bloodPressure: "120/80",
          heartRate: 75,
          temperature: 98.2,
          respiratoryRate: 14,
          oxygenSaturation: 99,
        },
        medications: [
          {
            name: "Amoxicillin",
            dosage: "500mg",
            frequency: "Three times daily",
            duration: "7 days",
          },
        ],
      },
      {
        id: "rec3",
        patientId: "pat1",
        date: "2023-03-22T11:15:00",
        doctorId: "doc2",
        doctorName: "Dr. Michael Chen",
        type: "Consultation",
        diagnosis: "Migraine",
        notes: "Patient reports frequent headaches. Ordered MRI for further evaluation.",
        vitals: {
          bloodPressure: "118/78",
          heartRate: 68,
          temperature: 98.4,
          respiratoryRate: 15,
          oxygenSaturation: 99,
        },
        medications: [
          {
            name: "Sumatriptan",
            dosage: "50mg",
            frequency: "As needed for migraine",
            duration: "PRN",
          },
        ],
      },
    ]

    // Log audit event
    await logAuditEvent({
      userId: "current-user", // In a real app, get from auth session
      userRole: "Patient",
      eventType: AuditEventType.VIEW_RECORD,
      resourceType: "PatientRecords",
      resourceId: "all",
      action: "View Patient Records",
      ipAddress: "127.0.0.1",
      userAgent: "API Client",
      status: "SUCCESS",
    })

    return NextResponse.json(patientRecords)
  } catch (error) {
    console.error("Error fetching patient records:", error)
    return NextResponse.json({ error: "Failed to fetch patient records" }, { status: 500 })
  }
}
