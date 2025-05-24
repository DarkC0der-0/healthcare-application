import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { fadeIn, slideIn, rotate3d, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

interface MedicationDetailContentProps {
  id: string;
}

const MedicationDetailContent: React.FC<MedicationDetailContentProps> = ({ id }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('details');
  
  // Simulated medication data
  const medication = {
    id: id,
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    startDate: '2024-12-01',
    endDate: null,
    prescribedBy: 'Dr. Emily Chen',
    instructions: 'Take in the morning with food',
    refillsRemaining: 2,
    nextRefillDate: '2025-06-01',
    sideEffects: ['Dry cough', 'Dizziness', 'Headache'],
    interactions: ['NSAIDs', 'Potassium supplements'],
    status: 'active',
    pharmacy: 'MedPlus Pharmacy',
    prescriptionNumber: 'RX-2024-12345',
    lastRefillDate: '2024-12-01',
    medicationClass: 'ACE Inhibitor',
    purpose: 'Blood pressure control',
    notes: 'Patient reports occasional dry cough, but tolerating medication well.',
    reminders: [
      { time: '08:00', days: 'Daily', enabled: true }
    ]
  };
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Ongoing';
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
            <h1 className="text-3xl font-bold">{medication.name} {medication.dosage}</h1>
            <p className="text-muted-foreground">
              Medication ID: {medication.id}
            </p>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline"
              onClick={() => router.push('/medication-management')}
            >
              Back to Medications
            </Button>
            <Button 
              variant="outline"
              onClick={() => router.push(`/medication-management/${id}/edit`)}
            >
              Edit Medication
            </Button>
          </div>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="info">Drug Information</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="mt-4">
              <motion.div
                variants={fadeIn}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle>Medication Information</CardTitle>
                      {getStatusBadge(medication.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Medication Name</h3>
                          <p className="text-base">{medication.name} {medication.dosage}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Medication Class</h3>
                          <p className="text-base">{medication.medicationClass}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Purpose</h3>
                          <p className="text-base">{medication.purpose}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Frequency</h3>
                          <p className="text-base">{medication.frequency}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Instructions</h3>
                          <p className="text-base">{medication.instructions}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Prescribed By</h3>
                          <p className="text-base">{medication.prescribedBy}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Start Date</h3>
                          <p className="text-base">{formatDate(medication.startDate)}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">End Date</h3>
                          <p className="text-base">{formatDate(medication.endDate)}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Pharmacy</h3>
                          <p className="text-base">{medication.pharmacy}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-sm font-medium text-muted-foreground">Prescription Number</h3>
                          <p className="text-base">{medication.prescriptionNumber}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Refill Information</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Refills Remaining:</span>
                            <span className="text-sm font-medium">{medication.refillsRemaining}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Last Refill Date:</span>
                            <span className="text-sm font-medium">{formatDate(medication.lastRefillDate)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Next Refill Date:</span>
                            <span className="text-sm font-medium">{formatDate(medication.nextRefillDate)}</span>
                          </div>
                        </div>
                        
                        <Button variant="outline" size="sm" className="mt-4 w-full">
                          Request Refill
                        </Button>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Reminders</h3>
                        {medication.reminders.map((reminder, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-muted/30 rounded mb-2">
                            <span className="text-sm">{reminder.time} • {reminder.days}</span>
                            <Badge variant={reminder.enabled ? 'default' : 'outline'}>
                              {reminder.enabled ? 'Enabled' : 'Disabled'}
                            </Badge>
                          </div>
                        ))}
                        
                        <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => router.push('/medication-management/reminders')}>
                          Manage Reminders
                        </Button>
                      </div>
                    </div>
                    
                    {medication.notes && (
                      <div className="mt-6 pt-6 border-t">
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Notes</h3>
                        <p className="text-sm">{medication.notes}</p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Print Information</Button>
                    <Button variant="outline">Share with Provider</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="schedule" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Medication Schedule</CardTitle>
                    <CardDescription>
                      When to take this medication
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-4">Daily Schedule</h3>
                        
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <motion.div
                              variants={pulseAnimation}
                              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
                            >
                              <motion.svg 
                                className="text-primary"
                                width="20" 
                                height="20" 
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
                            </motion.div>
                            <div>
                              <h3 className="font-medium">Morning</h3>
                              <p className="text-sm text-muted-foreground">8:00 AM • {medication.dosage}</p>
                            </div>
                          </div>
                          
                          <div className="ml-12 space-y-2">
                            <div className="flex items-center space-x-2">
                              <motion.svg 
                                className="text-green-500"
                                width="16" 
                                height="16" 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                              >
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                              </motion.svg>
                              <span className="text-sm">Take with food</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <motion.svg 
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
                              <span className="text-sm">Avoid grapefruit juice</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-medium mb-2">Adherence History</h3>
                        <div className="grid grid-cols-7 gap-2">
                          {Array.from({ length: 7 }).map((_, i) => {
                            const status = i < 5 ? 'taken' : i === 5 ? 'missed' : 'pending';
                            const date = new Date();
                            date.setDate(date.getDate() - (6 - i));
                            
                            return (
                              <div key={i} className="text-center">
                                <div className="text-xs text-muted-foreground">
                                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                </div>
                                <div className="text-xs">
                                  {date.getDate()}
                                </div>
                                <div 
                                  className={`w-8 h-8 mx-auto mt-1 rounded-full flex items-center justify-center ${
                                    status === 'taken' ? 'bg-green-100 text-green-600' : 
                                    status === 'missed' ? 'bg-red-100 text-red-600' : 
                                    'bg-gray-100 text-gray-400'
                                  }`}
                                >
                                  {status === 'taken' ? (
                                    <motion.svg 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                      <polyline points="22 4 12 14.01 9 11.01" />
                                    </motion.svg>
                                  ) : status === 'missed' ? (
                                    <motion.svg 
                                      width="16" 
                                      height="16" 
                                      viewBox="0 0 24 24" 
                                      fill="none" 
                                      stroke="currentColor" 
                                      strokeWidth="2" 
                                      strokeLinecap="round" 
                                      strokeLinejoin="round"
                                    >
                                      <line x1="18" y1="6" x2="6" y2="18" />
                                      <line x1="6" y1="6" x2="18" y2="18" />
                                    </motion.svg>
                                  ) : (
                                    <motion.svg 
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
                                    </motion.svg>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button onClick={() => router.push('/medication-management/reminders')}>
                          Manage Medication Schedule
                        </Button>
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
                    <CardTitle>Medication History</CardTitle>
                    <CardDescription>
                      History of prescriptions and dosage changes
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
                            <path d="M12 5v14" />
                            <path d="M5 12h14" />
                          </motion.svg>
                        </motion.div>
                        
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center">
                            <h3 className="text-base font-medium">Prescription Started</h3>
                            <Badge variant="outline" className="ml-2">
                              Current
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            December 1, 2024
                          </p>
                          <p className="text-sm">
                            {medication.name} {medication.dosage} • {medication.frequency}
                          </p>
                          <p className="text-sm">
                            Prescribed by {medication.prescribedBy}
                          </p>
                        </div>
                      </div>
                      
                      <div className="relative pl-10 pb-8">
                        <motion.div
                          variants={pulseAnimation}
                          className="absolute left-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                        >
                          <motion.svg 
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
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <line x1="12" y1="8" x2="12" y2="16" />
                            <line x1="8" y1="12" x2="16" y2="12" />
                          </motion.svg>
                        </motion.div>
                        
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center">
                            <h3 className="text-base font-medium">Refill</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            December 1, 2024
                          </p>
                          <p className="text-sm">
                            30-day supply • {medication.pharmacy}
                          </p>
                          <p className="text-sm">
                            Prescription #: {medication.prescriptionNumber}
                          </p>
                        </div>
                      </div>
                      
                      <div className="relative pl-10">
                        <motion.div
                          variants={pulseAnimation}
                          className="absolute left-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"
                        >
                          <motion.svg 
                            className="text-blue-500"
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                          </motion.svg>
                        </motion.div>
                        
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center">
                            <h3 className="text-base font-medium">Blood Pressure Check</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            January 15, 2025
                          </p>
                          <p className="text-sm">
                            BP: 128/82 mmHg • Heart Rate: 72 bpm
                          </p>
                          <p className="text-sm">
                            Note: Blood pressure improved since starting medication
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="info" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Drug Information</CardTitle>
                    <CardDescription>
                      Important information about {medication.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">About {medication.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Lisinopril is an angiotensin-converting enzyme (ACE) inhibitor used to treat high blood pressure 
                        (hypertension) and heart failure. It works by relaxing blood vessels, which lowers blood pressure 
                        and increases the supply of blood and oxygen to the heart.
                      </p>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Side Effects</h3>
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-yellow-500 mt-1"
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
                          <div>
                            <p className="text-sm font-medium">Common Side Effects</p>
                            <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                              <li>Dry cough</li>
                              <li>Dizziness</li>
                              <li>Headache</li>
                              <li>Fatigue</li>
                            </ul>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-2">
                          <motion.svg 
                            variants={pulseAnimation}
                            className="text-red-500 mt-1"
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
                          <div>
                            <p className="text-sm font-medium">Serious Side Effects (Call Doctor Immediately)</p>
                            <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                              <li>Swelling of face, lips, tongue, or throat</li>
                              <li>Difficulty breathing or swallowing</li>
                              <li>Severe dizziness</li>
                              <li>Fainting</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Drug Interactions</h3>
                      <div className="space-y-3">
                        {medication.interactions.map((interaction, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <motion.svg 
                              variants={pulseAnimation}
                              className="text-yellow-500 mt-1"
                              width="16" 
                              height="16" 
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
                              <p className="text-sm font-medium">{interaction}</p>
                              <p className="text-sm text-muted-foreground">
                                {interaction === 'NSAIDs' ? 
                                  'Taking NSAIDs (like ibuprofen) with Lisinopril may reduce its effectiveness and increase risk of kidney problems.' : 
                                  'Potassium supplements or salt substitutes containing potassium may increase potassium levels in your blood.'}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Precautions</h3>
                      <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                        <li>Tell your doctor if you have a history of kidney disease, liver disease, or diabetes.</li>
                        <li>This medication may cause dizziness. Do not drive or operate machinery until you know how it affects you.</li>
                        <li>Avoid becoming dehydrated. Drink plenty of fluids, especially in hot weather.</li>
                        <li>Alcohol may increase the risk of low blood pressure.</li>
                        <li>Inform your doctor if you are pregnant, plan to become pregnant, or are breastfeeding.</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">Resources</h3>
                      <div className="space-y-2">
                        <Button variant="link" className="h-auto p-0 text-sm">Medication Guide</Button>
                        <Button variant="link" className="h-auto p-0 text-sm">FDA Information</Button>
                        <Button variant="link" className="h-auto p-0 text-sm">Report Side Effects</Button>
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

export default MedicationDetailContent;
