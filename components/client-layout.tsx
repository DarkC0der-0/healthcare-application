'use client'

import React from 'react'
import { ThemeProvider } from './theme-provider'
import { MobileAppBanner } from './mobile-app-banner'
import { AccessibilityControls } from './accessibility-controls'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
      <MobileAppBanner />
      <AccessibilityControls />
    </ThemeProvider>
  )
}
