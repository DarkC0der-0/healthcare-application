import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/db"
import { sendEmail } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { phoneNumber } = await req.json()

    // Store the user's phone number for mobile app linking
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        profile: {
          update: {
            phoneNumber,
          },
        },
      },
    })

    // Generate a random 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Store the code in the database (in a real app, you would use Redis or similar)
    await prisma.verificationCode.create({
      data: {
        userId: session.user.id,
        code,
        type: "MOBILE_APP",
        expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
      },
    })

    // In a real application, you would send an SMS with the code
    // For this example, we'll send an email instead
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { email: true, name: true },
    })

    if (user) {
      await sendEmail({
        to: user.email,
        subject: "Your Mobile App Verification Code",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1890ff;">Mobile App Verification</h2>
            <p>Hello ${user.name || "there"},</p>
            <p>Your verification code for the Healthcare App mobile application is:</p>
            <div style="background-color: #f0f8ff; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center;">
              <h1 style="font-size: 32px; letter-spacing: 5px;">${code}</h1>
            </div>
            <p>This code will expire in 15 minutes.</p>
            <p>If you did not request this code, please ignore this email.</p>
          </div>
        `,
      })
    }

    return NextResponse.json({
      success: true,
      message: "Verification code sent successfully",
    })
  } catch (error) {
    console.error("Error sending mobile verification code:", error)
    return NextResponse.json({ error: "Failed to send verification code" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { code, deviceToken } = await req.json()

    // Verify the code
    const verificationCode = await prisma.verificationCode.findFirst({
      where: {
        code,
        type: "MOBILE_APP",
        expiresAt: {
          gt: new Date(),
        },
      },
      include: {
        user: true,
      },
    })

    if (!verificationCode) {
      return NextResponse.json({ error: "Invalid or expired verification code" }, { status: 400 })
    }

    // Store the device token for push notifications
    await prisma.user.update({
      where: { id: verificationCode.userId },
      data: {
        deviceTokens: {
          push: deviceToken,
        },
      },
    })

    // Delete the used verification code
    await prisma.verificationCode.delete({
      where: { id: verificationCode.id },
    })

    return NextResponse.json({
      success: true,
      message: "Mobile app linked successfully",
      userId: verificationCode.userId,
    })
  } catch (error) {
    console.error("Error verifying mobile code:", error)
    return NextResponse.json({ error: "Failed to verify code" }, { status: 500 })
  }
}
