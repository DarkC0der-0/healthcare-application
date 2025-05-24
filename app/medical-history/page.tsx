import { MainLayout } from "@/components/main-layout"
import { MedicalHistoryContent } from "@/components/medical-history-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function MedicalHistoryPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <MedicalHistoryContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
