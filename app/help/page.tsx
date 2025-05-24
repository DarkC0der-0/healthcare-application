import { MainLayout } from "@/components/main-layout"
import { HelpCenterContent } from "@/components/help-center-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function HelpCenterPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <HelpCenterContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
