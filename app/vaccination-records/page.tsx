import React from 'react';
import { Metadata } from 'next';
import VaccinationRecordsContent from '@/components/vaccination-records-content';

export const metadata: Metadata = {
  title: 'Vaccination Records | Healthcare App',
  description: 'View and manage your vaccination history, upcoming immunizations, and vaccination certificates.',
};

export default function VaccinationRecordsPage() {
  return <VaccinationRecordsContent />;
}
