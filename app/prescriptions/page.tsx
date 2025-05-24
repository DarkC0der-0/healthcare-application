import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { PrescriptionManagement } from "@/components/prescription-management"

export default function PrescriptionsPage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Prescriptions</h1>
          <p className="text-gray-600">Manage your medications and prescription refills.</p>
          <PrescriptionManagement patientId="current-user" />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
