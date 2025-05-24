import React from 'react';
import { Metadata } from 'next';
import AddVaccinationForm from '@/components/add-vaccination-form';

export const metadata: Metadata = {
  title: 'Add Vaccination Record | Healthcare App',
  description: 'Add a new vaccination record to your health profile.',
};

export default function AddVaccinationPage() {
  return <AddVaccinationForm />;
}
