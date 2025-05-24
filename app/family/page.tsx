import { MainLayout } from "@/components/main-layout"
import { FamilyMembersContent } from "@/components/family-members-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function FamilyMembersPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <FamilyMembersContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
