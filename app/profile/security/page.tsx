import { MainLayout } from "@/components/main-layout"
import { MultiFactorAuth } from "@/components/multi-factor-auth"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function SecuritySettingsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-8">
          <h1 className="text-3xl font-bold">Security Settings</h1>
          <p className="text-gray-600">
            Manage your account security settings and multi-factor authentication options.
          </p>

          <div className="grid grid-cols-1 gap-8">
            <MultiFactorAuth />
          </div>
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
