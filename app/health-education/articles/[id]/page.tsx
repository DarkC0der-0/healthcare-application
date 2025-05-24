import React from 'react';
import { Metadata } from 'next';
import ArticleDetailContent from '@/components/article-detail-content';

export const metadata: Metadata = {
  title: 'Health Education Article | Healthcare App',
  description: 'Read detailed health education articles and resources.',
};

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  return <ArticleDetailContent id={params.id} />;
}
