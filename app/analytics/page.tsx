import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"

export default function AnalyticsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600">Track and analyze your healthcare metrics and appointments.</p>
          <AnalyticsDashboard userRole="patient" />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
