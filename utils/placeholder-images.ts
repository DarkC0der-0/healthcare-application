// Collection of placeholder images for the healthcare app
export const placeholderImages = {
  // Doctor profile images
  doctors: [
    `/placeholder.svg?height=400&width=400&text=Dr.+Smith`,
    `/placeholder.svg?height=400&width=400&text=Dr.+Johnson`,
    `/placeholder.svg?height=400&width=400&text=Dr.+Patel`,
    `/placeholder.svg?height=400&width=400&text=Dr.+Garcia`,
    `/placeholder.svg?height=400&width=400&text=Dr.+Wilson`,
    `/placeholder.svg?height=400&width=400&text=Dr.+Lee`,
  ],

  // Patient profile images
  patients: [
    `/placeholder.svg?height=400&width=400&text=Patient`,
    `/placeholder.svg?height=400&width=400&text=Patient+2`,
    `/placeholder.svg?height=400&width=400&text=Patient+3`,
  ],

  // Medical illustrations
  illustrations: {
    heart: `/placeholder.svg?height=600&width=600&text=Heart+Illustration`,
    brain: `/placeholder.svg?height=600&width=600&text=Brain+Illustration`,
    lungs: `/placeholder.svg?height=600&width=600&text=Lungs+Illustration`,
    skeleton: `/placeholder.svg?height=600&width=600&text=Skeleton+Illustration`,
  },

  // Medical scans and test results
  medicalImages: {
    xray: `/placeholder.svg?height=800&width=600&text=X-Ray+Image`,
    mri: `/placeholder.svg?height=800&width=600&text=MRI+Scan`,
    ct: `/placeholder.svg?height=800&width=600&text=CT+Scan`,
    ultrasound: `/placeholder.svg?height=600&width=800&text=Ultrasound`,
    ecg: `/placeholder.svg?height=400&width=800&text=ECG+Reading`,
  },

  // Hospital and clinic images
  facilities: {
    hospital: `/placeholder.svg?height=600&width=800&text=Hospital+Building`,
    waitingRoom: `/placeholder.svg?height=600&width=800&text=Waiting+Room`,
    examinationRoom: `/placeholder.svg?height=600&width=800&text=Examination+Room`,
    laboratory: `/placeholder.svg?height=600&width=800&text=Laboratory`,
    pharmacy: `/placeholder.svg?height=600&width=800&text=Pharmacy`,
  },

  // Get a random doctor image
  getRandomDoctor: () => {
    const index = Math.floor(Math.random() * placeholderImages.doctors.length)
    return placeholderImages.doctors[index]
  },

  // Get a random patient image
  getRandomPatient: () => {
    const index = Math.floor(Math.random() * placeholderImages.patients.length)
    return placeholderImages.patients[index]
  },
}
