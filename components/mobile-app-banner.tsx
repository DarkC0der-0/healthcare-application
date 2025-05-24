"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Smartphone, Apple, Tablet } from "lucide-react"

export function MobileAppBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Check if the banner has been dismissed before
    const dismissed = localStorage.getItem("mobile_app_banner_dismissed")
    if (!dismissed) {
      // Show the banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 2000)

      return () => clearTimeout(timer)
    } else {
      setIsDismissed(true)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    // Remember that the user dismissed the banner
    localStorage.setItem("mobile_app_banner_dismissed", "true")
    setIsDismissed(true)
  }

  if (isDismissed || !isVisible) {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-80">
      <Card className="border-cyan-200 shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-start">
            <div className="mr-4 mt-1">
              <Smartphone className="h-8 w-8 text-cyan-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-1">Get our mobile app</h3>
              <p className="text-sm text-gray-600 mb-3">Access your healthcare on the go with our mobile app.</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Apple className="h-4 w-4" />
                  iOS
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Tablet className="h-4 w-4" />
                  Android
                </Button>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleDismiss}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
