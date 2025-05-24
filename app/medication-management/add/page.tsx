import React from 'react';
import { Metadata } from 'next';
import AddMedicationForm from '@/components/add-medication-form';

export const metadata: Metadata = {
  title: 'Add Medication | Healthcare App',
  description: 'Add a new medication to your health profile and set up reminders.',
};

export default function AddMedicationPage() {
  return <AddMedicationForm />;
}
