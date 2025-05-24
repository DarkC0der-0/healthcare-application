import { MainLayout } from "@/components/main-layout"
import { AvailabilityContent } from "@/components/availability-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"

export default function AvailabilityPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <AvailabilityContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
