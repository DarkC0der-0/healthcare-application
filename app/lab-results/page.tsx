import React from 'react';
import { Metadata } from 'next';
import LabResultsContent from '@/components/lab-results-content';

export const metadata: Metadata = {
  title: 'Lab Results | Healthcare App',
  description: 'View and manage your laboratory test results and diagnostic reports.',
};

export default function LabResultsPage() {
  return <LabResultsContent />;
}
