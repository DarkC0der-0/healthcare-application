"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Info, Lock, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { recordConsent } from "@/lib/hipaa-compliance"
import { toast } from "@/hooks/use-toast"

interface HipaaConsentFormProps {
  userId: string
  onConsent: () => void
  onCancel: () => void
}

export function HipaaConsentForm({ userId, onConsent, onCancel }: HipaaConsentFormProps) {
  const [consents, setConsents] = useState({
    useAndDisclosure: false,
    electronicCommunication: false,
    dataSharing: false,
  })

  const [showDetails, setShowDetails] = useState<string | null>(null)

  const allConsentsGiven = Object.values(consents).every(Boolean)

  const handleConsentChange = (key: keyof typeof consents, checked: boolean) => {
    setConsents({
      ...consents,
      [key]: checked,
    })
  }

  const handleSubmit = async () => {
    if (!allConsentsGiven) {
      toast({
        title: "All consents required",
        description: "Please review and agree to all consent items to continue.",
        variant: "destructive",
      })
      return
    }

    try {
      // Record each consent
      await recordConsent({
        userId,
        consentType: "HIPAA_USE_AND_DISCLOSURE",
        granted: consents.useAndDisclosure,
        details: "Patient consented to use and disclosure of PHI for treatment, payment, and healthcare operations.",
      })

      await recordConsent({
        userId,
        consentType: "ELECTRONIC_COMMUNICATION",
        granted: consents.electronicCommunication,
        details: "Patient consented to electronic communications including email and text messages.",
      })

      await recordConsent({
        userId,
        consentType: "DATA_SHARING",
        granted: consents.dataSharing,
        details:
          "Patient consented to sharing of medical information with other healthcare providers involved in care.",
      })

      toast({
        title: "Consent recorded",
        description: "Your consent preferences have been saved.",
      })

      onConsent()
    } catch (error) {
      console.error("Error recording consent:", error)
      toast({
        title: "Error recording consent",
        description: "There was an error saving your consent preferences. Please try again.",
        variant: "destructive",
      })
    }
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
    <motion.div className="max-w-2xl mx-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <Card>
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-cyan-600" />
            <CardTitle>HIPAA Consent Form</CardTitle>
          </div>
          <CardDescription>Please review and provide your consent to the following items</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <motion.div variants={itemVariants} className="space-y-2">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="useAndDisclosure"
                checked={consents.useAndDisclosure}
                onCheckedChange={(checked) => handleConsentChange("useAndDisclosure", checked as boolean)}
              />
              <div className="grid gap-1.5 leading-none">
                <div className="flex items-center gap-2">
                  <Label htmlFor="useAndDisclosure" className="font-medium cursor-pointer">
                    Notice of Privacy Practices
                  </Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    onClick={() => setShowDetails(showDetails === "useAndDisclosure" ? null : "useAndDisclosure")}
                  >
                    <Info className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500">
                  I acknowledge that I have received and reviewed the Notice of Privacy Practices.
                </p>
                {showDetails === "useAndDisclosure" && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                    <p className="mb-2">
                      This consent allows us to use and disclose your protected health information (PHI) for:
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Treatment: Providing, coordinating, or managing your healthcare</li>
                      <li>Payment: Obtaining reimbursement for services, confirming coverage, billing</li>
                      <li>Healthcare Operations: Quality assessment, business planning, staff training</li>
                    </ul>
                    <p className="mt-2">
                      You have the right to request restrictions on certain uses and disclosures of your health
                      information.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="electronicCommunication"
                checked={consents.electronicCommunication}
                onCheckedChange={(checked) => handleConsentChange("electronicCommunication", checked as boolean)}
              />
              <div className="grid gap-1.5 leading-none">
                <div className="flex items-center gap-2">
                  <Label htmlFor="electronicCommunication" className="font-medium cursor-pointer">
                    Electronic Communications
                  </Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    onClick={() =>
                      setShowDetails(showDetails === "electronicCommunication" ? null : "electronicCommunication")
                    }
                  >
                    <Info className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500">
                  I consent to receive electronic communications regarding my healthcare.
                </p>
                {showDetails === "electronicCommunication" && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                    <p className="mb-2">This consent allows us to communicate with you electronically through:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Email messages for appointment reminders, test results, and general health information</li>
                      <li>Text messages for appointment reminders and notifications</li>
                      <li>Secure messaging through our patient portal</li>
                    </ul>
                    <p className="mt-2">
                      While we use secure methods, electronic communications may not be completely secure. You can opt
                      out of electronic communications at any time.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="dataSharing"
                checked={consents.dataSharing}
                onCheckedChange={(checked) => handleConsentChange("dataSharing", checked as boolean)}
              />
              <div className="grid gap-1.5 leading-none">
                <div className="flex items-center gap-2">
                  <Label htmlFor="dataSharing" className="font-medium cursor-pointer">
                    Health Information Exchange
                  </Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    onClick={() => setShowDetails(showDetails === "dataSharing" ? null : "dataSharing")}
                  >
                    <Info className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500">
                  I consent to the sharing of my medical information with other healthcare providers involved in my
                  care.
                </p>
                {showDetails === "dataSharing" && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                    <p className="mb-2">This consent allows us to share your health information with:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Other healthcare providers directly involved in your care</li>
                      <li>Health information exchanges that facilitate coordination of care</li>
                      <li>Specialists to whom you are referred</li>
                    </ul>
                    <p className="mt-2">
                      Sharing your health information helps ensure that all providers involved in your care have access
                      to important information needed for treatment decisions.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center p-3 bg-cyan-50 rounded-md text-cyan-800">
            <Lock className="h-5 w-5 mr-2 flex-shrink-0" />
            <p className="text-sm">
              Your health information is protected by HIPAA regulations and we maintain strict security measures to
              protect your privacy.
            </p>
          </motion.div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-3 sm:justify-between">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            className="bg-cyan-600 hover:bg-cyan-700 w-full sm:w-auto"
            onClick={handleSubmit}
            disabled={!allConsentsGiven}
          >
            <Check className="h-4 w-4 mr-2" />I Consent to All
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
