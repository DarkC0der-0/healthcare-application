"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Download, FileText, Filter, Lock, Plus, Search, Share, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"

// Mock data for medical records
const medicalRecords = [
  {
    id: "1",
    title: "Annual Physical Examination",
    doctor: "Dr. Sarah Johnson",
    date: "May 10, 2023",
    type: "Examination",
    status: "Completed",
    summary:
      "Routine annual physical examination. Blood pressure: 120/80 mmHg. Heart rate: 72 bpm. Temperature: 98.6°F. Weight: 160 lbs. Height: 5'10\". Overall health is good. Recommended continued exercise and healthy diet.",
    attachments: [
      { name: "Physical_Exam_Report.pdf", size: "1.2 MB" },
      { name: "Lab_Results.pdf", size: "0.8 MB" },
    ],
  },
  {
    id: "2",
    title: "Cardiology Consultation",
    doctor: "Dr. Michael Chen",
    date: "March 15, 2023",
    type: "Consultation",
    status: "Completed",
    summary:
      "Patient presented with occasional chest pain. ECG showed normal sinus rhythm. Stress test was negative for ischemia. Recommended lifestyle modifications including reduced sodium intake and increased aerobic exercise.",
    attachments: [
      { name: "Cardiology_Report.pdf", size: "1.5 MB" },
      { name: "ECG_Results.pdf", size: "0.6 MB" },
    ],
  },
  {
    id: "3",
    title: "Dermatology Follow-up",
    doctor: "Dr. Emily Wilson",
    date: "February 5, 2023",
    type: "Follow-up",
    status: "Completed",
    summary:
      "Follow-up for eczema treatment. Condition has improved with prescribed topical corticosteroids. Recommended continued use of moisturizers and avoiding known triggers.",
    attachments: [{ name: "Dermatology_Notes.pdf", size: "0.9 MB" }],
  },
  {
    id: "4",
    title: "Orthopedic Evaluation",
    doctor: "Dr. Jessica Martinez",
    date: "January 20, 2023",
    type: "Evaluation",
    status: "Completed",
    summary:
      "Evaluation for right knee pain. X-rays showed mild osteoarthritis. Recommended physical therapy, weight management, and over-the-counter anti-inflammatory medications as needed.",
    attachments: [
      { name: "Orthopedic_Report.pdf", size: "1.1 MB" },
      { name: "Knee_Xray.jpg", size: "2.3 MB" },
    ],
  },
]

// Mock data for test results
const testResults = [
  {
    id: "1",
    title: "Complete Blood Count (CBC)",
    lab: "LabCorp",
    date: "May 8, 2023",
    status: "Normal",
    summary:
      "All values within normal range. White blood cell count: 7.2 K/uL (normal: 4.5-11.0). Red blood cell count: 4.8 M/uL (normal: 4.5-5.9). Hemoglobin: 14.2 g/dL (normal: 13.5-17.5). Hematocrit: 42% (normal: 41-50%).",
    attachments: [{ name: "CBC_Results.pdf", size: "0.7 MB" }],
  },
  {
    id: "2",
    title: "Lipid Panel",
    lab: "Quest Diagnostics",
    date: "May 8, 2023",
    status: "Abnormal",
    summary:
      "Total Cholesterol: 210 mg/dL (high, normal: <200). HDL: 45 mg/dL (normal: >40). LDL: 135 mg/dL (borderline high, normal: <100). Triglycerides: 150 mg/dL (normal: <150). Recommended dietary changes and follow-up in 3 months.",
    attachments: [{ name: "Lipid_Panel_Results.pdf", size: "0.6 MB" }],
  },
  {
    id: "3",
    title: "Chest X-Ray",
    lab: "City Hospital Radiology",
    date: "March 12, 2023",
    status: "Normal",
    summary:
      "No acute cardiopulmonary disease. Heart size and pulmonary vascularity appear normal. No pleural effusion or pneumothorax. No focal consolidation.",
    attachments: [
      { name: "Chest_Xray.jpg", size: "3.2 MB" },
      { name: "Radiology_Report.pdf", size: "0.5 MB" },
    ],
  },
  {
    id: "4",
    title: "Urinalysis",
    lab: "LabCorp",
    date: "February 2, 2023",
    status: "Normal",
    summary:
      "Color: Yellow, clear. Specific gravity: 1.018 (normal: 1.005-1.030). pH: 6.0 (normal: 4.5-8.0). Protein, glucose, ketones, blood: Negative. No evidence of urinary tract infection.",
    attachments: [{ name: "Urinalysis_Results.pdf", size: "0.4 MB" }],
  },
]

// Mock data for prescriptions
const prescriptions = [
  {
    id: "1",
    medication: "Lisinopril 10mg",
    doctor: "Dr. Sarah Johnson",
    date: "May 10, 2023",
    status: "Active",
    instructions: "Take 1 tablet by mouth once daily for high blood pressure.",
    refills: 3,
    pharmacy: "CVS Pharmacy",
    expirationDate: "May 10, 2024",
  },
  {
    id: "2",
    medication: "Atorvastatin 20mg",
    doctor: "Dr. Michael Chen",
    date: "March 15, 2023",
    status: "Active",
    instructions: "Take 1 tablet by mouth at bedtime for high cholesterol.",
    refills: 2,
    pharmacy: "Walgreens",
    expirationDate: "March 15, 2024",
  },
  {
    id: "3",
    medication: "Triamcinolone Acetonide 0.1% Cream",
    doctor: "Dr. Emily Wilson",
    date: "February 5, 2023",
    status: "Active",
    instructions: "Apply a thin layer to affected areas twice daily for eczema.",
    refills: 1,
    pharmacy: "CVS Pharmacy",
    expirationDate: "February 5, 2024",
  },
  {
    id: "4",
    medication: "Amoxicillin 500mg",
    doctor: "Dr. David Lee",
    date: "December 10, 2022",
    status: "Completed",
    instructions: "Take 1 capsule by mouth three times daily for 10 days for bacterial infection.",
    refills: 0,
    pharmacy: "Walgreens",
    expirationDate: "December 20, 2022",
  },
]

// Mock data for immunizations
const immunizations = [
  {
    id: "1",
    vaccine: "Influenza (Flu)",
    date: "October 15, 2022",
    provider: "CVS Pharmacy",
    lot: "FL2022-456",
    nextDue: "October 2023",
  },
  {
    id: "2",
    vaccine: "Tetanus, Diphtheria, Pertussis (Tdap)",
    date: "June 5, 2020",
    provider: "Dr. Sarah Johnson",
    lot: "TD2020-789",
    nextDue: "June 2030",
  },
  {
    id: "3",
    vaccine: "COVID-19 (Pfizer)",
    date: "April 10, 2021",
    provider: "City Hospital",
    lot: "PF2021-123",
    nextDue: "N/A",
  },
  {
    id: "4",
    vaccine: "COVID-19 (Pfizer) - Dose 2",
    date: "May 1, 2021",
    provider: "City Hospital",
    lot: "PF2021-456",
    nextDue: "N/A",
  },
  {
    id: "5",
    vaccine: "COVID-19 (Pfizer) - Booster",
    date: "January 15, 2022",
    provider: "Walgreens",
    lot: "PF2022-789",
    nextDue: "N/A",
  },
]

export function PatientRecordsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [recordType, setRecordType] = useState("all")
  const [dateRange, setDateRange] = useState("all")
  const [selectedRecord, setSelectedRecord] = useState<any>(null)
  const [showRecordDetails, setShowRecordDetails] = useState(false)
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [uploadType, setUploadType] = useState("medical")
  const [uploadTitle, setUploadTitle] = useState("")
  const [uploadDescription, setUploadDescription] = useState("")
  const [uploadFile, setUploadFile] = useState<File | null>(null)

  // Filter records based on search query, record type, and date range
  const filterRecords = (records: any[]) => {
    return records.filter((record) => {
      const matchesSearch =
        record.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.doctor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.medication?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.vaccine?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.lab?.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDate =
        dateRange === "all" ||
        (dateRange === "recent" && new Date(record.date) >= new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
        (dateRange === "year" && new Date(record.date) >= new Date(Date.now() - 365 * 24 * 60 * 60 * 1000))

      return matchesSearch && matchesDate
    })
  }

  const filteredMedicalRecords = filterRecords(medicalRecords)
  const filteredTestResults = filterRecords(testResults)
  const filteredPrescriptions = filterRecords(prescriptions)
  const filteredImmunizations = filterRecords(immunizations)

  const handleViewRecord = (record: any, type: string) => {
    setSelectedRecord({ ...record, recordType: type })
    setShowRecordDetails(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (!uploadTitle || !uploadFile) {
      toast({
        title: "Missing information",
        description: "Please provide a title and upload a file.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Record uploaded",
      description: `${uploadTitle} has been uploaded successfully.`,
    })

    setShowUploadDialog(false)
    setUploadTitle("")
    setUploadDescription("")
    setUploadFile(null)
  }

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
          <h1 className="text-2xl font-bold tracking-tight">Patient Records</h1>
          <p className="text-gray-500">View and manage your medical records</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={() => setShowUploadDialog(true)}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Record
          </Button>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search records..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={recordType} onValueChange={setRecordType}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Record Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="medical">Medical Records</SelectItem>
              <SelectItem value="test">Test Results</SelectItem>
              <SelectItem value="prescription">Prescriptions</SelectItem>
              <SelectItem value="immunization">Immunizations</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="recent">Last 3 Months</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="medical">
          <TabsList className="grid grid-cols-4">
            <TabsTrigger value="medical">Medical Records</TabsTrigger>
            <TabsTrigger value="tests">Test Results</TabsTrigger>
            <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
            <TabsTrigger value="immunizations">Immunizations</TabsTrigger>
          </TabsList>

          <TabsContent value="medical" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Medical Records</CardTitle>
                <CardDescription>Your medical visit records and consultations</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredMedicalRecords.length > 0 ? (
                  <div className="space-y-4">
                    {filteredMedicalRecords.map((record) => (
                      <motion.div
                        key={record.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{record.title}</h3>
                              <Badge variant="outline" className="bg-green-100 text-green-800 hover:bg-green-100">
                                {record.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">
                              {record.doctor} • {record.date}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">{record.attachments.length} attachment(s)</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              onClick={() => handleViewRecord(record, "medical")}
                            >
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No medical records found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                    <Button variant="outline" className="mt-4" onClick={() => setShowUploadDialog(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Medical Record
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tests" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Results</CardTitle>
                <CardDescription>Your laboratory and diagnostic test results</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredTestResults.length > 0 ? (
                  <div className="space-y-4">
                    {filteredTestResults.map((result) => (
                      <motion.div
                        key={result.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{result.title}</h3>
                              <Badge
                                variant="outline"
                                className={
                                  result.status === "Normal"
                                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                                    : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                }
                              >
                                {result.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">
                              {result.lab} • {result.date}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">{result.attachments.length} attachment(s)</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              onClick={() => handleViewRecord(result, "test")}
                            >
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No test results found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                    <Button variant="outline" className="mt-4" onClick={() => setShowUploadDialog(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Test Result
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prescriptions" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Prescriptions</CardTitle>
                <CardDescription>Your medication prescriptions</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredPrescriptions.length > 0 ? (
                  <div className="space-y-4">
                    {filteredPrescriptions.map((prescription) => (
                      <motion.div
                        key={prescription.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{prescription.medication}</h3>
                              <Badge
                                variant="outline"
                                className={
                                  prescription.status === "Active"
                                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                                    : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                                }
                              >
                                {prescription.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">
                              {prescription.doctor} • {prescription.date}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                              Refills: {prescription.refills} • Pharmacy: {prescription.pharmacy}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              onClick={() => handleViewRecord(prescription, "prescription")}
                            >
                              View Details
                            </Button>
                            {prescription.status === "Active" && prescription.refills > 0 && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-green-600 border-green-600 hover:bg-green-50"
                              >
                                Request Refill
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No prescriptions found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="immunizations" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Immunizations</CardTitle>
                <CardDescription>Your vaccination records</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredImmunizations.length > 0 ? (
                  <div className="space-y-4">
                    {filteredImmunizations.map((immunization) => (
                      <motion.div
                        key={immunization.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <h3 className="font-medium">{immunization.vaccine}</h3>
                            <p className="text-sm text-gray-500">
                              {immunization.provider} • {immunization.date}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                              Lot: {immunization.lot} • Next Due: {immunization.nextDue}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                              onClick={() => handleViewRecord(immunization, "immunization")}
                            >
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No immunization records found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                    <Button variant="outline" className="mt-4" onClick={() => setShowUploadDialog(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Immunization Record
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Record Details Dialog */}
      <Dialog open={showRecordDetails} onOpenChange={setShowRecordDetails}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedRecord?.title || selectedRecord?.medication || selectedRecord?.vaccine}</DialogTitle>
            <DialogDescription>
              {selectedRecord?.recordType === "medical" && `${selectedRecord?.doctor} • ${selectedRecord?.date}`}
              {selectedRecord?.recordType === "test" && `${selectedRecord?.lab} • ${selectedRecord?.date}`}
              {selectedRecord?.recordType === "prescription" && `${selectedRecord?.doctor} • ${selectedRecord?.date}`}
              {selectedRecord?.recordType === "immunization" && `${selectedRecord?.provider} • ${selectedRecord?.date}`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {selectedRecord?.recordType === "medical" && (
              <>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Summary</h3>
                  <p>{selectedRecord?.summary}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Attachments</h3>
                  <div className="space-y-2">
                    {selectedRecord?.attachments.map((attachment: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span>{attachment.name}</span>
                          <span className="text-xs text-gray-500">({attachment.size})</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {selectedRecord?.recordType === "test" && (
              <>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-medium text-gray-500">Status</h3>
                    <Badge
                      variant="outline"
                      className={
                        selectedRecord?.status === "Normal"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                      }
                    >
                      {selectedRecord?.status}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Summary</h3>
                  <p>{selectedRecord?.summary}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Attachments</h3>
                  <div className="space-y-2">
                    {selectedRecord?.attachments.map((attachment: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span>{attachment.name}</span>
                          <span className="text-xs text-gray-500">({attachment.size})</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {selectedRecord?.recordType === "prescription" && (
              <>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-medium text-gray-500">Status</h3>
                    <Badge
                      variant="outline"
                      className={
                        selectedRecord?.status === "Active"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                      }
                    >
                      {selectedRecord?.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Pharmacy</h3>
                    <p>{selectedRecord?.pharmacy}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Refills</h3>
                    <p>{selectedRecord?.refills} remaining</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Prescribed</h3>
                    <p>{selectedRecord?.date}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Expires</h3>
                    <p>{selectedRecord?.expirationDate}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Instructions</h3>
                  <p>{selectedRecord?.instructions}</p>
                </div>
              </>
            )}

            {selectedRecord?.recordType === "immunization" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Provider</h3>
                    <p>{selectedRecord?.provider}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Date</h3>
                    <p>{selectedRecord?.date}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Lot Number</h3>
                    <p>{selectedRecord?.lot}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Next Due</h3>
                    <p>{selectedRecord?.nextDue}</p>
                  </div>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="flex-1 sm:flex-none gap-2">
              <Download className="h-4 w-4" />
              Download
            </Button>
            <Button variant="outline" className="flex-1 sm:flex-none gap-2">
              <Share className="h-4 w-4" />
              Share
            </Button>
            <Button className="flex-1 sm:flex-none gap-2 bg-cyan-600 hover:bg-cyan-700">
              <Calendar className="h-4 w-4" />
              Schedule Follow-up
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Record Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Upload Medical Record</DialogTitle>
            <DialogDescription>
              Add a new medical record, test result, or document to your health records
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="recordType">Record Type</Label>
              <Select value={uploadType} onValueChange={setUploadType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select record type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Medical Record</SelectItem>
                  <SelectItem value="test">Test Result</SelectItem>
                  <SelectItem value="immunization">Immunization Record</SelectItem>
                  <SelectItem value="other">Other Document</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g., Annual Physical Exam, Blood Test Results"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Add any additional details about this record..."
                value={uploadDescription}
                onChange={(e) => setUploadDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload File</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <input type="file" id="file" className="hidden" onChange={handleFileChange} />
                {uploadFile ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <FileText className="h-8 w-8 text-cyan-600" />
                      <span className="font-medium">{uploadFile.name}</span>
                    </div>
                    <p className="text-sm text-gray-500">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    <Button variant="outline" size="sm" onClick={() => setUploadFile(null)}>
                      Change File
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Upload className="h-8 w-8 text-gray-400" />
                      <p className="text-sm text-gray-500">
                        Drag and drop your file here, or{" "}
                        <label htmlFor="file" className="text-cyan-600 cursor-pointer hover:underline">
                          browse
                        </label>
                      </p>
                    </div>
                    <p className="text-xs text-gray-500">Supported formats: PDF, JPG, PNG, DOCX (Max 10MB)</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-cyan-600" />
              <p className="text-sm text-gray-500">
                Your records are encrypted and stored securely in compliance with HIPAA regulations.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
              Cancel
            </Button>
            <Button
              className="bg-cyan-600 hover:bg-cyan-700"
              onClick={handleUpload}
              disabled={!uploadTitle || !uploadFile}
            >
              Upload Record
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
