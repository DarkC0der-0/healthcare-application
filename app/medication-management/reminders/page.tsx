import React from 'react';
import { Metadata } from 'next';
import MedicationRemindersContent from '@/components/medication-reminders-content';

export const metadata: Metadata = {
  title: 'Medication Reminders | Healthcare App',
  description: 'Manage your medication reminders, notifications, and schedules.',
};

export default function MedicationRemindersPage() {
  return <MedicationRemindersContent />;
}
