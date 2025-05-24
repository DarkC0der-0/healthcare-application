import { MainLayout } from "@/components/main-layout"
import { ProfileContent } from "@/components/profile-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"

export default function ProfilePage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <ProfileContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
