import { MainLayout } from "@/components/main-layout"
import { DoctorProfile } from "@/components/doctor-profile"

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  return (
    <MainLayout>
      <DoctorProfile doctorId={params.id} />
    </MainLayout>
  )
}
