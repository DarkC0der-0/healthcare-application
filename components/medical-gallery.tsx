"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { placeholderImages } from "@/utils/placeholder-images"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Download, ZoomIn, ZoomOut } from "lucide-react"

export function MedicalGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)

  const handleZoomIn = () => {
    if (zoomLevel < 2) {
      setZoomLevel(zoomLevel + 0.2)
    }
  }

  const handleZoomOut = () => {
    if (zoomLevel > 0.5) {
      setZoomLevel(zoomLevel - 0.2)
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Medical Images</CardTitle>
        <CardDescription>View your medical scans and test results</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="scans">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="scans">Scans</TabsTrigger>
            <TabsTrigger value="results">Test Results</TabsTrigger>
            <TabsTrigger value="illustrations">Illustrations</TabsTrigger>
          </TabsList>

          <TabsContent value="scans" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries({
                "X-Ray": placeholderImages.medicalImages.xray,
                "MRI Scan": placeholderImages.medicalImages.mri,
                "CT Scan": placeholderImages.medicalImages.ct,
              }).map(([name, src]) => (
                <div
                  key={name}
                  className="cursor-pointer overflow-hidden rounded-md border"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="aspect-video relative">
                    <Image src={src || "/placeholder.svg"} alt={name} fill className="object-cover" />
                  </div>
                  <div className="p-2 text-center font-medium">{name}</div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="results" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries({
                "ECG Reading": placeholderImages.medicalImages.ecg,
                Ultrasound: placeholderImages.medicalImages.ultrasound,
              }).map(([name, src]) => (
                <div
                  key={name}
                  className="cursor-pointer overflow-hidden rounded-md border"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="aspect-video relative">
                    <Image src={src || "/placeholder.svg"} alt={name} fill className="object-cover" />
                  </div>
                  <div className="p-2 text-center font-medium">{name}</div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="illustrations" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {Object.entries(placeholderImages.illustrations).map(([name, src]) => (
                <div
                  key={name}
                  className="cursor-pointer overflow-hidden rounded-md border"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="aspect-square relative">
                    <Image
                      src={src || "/placeholder.svg"}
                      alt={name.charAt(0).toUpperCase() + name.slice(1)}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2 text-center font-medium">{name.charAt(0).toUpperCase() + name.slice(1)}</div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Image Viewer Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-medium">Image Viewer</h3>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={handleZoomOut}>
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleZoomIn}>
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedImage(null)}>
                    Close
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-auto p-4 flex items-center justify-center">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={imageVariants}
                  style={{
                    transform: `scale(${zoomLevel})`,
                    transition: "transform 0.2s ease-out",
                  }}
                >
                  <Image
                    src={selectedImage || "/placeholder.svg"}
                    alt="Medical image"
                    width={800}
                    height={600}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
