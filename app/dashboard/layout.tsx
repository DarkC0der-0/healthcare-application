'use client'

import React from 'react'
import { AppProviders } from '@/components/app-providers'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppProviders>{children}</AppProviders>
}
