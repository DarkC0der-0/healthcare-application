"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accessibility, ZoomIn, ZoomOut, Sun, Moon, MousePointer, Pause, Play, X } from "lucide-react"

export function AccessibilityControls() {
  const [isOpen, setIsOpen] = useState(false)
  const [fontSize, setFontSize] = useState(100)
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [dyslexicFont, setDyslexicFont] = useState(false)
  const [screenReader, setScreenReader] = useState(false)

  // Apply accessibility settings
  useEffect(() => {
    // Font size
    document.documentElement.style.fontSize = `${fontSize}%`

    // High contrast
    if (highContrast) {
      document.documentElement.classList.add("high-contrast")
    } else {
      document.documentElement.classList.remove("high-contrast")
    }

    // Reduced motion
    if (reducedMotion) {
      document.documentElement.classList.add("reduced-motion")
    } else {
      document.documentElement.classList.remove("reduced-motion")
    }

    // Dyslexic font
    if (dyslexicFont) {
      document.documentElement.classList.add("dyslexic-font")
    } else {
      document.documentElement.classList.remove("dyslexic-font")
    }

    // Screen reader
    if (screenReader) {
      // In a real app, this would enable screen reader support
      console.log("Screen reader enabled")
    }
  }, [fontSize, highContrast, reducedMotion, dyslexicFont, screenReader])

  const resetSettings = () => {
    setFontSize(100)
    setHighContrast(false)
    setReducedMotion(false)
    setDyslexicFont(false)
    setScreenReader(false)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="default"
            size="icon"
            className="rounded-full h-12 w-12 shadow-lg bg-cyan-600 hover:bg-cyan-700"
          >
            <Accessibility className="h-6 w-6" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Accessibility Settings</h3>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <Tabs defaultValue="text">
            <TabsList className="grid grid-cols-3 mb-4">
              <TabsTrigger value="text">Text</TabsTrigger>
              <TabsTrigger value="display">Display</TabsTrigger>
              <TabsTrigger value="motion">Motion</TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Font Size</Label>
                  <div className="flex items-center">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setFontSize(Math.max(70, fontSize - 10))}
                    >
                      <ZoomOut className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center">{fontSize}%</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setFontSize(Math.min(150, fontSize + 10))}
                    >
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Slider
                  value={[fontSize]}
                  min={70}
                  max={150}
                  step={5}
                  onValueChange={(value) => setFontSize(value[0])}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="dyslexic-font" className="font-medium">
                    Dyslexia-friendly Font
                  </Label>
                  <p className="text-xs text-gray-500">Use a font that's easier to read for dyslexic users</p>
                </div>
                <Switch id="dyslexic-font" checked={dyslexicFont} onCheckedChange={setDyslexicFont} />
              </div>
            </TabsContent>

            <TabsContent value="display" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="high-contrast" className="font-medium">
                    High Contrast
                  </Label>
                  <p className="text-xs text-gray-500">Increase contrast for better readability</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Sun className="h-4 w-4 text-gray-500" />
                  <Switch id="high-contrast" checked={highContrast} onCheckedChange={setHighContrast} />
                  <Moon className="h-4 w-4 text-gray-500" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="screen-reader" className="font-medium">
                    Screen Reader Support
                  </Label>
                  <p className="text-xs text-gray-500">Optimize for screen readers</p>
                </div>
                <Switch id="screen-reader" checked={screenReader} onCheckedChange={setScreenReader} />
              </div>
            </TabsContent>

            <TabsContent value="motion" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="reduced-motion" className="font-medium">
                    Reduced Motion
                  </Label>
                  <p className="text-xs text-gray-500">Minimize animations and transitions</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Play className="h-4 w-4 text-gray-500" />
                  <Switch id="reduced-motion" checked={reducedMotion} onCheckedChange={setReducedMotion} />
                  <Pause className="h-4 w-4 text-gray-500" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="cursor-size" className="font-medium">
                    Larger Cursor
                  </Label>
                  <p className="text-xs text-gray-500">Increase cursor size for better visibility</p>
                </div>
                <div className="flex items-center">
                  <MousePointer className="h-4 w-4 text-gray-500 mr-2" />
                  <Switch id="cursor-size" />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between mt-4 pt-4 border-t">
            <Button variant="outline" size="sm" onClick={resetSettings}>
              Reset
            </Button>
            <Button size="sm" onClick={() => setIsOpen(false)}>
              Apply
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
