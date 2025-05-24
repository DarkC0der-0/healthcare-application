import React from 'react';
import { Metadata } from 'next';
import InsuranceContent from '@/components/insurance-content';

export const metadata: Metadata = {
  title: 'Insurance | Healthcare App',
  description: 'Manage your health insurance information, verify coverage, and track claims.',
};

export default function InsurancePage() {
  return <InsuranceContent />;
}
