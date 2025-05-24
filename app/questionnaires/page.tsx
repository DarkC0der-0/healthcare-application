import { MainLayout } from "@/components/main-layout"
import { QuestionnairesContent } from "@/components/questionnaires-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function QuestionnairesPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <QuestionnairesContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
