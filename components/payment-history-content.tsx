import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { fadeIn, slideIn, rotate3d, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type Payment = {
  id: string;
  date: string;
  amount: number;
  description: string;
  provider: string;
  status: 'paid' | 'pending' | 'overdue' | 'refunded';
  paymentMethod: string;
  invoiceNumber: string;
  insuranceCovered?: number;
  patientResponsibility?: number;
  category: string;
};

const PaymentHistoryContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Sample payment data
  const payments: Payment[] = [
    {
      id: '1',
      date: '2025-04-15',
      amount: 150.00,
      description: 'Annual Physical Examination',
      provider: 'Dr. Emily Chen',
      status: 'paid',
      paymentMethod: 'Credit Card',
      invoiceNumber: 'INV-2025-0415',
      insuranceCovered: 120.00,
      patientResponsibility: 30.00,
      category: 'Office Visit'
    },
    {
      id: '2',
      date: '2025-03-22',
      amount: 75.00,
      description: 'Blood Work - Comprehensive Panel',
      provider: 'Memorial General Hospital',
      status: 'paid',
      paymentMethod: 'Insurance',
      invoiceNumber: 'INV-2025-0322',
      insuranceCovered: 60.00,
      patientResponsibility: 15.00,
      category: 'Laboratory'
    },
    {
      id: '3',
      date: '2025-02-10',
      amount: 200.00,
      description: 'Specialist Consultation - Cardiology',
      provider: 'Dr. James Wilson',
      status: 'paid',
      paymentMethod: 'Credit Card',
      invoiceNumber: 'INV-2025-0210',
      insuranceCovered: 160.00,
      patientResponsibility: 40.00,
      category: 'Specialist'
    },
    {
      id: '4',
      date: '2025-01-05',
      amount: 45.00,
      description: 'Prescription Refill',
      provider: 'Cityview Pharmacy',
      status: 'paid',
      paymentMethod: 'FSA Card',
      invoiceNumber: 'INV-2025-0105',
      category: 'Pharmacy'
    },
    {
      id: '5',
      date: '2024-12-18',
      amount: 120.00,
      description: 'X-Ray - Chest',
      provider: 'Community Health Center',
      status: 'paid',
      paymentMethod: 'Insurance',
      invoiceNumber: 'INV-2024-1218',
      insuranceCovered: 96.00,
      patientResponsibility: 24.00,
      category: 'Radiology'
    },
    {
      id: '6',
      date: '2024-11-30',
      amount: 250.00,
      description: 'Emergency Room Visit',
      provider: 'Memorial General Hospital',
      status: 'pending',
      paymentMethod: 'Insurance',
      invoiceNumber: 'INV-2024-1130',
      insuranceCovered: 200.00,
      patientResponsibility: 50.00,
      category: 'Emergency'
    },
    {
      id: '7',
      date: '2025-05-15',
      amount: 180.00,
      description: 'Physical Therapy Session',
      provider: 'Wellness Rehabilitation Center',
      status: 'overdue',
      paymentMethod: 'Pending',
      invoiceNumber: 'INV-2025-0515',
      insuranceCovered: 144.00,
      patientResponsibility: 36.00,
      category: 'Therapy'
    }
  ];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500">Paid</Badge>;
      case 'pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      case 'refunded':
        return <Badge className="bg-blue-500">Refunded</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const years = ['all', '2025', '2024', '2023'];
  const categories = [
    'all',
    ...Array.from(new Set(payments.map(p => p.category)))
  ];
  
  const filteredPayments = payments.filter(payment => 
    (selectedYear === 'all' || payment.date.startsWith(selectedYear)) &&
    (selectedCategory === 'all' || payment.category === selectedCategory)
  );
  
  const allPayments = filteredPayments;
  const pendingPayments = filteredPayments.filter(p => p.status === 'pending' || p.status === 'overdue');
  
  const totalPaid = filteredPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  const totalPending = filteredPayments
    .filter(p => p.status === 'pending' || p.status === 'overdue')
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  const insuranceCovered = filteredPayments
    .filter(p => p.insuranceCovered)
    .reduce((sum, payment) => sum + (payment.insuranceCovered || 0), 0);
  
  const patientResponsibility = filteredPayments
    .filter(p => p.patientResponsibility)
    .reduce((sum, payment) => sum + (payment.patientResponsibility || 0), 0);
  
  const categoryTotals = filteredPayments.reduce((acc, payment) => {
    const category = payment.category;
    if (!acc[category]) {
      acc[category] = 0;
    }
    acc[category] += payment.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6">
        <motion.div variants={fadeIn} className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Payment History</h1>
          <p className="text-muted-foreground">
            View and manage your payment history, invoices, and billing information
          </p>
        </motion.div>

        <motion.div variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Total Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold"
              >
                {formatCurrency(totalPaid)}
              </motion.div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Pending Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl font-bold"
              >
                {formatCurrency(totalPending)}
              </motion.div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Insurance Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold"
              >
                {formatCurrency(insuranceCovered)}
              </motion.div>
              <p className="text-sm text-muted-foreground">
                Out of pocket: {formatCurrency(patientResponsibility)}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)} className="flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {years.map((year, index) => (
                <motion.button
                  key={year}
                  variants={fadeIn}
                  custom={index * 0.1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    selectedYear === year
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {year === 'all' ? 'All Years' : year}
                </motion.button>
              ))}
            </div>
            
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  variants={fadeIn}
                  custom={index * 0.1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </motion.button>
              ))}
            </div>
          </div>

          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="all">All Payments</TabsTrigger>
              <TabsTrigger value="pending">Pending Payments</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {allPayments.length > 0 ? (
                  allPayments.map((payment, index) => (
                    <motion.div
                      key={payment.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="text-lg font-medium">{payment.description}</h3>
                                {getStatusBadge(payment.status)}
                              </div>
                              
                              <p className="text-muted-foreground mt-1">
                                {payment.provider} • {formatDate(payment.date)}
                              </p>
                              
                              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Invoice:</span> {payment.invoiceNumber}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Method:</span> {payment.paymentMethod}
                                </div>
                                {payment.insuranceCovered && (
                                  <div>
                                    <span className="text-muted-foreground">Insurance:</span> {formatCurrency(payment.insuranceCovered)}
                                  </div>
                                )}
                                {payment.patientResponsibility && (
                                  <div>
                                    <span className="text-muted-foreground">Your Cost:</span> {formatCurrency(payment.patientResponsibility)}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-end space-y-2">
                              <div className="text-xl font-bold">
                                {formatCurrency(payment.amount)}
                              </div>
                              
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">View Details</Button>
                                {payment.status === 'pending' || payment.status === 'overdue' ? (
                                  <Button size="sm">Pay Now</Button>
                                ) : (
                                  <Button variant="outline" size="sm">Download Receipt</Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    variants={fadeIn}
                    className="text-center p-12 bg-muted/30 rounded-lg"
                  >
                    <p>No payment records match your selected filters.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="pending" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {pendingPayments.length > 0 ? (
                  pendingPayments.map((payment, index) => (
                    <motion.div
                      key={payment.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card className={payment.status === 'overdue' ? 'border-red-300' : ''}>
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="text-lg font-medium">{payment.description}</h3>
                                {getStatusBadge(payment.status)}
                              </div>
                              
                              <p className="text-muted-foreground mt-1">
                                {payment.provider} • {formatDate(payment.date)}
                              </p>
                              
                              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Invoice:</span> {payment.invoiceNumber}
                                </div>
                                {payment.insuranceCovered && (
                                  <div>
                                    <span className="text-muted-foreground">Insurance:</span> {formatCurrency(payment.insuranceCovered)}
                                  </div>
                                )}
                                {payment.patientResponsibility && (
                                  <div>
                                    <span className="text-muted-foreground">Your Cost:</span> {formatCurrency(payment.patientResponsibility)}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-end space-y-2">
                              <div className="text-xl font-bold">
                                {formatCurrency(payment.amount)}
                              </div>
                              
                              <Button size="sm">Pay Now</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    variants={fadeIn}
                    className="text-center p-12 bg-muted/30 rounded-lg"
                  >
                    <p>No pending payments match your selected filters.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.2)} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Spending by Category</CardTitle>
              <CardDescription>
                Breakdown of your healthcare spending
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(categoryTotals).map(([category, total], index) => (
                  <div key={category} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{category}</span>
                      <span>{formatCurrency(total)}</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(total / totalPaid) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                        className={`h-full ${
                          index % 4 === 0 ? 'bg-blue-500' :
                          index % 4 === 1 ? 'bg-green-500' :
                          index % 4 === 2 ? 'bg-yellow-500' :
                          'bg-purple-500'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>
                Manage your payment methods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <motion.svg 
                        variants={pulseAnimation}
                        className="text-blue-500"
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                        <line x1="1" y1="10" x2="23" y2="10" />
                      </motion.svg>
                      <div>
                        <h3 className="font-medium">Visa ending in 4242</h3>
                        <p className="text-sm text-muted-foreground">Expires 05/26</p>
                      </div>
                    </div>
                    <Badge>Default</Badge>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <motion.svg 
                        variants={pulseAnimation}
                        className="text-green-500"
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                        <line x1="1" y1="10" x2="23" y2="10" />
                      </motion.svg>
                      <div>
                        <h3 className="font-medium">FSA Card ending in 7890</h3>
                        <p className="text-sm text-muted-foreground">Expires 12/25</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">Set Default</Button>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  <motion.svg 
                    className="mr-2"
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </motion.svg>
                  Add Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={fadeIn} className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Plans</CardTitle>
              <CardDescription>
                Manage your active payment plans
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <h3 className="font-medium">Hospital Stay - Memorial General</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(250)} monthly • 4 of 12 payments completed
                      </p>
                      
                      <div className="mt-3 w-full md:w-64 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(4 / 12) * 100}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-primary"
                        />
                      </div>
                      
                      <p className="text-sm mt-2">
                        <span className="text-muted-foreground">Total:</span> {formatCurrency(3000)}
                        <span className="text-muted-foreground ml-4">Remaining:</span> {formatCurrency(2000)}
                      </p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button size="sm">Make Payment</Button>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <Button variant="outline">
                    <motion.svg 
                      className="mr-2"
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </motion.svg>
                    Request New Payment Plan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default PaymentHistoryContent;
