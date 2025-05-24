import { MainLayout } from "@/components/main-layout"
import { AppointmentsContent } from "@/components/appointments-content"
import { AnimatedBackground } from "@/components/animated-background"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function AppointmentsPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <AppointmentsContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
