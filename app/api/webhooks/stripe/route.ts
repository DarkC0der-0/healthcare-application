import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { prisma } from "@/lib/db"
import { auditLog } from "@/lib/audit-logger"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = req.headers.get("stripe-signature") as string

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err: any) {
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
    }

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent

        // Update payment status in database
        await prisma.payment.update({
          where: { transactionId: paymentIntent.id },
          data: {
            status: "COMPLETED",
            receiptUrl: paymentIntent.charges.data[0]?.receipt_url,
          },
        })

        // Create notification for user
        const payment = await prisma.payment.findUnique({
          where: { transactionId: paymentIntent.id },
          include: { user: true, appointment: true },
        })

        if (payment) {
          await prisma.notification.create({
            data: {
              userId: payment.userId,
              title: "Payment Successful",
              message: `Your payment of $${payment.amount} for your appointment has been processed successfully.`,
              type: "PAYMENT",
              link: `/appointments/${payment.appointmentId}`,
            },
          })

          // Log the payment success
          await auditLog({
            action: "PAYMENT_SUCCEEDED",
            resource: "Payment",
            resourceId: payment.id,
            details: `Payment of $${payment.amount} processed successfully`,
          })
        }

        break

      case "payment_intent.payment_failed":
        const failedPaymentIntent = event.data.object as Stripe.PaymentIntent

        // Update payment status in database
        await prisma.payment.update({
          where: { transactionId: failedPaymentIntent.id },
          data: {
            status: "FAILED",
          },
        })

        // Create notification for user
        const failedPayment = await prisma.payment.findUnique({
          where: { transactionId: failedPaymentIntent.id },
          include: { user: true },
        })

        if (failedPayment) {
          await prisma.notification.create({
            data: {
              userId: failedPayment.userId,
              title: "Payment Failed",
              message: `Your payment of $${failedPayment.amount} could not be processed. Please update your payment method.`,
              type: "PAYMENT",
              link: `/settings/billing`,
            },
          })

          // Log the payment failure
          await auditLog({
            action: "PAYMENT_FAILED",
            resource: "Payment",
            resourceId: failedPayment.id,
            details: `Payment of $${failedPayment.amount} failed to process`,
          })
        }

        break

      default:
        console.log(`Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
