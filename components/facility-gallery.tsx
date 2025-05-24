"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { placeholderImages } from "@/utils/placeholder-images"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function FacilityGallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Our Facilities</CardTitle>
        <CardDescription>Take a virtual tour of our healthcare facilities</CardDescription>
      </CardHeader>
      <CardContent>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {Object.entries(placeholderImages.facilities).map(([name, src]) => (
            <motion.div key={name} variants={itemVariants}>
              <div className="overflow-hidden rounded-md border">
                <div className="aspect-video relative">
                  <Image
                    src={src || "/placeholder.svg"}
                    alt={name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, " $1")}
                    fill
                    className="object-cover transition-transform hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-lg">
                    {name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, " $1")}
                  </h3>
                  <p className="text-gray-500 mt-1">{getDescriptionForFacility(name)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  )
}

function getDescriptionForFacility(name: string): string {
  const descriptions: Record<string, string> = {
    hospital: "Our state-of-the-art hospital building with modern facilities and equipment.",
    waitingRoom: "Comfortable waiting areas designed for patient comfort and privacy.",
    examinationRoom: "Well-equipped examination rooms for thorough patient assessments.",
    laboratory: "Advanced laboratory with cutting-edge diagnostic equipment.",
    pharmacy: "On-site pharmacy providing convenient access to medications.",
  }

  return descriptions[name] || "Modern healthcare facility designed for patient comfort."
}
