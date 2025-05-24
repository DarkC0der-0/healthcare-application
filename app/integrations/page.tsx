import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { ExternalIntegrations } from "@/components/external-integrations"

export default function IntegrationsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">External Integrations</h1>
          <p className="text-gray-600">Connect your healthcare app with external systems and services.</p>
          <ExternalIntegrations />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
