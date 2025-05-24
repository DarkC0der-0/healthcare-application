import React from 'react';
import { Metadata } from 'next';
import CategoryDetailContent from '@/components/category-detail-content';

export const metadata: Metadata = {
  title: 'Health Education Category | Healthcare App',
  description: 'Browse health education resources by category.',
};

export default function CategoryDetailPage({ params }: { params: { id: string } }) {
  return <CategoryDetailContent id={params.id} />;
}
