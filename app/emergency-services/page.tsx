import React from 'react';
import { Metadata } from 'next';
import EmergencyServicesContent from '@/components/emergency-services-content';

export const metadata: Metadata = {
  title: 'Emergency Services | Healthcare App',
  description: 'Find emergency medical services, urgent care locations, and emergency contact information.',
};

export default function EmergencyServicesPage() {
  return <EmergencyServicesContent />;
}
