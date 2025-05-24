import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const searchParams = req.nextUrl.searchParams
    const period = searchParams.get("period") || "week"

    let startDate: Date
    const now = new Date()

    switch (period) {
      case "day":
        startDate = new Date(now.setDate(now.getDate() - 1))
        break
      case "week":
        startDate = new Date(now.setDate(now.getDate() - 7))
        break
      case "month":
        startDate = new Date(now.setMonth(now.getMonth() - 1))
        break
      case "year":
        startDate = new Date(now.setFullYear(now.getFullYear() - 1))
        break
      default:
        startDate = new Date(now.setDate(now.getDate() - 7))
    }

    // Get appointment statistics
    const appointmentStats = await prisma.appointment.groupBy({
      by: ["status"],
      _count: true,
      where: {
        createdAt: {
          gte: startDate,
        },
      },
    })

    // Get payment statistics
    const paymentStats = await prisma.payment.aggregate({
      _sum: {
        amount: true,
      },
      _count: true,
      where: {
        createdAt: {
          gte: startDate,
        },
        status: "COMPLETED",
      },
    })

    // Get user statistics
    const userStats = await prisma.user.groupBy({
      by: ["role"],
      _count: true,
      where: {
        createdAt: {
          gte: startDate,
        },
      },
    })

    // Get telemedicine usage
    const telemedicineUsage = await prisma.appointment.count({
      where: {
        type: "TELEMEDICINE",
        createdAt: {
          gte: startDate,
        },
      },
    })

    return NextResponse.json({
      appointmentStats,
      paymentStats,
      userStats,
      telemedicineUsage,
    })
  } catch (error) {
    console.error("Error fetching analytics dashboard data:", error)
    return NextResponse.json({ error: "Failed to fetch analytics data" }, { status: 500 })
  }
}
