"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatedCard } from "./animated-card"
import { AnimatedIcon } from "./animated-icon"
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react"

const paymentFormSchema = z.object({
  cardNumber: z.string().min(16).max(19),
  cardName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, { message: "Expiry date must be in MM/YY format." }),
  cvv: z.string().min(3).max(4),
})

const insuranceFormSchema = z.object({
  insuranceProvider: z.string().min(2, { message: "Provider name is required." }),
  policyNumber: z.string().min(5, { message: "Valid policy number is required." }),
  groupNumber: z.string().optional(),
  subscriberName: z.string().min(2, { message: "Subscriber name is required." }),
})

export function PaymentProcessing({ appointmentDetails, onPaymentComplete }) {
  const [paymentMethod, setPaymentMethod] = useState("creditCard")
  const [paymentStatus, setPaymentStatus] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const creditCardForm = useForm({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
    },
  })

  const insuranceForm = useForm({
    resolver: zodResolver(insuranceFormSchema),
    defaultValues: {
      insuranceProvider: "",
      policyNumber: "",
      groupNumber: "",
      subscriberName: "",
    },
  })

  const processPayment = async (data) => {
    setIsProcessing(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // In a real app, you would call your payment API here
      // const response = await fetch('/api/payments', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     paymentMethod,
      //     data,
      //     appointmentId: appointmentDetails.id,
      //     amount: appointmentDetails.cost
      //   }),
      // })

      // if (!response.ok) throw new Error('Payment failed')

      setPaymentStatus("success")
      onPaymentComplete({
        id: "pay_" + Math.random().toString(36).substr(2, 9),
        amount: appointmentDetails?.cost || 150,
        date: new Date().toISOString(),
        method: paymentMethod,
        status: "completed",
      })
    } catch (error) {
      console.error("Payment error:", error)
      setPaymentStatus("error")
    } finally {
      setIsProcessing(false)
    }
  }

  const verifyInsurance = async (data) => {
    setIsProcessing(true)

    try {
      // Simulate insurance verification
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // In a real app, you would call your insurance verification API here
      // const response = await fetch('/api/insurance/verify', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // })

      // if (!response.ok) throw new Error('Insurance verification failed')

      setPaymentStatus("success")
      onPaymentComplete({
        id: "ins_" + Math.random().toString(36).substr(2, 9),
        insuranceProvider: data.insuranceProvider,
        policyNumber: data.policyNumber,
        date: new Date().toISOString(),
        status: "verified",
      })
    } catch (error) {
      console.error("Insurance verification error:", error)
      setPaymentStatus("error")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <AnimatedCard>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Information
          </CardTitle>
          <CardDescription>Complete your payment to confirm your appointment</CardDescription>
        </CardHeader>
        <CardContent>
          {paymentStatus === "success" ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <AnimatedIcon>
                <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
              </AnimatedIcon>
              <h3 className="text-xl font-semibold mb-2">Payment Successful</h3>
              <p className="text-gray-500 mb-4">
                Your appointment has been confirmed. You will receive a confirmation email shortly.
              </p>
              <Button onClick={() => (window.location.href = "/appointments")}>View Appointments</Button>
            </div>
          ) : paymentStatus === "error" ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <AnimatedIcon>
                <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
              </AnimatedIcon>
              <h3 className="text-xl font-semibold mb-2">Payment Failed</h3>
              <p className="text-gray-500 mb-4">
                There was an issue processing your payment. Please try again or use a different payment method.
              </p>
              <Button onClick={() => setPaymentStatus(null)}>Try Again</Button>
            </div>
          ) : (
            <Tabs defaultValue="creditCard" onValueChange={setPaymentMethod}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="creditCard">Credit Card</TabsTrigger>
                <TabsTrigger value="insurance">Insurance</TabsTrigger>
              </TabsList>

              <TabsContent value="creditCard">
                <Form {...creditCardForm}>
                  <form onSubmit={creditCardForm.handleSubmit(processPayment)} className="space-y-4 py-2">
                    <FormField
                      control={creditCardForm.control}
                      name="cardNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Number</FormLabel>
                          <FormControl>
                            <Input placeholder="1234 5678 9012 3456" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={creditCardForm.control}
                      name="cardName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name on Card</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={creditCardForm.control}
                        name="expiryDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Expiry Date</FormLabel>
                            <FormControl>
                              <Input placeholder="MM/YY" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={creditCardForm.control}
                        name="cvv"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>CVV</FormLabel>
                            <FormControl>
                              <Input placeholder="123" type="password" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="pt-4">
                      <Button type="submit" className="w-full" disabled={isProcessing}>
                        {isProcessing ? "Processing..." : `Pay $${appointmentDetails?.cost || 150}`}
                      </Button>
                    </div>
                  </form>
                </Form>
              </TabsContent>

              <TabsContent value="insurance">
                <Form {...insuranceForm}>
                  <form onSubmit={insuranceForm.handleSubmit(verifyInsurance)} className="space-y-4 py-2">
                    <FormField
                      control={insuranceForm.control}
                      name="insuranceProvider"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Insurance Provider</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select provider" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="blueCross">Blue Cross Blue Shield</SelectItem>
                              <SelectItem value="aetna">Aetna</SelectItem>
                              <SelectItem value="cigna">Cigna</SelectItem>
                              <SelectItem value="unitedHealth">United Healthcare</SelectItem>
                              <SelectItem value="kaiser">Kaiser Permanente</SelectItem>
                              <SelectItem value="medicare">Medicare</SelectItem>
                              <SelectItem value="medicaid">Medicaid</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={insuranceForm.control}
                      name="policyNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Policy Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Policy number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={insuranceForm.control}
                      name="groupNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Group Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Group number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={insuranceForm.control}
                      name="subscriberName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subscriber Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Name of the primary insurance holder" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="pt-4">
                      <Button type="submit" className="w-full" disabled={isProcessing}>
                        {isProcessing ? "Verifying..." : "Verify Insurance"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-gray-500">
          <p>Secure payment processing</p>
          <p>256-bit encryption</p>
        </CardFooter>
      </Card>
    </AnimatedCard>
  )
}
