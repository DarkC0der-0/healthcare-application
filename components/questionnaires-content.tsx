"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, ClipboardList, FileText, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { format } from "date-fns"

// Mock data for questionnaires
const questionnaires = [
  {
    id: "1",
    title: "Pre-Visit Health Questionnaire",
    description: "Please complete this questionnaire before your upcoming appointment.",
    dueDate: "2023-05-25",
    status: "Pending",
    progress: 0,
    doctor: "Dr. Sarah Johnson",
    appointment: "May 25, 2023 at 10:00 AM",
    questions: 15,
  },
  {
    id: "2",
    title: "Mental Health Assessment",
    description: "Annual mental health screening questionnaire.",
    dueDate: "2023-05-30",
    status: "In Progress",
    progress: 40,
    doctor: "Dr. Emily Wilson",
    appointment: "May 30, 2023 at 2:30 PM",
    questions: 20,
  },
  {
    id: "3",
    title: "Medication Review",
    description: "Review your current medications and any side effects.",
    dueDate: "2023-06-05",
    status: "Pending",
    progress: 0,
    doctor: "Dr. Michael Chen",
    appointment: "June 5, 2023 at 11:15 AM",
    questions: 10,
  },
]

// Mock data for completed questionnaires
const completedQuestionnaires = [
  {
    id: "4",
    title: "Annual Health Assessment",
    description: "Comprehensive annual health assessment questionnaire.",
    completedDate: "2023-04-15",
    doctor: "Dr. Sarah Johnson",
    questions: 25,
  },
  {
    id: "5",
    title: "Post-Surgery Follow-up",
    description: "Follow-up questionnaire after your recent surgery.",
    completedDate: "2023-03-22",
    doctor: "Dr. Jessica Martinez",
    questions: 12,
  },
  {
    id: "6",
    title: "Allergy Assessment",
    description: "Questionnaire to assess your allergies and symptoms.",
    completedDate: "2023-02-10",
    doctor: "Dr. Michael Chen",
    questions: 18,
  },
]

export function QuestionnairesContent() {
  const [searchQuery, setSearchQuery] = useState("")

  // Filter questionnaires based on search query
  const filteredQuestionnaires = questionnaires.filter(
    (questionnaire) =>
      questionnaire.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      questionnaire.doctor.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredCompletedQuestionnaires = completedQuestionnaires.filter(
    (questionnaire) =>
      questionnaire.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      questionnaire.doctor.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
          <h1 className="text-2xl font-bold tracking-tight">Health Questionnaires</h1>
          <p className="text-gray-500">Complete health questionnaires for your upcoming appointments</p>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="search"
          placeholder="Search questionnaires..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="pending">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6">
            <div className="space-y-4">
              {filteredQuestionnaires.length > 0 ? (
                filteredQuestionnaires.map((questionnaire) => (
                  <motion.div key={questionnaire.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{questionnaire.title}</CardTitle>
                            <CardDescription>{questionnaire.description}</CardDescription>
                          </div>
                          <Badge
                            variant="outline"
                            className={
                              questionnaire.status === "In Progress"
                                ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                : "bg-red-100 text-red-800 hover:bg-red-100"
                            }
                          >
                            {questionnaire.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="text-sm text-gray-500">
                              <span className="font-medium">Due:</span>{" "}
                              {format(new Date(questionnaire.dueDate), "MMMM d, yyyy")}
                            </div>
                            <div className="text-sm text-gray-500">
                              <span className="font-medium">For:</span> {questionnaire.doctor}
                            </div>
                            <div className="text-sm text-gray-500">
                              <span className="font-medium">Questions:</span> {questionnaire.questions}
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{questionnaire.progress}%</span>
                            </div>
                            <Progress value={questionnaire.progress} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full bg-cyan-600 hover:bg-cyan-700" asChild>
                          <a href={`/questionnaires/${questionnaire.id}`}>
                            {questionnaire.status === "In Progress" ? "Continue" : "Start"} Questionnaire
                          </a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12">
                  <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No pending questionnaires</h3>
                  <p className="text-gray-500 mt-1">You have no pending questionnaires at this time.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="space-y-4">
              {filteredCompletedQuestionnaires.length > 0 ? (
                filteredCompletedQuestionnaires.map((questionnaire) => (
                  <motion.div key={questionnaire.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{questionnaire.title}</CardTitle>
                            <CardDescription>{questionnaire.description}</CardDescription>
                          </div>
                          <Badge variant="outline" className="bg-green-100 text-green-800 hover:bg-green-100">
                            Completed
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Completed:</span>{" "}
                            {format(new Date(questionnaire.completedDate), "MMMM d, yyyy")}
                          </div>
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">For:</span> {questionnaire.doctor}
                          </div>
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Questions:</span> {questionnaire.questions}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex gap-2">
                        <Button variant="outline" className="flex-1" asChild>
                          <a href={`/questionnaires/${questionnaire.id}/view`}>
                            <FileText className="h-4 w-4 mr-2" />
                            View Responses
                          </a>
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          View Results
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12">
                  <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No completed questionnaires</h3>
                  <p className="text-gray-500 mt-1">You haven't completed any questionnaires yet.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
