import React from 'react';
import { Metadata } from 'next';
import VaccinationDetailContent from '@/components/vaccination-detail-content';

export const metadata: Metadata = {
  title: 'Vaccination Details | Healthcare App',
  description: 'View detailed information about your vaccination record.',
};

export default function VaccinationDetailPage({ params }: { params: { id: string } }) {
  return <VaccinationDetailContent id={params.id} />;
}
