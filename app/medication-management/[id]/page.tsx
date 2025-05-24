import React from 'react';
import { Metadata } from 'next';
import MedicationDetailContent from '@/components/medication-detail-content';

export const metadata: Metadata = {
  title: 'Medication Details | Healthcare App',
  description: 'View detailed information about your medication, including dosage, schedule, and side effects.',
};

export default function MedicationDetailPage({ params }: { params: { id: string } }) {
  return <MedicationDetailContent id={params.id} />;
}
