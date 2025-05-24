// User types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "patient" | "doctor" | "admin"
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  profileImage?: string
  dateOfBirth?: string
  gender?: string
  createdAt: string
  updatedAt: string
}

export interface Patient extends User {
  role: "patient"
  insuranceProvider?: string
  policyNumber?: string
  groupNumber?: string
  emergencyContact?: {
    name: string
    relationship: string
    phone: string
  }
  medicalHistory?: {
    allergies: string[]
    conditions: string[]
    medications: string[]
    surgeries: string[]
  }
}

export interface Doctor extends User {
  role: "doctor"
  specialty: string
  hospital: string
  education: string[]
  languages: string[]
  bio: string
  availability: string[]
  rating: number
  reviewCount: number
}

// Appointment types
export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  date: string
  status: "pending" | "confirmed" | "cancelled" | "completed" | "no-show"
  type: "checkup" | "followup" | "consultation" | "procedure" | "emergency" | "telemedicine"
  notes?: string
  symptoms?: string[]
  createdAt: string
  updatedAt: string
}

// Medical record types
export interface MedicalRecord {
  id: string
  patientId: string
  date: string
  doctorId: string
  doctorName: string
  type: string
  diagnosis: string
  notes: string
  vitals: {
    bloodPressure: string
    heartRate: number
    temperature: number
    respiratoryRate: number
    oxygenSaturation: number
  }
  medications: Medication[]
  attachments?: Attachment[]
  createdAt: string
  updatedAt: string
}

export interface Medication {
  name: string
  dosage: string
  frequency: string
  duration: string
  notes?: string
  startDate?: string
  endDate?: string
  refillsRemaining?: number
  prescribedBy?: string
  prescribedDate?: string
}

export interface Attachment {
  id: string
  name: string
  type: string
  url: string
  size: number
  uploadedBy: string
  uploadedAt: string
}

// Notification types
export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: "appointment" | "medication" | "lab" | "message" | "system"
  status: "unread" | "read"
  priority: "low" | "medium" | "high"
  date: string
  actions?: {
    label: string
    action: string
  }[]
}

// Payment types
export interface Payment {
  id: string
  patientId: string
  appointmentId: string
  amount: number
  status: "pending" | "completed" | "failed" | "refunded"
  method: "credit_card" | "insurance" | "paypal" | "bank_transfer"
  date: string
  details?: {
    cardLast4?: string
    insuranceProvider?: string
    policyNumber?: string
    authorizationCode?: string
  }
}

// Insurance types
export interface Insurance {
  provider: string
  policyNumber: string
  groupNumber?: string
  subscriberName: string
  subscriberId?: string
  coverageStartDate: string
  coverageEndDate?: string
  copay?: number
  deductible?: number
}
