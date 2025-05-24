import { PrismaClient } from "@prisma/client"
import { hash } from "bcrypt"

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@healthcare.com" },
    update: {},
    create: {
      email: "admin@healthcare.com",
      name: "Admin User",
      password: adminPassword,
      role: "ADMIN",
    },
  })

  // Create doctor users
  const doctorPassword = await hash("doctor123", 10)
  const doctors = []

  for (let i = 1; i <= 5; i++) {
    const doctor = await prisma.user.upsert({
      where: { email: `doctor${i}@healthcare.com` },
      update: {},
      create: {
        email: `doctor${i}@healthcare.com`,
        name: `Doctor ${i}`,
        password: doctorPassword,
        role: "DOCTOR",
        profile: {
          create: {
            specialization: ["Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics"][i - 1],
            licenseNumber: `LIC${10000 + i}`,
            bio: `Experienced doctor specializing in ${["Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics"][i - 1]}.`,
            phoneNumber: `555-000-${1000 + i}`,
          },
        },
      },
    })
    doctors.push(doctor)
  }

  // Create patient users
  const patientPassword = await hash("patient123", 10)
  const patients = []

  for (let i = 1; i <= 10; i++) {
    const patient = await prisma.user.upsert({
      where: { email: `patient${i}@example.com` },
      update: {},
      create: {
        email: `patient${i}@example.com`,
        name: `Patient ${i}`,
        password: patientPassword,
        role: "PATIENT",
        profile: {
          create: {
            dateOfBirth: new Date(1980 + i, i % 12, (i % 28) + 1),
            gender: i % 2 === 0 ? "Male" : "Female",
            phoneNumber: `555-111-${1000 + i}`,
            address: `${1000 + i} Main St`,
            city: "Anytown",
            state: "CA",
            zipCode: `9${i}100`,
            country: "USA",
          },
        },
      },
    })
    patients.push(patient)
  }

  // Create appointments
  const appointmentTypes = ["IN_PERSON", "TELEMEDICINE"]
  const appointmentStatuses = ["SCHEDULED", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"]
  const reasons = ["Annual checkup", "Follow-up visit", "Consultation", "Prescription renewal", "Lab results review"]

  for (let i = 0; i < 20; i++) {
    const patientIndex = i % patients.length
    const doctorIndex = i % doctors.length
    const date = new Date()
    date.setDate(date.getDate() + (i % 30))

    const startTime = new Date(date)
    startTime.setHours(9 + (Math.floor(i / 2) % 8), (i % 2) * 30, 0)

    const endTime = new Date(startTime)
    endTime.setMinutes(endTime.getMinutes() + 30)

    await prisma.appointment.create({
      data: {
        patientId: patients[patientIndex].id,
        doctorId: doctors[doctorIndex].id,
        date,
        startTime,
        endTime,
        status: appointmentStatuses[i % appointmentStatuses.length],
        type: appointmentTypes[i % appointmentTypes.length],
        reason: reasons[i % reasons.length],
        notes: i % 3 === 0 ? "Patient has requested a follow-up appointment." : undefined,
        videoLink:
          appointmentTypes[i % appointmentTypes.length] === "TELEMEDICINE"
            ? "https://meet.healthcare.com/room-123"
            : undefined,
      },
    })
  }

  // Create patient records
  const diagnoses = ["Hypertension", "Type 2 Diabetes", "Asthma", "Migraine", "Allergic Rhinitis"]

  const treatments = [
    "Prescribed medication and lifestyle changes",
    "Diet modification and regular exercise",
    "Inhaler and avoiding triggers",
    "Pain management and preventive medication",
    "Antihistamines and nasal spray",
  ]

  for (let i = 0; i < 15; i++) {
    const patientIndex = i % patients.length
    const doctorIndex = i % doctors.length
    const date = new Date()
    date.setDate(date.getDate() - i * 30)

    await prisma.patientRecord.create({
      data: {
        patientId: patients[patientIndex].id,
        doctorId: doctors[doctorIndex].id,
        date,
        diagnosis: diagnoses[i % diagnoses.length],
        treatment: treatments[i % treatments.length],
        notes: i % 2 === 0 ? "Patient showing improvement with current treatment plan." : undefined,
        attachments: [],
      },
    })
  }

  // Create prescriptions
  const medications = ["Lisinopril 10mg", "Metformin 500mg", "Albuterol Inhaler", "Sumatriptan 50mg", "Loratadine 10mg"]

  const dosages = [
    "1 tablet daily",
    "1 tablet twice daily",
    "2 puffs as needed",
    "1 tablet at onset of migraine",
    "1 tablet daily",
  ]

  const frequencies = ["Once daily", "Twice daily", "As needed", "At onset of symptoms", "Once daily"]

  for (let i = 0; i < 15; i++) {
    const patientIndex = i % patients.length
    const doctorIndex = i % doctors.length
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - i * 15)

    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 30)

    await prisma.prescription.create({
      data: {
        patientId: patients[patientIndex].id,
        doctorId: doctors[doctorIndex].id,
        medication: medications[i % medications.length],
        dosage: dosages[i % dosages.length],
        frequency: frequencies[i % frequencies.length],
        startDate,
        endDate,
        instructions: "Take with food. Avoid alcohol.",
        status: i % 5 === 0 ? "COMPLETED" : "ACTIVE",
      },
    })
  }

  // Create notifications
  const notificationTypes = ["APPOINTMENT", "PRESCRIPTION", "PAYMENT", "SYSTEM"]
  const notificationTitles = ["Appointment Reminder", "Prescription Refill", "Payment Confirmation", "System Update"]

  const notificationMessages = [
    "You have an upcoming appointment tomorrow at 10:00 AM.",
    "Your prescription is ready for refill.",
    "Your payment has been processed successfully.",
    "The system will be undergoing maintenance tonight from 2:00 AM to 4:00 AM.",
  ]

  for (let i = 0; i < 20; i++) {
    const userIndex = i % (patients.length + doctors.length)
    const userId = userIndex < patients.length ? patients[userIndex].id : doctors[userIndex - patients.length].id
    const typeIndex = i % notificationTypes.length

    await prisma.notification.create({
      data: {
        userId,
        title: notificationTitles[typeIndex],
        message: notificationMessages[typeIndex],
        type: notificationTypes[typeIndex],
        read: i % 3 === 0,
        link: i % 2 === 0 ? "/appointments" : undefined,
      },
    })
  }

  console.log("Database has been seeded.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
