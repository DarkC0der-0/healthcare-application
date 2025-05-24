"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { HelpCircle, MessageSquare, Phone, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"

// Mock data for FAQs
const faqs = [
  {
    category: "Appointments",
    questions: [
      {
        question: "How do I schedule an appointment?",
        answer:
          "You can schedule an appointment by navigating to the Appointments section and clicking on 'Book Appointment'. Follow the steps to select a doctor, date, time, and reason for your visit.",
      },
      {
        question: "How do I cancel or reschedule an appointment?",
        answer:
          "To cancel or reschedule an appointment, go to the Appointments section, find the appointment you want to modify, and click on 'Cancel' or 'Reschedule'. Follow the prompts to complete the process.",
      },
      {
        question: "What is the cancellation policy?",
        answer:
          "Appointments must be cancelled at least 24 hours in advance to avoid a cancellation fee. Emergency situations are handled on a case-by-case basis.",
      },
      {
        question: "Can I book an appointment for someone else?",
        answer:
          "Yes, you can book appointments for family members who are linked to your account. Go to the Family Members section to add dependents, then select them when booking an appointment.",
      },
    ],
  },
  {
    category: "Medical Records",
    questions: [
      {
        question: "How do I access my medical records?",
        answer:
          "Your medical records can be accessed in the Patient Records section. You can view, download, and share your records from there.",
      },
      {
        question: "Can I request a copy of my medical records?",
        answer:
          "Yes, you can request a physical copy of your medical records by clicking on 'Request Records' in the Patient Records section. There may be a small fee for printing and shipping.",
      },
      {
        question: "How do I share my medical records with another provider?",
        answer:
          "In the Patient Records section, select the records you want to share, click on 'Share', and enter the provider's information. You can share via secure email or generate a temporary access link.",
      },
      {
        question: "How long are my medical records kept?",
        answer:
          "We maintain medical records for at least 7 years from your last visit, in accordance with healthcare regulations. Some records may be kept longer depending on the type of information.",
      },
    ],
  },
  {
    category: "Billing & Insurance",
    questions: [
      {
        question: "How do I update my insurance information?",
        answer:
          "You can update your insurance information in the Billing section under 'Insurance Information'. Click on 'Edit' to update your provider, policy number, and other details.",
      },
      {
        question: "How do I view and pay my bills?",
        answer:
          "Bills can be viewed and paid in the Billing section. You can see your payment history, outstanding balances, and make payments using your saved payment methods.",
      },
      {
        question: "What insurance plans do you accept?",
        answer:
          "We accept most major insurance plans, including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, and Medicare. For a complete list, please contact our billing department.",
      },
      {
        question: "Can I set up a payment plan for my bills?",
        answer:
          "Yes, payment plans are available for bills over $200. In the Billing section, select the bill you want to pay and click on 'Set Up Payment Plan' to see available options.",
      },
    ],
  },
  {
    category: "Online Services",
    questions: [
      {
        question: "How do I use the online consultation feature?",
        answer:
          "To use online consultation, go to the Online Consult section, select a healthcare provider, and choose between messaging or video consultation. Follow the prompts to start your consultation.",
      },
      {
        question: "What should I do if I'm having technical issues?",
        answer:
          "If you're experiencing technical issues, try refreshing the page or logging out and back in. If problems persist, contact our technical support team through the Help Center.",
      },
      {
        question: "Is my health information secure?",
        answer:
          "Yes, we take your privacy seriously. All health information is encrypted and stored securely in compliance with HIPAA regulations. You can review our privacy practices in the Security section.",
      },
      {
        question: "Can I access my account on multiple devices?",
        answer:
          "Yes, you can access your account on multiple devices. For security reasons, you may need to verify your identity when logging in from a new device.",
      },
    ],
  },
]

export function HelpCenterContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")

  // Filter FAQs based on search query
  const filteredFaqs = faqs
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!contactName || !contactEmail || !contactMessage) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      return
    }

    // Submit form (mock)
    toast({
      title: "Message sent",
      description: "We've received your message and will respond shortly.",
    })

    // Reset form
    setContactName("")
    setContactEmail("")
    setContactMessage("")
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
          <h1 className="text-2xl font-bold tracking-tight">Help Center</h1>
          <p className="text-gray-500">Find answers to common questions or contact support</p>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="search"
          placeholder="Search for help..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="faq">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="faq">FAQs</TabsTrigger>
            <TabsTrigger value="contact">Contact Support</TabsTrigger>
          </TabsList>

          <TabsContent value="faq" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>Find answers to common questions about our services</CardDescription>
              </CardHeader>
              <CardContent>
                {filteredFaqs.length > 0 ? (
                  <div className="space-y-6">
                    {filteredFaqs.map((category, index) => (
                      <div key={index}>
                        <h3 className="text-lg font-medium mb-3">{category.category}</h3>
                        <Accordion type="single" collapsible className="border rounded-md">
                          {category.questions.map((faq, faqIndex) => (
                            <AccordionItem key={faqIndex} value={`${index}-${faqIndex}`}>
                              <AccordionTrigger className="px-4 hover:no-underline">{faq.question}</AccordionTrigger>
                              <AccordionContent className="px-4 pb-4">
                                <p className="text-gray-700">{faq.answer}</p>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No results found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or browse the categories below</p>
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      {faqs.map((category, index) => (
                        <Button key={index} variant="outline" onClick={() => setSearchQuery(category.category)}>
                          {category.category}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>Send us a message and we'll get back to you as soon as possible</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <Input
                        id="name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Your email address"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="How can we help you?"
                        className="min-h-[150px]"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Other Ways to Reach Us</CardTitle>
                  <CardDescription>Get in touch through these channels</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4 text-cyan-600" />
                      Phone Support
                    </h3>
                    <p className="text-sm text-gray-500">Available Monday-Friday, 8am-8pm</p>
                    <Button variant="outline" className="w-full" asChild>
                      <a href="tel:+18001234567">1-800-123-4567</a>
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-cyan-600" />
                      Live Chat
                    </h3>
                    <p className="text-sm text-gray-500">Chat with our support team in real-time</p>
                    <Button variant="outline" className="w-full">
                      Start Chat
                    </Button>
                  </div>
                  <div className="border-t pt-4">
                    <h3 className="font-medium mb-2">Support Hours</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Monday-Friday:</span>
                        <span>8:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday:</span>
                        <span>9:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday:</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
