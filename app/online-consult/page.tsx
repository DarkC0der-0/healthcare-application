import { MainLayout } from "@/components/main-layout"
import { OnlineConsultContent } from "@/components/online-consult-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"

export default function OnlineConsultPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <OnlineConsultContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
