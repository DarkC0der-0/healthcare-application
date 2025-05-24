"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, CreditCard, Download, Filter, Receipt, Search } from "lucide-react"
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
import { format } from "date-fns"

// Mock data for billing history
const billingHistory = [
  {
    id: "INV-001",
    date: "2023-05-15",
    description: "Cardiology Consultation",
    amount: 150.0,
    insurance: 120.0,
    status: "Paid",
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: "INV-002",
    date: "2023-04-28",
    description: "Annual Physical Examination",
    amount: 200.0,
    insurance: 160.0,
    status: "Paid",
    doctor: "Dr. Michael Chen",
  },
  {
    id: "INV-003",
    date: "2023-03-10",
    description: "Blood Test",
    amount: 75.0,
    insurance: 60.0,
    status: "Paid",
    doctor: "Dr. Emily Wilson",
  },
  {
    id: "INV-004",
    date: "2023-02-22",
    description: "X-Ray",
    amount: 120.0,
    insurance: 96.0,
    status: "Paid",
    doctor: "Dr. David Lee",
  },
  {
    id: "INV-005",
    date: "2023-05-20",
    description: "Dermatology Consultation",
    amount: 130.0,
    insurance: 104.0,
    status: "Pending",
    doctor: "Dr. Jessica Martinez",
  },
]

// Mock data for payment methods
const paymentMethods = [
  {
    id: "pm-1",
    type: "Credit Card",
    last4: "4242",
    expiry: "05/25",
    brand: "Visa",
    isDefault: true,
  },
  {
    id: "pm-2",
    type: "Credit Card",
    last4: "1234",
    expiry: "09/24",
    brand: "Mastercard",
    isDefault: false,
  },
]

// Mock data for insurance information
const insuranceInfo = {
  provider: "Blue Cross Blue Shield",
  policyNumber: "BCBS-123456789",
  groupNumber: "GRP-987654",
  policyHolder: "John Doe",
  relationship: "Self",
  coverageStart: "2023-01-01",
  coverageEnd: "2023-12-31",
  copay: {
    primaryCare: 20,
    specialist: 30,
    emergency: 150,
  },
  deductible: {
    individual: 1000,
    family: 2000,
    remaining: 750,
  },
}

export function BillingContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFilter, setDateFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showInvoiceDetails, setShowInvoiceDetails] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null)
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false)

  // Filter billing history based on search query, date, and status
  const filteredBillingHistory = billingHistory.filter((invoice) => {
    const matchesSearch =
      invoice.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.doctor.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "recent" && new Date(invoice.date) >= new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
      (dateFilter === "year" && new Date(invoice.date) >= new Date(Date.now() - 365 * 24 * 60 * 60 * 1000))

    const matchesStatus = statusFilter === "all" || invoice.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesDate && matchesStatus
  })

  const handleViewInvoice = (invoice: any) => {
    setSelectedInvoice(invoice)
    setShowInvoiceDetails(true)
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
          <h1 className="text-2xl font-bold tracking-tight">Billing & Payments</h1>
          <p className="text-gray-500">Manage your billing history and payment methods</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Button className="bg-cyan-600 hover:bg-cyan-700">
            <CreditCard className="h-4 w-4 mr-2" />
            Make a Payment
          </Button>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search invoices..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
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
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="billing">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="billing">Billing History</TabsTrigger>
            <TabsTrigger value="payment">Payment Methods</TabsTrigger>
            <TabsTrigger value="insurance">Insurance</TabsTrigger>
          </TabsList>

          <TabsContent value="billing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>View and manage your billing history</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredBillingHistory.length > 0 ? (
                  <div className="space-y-4">
                    {filteredBillingHistory.map((invoice) => (
                      <motion.div
                        key={invoice.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{invoice.description}</h3>
                              <Badge
                                variant="outline"
                                className={
                                  invoice.status === "Paid"
                                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                                    : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                }
                              >
                                {invoice.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">
                              {invoice.doctor} • {format(new Date(invoice.date), "MMMM d, yyyy")}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">Invoice #{invoice.id}</p>
                          </div>
                          <div className="flex flex-col sm:items-end gap-2">
                            <div className="text-lg font-medium">${invoice.amount.toFixed(2)}</div>
                            <div className="text-sm text-gray-500">Insurance: ${invoice.insurance.toFixed(2)}</div>
                            <div className="text-sm font-medium">
                              Your Payment: ${(invoice.amount - invoice.insurance).toFixed(2)}
                            </div>
                            <div className="flex gap-2 mt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-cyan-600 border-cyan-600 hover:bg-cyan-50"
                                onClick={() => handleViewInvoice(invoice)}
                              >
                                View Details
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Receipt className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No invoices found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment methods</CardDescription>
                </div>
                <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={() => setShowAddPaymentMethod(true)}>
                  Add Payment Method
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="border rounded-lg p-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-gray-100 p-2 rounded-md">
                            <CreditCard className="h-6 w-6 text-gray-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">
                                {method.brand} •••• {method.last4}
                              </h3>
                              {method.isDefault && (
                                <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-100">Default</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500">Expires {method.expiry}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {!method.isDefault && (
                            <Button variant="outline" size="sm">
                              Set as Default
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50">
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insurance" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Insurance Information</CardTitle>
                <CardDescription>Your current insurance coverage details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Insurance Provider</h3>
                        <p className="font-medium">{insuranceInfo.provider}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Policy Number</h3>
                        <p className="font-medium">{insuranceInfo.policyNumber}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Group Number</h3>
                        <p className="font-medium">{insuranceInfo.groupNumber}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Policy Holder</h3>
                        <p className="font-medium">{insuranceInfo.policyHolder}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Relationship to Policy Holder</h3>
                        <p className="font-medium">{insuranceInfo.relationship}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Coverage Period</h3>
                        <p className="font-medium">
                          {format(new Date(insuranceInfo.coverageStart), "MMMM d, yyyy")} to{" "}
                          {format(new Date(insuranceInfo.coverageEnd), "MMMM d, yyyy")}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Copay</h3>
                        <div className="grid grid-cols-3 gap-2 mt-1">
                          <div className="bg-gray-50 p-2 rounded-md text-center">
                            <p className="text-xs text-gray-500">Primary Care</p>
                            <p className="font-medium">${insuranceInfo.copay.primaryCare}</p>
                          </div>
                          <div className="bg-gray-50 p-2 rounded-md text-center">
                            <p className="text-xs text-gray-500">Specialist</p>
                            <p className="font-medium">${insuranceInfo.copay.specialist}</p>
                          </div>
                          <div className="bg-gray-50 p-2 rounded-md text-center">
                            <p className="text-xs text-gray-500">Emergency</p>
                            <p className="font-medium">${insuranceInfo.copay.emergency}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Deductible</h3>
                        <div className="space-y-2 mt-1">
                          <div className="flex justify-between">
                            <span className="text-sm">Individual</span>
                            <span className="font-medium">${insuranceInfo.deductible.individual.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Family</span>
                            <span className="font-medium">${insuranceInfo.deductible.family.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Remaining</span>
                            <span className="font-medium">${insuranceInfo.deductible.remaining.toFixed(2)}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                            <div
                              className="bg-cyan-600 h-2.5 rounded-full"
                              style={{
                                width: `${
                                  ((insuranceInfo.deductible.individual - insuranceInfo.deductible.remaining) /
                                    insuranceInfo.deductible.individual) *
                                  100
                                }%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline">Update Insurance Information</Button>
                    <Button className="bg-cyan-600 hover:bg-cyan-700">
                      <Download className="h-4 w-4 mr-2" />
                      Download Insurance Card
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Invoice Details Dialog */}
      <Dialog open={showInvoiceDetails} onOpenChange={setShowInvoiceDetails}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>Invoice #{selectedInvoice?.id}</DialogDescription>
          </DialogHeader>

          {selectedInvoice && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{selectedInvoice.description}</h3>
                  <p className="text-sm text-gray-500">
                    {selectedInvoice.doctor} • {format(new Date(selectedInvoice.date), "MMMM d, yyyy")}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={
                    selectedInvoice.status === "Paid"
                      ? "bg-green-100 text-green-800 hover:bg-green-100"
                      : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                  }
                >
                  {selectedInvoice.status}
                </Badge>
              </div>

              <div className="border-t border-b py-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Service Fee</span>
                    <span>${selectedInvoice.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Insurance Coverage</span>
                    <span>-${selectedInvoice.insurance.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t">
                    <span>Your Payment</span>
                    <span>${(selectedInvoice.amount - selectedInvoice.insurance).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Payment Information</h4>
                {selectedInvoice.status === "Paid" ? (
                  <div className="text-sm">
                    <p>
                      Paid on {format(new Date(selectedInvoice.date), "MMMM d, yyyy")} via Credit Card ending in 4242
                    </p>
                    <p className="text-gray-500">Transaction ID: TXN-{Math.random().toString(36).substring(2, 10)}</p>
                  </div>
                ) : (
                  <div className="text-sm">
                    <p>Payment due by {format(new Date(selectedInvoice.date), "MMMM d, yyyy")}</p>
                    <Button className="mt-2 bg-cyan-600 hover:bg-cyan-700">Pay Now</Button>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="flex-1 sm:flex-none gap-2">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" className="flex-1 sm:flex-none gap-2">
              <Calendar className="h-4 w-4" />
              Add to Calendar
            </Button>
            <Button className="flex-1 sm:flex-none gap-2 bg-cyan-600 hover:bg-cyan-700">
              <Receipt className="h-4 w-4" />
              Request Receipt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Payment Method Dialog */}
      <Dialog open={showAddPaymentMethod} onOpenChange={setShowAddPaymentMethod}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>Add a new credit card or payment method</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="cardNumber" className="text-sm font-medium">
                Card Number
              </label>
              <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="expiryDate" className="text-sm font-medium">
                  Expiry Date
                </label>
                <Input id="expiryDate" placeholder="MM/YY" />
              </div>
              <div className="space-y-2">
                <label htmlFor="cvc" className="text-sm font-medium">
                  CVC
                </label>
                <Input id="cvc" placeholder="123" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="nameOnCard" className="text-sm font-medium">
                Name on Card
              </label>
              <Input id="nameOnCard" placeholder="John Doe" />
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="defaultCard" className="rounded text-cyan-600 focus:ring-cyan-600" />
              <label htmlFor="defaultCard" className="text-sm">
                Set as default payment method
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddPaymentMethod(false)}>
              Cancel
            </Button>
            <Button className="bg-cyan-600 hover:bg-cyan-700">Add Payment Method</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
