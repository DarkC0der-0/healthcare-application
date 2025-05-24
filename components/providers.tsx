'use client'

import * as React from 'react'
import { ThemeProvider } from './theme-provider'
import { MobileAppBanner } from './mobile-app-banner'
import { AccessibilityControls } from './accessibility-controls'

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
      <MobileAppBanner />
      <AccessibilityControls />
    </ThemeProvider>
  )
}
