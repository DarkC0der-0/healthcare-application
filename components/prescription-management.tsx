"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "./animated-card"
import { AnimatedList } from "./animated-list"
import { Pill, Clock, Calendar, RefreshCw, Download, Printer, Search } from "lucide-react"

const prescriptionFormSchema = z.object({
  medication: z.string().min(2, { message: "Medication name is required." }),
  dosage: z.string().min(1, { message: "Dosage is required." }),
  frequency: z.string().min(1, { message: "Frequency is required." }),
  duration: z.string().min(1, { message: "Duration is required." }),
  instructions: z.string().optional(),
  pharmacy: z.string().optional(),
})

// Sample prescription data
const samplePrescriptions = [
  {
    id: "rx123",
    medication: "Amoxicillin",
    dosage: "500mg",
    frequency: "Every 8 hours",
    duration: "10 days",
    instructions: "Take with food",
    status: "active",
    prescribedBy: "Dr. Sarah Johnson",
    prescribedDate: "2023-05-15",
    expiryDate: "2023-06-15",
    refillsRemaining: 2,
    pharmacy: "MedPlus Pharmacy",
  },
  {
    id: "rx456",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "30 days",
    instructions: "Take in the morning",
    status: "active",
    prescribedBy: "Dr. Michael Chen",
    prescribedDate: "2023-04-20",
    expiryDate: "2023-07-20",
    refillsRemaining: 3,
    pharmacy: "HealthWay Pharmacy",
  },
  {
    id: "rx789",
    medication: "Ibuprofen",
    dosage: "400mg",
    frequency: "Every 6 hours as needed",
    duration: "7 days",
    instructions: "Take for pain",
    status: "completed",
    prescribedBy: "Dr. Sarah Johnson",
    prescribedDate: "2023-03-10",
    expiryDate: "2023-04-10",
    refillsRemaining: 0,
    pharmacy: "MedPlus Pharmacy",
  },
]

export function PrescriptionManagement({ patientId, doctorView = false }) {
  const [activeTab, setActiveTab] = useState("active")
  const [prescriptions, setPrescriptions] = useState(samplePrescriptions)
  const [selectedPrescription, setSelectedPrescription] = useState(null)
  const [isRefillRequesting, setIsRefillRequesting] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const form = useForm({
    resolver: zodResolver(prescriptionFormSchema),
    defaultValues: {
      medication: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      pharmacy: "",
    },
  })

  const filteredPrescriptions = prescriptions.filter((prescription) => {
    // Filter by active/completed status
    const statusMatch =
      activeTab === "all" ||
      (activeTab === "active" && prescription.status === "active") ||
      (activeTab === "completed" && prescription.status === "completed")

    // Filter by search query
    const searchMatch =
      !searchQuery ||
      prescription.medication.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prescription.prescribedBy.toLowerCase().includes(searchQuery.toLowerCase())

    return statusMatch && searchMatch
  })

  const handlePrescriptionSubmit = (data) => {
    // In a real app, you would call your API here
    const newPrescription = {
      id: "rx" + Math.random().toString(36).substr(2, 6),
      ...data,
      status: "active",
      prescribedBy: "Dr. Sarah Johnson",
      prescribedDate: new Date().toISOString().split("T")[0],
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      refillsRemaining: 3,
    }

    setPrescriptions([newPrescription, ...prescriptions])
    form.reset()
  }

  const requestRefill = (prescriptionId) => {
    setIsRefillRequesting(true)

    // Simulate API call
    setTimeout(() => {
      setPrescriptions(
        prescriptions.map((p) =>
          p.id === prescriptionId ? { ...p, refillsRemaining: p.refillsRemaining + 1, status: "active" } : p,
        ),
      )
      setIsRefillRequesting(false)
      setSelectedPrescription(null)
    }, 2000)
  }

  return (
    <AnimatedCard>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5" />
            {doctorView ? "Prescribe Medication" : "My Prescriptions"}
          </CardTitle>
          <CardDescription>
            {doctorView
              ? "Create and manage prescriptions for your patients"
              : "View and manage your medication prescriptions"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {doctorView ? (
            <div className="space-y-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handlePrescriptionSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="medication"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Medication</FormLabel>
                        <FormControl>
                          <Input placeholder="Medication name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="dosage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dosage</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 500mg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="frequency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Frequency</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select frequency" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="once_daily">Once daily</SelectItem>
                              <SelectItem value="twice_daily">Twice daily</SelectItem>
                              <SelectItem value="three_times_daily">Three times daily</SelectItem>
                              <SelectItem value="four_times_daily">Four times daily</SelectItem>
                              <SelectItem value="every_4_hours">Every 4 hours</SelectItem>
                              <SelectItem value="every_6_hours">Every 6 hours</SelectItem>
                              <SelectItem value="every_8_hours">Every 8 hours</SelectItem>
                              <SelectItem value="every_12_hours">Every 12 hours</SelectItem>
                              <SelectItem value="as_needed">As needed</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Duration</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select duration" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="3_days">3 days</SelectItem>
                              <SelectItem value="5_days">5 days</SelectItem>
                              <SelectItem value="7_days">7 days</SelectItem>
                              <SelectItem value="10_days">10 days</SelectItem>
                              <SelectItem value="14_days">14 days</SelectItem>
                              <SelectItem value="30_days">30 days</SelectItem>
                              <SelectItem value="60_days">60 days</SelectItem>
                              <SelectItem value="90_days">90 days</SelectItem>
                              <SelectItem value="as_directed">As directed</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="pharmacy"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Pharmacy</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select pharmacy" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="medplus">MedPlus Pharmacy</SelectItem>
                              <SelectItem value="healthway">HealthWay Pharmacy</SelectItem>
                              <SelectItem value="careplus">CarePlus Pharmacy</SelectItem>
                              <SelectItem value="walgreens">Walgreens</SelectItem>
                              <SelectItem value="cvs">CVS Pharmacy</SelectItem>
                              <SelectItem value="patient_choice">Patient's Choice</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="instructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Special Instructions</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Any special instructions for taking this medication" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full">
                    Create Prescription
                  </Button>
                </form>
              </Form>

              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Recent Prescriptions</h3>
                <div className="space-y-2">
                  {prescriptions.slice(0, 3).map((prescription) => (
                    <div key={prescription.id} className="p-3 border rounded-lg flex justify-between items-center">
                      <div>
                        <div className="font-medium">
                          {prescription.medication} {prescription.dosage}
                        </div>
                        <div className="text-sm text-gray-500">{prescription.frequency}</div>
                      </div>
                      <Badge variant={prescription.status === "active" ? "default" : "secondary"}>
                        {prescription.status === "active" ? "Active" : "Completed"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                  <Input
                    type="search"
                    placeholder="Search medications or doctors..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <Tabs defaultValue="active" onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="all">All</TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab}>
                  {filteredPrescriptions.length === 0 ? (
                    <div className="text-center py-8">
                      <Pill className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      <h3 className="text-lg font-medium">No prescriptions found</h3>
                      <p className="text-gray-500">
                        {searchQuery
                          ? "Try adjusting your search query"
                          : activeTab === "active"
                            ? "You have no active prescriptions"
                            : "You have no completed prescriptions"}
                      </p>
                    </div>
                  ) : (
                    <AnimatedList>
                      {filteredPrescriptions.map((prescription) => (
                        <div
                          key={prescription.id}
                          className="border rounded-lg p-4 mb-4 hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => setSelectedPrescription(prescription)}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-medium text-lg">{prescription.medication}</h3>
                              <p className="text-gray-600">
                                {prescription.dosage} - {prescription.frequency}
                              </p>
                            </div>
                            <Badge variant={prescription.status === "active" ? "default" : "secondary"}>
                              {prescription.status === "active" ? "Active" : "Completed"}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-1 text-gray-500">
                              <Calendar className="h-4 w-4" />
                              <span>Prescribed: {prescription.prescribedDate}</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-500">
                              <Clock className="h-4 w-4" />
                              <span>Expires: {prescription.expiryDate}</span>
                            </div>
                          </div>

                          <div className="mt-2 text-sm text-gray-500">{prescription.prescribedBy}</div>

                          {prescription.status === "active" && (
                            <div className="mt-3 flex justify-between items-center">
                              <div className="text-sm">
                                Refills remaining: <span className="font-medium">{prescription.refillsRemaining}</span>
                              </div>
                              {prescription.refillsRemaining > 0 && (
                                <Button variant="outline" size="sm">
                                  <RefreshCw className="h-4 w-4 mr-1" /> Request Refill
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </AnimatedList>
                  )}
                </TabsContent>
              </Tabs>

              {selectedPrescription && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <Card className="w-full max-w-md">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{selectedPrescription.medication}</CardTitle>
                          <CardDescription>{selectedPrescription.dosage}</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setSelectedPrescription(null)}>
                          &times;
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium text-gray-500">Frequency</div>
                          <div>{selectedPrescription.frequency}</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-500">Duration</div>
                          <div>{selectedPrescription.duration}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-sm font-medium text-gray-500">Instructions</div>
                        <div>{selectedPrescription.instructions || "No special instructions"}</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium text-gray-500">Prescribed Date</div>
                          <div>{selectedPrescription.prescribedDate}</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-500">Expiry Date</div>
                          <div>{selectedPrescription.expiryDate}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-sm font-medium text-gray-500">Prescribed By</div>
                        <div>{selectedPrescription.prescribedBy}</div>
                      </div>

                      <div>
                        <div className="text-sm font-medium text-gray-500">Pharmacy</div>
                        <div>{selectedPrescription.pharmacy}</div>
                      </div>

                      <div>
                        <div className="text-sm font-medium text-gray-500">Status</div>
                        <div className="flex items-center gap-2">
                          {selectedPrescription.status === "active" ? (
                            <>
                              <div className="h-2 w-2 rounded-full bg-green-500"></div>
                              <span>Active</span>
                            </>
                          ) : (
                            <>
                              <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                              <span>Completed</span>
                            </>
                          )}
                        </div>
                      </div>

                      {selectedPrescription.status === "active" && (
                        <div>
                          <div className="text-sm font-medium text-gray-500">Refills Remaining</div>
                          <div>{selectedPrescription.refillsRemaining}</div>
                        </div>
                      )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                      <div className="grid grid-cols-2 gap-2 w-full">
                        <Button variant="outline" className="w-full">
                          <Printer className="h-4 w-4 mr-2" /> Print
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Download className="h-4 w-4 mr-2" /> Download
                        </Button>
                      </div>

                      {selectedPrescription.status === "active" && selectedPrescription.refillsRemaining > 0 && (
                        <Button
                          className="w-full mt-2"
                          onClick={() => requestRefill(selectedPrescription.id)}
                          disabled={isRefillRequesting}
                        >
                          {isRefillRequesting ? (
                            <>Processing Refill Request...</>
                          ) : (
                            <>
                              <RefreshCw className="h-4 w-4 mr-2" /> Request Refill
                            </>
                          )}
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </div>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="text-xs text-gray-500">
          <div className="w-full flex justify-between items-center">
            <div>Last updated: {new Date().toLocaleDateString()}</div>
            <div className="flex items-center">
              <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
              Secure prescription system
            </div>
          </div>
        </CardFooter>
      </Card>
    </AnimatedCard>
  )
}
