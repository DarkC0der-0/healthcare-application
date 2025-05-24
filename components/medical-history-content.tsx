"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Download, FileText, Search, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

// Mock data for medical history
const medicalHistory = [
  {
    id: "1",
    date: "2023-05-10",
    type: "Appointment",
    title: "Annual Physical Examination",
    provider: "Dr. Sarah Johnson",
    location: "City Hospital",
    description:
      "Routine annual physical examination. Blood pressure: 120/80 mmHg. Heart rate: 72 bpm. Overall health is good.",
    documents: [{ name: "Physical_Exam_Report.pdf", size: "1.2 MB" }],
  },
  {
    id: "2",
    date: "2023-04-28",
    type: "Lab Test",
    title: "Blood Test",
    provider: "LabCorp",
    location: "LabCorp Testing Center",
    description: "Complete blood count (CBC) and comprehensive metabolic panel (CMP). All results within normal range.",
    documents: [{ name: "Blood_Test_Results.pdf", size: "0.8 MB" }],
  },
  {
    id: "3",
    date: "2023-03-15",
    type: "Appointment",
    title: "Cardiology Consultation",
    provider: "Dr. Michael Chen",
    location: "Heart Care Center",
    description:
      "Consultation for occasional chest pain. ECG showed normal sinus rhythm. Stress test was negative for ischemia.",
    documents: [
      { name: "Cardiology_Report.pdf", size: "1.5 MB" },
      { name: "ECG_Results.pdf", size: "0.6 MB" },
    ],
  },
  {
    id: "4",
    date: "2023-02-22",
    type: "Imaging",
    title: "Chest X-Ray",
    provider: "Dr. David Lee",
    location: "City Hospital Radiology",
    description: "Chest X-ray to evaluate lung condition. No abnormalities detected.",
    documents: [
      { name: "Chest_Xray.jpg", size: "2.3 MB" },
      { name: "Radiology_Report.pdf", size: "0.5 MB" },
    ],
  },
  {
    id: "5",
    date: "2023-02-05",
    type: "Appointment",
    title: "Dermatology Follow-up",
    provider: "Dr. Emily Wilson",
    location: "Skin Care Clinic",
    description: "Follow-up for eczema treatment. Condition has improved with prescribed topical corticosteroids.",
    documents: [{ name: "Dermatology_Notes.pdf", size: "0.9 MB" }],
  },
  {
    id: "6",
    date: "2023-01-20",
    type: "Appointment",
    title: "Orthopedic Evaluation",
    provider: "Dr. Jessica Martinez",
    location: "Orthopedic Specialists",
    description:
      "Evaluation for right knee pain. X-rays showed mild osteoarthritis. Recommended physical therapy and anti-inflammatory medications.",
    documents: [
      { name: "Orthopedic_Report.pdf", size: "1.1 MB" },
      { name: "Knee_Xray.jpg", size: "2.3 MB" },
    ],
  },
]

export function MedicalHistoryContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  // Filter medical history based on search query, type, and date
  const filteredHistory = medicalHistory.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = typeFilter === "all" || item.type.toLowerCase() === typeFilter.toLowerCase()

    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "recent" && new Date(item.date) >= new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
      (dateFilter === "year" && new Date(item.date) >= new Date(Date.now() - 365 * 24 * 60 * 60 * 1000))

    return matchesSearch && matchesType && matchesDate
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold tracking-tight">Medical History</h1>
          <p className="text-gray-500">View your complete medical history timeline</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Button className="bg-cyan-600 hover:bg-cyan-700">
            <Download className="h-4 w-4 mr-2" />
            Export History
          </Button>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search medical history..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="appointment">Appointments</SelectItem>
            <SelectItem value="lab test">Lab Tests</SelectItem>
            <SelectItem value="imaging">Imaging</SelectItem>
            <SelectItem value="procedure">Procedures</SelectItem>
            <SelectItem value="vaccination">Vaccinations</SelectItem>
          </SelectContent>
        </Select>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="recent">Last 3 Months</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Medical History Timeline</CardTitle>
            <CardDescription>A chronological record of your medical events</CardDescription>
          </CardHeader>
          <CardContent>
            {filteredHistory.length > 0 ? (
              <div className="relative border-l border-gray-200 ml-3 pl-8 space-y-10">
                {filteredHistory.map((item, index) => (
                  <div key={item.id} className="relative">
                    <div className="absolute -left-11 mt-1.5 h-6 w-6 rounded-full border border-white bg-cyan-600 flex items-center justify-center">
                      {item.type === "Appointment" && <Stethoscope className="h-3 w-3 text-white" />}
                      {item.type === "Lab Test" && (
                        <svg
                          className="h-3 w-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                          />
                        </svg>
                      )}
                      {item.type === "Imaging" && (
                        <svg
                          className="h-3 w-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      )}
                    </div>

                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-medium">{item.title}</h3>
                      <Badge
                        variant="outline"
                        className={
                          item.type === "Appointment"
                            ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                            : item.type === "Lab Test"
                              ? "bg-purple-100 text-purple-800 hover:bg-purple-100"
                              : "bg-green-100 text-green-800 hover:bg-green-100"
                        }
                      >
                        {item.type}
                      </Badge>
                    </div>

                    <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(item.date), "MMMM d, yyyy")}</span>
                    </div>

                    <div className="mb-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-gray-500">
                      <div>
                        <span className="font-medium">Provider:</span> {item.provider}
                      </div>
                      <div>
                        <span className="font-medium">Location:</span> {item.location}
                      </div>
                    </div>

                    <p className="mb-3 text-gray-700">{item.description}</p>

                    {item.documents.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Documents</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.documents.map((doc, docIndex) => (
                            <Button key={docIndex} variant="outline" size="sm" className="gap-1.5">
                              <FileText className="h-3.5 w-3.5" />
                              {doc.name}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium">No medical history found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
