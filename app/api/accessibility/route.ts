import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user's accessibility preferences
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        accessibilityPreferences: true,
      },
    })

    return NextResponse.json(
      user?.accessibilityPreferences || {
        highContrast: false,
        largeText: false,
        reduceMotion: false,
        screenReader: false,
      },
    )
  } catch (error) {
    console.error("Error fetching accessibility preferences:", error)
    return NextResponse.json({ error: "Failed to fetch accessibility preferences" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const preferences = await req.json()

    // Update user's accessibility preferences
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        accessibilityPreferences: preferences,
      },
    })

    return NextResponse.json({
      success: true,
      message: "Accessibility preferences updated successfully",
    })
  } catch (error) {
    console.error("Error updating accessibility preferences:", error)
    return NextResponse.json({ error: "Failed to update accessibility preferences" }, { status: 500 })
  }
}
