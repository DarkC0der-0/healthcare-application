import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { fadeIn, slideIn, rotate3d, drawPath, scaleIn, staggerContainer } from '@/utils/animation-utils';

type InsuranceInfo = {
  id: string;
  provider: string;
  planName: string;
  memberId: string;
  groupNumber: string;
  coverageType: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'inactive' | 'pending';
  primaryHolder: string;
  relationship: string;
  contactNumber: string;
  verificationDate?: string;
  verificationStatus?: 'verified' | 'unverified' | 'in-progress';
  coverageDetails?: {
    deductible: string;
    outOfPocketMax: string;
    coinsurance: string;
    copay: {
      primaryCare: string;
      specialist: string;
      emergency: string;
      urgentCare: string;
    };
    coveragePercent: number;
  };
};

type ServiceCoverage = {
  serviceName: string;
  covered: boolean;
  inNetwork: boolean;
  outOfNetwork: boolean;
  preAuthRequired: boolean;
  notes?: string;
};

const InsuranceVerification: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('details');
  const [verificationInProgress, setVerificationInProgress] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  
  // Sample insurance data
  const [insurance, setInsurance] = useState<InsuranceInfo>({
    id: '1',
    provider: 'Blue Cross Blue Shield',
    planName: 'PPO Premium',
    memberId: 'XYZ123456789',
    groupNumber: 'G9876543',
    coverageType: 'Family',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    status: 'active',
    primaryHolder: 'John Doe',
    relationship: 'Self',
    contactNumber: '1-800-123-4567',
    verificationDate: '2025-05-15',
    verificationStatus: 'verified',
    coverageDetails: {
      deductible: '$1,500',
      outOfPocketMax: '$5,000',
      coinsurance: '20%',
      copay: {
        primaryCare: '$25',
        specialist: '$50',
        emergency: '$250',
        urgentCare: '$75'
      },
      coveragePercent: 80
    }
  });

  // Sample service coverage data
  const [serviceCoverage, setServiceCoverage] = useState<ServiceCoverage[]>([
    {
      serviceName: 'Primary Care Visit',
      covered: true,
      inNetwork: true,
      outOfNetwork: true,
      preAuthRequired: false,
      notes: 'Covered at 100% after copay'
    },
    {
      serviceName: 'Specialist Visit',
      covered: true,
      inNetwork: true,
      outOfNetwork: true,
      preAuthRequired: false,
      notes: 'Covered at 80% after copay'
    },
    {
      serviceName: 'Preventive Care',
      covered: true,
      inNetwork: true,
      outOfNetwork: false,
      preAuthRequired: false,
      notes: 'Covered at 100%, no copay required'
    },
    {
      serviceName: 'Hospital Stay',
      covered: true,
      inNetwork: true,
      outOfNetwork: true,
      preAuthRequired: true,
      notes: 'Requires pre-authorization, $250/day copay'
    },
    {
      serviceName: 'Surgery',
      covered: true,
      inNetwork: true,
      outOfNetwork: true,
      preAuthRequired: true,
      notes: 'Requires pre-authorization'
    },
    {
      serviceName: 'Mental Health',
      covered: true,
      inNetwork: true,
      outOfNetwork: false,
      preAuthRequired: false,
      notes: 'Covered same as medical'
    },
    {
      serviceName: 'Physical Therapy',
      covered: true,
      inNetwork: true,
      outOfNetwork: false,
      preAuthRequired: true,
      notes: 'Limited to 30 visits per year'
    },
    {
      serviceName: 'Durable Medical Equipment',
      covered: true,
      inNetwork: true,
      outOfNetwork: false,
      preAuthRequired: true,
      notes: '20% coinsurance applies'
    }
  ]);

  const handleVerifyInsurance = () => {
    setVerificationInProgress(true);
    
    // Simulate verification process
    setTimeout(() => {
      setVerificationInProgress(false);
      setInsurance(prev => ({
        ...prev,
        verificationDate: new Date().toISOString().split('T')[0],
        verificationStatus: 'verified'
      }));
    }, 3000);
  };

  const getStatusBadge = (status: 'active' | 'inactive' | 'pending') => {
    const statusMap = {
      active: { variant: 'default', label: 'Active' },
      inactive: { variant: 'destructive', label: 'Inactive' },
      pending: { variant: 'outline', label: 'Pending' }
    };
    
    return (
      <Badge variant={statusMap[status].variant as any}>
        {statusMap[status].label}
      </Badge>
    );
  };

  const getVerificationBadge = (status?: 'verified' | 'unverified' | 'in-progress') => {
    if (!status) return null;
    
    const statusMap = {
      verified: { variant: 'default', label: 'Verified', icon: 'check' },
      unverified: { variant: 'destructive', label: 'Unverified', icon: 'x' },
      'in-progress': { variant: 'outline', label: 'In Progress', icon: 'clock' }
    };
    
    return (
      <Badge variant={statusMap[status].variant as any} className="flex items-center gap-1">
        {statusMap[status].icon === 'check' && (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </motion.svg>
        )}
        {statusMap[status].icon === 'x' && (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </motion.svg>
        )}
        {statusMap[status].icon === 'clock' && (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </motion.svg>
        )}
        {statusMap[status].label}
      </Badge>
    );
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-4">
        <motion.div variants={fadeIn} className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Insurance Verification</h2>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowAddForm(true)}>Add Insurance</Button>
            <Button onClick={handleVerifyInsurance} disabled={verificationInProgress}>
              {verificationInProgress ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                </motion.div>
              ) : null}
              Verify Coverage
            </Button>
          </div>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Card className="overflow-hidden">
            <CardHeader className="bg-muted/30">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{insurance.provider}</CardTitle>
                  <CardDescription>{insurance.planName}</CardDescription>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getStatusBadge(insurance.status)}
                  {getVerificationBadge(insurance.verificationStatus)}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-0">
              <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="details">Plan Details</TabsTrigger>
                  <TabsTrigger value="coverage">Coverage</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="p-6">
                  <motion.div
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <motion.div variants={fadeIn} className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Member ID</h3>
                        <p className="text-base font-medium">{insurance.memberId}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Group Number</h3>
                        <p className="text-base font-medium">{insurance.groupNumber}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Coverage Type</h3>
                        <p className="text-base font-medium">{insurance.coverageType}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Primary Holder</h3>
                        <p className="text-base font-medium">{insurance.primaryHolder}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Relationship</h3>
                        <p className="text-base font-medium">{insurance.relationship}</p>
                      </div>
                    </motion.div>
                    
                    <motion.div variants={fadeIn} className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Coverage Period</h3>
                        <p className="text-base font-medium">{insurance.startDate} to {insurance.endDate}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Contact Number</h3>
                        <p className="text-base font-medium">{insurance.contactNumber}</p>
                      </div>
                      {insurance.verificationDate && (
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Last Verified</h3>
                          <p className="text-base font-medium">{insurance.verificationDate}</p>
                        </div>
                      )}
                      
                      <motion.div
                        variants={scaleIn}
                        className="mt-6"
                      >
                        <div className="p-4 bg-muted rounded-lg flex items-center gap-3">
                          <motion.div
                            animate={{ 
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, 0, -5, 0]
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              repeatType: "reverse"
                            }}
                            className="text-primary"
                          >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
                              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                            </svg>
                          </motion.div>
                          <div>
                            <h4 className="font-medium">Need help?</h4>
                            <p className="text-sm text-muted-foreground">Contact your insurance provider for questions</p>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="coverage" className="p-6">
                  {insurance.coverageDetails ? (
                    <motion.div
                      variants={staggerContainer}
                      className="space-y-6"
                    >
                      <motion.div 
                        variants={slideIn('right')}
                        className="flex flex-wrap gap-4"
                      >
                        <motion.div 
                          variants={rotate3d}
                          whileHover="hover"
                          className="flex-1 min-w-[200px] p-4 bg-muted/30 rounded-lg"
                        >
                          <h3 className="text-sm font-medium text-muted-foreground">Annual Deductible</h3>
                          <p className="text-2xl font-bold">{insurance.coverageDetails.deductible}</p>
                        </motion.div>
                        
                        <motion.div 
                          variants={rotate3d}
                          whileHover="hover"
                          className="flex-1 min-w-[200px] p-4 bg-muted/30 rounded-lg"
                        >
                          <h3 className="text-sm font-medium text-muted-foreground">Out of Pocket Max</h3>
                          <p className="text-2xl font-bold">{insurance.coverageDetails.outOfPocketMax}</p>
                        </motion.div>
                        
                        <motion.div 
                          variants={rotate3d}
                          whileHover="hover"
                          className="flex-1 min-w-[200px] p-4 bg-muted/30 rounded-lg"
                        >
                          <h3 className="text-sm font-medium text-muted-foreground">Coinsurance</h3>
                          <p className="text-2xl font-bold">{insurance.coverageDetails.coinsurance}</p>
                        </motion.div>
                      </motion.div>
                      
                      <motion.div variants={fadeIn}>
                        <h3 className="text-lg font-medium mb-3">Copays</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <motion.div 
                            variants={slideIn('up', 0.1)}
                            className="p-3 border rounded-md"
                          >
                            <h4 className="text-sm text-muted-foreground">Primary Care</h4>
                            <p className="text-xl font-bold">{insurance.coverageDetails.copay.primaryCare}</p>
                          </motion.div>
                          
                          <motion.div 
                            variants={slideIn('up', 0.2)}
                            className="p-3 border rounded-md"
                          >
                            <h4 className="text-sm text-muted-foreground">Specialist</h4>
                            <p className="text-xl font-bold">{insurance.coverageDetails.copay.specialist}</p>
                          </motion.div>
                          
                          <motion.div 
                            variants={slideIn('up', 0.3)}
                            className="p-3 border rounded-md"
                          >
                            <h4 className="text-sm text-muted-foreground">Emergency</h4>
                            <p className="text-xl font-bold">{insurance.coverageDetails.copay.emergency}</p>
                          </motion.div>
                          
                          <motion.div 
                            variants={slideIn('up', 0.4)}
                            className="p-3 border rounded-md"
                          >
                            <h4 className="text-sm text-muted-foreground">Urgent Care</h4>
                            <p className="text-xl font-bold">{insurance.coverageDetails.copay.urgentCare}</p>
                          </motion.div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        variants={scaleIn}
                        className="mt-6"
                      >
                        <div className="relative pt-6">
                          <h3 className="text-lg font-medium mb-2">Coverage Percentage</h3>
                          <div className="h-8 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${insurance.coverageDetails.coveragePercent}%` }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className="h-full bg-primary flex items-center justify-end"
                            >
                              <span className="px-3 text-primary-foreground font-medium">
                                {insurance.coverageDetails.coveragePercent}%
                              </span>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      variants={fadeIn}
                      className="p-8 text-center"
                    >
                      <p>No coverage details available. Please verify your insurance.</p>
                      <Button onClick={handleVerifyInsurance} className="mt-4">
                        Verify Now
                      </Button>
                    </motion.div>
                  )}
                </TabsContent>

                <TabsContent value="services" className="p-6">
                  <motion.div
                    variants={staggerContainer}
                    className="space-y-4"
                  >
                    <motion.div variants={fadeIn} className="mb-4">
                      <h3 className="text-lg font-medium">Covered Services</h3>
                      <p className="text-sm text-muted-foreground">Check what services are covered by your insurance</p>
                    </motion.div>
                    
                    <motion.div 
                      variants={staggerContainer}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      {serviceCoverage.map((service, index) => (
                        <motion.div
                          key={service.serviceName}
                          variants={slideIn('up', index * 0.05)}
                          whileHover={{ scale: 1.02 }}
                          className={`p-4 border rounded-lg cursor-pointer ${
                            selectedService === service.serviceName ? 'border-primary' : ''
                          }`}
                          onClick={() => setSelectedService(
                            selectedService === service.serviceName ? null : service.serviceName
                          )}
                        >
                          <div className="flex justify-between items-start">
                            <h4 className="font-medium">{service.serviceName}</h4>
                            <Badge variant={service.covered ? "default" : "destructive"}>
                              {service.covered ? "Covered" : "Not Covered"}
                            </Badge>
                          </div>
                          
                          <AnimatePresence>
                            {selectedService === service.serviceName && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="mt-4 overflow-hidden"
                              >
                                <Separator className="my-2" />
                                <div className="grid grid-cols-2 gap-2 text-sm mt-2">
                                  <div>
                                    <span className="text-muted-foreground">In-Network:</span>{' '}
                                    {service.inNetwork ? (
                                      <span className="text-green-500">Yes</span>
                                    ) : (
                                      <span className="text-red-500">No</span>
                                    )}
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Out-of-Network:</span>{' '}
                                    {service.outOfNetwork ? (
                                      <span className="text-green-500">Yes</span>
                                    ) : (
                                      <span className="text-red-500">No</span>
                                    )}
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Pre-Auth Required:</span>{' '}
                                    {service.preAuthRequired ? (
                                      <span className="text-amber-500">Yes</span>
                                    ) : (
                                      <span className="text-green-500">No</span>
                                    )}
                                  </div>
                                </div>
                                {service.notes && (
                                  <div className="mt-2 text-sm">
                                    <span className="text-muted-foreground">Notes:</span> {service.notes}
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </motion.div>
                    
                    <motion.div 
                      variants={scaleIn}
                      className="mt-6"
                    >
                      <Alert>
                        <motion.svg 
                          variants={drawPath}
                          initial="hidden"
                          animate="visible"
                          className="h-4 w-4"
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                          <line x1="12" y1="9" x2="12" y2="13" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </motion.svg>
                        <AlertTitle>Important Notice</AlertTitle>
                        <AlertDescription>
                          Coverage information is subject to change. Always verify with your insurance provider before receiving services.
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  </motion.div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default InsuranceVerification;
