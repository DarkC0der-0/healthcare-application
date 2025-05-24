import React from 'react';
import { Metadata } from 'next';
import PaymentHistoryContent from '@/components/payment-history-content';

export const metadata: Metadata = {
  title: 'Payment History | Healthcare App',
  description: 'View and manage your payment history, invoices, and billing information.',
};

export default function PaymentHistoryPage() {
  return <PaymentHistoryContent />;
}
