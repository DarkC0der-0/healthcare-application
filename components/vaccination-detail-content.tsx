import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

interface VaccinationDetailContentProps {
  id: string;
}

const VaccinationDetailContent: React.FC<VaccinationDetailContentProps> = ({ id }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('details');
  
  // Simulated vaccination data
  const vaccination = {
    id: id,
    name: 'COVID-19 (Pfizer)',
    date: '2025-01-15',
    provider: 'Dr. Emily Chen',
    location: 'Memorial General Hospital',
    lotNumber: 'EL0725',
    expirationDate: '2025-07-15',
    status: 'completed',
    doseNumber: 2,
    totalDoses: 2,
    notes: 'Booster shot. No adverse reactions.',
    sideEffects: ['Mild soreness at injection site', 'Slight fatigue for 24 hours'],
    manufacturer: 'Pfizer-BioNTech',
    administeredBy: 'Sarah Johnson, RN',
    certificateId: 'VACC-2025-0115-PFZ',
    nextDueDate: null,
    hasDigitalCertificate: true
  };
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500">Completed</Badge>;
      case 'scheduled':
        return <Badge variant="outline">Scheduled</Badge>;
      case 'due':
        return <Badge variant="secondary">Due</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6 max-w-4xl mx-auto">
        <motion.div variants={fadeIn} className="flex justify-between items-center">
          <div className="flex flex-col space-y-1">
            <h1 className="text-3xl font-bold">{vaccination.name}</h1>
            <p className="text-muted-foreground">
              Vaccination Record ID: {vaccination.id}
            </p>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline"
              onClick={() => router.push('/vaccination-records')}
            >
              Back to Records
            </Button>
            <Button 
              variant="outline"
              onClick={() => router.push(`/vaccination-records/${id}/edit`)}
            >
              Edit Record
            </Button>
          </div>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Vaccination Details</TabsTrigger>
              <TabsTrigger value="certificate">Certificate</TabsTrigger>
              <TabsTrigger value="history">Vaccination History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="mt-4">
              <motion.div
                variants={fadeIn}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>Vaccination Information</CardTitle>
                      {getStatusBadge(vaccination.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Vaccine</h3>
                          <p className="text-base">{vaccination.name}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Date Administered</h3>
                          <p className="text-base">{formatDate(vaccination.date)}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Dose</h3>
                          <p className="text-base">
                            {vaccination.doseNumber} of {vaccination.totalDoses}
                            {vaccination.doseNumber === vaccination.totalDoses && 
                              <Badge variant="outline" className="ml-2">Series Complete</Badge>
                            }
                          </p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Manufacturer</h3>
                          <p className="text-base">{vaccination.manufacturer}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Lot Number</h3>
                          <p className="text-base">{vaccination.lotNumber}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Healthcare Provider</h3>
                          <p className="text-base">{vaccination.provider}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
                          <p className="text-base">{vaccination.location}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Administered By</h3>
                          <p className="text-base">{vaccination.administeredBy}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Expiration Date</h3>
                          <p className="text-base">{formatDate(vaccination.expirationDate)}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Next Due Date</h3>
                          <p className="text-base">
                            {vaccination.nextDueDate ? formatDate(vaccination.nextDueDate) : 'Not applicable'}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {vaccination.notes && (
                      <div className="mt-6 pt-6 border-t">
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Notes</h3>
                        <p className="text-base">{vaccination.notes}</p>
                      </div>
                    )}
                    
                    {vaccination.sideEffects && vaccination.sideEffects.length > 0 && (
                      <div className="mt-6 pt-6 border-t">
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Reported Side Effects</h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {vaccination.sideEffects.map((effect, index) => (
                            <li key={index} className="text-base">{effect}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Print Record</Button>
                    <Button variant="outline">Share Record</Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Vaccine Information</CardTitle>
                    <CardDescription>
                      General information about this vaccine
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">About {vaccination.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        The Pfizer-BioNTech COVID-19 vaccine is an mRNA vaccine that requires 2 shots, 21 days apart. 
                        Clinical trials showed that the vaccine was 95% effective at preventing laboratory-confirmed 
                        COVID-19 illness in people without evidence of previous infection.
                      </p>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Common Side Effects</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500"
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
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </motion.svg>
                          <span className="text-sm">Pain at injection site</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500"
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
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </motion.svg>
                          <span className="text-sm">Fatigue</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500"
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
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </motion.svg>
                          <span className="text-sm">Headache</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500"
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
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                          </motion.svg>
                          <span className="text-sm">Muscle pain</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Resources</h3>
                      <div className="space-y-2">
                        <Button variant="link" className="h-auto p-0 text-sm">CDC Vaccine Information Statement</Button>
                        <Button variant="link" className="h-auto p-0 text-sm">Manufacturer Website</Button>
                        <Button variant="link" className="h-auto p-0 text-sm">Report Side Effects</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="certificate" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Vaccination Certificate</CardTitle>
                    <CardDescription>
                      Official proof of vaccination
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <motion.div
                      variants={rotate3d}
                      whileHover="hover"
                      className="border p-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h2 className="text-xl font-bold">COVID-19 Vaccination Record</h2>
                          <p className="text-sm text-muted-foreground">Certificate ID: {vaccination.certificateId}</p>
                        </div>
                        <div className="bg-white p-2 rounded">
                          <div className="w-24 h-24 bg-gray-200"></div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Patient Name</p>
                          <p className="font-medium">John Doe</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Date of Birth</p>
                          <p className="font-medium">Jan 15, 1980</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Vaccine</p>
                          <p className="font-medium">{vaccination.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Date Administered</p>
                          <p className="font-medium">{formatDate(vaccination.date)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Manufacturer</p>
                          <p className="font-medium">{vaccination.manufacturer}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Lot Number</p>
                          <p className="font-medium">{vaccination.lotNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Healthcare Provider</p>
                          <p className="font-medium">{vaccination.provider}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Location</p>
                          <p className="font-medium">{vaccination.location}</p>
                        </div>
                      </div>
                      
                      <div className="mt-6 pt-6 border-t flex justify-between items-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Verified Digital Certificate</p>
                          <p className="font-medium text-green-600">Valid</p>
                        </div>
                        <div className="bg-white p-2 rounded">
                          <div className="w-24 h-24 bg-gray-200"></div>
                        </div>
                      </div>
                    </motion.div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Download PDF</Button>
                    <Button variant="outline">Print Certificate</Button>
                    <Button>Share Certificate</Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Travel Information</CardTitle>
                    <CardDescription>
                      Vaccination requirements for international travel
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-2">International Certificate of Vaccination (Yellow Card)</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Some countries require an International Certificate of Vaccination or Prophylaxis (ICVP), 
                          also known as a Yellow Card. This vaccination record may need to be added to your Yellow Card.
                        </p>
                        <Button variant="outline">Request Yellow Card Update</Button>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-2">Digital Vaccine Passport</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Many countries now accept digital proof of vaccination. Your COVID-19 vaccination 
                          has been added to your digital vaccine passport.
                        </p>
                        <Button>View Digital Passport</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="history" className="mt-4">
              <motion.div
                variants={fadeIn}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Vaccination Timeline</CardTitle>
                    <CardDescription>
                      Your complete vaccination history for {vaccination.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted" />
                      
                      <div className="relative pl-10 pb-8">
                        <motion.div
                          variants={pulseAnimation}
                          className="absolute left-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
                        >
                          <motion.svg 
                            variants={drawPath}
                            className="text-primary"
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                          </motion.svg>
                        </motion.div>
                        
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center">
                            <h3 className="text-base font-medium">Dose 2 (Final)</h3>
                            <Badge variant="outline" className="ml-2">
                              Series Complete
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            January 15, 2025
                          </p>
                          <p className="text-sm">
                            {vaccination.provider} • {vaccination.location}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Lot #: {vaccination.lotNumber}
                          </p>
                          {vaccination.notes && (
                            <p className="text-sm mt-1">
                              {vaccination.notes}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="relative pl-10 pb-8">
                        <motion.div
                          variants={pulseAnimation}
                          className="absolute left-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                        >
                          <motion.svg 
                            variants={drawPath}
                            className="text-muted-foreground"
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                          </motion.svg>
                        </motion.div>
                        
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center">
                            <h3 className="text-base font-medium">Dose 1</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            December 25, 2024
                          </p>
                          <p className="text-sm">
                            {vaccination.provider} • {vaccination.location}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Lot #: EL0624
                          </p>
                          <p className="text-sm mt-1">
                            No adverse reactions reported.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Related Vaccinations</CardTitle>
                    <CardDescription>
                      Other vaccinations you've received
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">Influenza (Seasonal)</h3>
                            <p className="text-sm text-muted-foreground">
                              October 5, 2024 • Dr. James Wilson
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">Tdap (Tetanus, Diphtheria, Pertussis)</h3>
                            <p className="text-sm text-muted-foreground">
                              June 20, 2023 • Dr. Sarah Johnson
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default VaccinationDetailContent;
