import React from 'react';
import { Metadata } from 'next';
import ReviewsContent from '@/components/reviews-content';

export const metadata: Metadata = {
  title: 'Reviews & Ratings | Healthcare App',
  description: 'View and submit reviews and ratings for healthcare providers, facilities, and services.',
};

export default function ReviewsPage() {
  return <ReviewsContent />;
}
