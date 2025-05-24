import { MainLayout } from "@/components/main-layout"
import { AnimatedPageTransition } from "@/components/animated-page-transition"
import { TelemedicineVideo } from "@/components/telemedicine-video"

export default function TelemedicinePage() {
  return (
    <MainLayout>
      <AnimatedPageTransition>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Telemedicine Consultation</h1>
          <p className="text-gray-600">Connect with your healthcare provider through secure video consultation.</p>
          <TelemedicineVideo appointmentId="tele123" doctorName="Dr. Sarah Johnson" patientName="John Doe" />
        </div>
      </AnimatedPageTransition>
    </MainLayout>
  )
}
