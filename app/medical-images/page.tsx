import { MedicalGallery } from "@/components/medical-gallery"

export default function MedicalImagesPage() {
  return (
    <div className="container mx-auto py-6">
      <h1 className="text-2xl font-bold mb-6">Medical Images</h1>
      <MedicalGallery />
    </div>
  )
}
