"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { AnimatedCard } from "./animated-card"
import { AnimatedChart } from "./animated-chart"
import { AnimatedCounter } from "./animated-counter"
import {
  BarChart,
  Calendar,
  Users,
  Clock,
  Activity,
  Download,
  FileText,
  CheckCircle,
  X,
  AlertCircle,
  UserPlus,
  RefreshCw,
  DollarSign,
  Calculator,
} from "lucide-react"

// Sample analytics data
const sampleAppointmentData = {
  daily: [
    { date: "Mon", count: 8 },
    { date: "Tue", count: 12 },
    { date: "Wed", count: 10 },
    { date: "Thu", count: 15 },
    { date: "Fri", count: 18 },
    { date: "Sat", count: 5 },
    { date: "Sun", count: 3 },
  ],
  weekly: [
    { date: "Week 1", count: 45 },
    { date: "Week 2", count: 52 },
    { date: "Week 3", count: 48 },
    { date: "Week 4", count: 61 },
  ],
  monthly: [
    { date: "Jan", count: 180 },
    { date: "Feb", count: 200 },
    { date: "Mar", count: 210 },
    { date: "Apr", count: 190 },
    { date: "May", count: 240 },
  ],
}

const samplePatientData = {
  ageDistribution: [
    { age: "0-18", count: 120 },
    { age: "19-35", count: 210 },
    { age: "36-50", count: 180 },
    { age: "51-65", count: 150 },
    { age: "65+", count: 90 },
  ],
  genderDistribution: [
    { gender: "Male", count: 380 },
    { gender: "Female", count: 420 },
    { gender: "Other", count: 20 },
  ],
  newPatients: [
    { month: "Jan", count: 25 },
    { month: "Feb", count: 30 },
    { month: "Mar", count: 28 },
    { month: "Apr", count: 35 },
    { month: "May", count: 40 },
  ],
}

const sampleRevenueData = {
  monthly: [
    { month: "Jan", amount: 15000 },
    { month: "Feb", amount: 18000 },
    { month: "Mar", amount: 17500 },
    { month: "Apr", amount: 19000 },
    { month: "May", amount: 22000 },
  ],
  byService: [
    { service: "Consultations", amount: 45000 },
    { service: "Procedures", amount: 30000 },
    { service: "Lab Tests", amount: 12000 },
    { service: "Prescriptions", amount: 8000 },
    { service: "Other", amount: 5000 },
  ],
  insuranceVsSelfPay: [
    { type: "Insurance", amount: 75000 },
    { type: "Self-Pay", amount: 25000 },
  ],
}

export function AnalyticsDashboard({ userRole = "doctor" }) {
  const [timeRange, setTimeRange] = useState("30days")
  const [activeTab, setActiveTab] = useState("overview")

  // Summary metrics
  const totalAppointments = 158
  const completedAppointments = 142
  const cancelledAppointments = 16
  const noShowAppointments = 8

  const totalPatients = 820
  const newPatients = 42
  const returningPatients = 116

  const totalRevenue = 22000
  const averagePerAppointment = 155
  const pendingPayments = 3200

  return (
    <AnimatedCard>
      <Card className="w-full">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Analytics Dashboard
              </CardTitle>
              <CardDescription>Track and analyze your healthcare practice performance</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                  <SelectItem value="year">This year</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="appointments">Appointments</TabsTrigger>
              <TabsTrigger value="patients">Patients</TabsTrigger>
              <TabsTrigger value="revenue">Revenue</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Appointments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-blue-500 mr-2" />
                      <AnimatedCounter from={0} to={totalAppointments} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {timeRange === "30days" ? "Last 30 days" : "Selected period"}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Patients</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-green-500 mr-2" />
                      <AnimatedCounter from={0} to={totalPatients} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {newPatients} new in {timeRange === "30days" ? "last 30 days" : "selected period"}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Activity className="h-5 w-5 text-purple-500 mr-2" />
                      <AnimatedCounter from={0} to={totalRevenue} prefix="$" className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">${averagePerAppointment} avg. per appointment</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Appointment Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="line"
                      data={{
                        labels: sampleAppointmentData.daily.map((d) => d.date),
                        datasets: [
                          {
                            label: "Appointments",
                            data: sampleAppointmentData.daily.map((d) => d.count),
                            borderColor: "rgb(59, 130, 246)",
                            backgroundColor: "rgba(59, 130, 246, 0.1)",
                            tension: 0.3,
                            fill: true,
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                        plugins: {
                          legend: {
                            display: false,
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Patient Demographics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="pie"
                      data={{
                        labels: samplePatientData.ageDistribution.map((d) => d.age),
                        datasets: [
                          {
                            data: samplePatientData.ageDistribution.map((d) => d.count),
                            backgroundColor: [
                              "rgba(59, 130, 246, 0.7)",
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                              "rgba(139, 92, 246, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Revenue by Service</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: sampleRevenueData.byService.map((d) => d.service),
                        datasets: [
                          {
                            label: "Revenue",
                            data: sampleRevenueData.byService.map((d) => d.amount),
                            backgroundColor: "rgba(139, 92, 246, 0.7)",
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                        plugins: {
                          legend: {
                            display: false,
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Appointment Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="doughnut"
                      data={{
                        labels: ["Completed", "Cancelled", "No-Show"],
                        datasets: [
                          {
                            data: [completedAppointments, cancelledAppointments, noShowAppointments],
                            backgroundColor: [
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="appointments">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-blue-500 mr-2" />
                      <AnimatedCounter from={0} to={totalAppointments} className="text-2xl font-bold" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Completed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <AnimatedCounter from={0} to={completedAppointments} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {Math.round((completedAppointments / totalAppointments) * 100)}% completion rate
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Cancelled</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <X className="h-5 w-5 text-red-500 mr-2" />
                      <AnimatedCounter from={0} to={cancelledAppointments} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {Math.round((cancelledAppointments / totalAppointments) * 100)}% cancellation rate
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">No-Shows</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <AlertCircle className="h-5 w-5 text-orange-500 mr-2" />
                      <AnimatedCounter from={0} to={noShowAppointments} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {Math.round((noShowAppointments / totalAppointments) * 100)}% no-show rate
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Appointment Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-end mb-4">
                      <Select defaultValue="daily">
                        <SelectTrigger className="w-[120px]">
                          <SelectValue placeholder="View" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <AnimatedChart
                      type="line"
                      data={{
                        labels: sampleAppointmentData.daily.map((d) => d.date),
                        datasets: [
                          {
                            label: "Appointments",
                            data: sampleAppointmentData.daily.map((d) => d.count),
                            borderColor: "rgb(59, 130, 246)",
                            backgroundColor: "rgba(59, 130, 246, 0.1)",
                            tension: 0.3,
                            fill: true,
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Appointment Duration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: ["15 min", "30 min", "45 min", "60 min", "90+ min"],
                        datasets: [
                          {
                            label: "Appointments",
                            data: [25, 65, 30, 28, 10],
                            backgroundColor: "rgba(16, 185, 129, 0.7)",
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                            title: {
                              display: true,
                              text: "Hour of Day",
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Appointment Types</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="pie"
                      data={{
                        labels: ["Initial Consultation", "Follow-up", "Procedure", "Emergency", "Telemedicine"],
                        datasets: [
                          {
                            data: [35, 50, 25, 15, 33],
                            backgroundColor: [
                              "rgba(59, 130, 246, 0.7)",
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                              "rgba(139, 92, 246, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Busiest Hours</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: ["8-9", "9-10", "10-11", "11-12", "12-1", "1-2", "2-3", "3-4", "4-5"],
                        datasets: [
                          {
                            label: "Appointments",
                            data: [8, 12, 18, 15, 6, 10, 16, 14, 9],
                            backgroundColor: "rgba(139, 92, 246, 0.7)",
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                            title: {
                              display: true,
                              text: "Hour of Day",
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="patients">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Patients</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-blue-500 mr-2" />
                      <AnimatedCounter from={0} to={totalPatients} className="text-2xl font-bold" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">New Patients</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <UserPlus className="h-5 w-5 text-green-500 mr-2" />
                      <AnimatedCounter from={0} to={newPatients} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Returning Patients</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <RefreshCw className="h-5 w-5 text-purple-500 mr-2" />
                      <AnimatedCounter from={0} to={returningPatients} className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Age Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: samplePatientData.ageDistribution.map((d) => d.age),
                        datasets: [
                          {
                            label: "Patients",
                            data: samplePatientData.ageDistribution.map((d) => d.count),
                            backgroundColor: "rgba(59, 130, 246, 0.7)",
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Gender Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="pie"
                      data={{
                        labels: samplePatientData.genderDistribution.map((d) => d.gender),
                        datasets: [
                          {
                            data: samplePatientData.genderDistribution.map((d) => d.count),
                            backgroundColor: [
                              "rgba(59, 130, 246, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">New Patient Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="line"
                      data={{
                        labels: samplePatientData.newPatients.map((d) => d.month),
                        datasets: [
                          {
                            label: "New Patients",
                            data: samplePatientData.newPatients.map((d) => d.count),
                            borderColor: "rgb(16, 185, 129)",
                            backgroundColor: "rgba(16, 185, 129, 0.1)",
                            tension: 0.3,
                            fill: true,
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Patient Satisfaction</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
                        datasets: [
                          {
                            label: "Patients",
                            data: [45, 30, 15, 7, 3],
                            backgroundColor: [
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(59, 130, 246, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                              "rgba(239, 68, 68, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="revenue">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 text-green-500 mr-2" />
                      <AnimatedCounter from={0} to={totalRevenue} prefix="$" className="text-2xl font-bold" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Average Per Appointment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Calculator className="h-5 w-5 text-blue-500 mr-2" />
                      <AnimatedCounter from={0} to={averagePerAppointment} prefix="$" className="text-2xl font-bold" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Pending Payments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-orange-500 mr-2" />
                      <AnimatedCounter from={0} to={pendingPayments} prefix="$" className="text-2xl font-bold" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Monthly Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: sampleRevenueData.monthly.map((d) => d.month),
                        datasets: [
                          {
                            label: "Revenue",
                            data: sampleRevenueData.monthly.map((d) => d.amount),
                            backgroundColor: "rgba(16, 185, 129, 0.7)",
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                            ticks: {
                              callback: (value) => "$" + value,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Revenue by Service</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="pie"
                      data={{
                        labels: sampleRevenueData.byService.map((d) => d.service),
                        datasets: [
                          {
                            data: sampleRevenueData.byService.map((d) => d.amount),
                            backgroundColor: [
                              "rgba(59, 130, 246, 0.7)",
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                              "rgba(139, 92, 246, 0.7)",
                              "rgba(236, 72, 153, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                          tooltip: {
                            callbacks: {
                              label: (context) => context.label + ": $" + context.raw,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Insurance vs. Self-Pay</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="doughnut"
                      data={{
                        labels: sampleRevenueData.insuranceVsSelfPay.map((d) => d.type),
                        datasets: [
                          {
                            data: sampleRevenueData.insuranceVsSelfPay.map((d) => d.amount),
                            backgroundColor: ["rgba(59, 130, 246, 0.7)", "rgba(249, 115, 22, 0.7)"],
                          },
                        ],
                      }}
                      options={{
                        plugins: {
                          legend: {
                            position: "right",
                          },
                          tooltip: {
                            callbacks: {
                              label: (context) => context.label + ": $" + context.raw,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Payment Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart
                      type="bar"
                      data={{
                        labels: ["Paid", "Pending", "Overdue", "Refunded"],
                        datasets: [
                          {
                            label: "Amount",
                            data: [18800, 2200, 1000, 400],
                            backgroundColor: [
                              "rgba(16, 185, 129, 0.7)",
                              "rgba(249, 115, 22, 0.7)",
                              "rgba(239, 68, 68, 0.7)",
                              "rgba(59, 130, 246, 0.7)",
                            ],
                          },
                        ],
                      }}
                      options={{
                        scales: {
                          y: {
                            beginAtZero: true,
                            grid: {
                              display: false,
                            },
                            ticks: {
                              callback: (value) => "$" + value,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-gray-500">
          <div>Data last updated: {new Date().toLocaleString()}</div>
          <Button variant="link" size="sm" className="text-xs p-0 h-auto">
            <FileText className="h-3 w-3 mr-1" /> Export Report
          </Button>
        </CardFooter>
      </Card>
    </AnimatedCard>
  )
}
