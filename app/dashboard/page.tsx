import { MainLayout } from "@/components/main-layout"
import { DashboardContent } from "@/components/dashboard-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"
import { AnimatedMedicalIllustration } from "@/components/animated-medical-illustration"
import { AnimatedTimeline } from "@/components/animated-timeline"
import { AnimatedVitalsMonitor } from "@/components/animated-vitals-monitor"

export default function DashboardPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <DashboardContent />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <AnimatedMedicalIllustration />
          <AnimatedVitalsMonitor />
        </div>
        <div className="mt-6">
          <AnimatedTimeline />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
