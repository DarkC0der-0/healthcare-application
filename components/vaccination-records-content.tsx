import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type Vaccination = {
  id: string;
  name: string;
  date: string;
  provider: string;
  location: string;
  lotNumber?: string;
  expirationDate?: string;
  status: 'completed' | 'scheduled' | 'due' | 'overdue';
  doseNumber?: number;
  totalDoses?: number;
  notes?: string;
};

const VaccinationRecordsContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('history');
  const [selectedVaccine, setSelectedVaccine] = useState<Vaccination | null>(null);
  
  // Sample vaccination data
  const vaccinations: Vaccination[] = [
    {
      id: '1',
      name: 'COVID-19 (Pfizer)',
      date: '2025-01-15',
      provider: 'Dr. Emily Chen',
      location: 'Memorial General Hospital',
      lotNumber: 'EL0725',
      status: 'completed',
      doseNumber: 2,
      totalDoses: 2,
      notes: 'Booster shot. No adverse reactions.'
    },
    {
      id: '2',
      name: 'Influenza (Seasonal)',
      date: '2024-10-05',
      provider: 'Dr. James Wilson',
      location: 'Cityview Clinic',
      lotNumber: 'FL2024-A',
      status: 'completed',
      doseNumber: 1,
      totalDoses: 1
    },
    {
      id: '3',
      name: 'Tdap (Tetanus, Diphtheria, Pertussis)',
      date: '2023-06-20',
      provider: 'Dr. Sarah Johnson',
      location: 'Community Health Center',
      lotNumber: 'TD789456',
      status: 'completed',
      doseNumber: 1,
      totalDoses: 1,
      notes: 'Routine 10-year booster.'
    },
    {
      id: '4',
      name: 'Hepatitis B',
      date: '2022-08-10',
      provider: 'Dr. Michael Brown',
      location: 'Memorial General Hospital',
      lotNumber: 'HB456789',
      status: 'completed',
      doseNumber: 3,
      totalDoses: 3
    },
    {
      id: '5',
      name: 'Influenza (Seasonal)',
      date: '2025-10-15',
      provider: 'Not assigned',
      location: 'Not assigned',
      status: 'due',
      doseNumber: 1,
      totalDoses: 1,
      notes: 'Annual flu shot due in October.'
    },
    {
      id: '6',
      name: 'Pneumococcal (PPSV23)',
      date: '2025-07-01',
      provider: 'Dr. Emily Chen',
      location: 'Memorial General Hospital',
      status: 'scheduled',
      doseNumber: 1,
      totalDoses: 1
    }
  ];
  
  const completedVaccinations = vaccinations.filter(v => v.status === 'completed');
  const upcomingVaccinations = vaccinations.filter(v => v.status === 'scheduled' || v.status === 'due' || v.status === 'overdue');
  
  const formatDate = (dateString: string) => {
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
  
  const getVaccineIcon = (vaccineName: string) => {
    if (vaccineName.includes('COVID')) {
      return (
        <motion.svg 
          variants={drawPath}
          initial="hidden"
          animate="visible"
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="text-blue-500"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m8 12 2 2 4-4" />
        </motion.svg>
      );
    } else if (vaccineName.includes('Influenza')) {
      return (
        <motion.svg 
          variants={drawPath}
          initial="hidden"
          animate="visible"
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="text-yellow-500"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </motion.svg>
      );
    } else {
      return (
        <motion.svg 
          variants={drawPath}
          initial="hidden"
          animate="visible"
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="text-green-500"
        >
          <path d="M19.8 7.8c-.4-1-1-2-1.8-2.8-1.6-1.6-3.7-2.4-5.8-2.5h-.5c-2.1.1-4.2.9-5.8 2.5-.8.8-1.4 1.7-1.8 2.8" />
          <path d="M22 12c0 5.5-4.5 10-10 10S2 17.5 2 12c0-1.1.2-2.2.5-3.2" />
          <path d="M12 2v10l4.5-4.5" />
          <path d="M12 2v10l-4.5-4.5" />
        </motion.svg>
      );
    }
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
          <h1 className="text-3xl font-bold">Vaccination Records</h1>
          <p className="text-muted-foreground">
            View and manage your vaccination history, upcoming immunizations, and vaccination certificates
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="history" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="history">Vaccination History</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming Vaccinations</TabsTrigger>
              <TabsTrigger value="certificates">Certificates</TabsTrigger>
            </TabsList>
            
            <TabsContent value="history" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {completedVaccinations.map((vaccination, index) => (
                  <motion.div
                    key={vaccination.id}
                    variants={slideIn('right', index * 0.1)}
                    className="relative"
                    onClick={() => setSelectedVaccine(vaccination)}
                  >
                    <Card className="cursor-pointer transition-all hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start space-x-3">
                            <div className="mt-1">
                              {getVaccineIcon(vaccination.name)}
                            </div>
                            <div>
                              <h3 className="text-lg font-medium">{vaccination.name}</h3>
                              <p className="text-muted-foreground">
                                {formatDate(vaccination.date)} • {vaccination.provider}
                              </p>
                              {vaccination.doseNumber && vaccination.totalDoses && (
                                <div className="mt-1 flex items-center">
                                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                    <motion.div 
                                      initial={{ width: 0 }}
                                      animate={{ width: `${(vaccination.doseNumber / vaccination.totalDoses) * 100}%` }}
                                      transition={{ duration: 1, ease: "easeOut" }}
                                      className="h-full bg-primary"
                                    />
                                  </div>
                                  <span className="ml-2 text-xs">
                                    Dose {vaccination.doseNumber} of {vaccination.totalDoses}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center">
                            {getStatusBadge(vaccination.status)}
                            <motion.svg
                              whileHover={{ x: 5 }}
                              className="ml-2 text-muted-foreground"
                              width="16" 
                              height="16" 
                              viewBox="0 0 24 24" 
                              fill="none" 
                              stroke="currentColor" 
                              strokeWidth="2" 
                              strokeLinecap="round" 
                              strokeLinejoin="round"
                            >
                              <path d="m9 18 6-6-6-6" />
                            </motion.svg>
                          </div>
                        </div>
                        
                        {vaccination.notes && (
                          <div className="mt-4 pt-4 border-t text-sm">
                            <p className="text-muted-foreground">{vaccination.notes}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Vaccination Timeline</CardTitle>
                    <CardDescription>
                      Your vaccination history over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted" />
                      
                      {completedVaccinations.map((vaccination, index) => (
                        <motion.div
                          key={vaccination.id}
                          variants={fadeIn}
                          className="relative pl-10 pb-8 last:pb-0"
                        >
                          <motion.div
                            variants={pulseAnimation}
                            className="absolute left-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
                          >
                            {getVaccineIcon(vaccination.name)}
                          </motion.div>
                          
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center">
                              <h3 className="text-base font-medium">{vaccination.name}</h3>
                              {vaccination.doseNumber && vaccination.totalDoses && (
                                <Badge variant="outline" className="ml-2">
                                  Dose {vaccination.doseNumber}/{vaccination.totalDoses}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {formatDate(vaccination.date)}
                            </p>
                            <p className="text-sm">
                              {vaccination.provider} • {vaccination.location}
                            </p>
                            {vaccination.lotNumber && (
                              <p className="text-xs text-muted-foreground">
                                Lot #: {vaccination.lotNumber}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">Download Vaccination History</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="upcoming" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {upcomingVaccinations.length > 0 ? (
                  upcomingVaccinations.map((vaccination, index) => (
                    <motion.div
                      key={vaccination.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card className={vaccination.status === 'overdue' ? 'border-red-300' : ''}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getVaccineIcon(vaccination.name)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{vaccination.name}</h3>
                                <p className="text-muted-foreground">
                                  {formatDate(vaccination.date)} • {vaccination.provider !== 'Not assigned' ? vaccination.provider : 'Provider not assigned'}
                                </p>
                                {vaccination.notes && (
                                  <p className="text-sm mt-1">{vaccination.notes}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                              {getStatusBadge(vaccination.status)}
                              {vaccination.status === 'due' || vaccination.status === 'overdue' ? (
                                <Button size="sm">Schedule Now</Button>
                              ) : (
                                <Button variant="outline" size="sm">Reschedule</Button>
                              )}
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
                    <p>No upcoming vaccinations scheduled.</p>
                  </motion.div>
                )}
              </motion.div>
              
              <motion.div variants={slideIn('up', 0.2)} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommended Vaccinations</CardTitle>
                    <CardDescription>
                      Based on your age, health history, and CDC guidelines
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">Influenza (Seasonal)</h3>
                            <p className="text-sm text-muted-foreground">Annual vaccination recommended</p>
                          </div>
                          <Button size="sm">Schedule</Button>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">Shingles (Shingrix)</h3>
                            <p className="text-sm text-muted-foreground">Recommended for adults 50+</p>
                          </div>
                          <Button size="sm">Schedule</Button>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">Pneumococcal</h3>
                            <p className="text-sm text-muted-foreground">Recommended for adults 65+</p>
                          </div>
                          <Button size="sm">Schedule</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="certificates" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <motion.div
                  variants={rotate3d}
                  whileHover="hover"
                  className="relative"
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>COVID-19 Vaccination Certificate</CardTitle>
                      <CardDescription>
                        Official record of your COVID-19 vaccination
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-[4/3] bg-muted rounded-md flex items-center justify-center">
                        <p className="text-muted-foreground">Certificate preview</p>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline">Download PDF</Button>
                      <Button variant="outline">Share</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
                
                <motion.div
                  variants={rotate3d}
                  whileHover="hover"
                  className="relative"
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>International Certificate</CardTitle>
                      <CardDescription>
                        For international travel requirements
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-[4/3] bg-muted rounded-md flex items-center justify-center">
                        <p className="text-muted-foreground">Certificate preview</p>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline">Download PDF</Button>
                      <Button variant="outline">Share</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              </motion.div>
              
              <motion.div variants={slideIn('up', 0.2)} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Travel Requirements</CardTitle>
                    <CardDescription>
                      Vaccination requirements for international travel
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium">Popular Destinations</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-2">
                          <Button variant="outline" className="h-auto py-2">Europe</Button>
                          <Button variant="outline" className="h-auto py-2">Asia</Button>
                          <Button variant="outline" className="h-auto py-2">Africa</Button>
                          <Button variant="outline" className="h-auto py-2">South America</Button>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-2">Search by Country</h3>
                        <div className="flex space-x-2">
                          <input 
                            type="text" 
                            placeholder="Enter country name" 
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          />
                          <Button>Search</Button>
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
      
      {/* Vaccine Detail Dialog would be implemented here */}
    </motion.div>
  );
};

export default VaccinationRecordsContent;
