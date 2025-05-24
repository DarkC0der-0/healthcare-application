import { MainLayout } from "@/components/main-layout"
import { BillingContent } from "@/components/billing-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"

export default function BillingPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <BillingContent />
      </AnimatedPageTransition>
    </MainLayout>
  )
}
