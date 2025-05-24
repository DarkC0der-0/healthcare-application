import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type Medication = {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
  instructions: string;
  refillsRemaining: number;
  nextRefillDate?: string;
  sideEffects?: string[];
  interactions?: string[];
  status: 'active' | 'completed' | 'paused';
};

const MedicationManagementContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('current');
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  
  // Sample medication data
  const medications: Medication[] = [
    {
      id: '1',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      startDate: '2024-12-01',
      prescribedBy: 'Dr. Emily Chen',
      instructions: 'Take in the morning with food',
      refillsRemaining: 2,
      nextRefillDate: '2025-06-01',
      sideEffects: ['Dry cough', 'Dizziness', 'Headache'],
      interactions: ['NSAIDs', 'Potassium supplements'],
      status: 'active'
    },
    {
      id: '2',
      name: 'Atorvastatin',
      dosage: '20mg',
      frequency: 'Once daily',
      startDate: '2024-10-15',
      prescribedBy: 'Dr. James Wilson',
      instructions: 'Take in the evening',
      refillsRemaining: 1,
      nextRefillDate: '2025-05-15',
      sideEffects: ['Muscle pain', 'Joint pain'],
      interactions: ['Grapefruit juice', 'Certain antibiotics'],
      status: 'active'
    },
    {
      id: '3',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      startDate: '2024-11-10',
      prescribedBy: 'Dr. Sarah Johnson',
      instructions: 'Take with meals',
      refillsRemaining: 3,
      nextRefillDate: '2025-06-10',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset'],
      status: 'active'
    },
    {
      id: '4',
      name: 'Amoxicillin',
      dosage: '500mg',
      frequency: 'Three times daily',
      startDate: '2025-01-05',
      endDate: '2025-01-12',
      prescribedBy: 'Dr. Michael Brown',
      instructions: 'Take until completed, even if feeling better',
      refillsRemaining: 0,
      sideEffects: ['Rash', 'Diarrhea'],
      status: 'completed'
    },
    {
      id: '5',
      name: 'Prednisone',
      dosage: '10mg tapering',
      frequency: 'As directed',
      startDate: '2025-02-01',
      endDate: '2025-02-14',
      prescribedBy: 'Dr. Emily Chen',
      instructions: 'Follow tapering schedule exactly',
      refillsRemaining: 0,
      sideEffects: ['Increased appetite', 'Mood changes', 'Insomnia'],
      status: 'completed'
    }
  ];
  
  const activeMedications = medications.filter(m => m.status === 'active');
  const completedMedications = medications.filter(m => m.status === 'completed');
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500">Active</Badge>;
      case 'completed':
        return <Badge variant="outline">Completed</Badge>;
      case 'paused':
        return <Badge variant="secondary">Paused</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const getMedicationIcon = (medicationName: string) => {
    // Different icons based on medication type
    if (medicationName.includes('statin')) {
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
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </motion.svg>
      );
    } else if (medicationName.includes('cillin')) {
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
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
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
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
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
          <h1 className="text-3xl font-bold">Medication Management</h1>
          <p className="text-muted-foreground">
            Track, manage, and get reminders for your medications, prescriptions, and refills
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="current" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="current">Current Medications</TabsTrigger>
              <TabsTrigger value="history">Medication History</TabsTrigger>
              <TabsTrigger value="schedule">Schedule & Reminders</TabsTrigger>
            </TabsList>
            
            <TabsContent value="current" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {activeMedications.map((medication, index) => (
                  <motion.div
                    key={medication.id}
                    variants={slideIn('right', index * 0.1)}
                    className="relative"
                    onClick={() => setSelectedMedication(medication)}
                  >
                    <Card className="cursor-pointer transition-all hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start space-x-3">
                            <div className="mt-1">
                              {getMedicationIcon(medication.name)}
                            </div>
                            <div>
                              <h3 className="text-lg font-medium">{medication.name} {medication.dosage}</h3>
                              <p className="text-muted-foreground">
                                {medication.frequency} • Prescribed by {medication.prescribedBy}
                              </p>
                              <p className="text-sm mt-1">{medication.instructions}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end space-y-2">
                            {getStatusBadge(medication.status)}
                            {medication.refillsRemaining > 0 && (
                              <Badge variant="outline">
                                {medication.refillsRemaining} refill{medication.refillsRemaining !== 1 ? 's' : ''} left
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Start Date</p>
                            <p className="text-sm font-medium">{formatDate(medication.startDate)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Next Refill</p>
                            <p className="text-sm font-medium">{formatDate(medication.nextRefillDate)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Medication Interactions</CardTitle>
                    <CardDescription>
                      Potential interactions between your current medications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg bg-yellow-50">
                        <div className="flex items-start space-x-3">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500 mt-1"
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                            <line x1="12" y1="9" x2="12" y2="13" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                          </motion.svg>
                          <div>
                            <h3 className="font-medium">Lisinopril + NSAIDs</h3>
                            <p className="text-sm">
                              Taking NSAIDs (like ibuprofen) with Lisinopril may reduce its effectiveness and increase risk of kidney problems.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg bg-yellow-50">
                        <div className="flex items-start space-x-3">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500 mt-1"
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                            <line x1="12" y1="9" x2="12" y2="13" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                          </motion.svg>
                          <div>
                            <h3 className="font-medium">Atorvastatin + Grapefruit</h3>
                            <p className="text-sm">
                              Avoid grapefruit juice while taking Atorvastatin as it can increase the risk of side effects.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">View All Potential Interactions</Button>
                  </CardFooter>
                </Card>
              </motion.div>
              
              <motion.div variants={slideIn('up', 0.2)} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Request Refills</CardTitle>
                    <CardDescription>
                      Medications eligible for refill requests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {activeMedications
                        .filter(m => m.refillsRemaining > 0)
                        .map(medication => (
                          <div key={medication.id} className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-medium">{medication.name} {medication.dosage}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {medication.refillsRemaining} refill{medication.refillsRemaining !== 1 ? 's' : ''} remaining
                                </p>
                              </div>
                              <Button size="sm">Request Refill</Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="history" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {completedMedications.length > 0 ? (
                  completedMedications.map((medication, index) => (
                    <motion.div
                      key={medication.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getMedicationIcon(medication.name)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{medication.name} {medication.dosage}</h3>
                                <p className="text-muted-foreground">
                                  {medication.frequency} • Prescribed by {medication.prescribedBy}
                                </p>
                                <p className="text-sm mt-1">{medication.instructions}</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                              {getStatusBadge(medication.status)}
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Start Date</p>
                              <p className="text-sm font-medium">{formatDate(medication.startDate)}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">End Date</p>
                              <p className="text-sm font-medium">{formatDate(medication.endDate)}</p>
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
                    <p>No medication history available.</p>
                  </motion.div>
                )}
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Medication Timeline</CardTitle>
                    <CardDescription>
                      Your medication history over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted" />
                      
                      {[...activeMedications, ...completedMedications]
                        .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
                        .map((medication, index) => (
                          <motion.div
                            key={medication.id}
                            variants={fadeIn}
                            className="relative pl-10 pb-8 last:pb-0"
                          >
                            <motion.div
                              variants={pulseAnimation}
                              className={`absolute left-0 w-8 h-8 rounded-full ${
                                medication.status === 'active' ? 'bg-primary/10' : 'bg-muted'
                              } flex items-center justify-center`}
                            >
                              {getMedicationIcon(medication.name)}
                            </motion.div>
                            
                            <div className="flex flex-col space-y-1">
                              <div className="flex items-center">
                                <h3 className="text-base font-medium">{medication.name} {medication.dosage}</h3>
                                <Badge variant="outline" className="ml-2">
                                  {medication.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {formatDate(medication.startDate)} - {medication.endDate ? formatDate(medication.endDate) : 'Present'}
                              </p>
                              <p className="text-sm">
                                {medication.prescribedBy} • {medication.frequency}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">Download Medication History</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="schedule" className="mt-4 space-y-4">
              <motion.div variants={fadeIn} className="mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Today's Schedule</CardTitle>
                    <CardDescription>
                      Your medication schedule for today
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg bg-muted/30">
                        <h3 className="font-medium mb-2">Morning</h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white rounded">
                            <div className="flex items-center space-x-2">
                              <motion.div
                                variants={pulseAnimation}
                                className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center"
                              >
                                {getMedicationIcon('Lisinopril')}
                              </motion.div>
                              <span>Lisinopril 10mg</span>
                            </div>
                            <Badge variant="outline">8:00 AM</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg bg-muted/30">
                        <h3 className="font-medium mb-2">Afternoon</h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white rounded">
                            <div className="flex items-center space-x-2">
                              <motion.div
                                variants={pulseAnimation}
                                className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center"
                              >
                                {getMedicationIcon('Metformin')}
                              </motion.div>
                              <span>Metformin 500mg</span>
                            </div>
                            <Badge variant="outline">1:00 PM</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg bg-muted/30">
                        <h3 className="font-medium mb-2">Evening</h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white rounded">
                            <div className="flex items-center space-x-2">
                              <motion.div
                                variants={pulseAnimation}
                                className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center"
                              >
                                {getMedicationIcon('Atorvastatin')}
                              </motion.div>
                              <span>Atorvastatin 20mg</span>
                            </div>
                            <Badge variant="outline">8:00 PM</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded">
                            <div className="flex items-center space-x-2">
                              <motion.div
                                variants={pulseAnimation}
                                className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center"
                              >
                                {getMedicationIcon('Metformin')}
                              </motion.div>
                              <span>Metformin 500mg</span>
                            </div>
                            <Badge variant="outline">8:00 PM</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              <motion.div variants={slideIn('up', 0.2)} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Reminder Settings</CardTitle>
                    <CardDescription>
                      Configure how you receive medication reminders
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Push Notifications</h3>
                          <p className="text-sm text-muted-foreground">Receive reminders on your device</p>
                        </div>
                        <div className="w-12 h-6 bg-primary rounded-full relative">
                          <motion.div 
                            className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5"
                            initial={{ left: "0.125rem" }}
                            animate={{ left: "calc(100% - 1.25rem)" }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Email Reminders</h3>
                          <p className="text-sm text-muted-foreground">Receive daily medication schedules</p>
                        </div>
                        <div className="w-12 h-6 bg-muted rounded-full relative">
                          <motion.div 
                            className="absolute w-5 h-5 bg-white rounded-full top-0.5 left-0.5"
                            initial={{ left: "0.125rem" }}
                            animate={{ left: "0.125rem" }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">SMS Reminders</h3>
                          <p className="text-sm text-muted-foreground">Receive text message reminders</p>
                        </div>
                        <div className="w-12 h-6 bg-primary rounded-full relative">
                          <motion.div 
                            className="absolute w-5 h-5 bg-white rounded-full top-0.5 right-0.5"
                            initial={{ left: "0.125rem" }}
                            animate={{ left: "calc(100% - 1.25rem)" }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Caregiver Notifications</h3>
                          <p className="text-sm text-muted-foreground">Alert your caregiver about missed doses</p>
                        </div>
                        <div className="w-12 h-6 bg-muted rounded-full relative">
                          <motion.div 
                            className="absolute w-5 h-5 bg-white rounded-full top-0.5 left-0.5"
                            initial={{ left: "0.125rem" }}
                            animate={{ left: "0.125rem" }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Save Preferences</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
      
      {/* Medication Detail Dialog would be implemented here */}
    </motion.div>
  );
};

export default MedicationManagementContent;
