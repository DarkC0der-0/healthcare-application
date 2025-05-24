import React from 'react';
import { Metadata } from 'next';
import MedicationManagementContent from '@/components/medication-management-content';

export const metadata: Metadata = {
  title: 'Medication Management | Healthcare App',
  description: 'Track, manage, and get reminders for your medications, prescriptions, and refills.',
};

export default function MedicationManagementPage() {
  return <MedicationManagementContent />;
}
