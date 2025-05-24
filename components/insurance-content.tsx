import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer } from '@/utils/animation-utils';
import InsuranceVerification from "./insurance-verification"
// Import existing insurance verification component

type InsurancePlan = {
  id: string;
  name: string;
  provider: string;
  type: string;
  memberId: string;
  groupNumber: string;
  effectiveDate: string;
  status: 'active' | 'inactive' | 'pending';
  coverageDetails: {
    deductible: {
      individual: number;
      family: number;
      remaining: number;
    };
    outOfPocketMax: {
      individual: number;
      family: number;
      remaining: number;
    };
    coInsurance: number;
  };
};

type Claim = {
  id: string;
  serviceDate: string;
  provider: string;
  description: string;
  chargedAmount: number;
  allowedAmount: number;
  paidAmount: number;
  patientResponsibility: number;
  status: 'paid' | 'pending' | 'denied' | 'in-process';
  claimNumber: string;
};

const InsuranceContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  
  // Sample insurance plan data
  const insurancePlan: InsurancePlan = {
    id: '1',
    name: 'Premium PPO Plan',
    provider: 'Blue Cross Blue Shield',
    type: 'PPO',
    memberId: 'XYZ123456789',
    groupNumber: 'G9876543',
    effectiveDate: '2025-01-01',
    status: 'active',
    coverageDetails: {
      deductible: {
        individual: 1500,
        family: 3000,
        remaining: 750
      },
      outOfPocketMax: {
        individual: 5000,
        family: 10000,
        remaining: 3500
      },
      coInsurance: 20
    }
  };
  
  // Sample claims data
  const claims: Claim[] = [
    {
      id: '1',
      serviceDate: '2025-05-15',
      provider: 'Dr. Emily Chen',
      description: 'Office Visit - Established Patient',
      chargedAmount: 150,
      allowedAmount: 120,
      paidAmount: 96,
      patientResponsibility: 24,
      status: 'paid',
      claimNumber: 'CLM12345678'
    },
    {
      id: '2',
      serviceDate: '2025-04-28',
      provider: 'Memorial General Hospital',
      description: 'MRI - Right Knee',
      chargedAmount: 1200,
      allowedAmount: 800,
      paidAmount: 640,
      patientResponsibility: 160,
      status: 'paid',
      claimNumber: 'CLM23456789'
    },
    {
      id: '3',
      serviceDate: '2025-05-10',
      provider: 'Cityview Laboratory',
      description: 'Blood Work - Comprehensive Panel',
      chargedAmount: 350,
      allowedAmount: 275,
      paidAmount: 0,
      patientResponsibility: 275,
      status: 'pending',
      claimNumber: 'CLM34567890'
    },
    {
      id: '4',
      serviceDate: '2025-03-15',
      provider: 'Dr. James Wilson',
      description: 'Physical Therapy Session',
      chargedAmount: 120,
      allowedAmount: 90,
      paidAmount: 72,
      patientResponsibility: 18,
      status: 'paid',
      claimNumber: 'CLM45678901'
    }
  ];
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500">Active</Badge>;
      case 'inactive':
        return <Badge variant="destructive">Inactive</Badge>;
      case 'pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'paid':
        return <Badge className="bg-green-500">Paid</Badge>;
      case 'denied':
        return <Badge variant="destructive">Denied</Badge>;
      case 'in-process':
        return <Badge variant="secondary">In Process</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const calculateProgress = (used: number, total: number) => {
    return Math.min(100, Math.max(0, ((total - used) / total) * 100));
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6">
        <motion.div variants={fadeIn} className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Insurance</h1>
          <p className="text-muted-foreground">
            Manage your health insurance information, verify coverage, and track claims
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="coverage">Coverage</TabsTrigger>
              <TabsTrigger value="claims">Claims</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <motion.div
                  variants={slideIn('right', 0.1)}
                  className="relative"
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Insurance Plan</CardTitle>
                      <CardDescription>Your current health insurance plan details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-bold">{insurancePlan.name}</h3>
                          <p className="text-muted-foreground">{insurancePlan.provider}</p>
                        </div>
                        {getStatusBadge(insurancePlan.status)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                          <p className="text-sm text-muted-foreground">Member ID</p>
                          <p className="font-medium">{insurancePlan.memberId}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Group Number</p>
                          <p className="font-medium">{insurancePlan.groupNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Plan Type</p>
                          <p className="font-medium">{insurancePlan.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Effective Date</p>
                          <p className="font-medium">{formatDate(insurancePlan.effectiveDate)}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">View ID Card</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
                
                <motion.div
                  variants={slideIn('right', 0.2)}
                  className="relative"
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Deductible Progress</CardTitle>
                      <CardDescription>Your current deductible status</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">Individual Deductible</span>
                          <span className="text-sm font-medium">
                            {formatCurrency(insurancePlan.coverageDetails.deductible.individual - insurancePlan.coverageDetails.deductible.remaining)} / {formatCurrency(insurancePlan.coverageDetails.deductible.individual)}
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${calculateProgress(insurancePlan.coverageDetails.deductible.remaining, insurancePlan.coverageDetails.deductible.individual)}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-primary"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatCurrency(insurancePlan.coverageDetails.deductible.remaining)} remaining
                        </p>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">Out-of-Pocket Maximum</span>
                          <span className="text-sm font-medium">
                            {formatCurrency(insurancePlan.coverageDetails.outOfPocketMax.individual - insurancePlan.coverageDetails.outOfPocketMax.remaining)} / {formatCurrency(insurancePlan.coverageDetails.outOfPocketMax.individual)}
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${calculateProgress(insurancePlan.coverageDetails.outOfPocketMax.remaining, insurancePlan.coverageDetails.outOfPocketMax.individual)}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-primary"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatCurrency(insurancePlan.coverageDetails.outOfPocketMax.remaining)} remaining
                        </p>
                      </div>
                      
                      <div className="pt-4 border-t">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Co-Insurance</span>
                          <span className="font-medium">{insurancePlan.coverageDetails.coInsurance}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          After deductible, you pay {insurancePlan.coverageDetails.coInsurance}% of covered services
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">View Benefits</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              </motion.div>
              
              <motion.div
                variants={fadeIn}
                className="mt-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Claims</CardTitle>
                    <CardDescription>Your most recent insurance claims</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Provider</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {claims.slice(0, 3).map((claim) => (
                          <TableRow key={claim.id}>
                            <TableCell>{formatDate(claim.serviceDate)}</TableCell>
                            <TableCell>{claim.provider}</TableCell>
                            <TableCell>{claim.description}</TableCell>
                            <TableCell>{formatCurrency(claim.chargedAmount)}</TableCell>
                            <TableCell>{getStatusBadge(claim.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => setActiveTab('claims')}>
                      View All Claims
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="coverage" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <motion.div variants={fadeIn}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Coverage Details</CardTitle>
                      <CardDescription>Information about your plan's coverage</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-medium mb-4">Medical Services</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <motion.div 
                              variants={rotate3d}
                              whileHover="hover"
                              className="p-4 border rounded-lg"
                            >
                              <h4 className="font-medium">Primary Care</h4>
                              <div className="mt-2 space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Office Visit</span>
                                  <span className="font-medium">$25 Copay</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Preventive Care</span>
                                  <span className="font-medium">100% Covered</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Specialist Visit</span>
                                  <span className="font-medium">$50 Copay</span>
                                </div>
                              </div>
                            </motion.div>
                            
                            <motion.div 
                              variants={rotate3d}
                              whileHover="hover"
                              className="p-4 border rounded-lg"
                            >
                              <h4 className="font-medium">Hospital Services</h4>
                              <div className="mt-2 space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Inpatient</span>
                                  <span className="font-medium">20% After Deductible</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Outpatient</span>
                                  <span className="font-medium">20% After Deductible</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Emergency Room</span>
                                  <span className="font-medium">$250 Copay</span>
                                </div>
                              </div>
                            </motion.div>
                            
                            <motion.div 
                              variants={rotate3d}
                              whileHover="hover"
                              className="p-4 border rounded-lg"
                            >
                              <h4 className="font-medium">Prescriptions</h4>
                              <div className="mt-2 space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Generic</span>
                                  <span className="font-medium">$10 Copay</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Preferred Brand</span>
                                  <span className="font-medium">$35 Copay</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Non-Preferred Brand</span>
                                  <span className="font-medium">$60 Copay</span>
                                </div>
                              </div>
                            </motion.div>
                            
                            <motion.div 
                              variants={rotate3d}
                              whileHover="hover"
                              className="p-4 border rounded-lg"
                            >
                              <h4 className="font-medium">Mental Health</h4>
                              <div className="mt-2 space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Office Visit</span>
                                  <span className="font-medium">$25 Copay</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Inpatient</span>
                                  <span className="font-medium">20% After Deductible</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Outpatient</span>
                                  <span className="font-medium">20% After Deductible</span>
                                </div>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                        
                        <div className="pt-4 border-t">
                          <h3 className="text-lg font-medium mb-4">Additional Benefits</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-3 border rounded-lg">
                              <h4 className="font-medium">Vision</h4>
                              <p className="text-sm text-muted-foreground mt-1">
                                Annual eye exam: $25 copay<br />
                                Frames/Lenses: $150 allowance
                              </p>
                            </div>
                            
                            <div className="p-3 border rounded-lg">
                              <h4 className="font-medium">Dental</h4>
                              <p className="text-sm text-muted-foreground mt-1">
                                Preventive: 100% covered<br />
                                Basic: 80% covered<br />
                                Major: 50% covered
                              </p>
                            </div>
                            
                            <div className="p-3 border rounded-lg">
                              <h4 className="font-medium">Wellness</h4>
                              <p className="text-sm text-muted-foreground mt-1">
                                Gym membership discount<br />
                                Wellness program: $200 annual reward
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline">Download Summary of Benefits</Button>
                      <Button>Find a Provider</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="claims" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <motion.div variants={fadeIn}>
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>Claims History</CardTitle>
                          <CardDescription>Track your insurance claims</CardDescription>
                        </div>
                        <Button>Submit New Claim</Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Provider</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Charged</TableHead>
                            <TableHead>Allowed</TableHead>
                            <TableHead>Patient Resp.</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {claims.map((claim) => (
                            <TableRow key={claim.id}>
                              <TableCell>{formatDate(claim.serviceDate)}</TableCell>
                              <TableCell>{claim.provider}</TableCell>
                              <TableCell>{claim.description}</TableCell>
                              <TableCell>{formatCurrency(claim.chargedAmount)}</TableCell>
                              <TableCell>{formatCurrency(claim.allowedAmount)}</TableCell>
                              <TableCell>{formatCurrency(claim.patientResponsibility)}</TableCell>
                              <TableCell>{getStatusBadge(claim.status)}</TableCell>
                              <TableCell>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => setSelectedClaim(claim)}
                                >
                                  Details
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <div className="text-sm text-muted-foreground">
                        Showing {claims.length} claims from the past 90 days
                      </div>
                      <Button variant="outline">Export Claims</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
                
                {selectedClaim && (
                  <motion.div
                    variants={slideIn('up')}
                    initial="hidden"
                    animate="visible"
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle>Claim Details</CardTitle>
                        <CardDescription>
                          Claim #{selectedClaim.claimNumber} • {formatDate(selectedClaim.serviceDate)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h3 className="text-sm font-medium text-muted-foreground">Provider</h3>
                              <p className="font-medium">{selectedClaim.provider}</p>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium text-muted-foreground">Service</h3>
                              <p className="font-medium">{selectedClaim.description}</p>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                              <div>{getStatusBadge(selectedClaim.status)}</div>
                            </div>
                            <div>
                              <h3 className="text-sm font-medium text-muted-foreground">Claim Number</h3>
                              <p className="font-medium">{selectedClaim.claimNumber}</p>
                            </div>
                          </div>
                          
                          <div className="pt-4 border-t">
                            <h3 className="font-medium mb-2">Claim Breakdown</h3>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span>Amount Charged</span>
                                <span className="font-medium">{formatCurrency(selectedClaim.chargedAmount)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Allowed Amount</span>
                                <span className="font-medium">{formatCurrency(selectedClaim.allowedAmount)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Plan Paid</span>
                                <span className="font-medium">{formatCurrency(selectedClaim.paidAmount)}</span>
                              </div>
                              <div className="flex justify-between font-medium">
                                <span>Your Responsibility</span>
                                <span>{formatCurrency(selectedClaim.patientResponsibility)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline" onClick={() => setSelectedClaim(null)}>Close</Button>
                        <div className="flex space-x-2">
                          <Button variant="outline">Print</Button>
                          <Button variant="outline">Download EOB</Button>
                        </div>
                      </CardFooter>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="verification" className="mt-4">
              <InsuranceVerification />
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default InsuranceContent;
