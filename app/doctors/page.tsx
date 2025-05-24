import { MainLayout } from "@/components/main-layout"
import { DoctorsContent } from "@/components/doctors-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"

export default function DoctorsPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <DoctorsContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
