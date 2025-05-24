import { MainLayout } from "@/components/main-layout"
import { PatientRecordsContent } from "@/components/patient-records-content"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { AnimatedBackground } from "@/components/animated-background"
import { AnimatedMedicalModel } from "@/components/animated-medical-model"

export default function PatientRecordsPage() {
  return (
    <MainLayout>
      <AnimatedBackground />
      <AnimatedPageTransition>
        <PatientRecordsContent />
        <div className="mt-6">
          <AnimatedMedicalModel />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
