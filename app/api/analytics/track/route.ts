import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const { eventName, properties, timestamp } = await req.json()

    // Store analytics event in database
    await prisma.analyticsEvent.create({
      data: {
        eventName,
        userId: session?.user?.id,
        properties: properties || {},
        timestamp: timestamp || new Date().toISOString(),
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error tracking analytics event:", error)
    return NextResponse.json({ error: "Failed to track analytics event" }, { status: 500 })
  }
}
