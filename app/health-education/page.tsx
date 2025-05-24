import React from 'react';
import { Metadata } from 'next';
import HealthEducationContent from '@/components/health-education-content';

export const metadata: Metadata = {
  title: 'Health Education | Healthcare App',
  description: 'Access educational resources, articles, videos, and interactive tutorials about health conditions and wellness.',
};

export default function HealthEducationPage() {
  return <HealthEducationContent />;
}
