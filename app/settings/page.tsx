import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { SettingsContent } from "@/components/settings-content"

export default function SettingsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <SettingsContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
