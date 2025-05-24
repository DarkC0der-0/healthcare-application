import React from 'react';
import { Metadata } from 'next';
import VideoDetailContent from '@/components/video-detail-content';

export const metadata: Metadata = {
  title: 'Health Education Video | Healthcare App',
  description: 'Watch detailed health education videos and tutorials.',
};

export default function VideoDetailPage({ params }: { params: { id: string } }) {
  return <VideoDetailContent id={params.id} />;
}
