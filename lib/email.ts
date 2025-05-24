import nodemailer from "nodemailer"

type EmailPayload = {
  to: string
  subject: string
  html: string
}

// Create a transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export const sendEmail = async (payload: EmailPayload) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      ...payload,
    })

    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("Error sending email:", error)
    return { success: false, error }
  }
}

export const sendAppointmentConfirmation = async (
  to: string,
  name: string,
  doctorName: string,
  date: string,
  time: string,
  type: string,
) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1890ff;">Appointment Confirmation</h2>
      <p>Hello ${name},</p>
      <p>Your appointment has been confirmed with Dr. ${doctorName}.</p>
      <div style="background-color: #f0f8ff; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Type:</strong> ${type}</p>
      </div>
      <p>If you need to reschedule or cancel, please do so at least 24 hours in advance.</p>
      <p>Thank you for choosing our healthcare services.</p>
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>
    </div>
  `

  return sendEmail({
    to,
    subject: "Appointment Confirmation",
    html,
  })
}

export const sendPrescriptionNotification = async (
  to: string,
  name: string,
  medication: string,
  instructions: string,
) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1890ff;">New Prescription</h2>
      <p>Hello ${name},</p>
      <p>A new prescription has been added to your account.</p>
      <div style="background-color: #f0f8ff; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Medication:</strong> ${medication}</p>
        <p><strong>Instructions:</strong> ${instructions}</p>
      </div>
      <p>Please log in to your account to view the complete prescription details.</p>
      <p>If you have any questions, please contact your healthcare provider.</p>
      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666;">
        <p>This is an automated message. Please do not reply to this email.</p>
      </div>
    </div>
  `

  return sendEmail({
    to,
    subject: "New Prescription",
    html,
  })
}
