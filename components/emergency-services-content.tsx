import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type EmergencyFacility = {
  id: string;
  name: string;
  type: 'hospital' | 'urgent-care' | 'clinic';
  address: string;
  phone: string;
  hours: string;
  waitTime?: number;
  distance?: number;
  services: string[];
  insurance: string[];
};

const EmergencyServicesContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('emergency');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Sample emergency facilities data
  const facilities: EmergencyFacility[] = [
    {
      id: '1',
      name: 'Memorial General Hospital',
      type: 'hospital',
      address: '123 Medical Center Blvd, Anytown, USA',
      phone: '(555) 123-4567',
      hours: '24/7',
      waitTime: 45,
      distance: 2.3,
      services: ['Emergency Room', 'Trauma Center', 'Cardiac Care', 'Stroke Center', 'Pediatric Emergency'],
      insurance: ['Medicare', 'Medicaid', 'Blue Cross', 'Aetna', 'UnitedHealthcare']
    },
    {
      id: '2',
      name: 'Cityview Urgent Care',
      type: 'urgent-care',
      address: '456 Health Ave, Anytown, USA',
      phone: '(555) 987-6543',
      hours: '8:00 AM - 10:00 PM',
      waitTime: 15,
      distance: 1.1,
      services: ['Minor Injuries', 'Illness Treatment', 'X-Ray', 'Lab Services', 'Vaccinations'],
      insurance: ['Medicare', 'Blue Cross', 'Aetna', 'Cigna']
    },
    {
      id: '3',
      name: 'Riverside Emergency Center',
      type: 'hospital',
      address: '789 Riverside Dr, Anytown, USA',
      phone: '(555) 456-7890',
      hours: '24/7',
      waitTime: 30,
      distance: 5.7,
      services: ['Emergency Room', 'Trauma Center', 'Cardiac Care', 'Orthopedic Emergency'],
      insurance: ['Medicare', 'Medicaid', 'Blue Cross', 'UnitedHealthcare', 'Humana']
    },
    {
      id: '4',
      name: 'QuickCare Medical Clinic',
      type: 'clinic',
      address: '101 Main St, Anytown, USA',
      phone: '(555) 234-5678',
      hours: '9:00 AM - 7:00 PM',
      waitTime: 10,
      distance: 0.8,
      services: ['Minor Injuries', 'Illness Treatment', 'Vaccinations', 'Physical Exams'],
      insurance: ['Medicare', 'Blue Cross', 'Cigna']
    }
  ];
  
  const filteredFacilities = facilities.filter(facility => 
    facility.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    facility.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    facility.services.some(service => service.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  const emergencyNumbers = [
    { name: 'Emergency Services', number: '911', description: 'For life-threatening emergencies' },
    { name: 'Poison Control', number: '1-800-222-1222', description: 'For poison emergencies or questions' },
    { name: 'Crisis Hotline', number: '1-800-273-8255', description: 'Mental health crisis support' },
    { name: 'Nurse Advice Line', number: '1-800-555-1234', description: '24/7 medical advice from registered nurses' }
  ];
  
  const emergencyTips = [
    'Keep a list of emergency contacts in your phone and somewhere visible at home',
    'Know the location of the nearest emergency room and urgent care center',
    'Keep basic first aid supplies at home and in your car',
    'Learn basic CPR and first aid techniques',
    'Keep a list of current medications and allergies with you at all times',
    'If possible, call ahead to the emergency room so they can prepare for your arrival'
  ];
  
  const getWaitTimeColor = (minutes: number) => {
    if (minutes < 20) return 'text-green-600';
    if (minutes < 40) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getFacilityTypeIcon = (type: 'hospital' | 'urgent-care' | 'clinic') => {
    switch (type) {
      case 'hospital':
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-red-500"
          >
            <path d="M19 9h-5V4H9v5H4v6h5v5h6v-5h5z" />
          </motion.svg>
        );
      case 'urgent-care':
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-amber-500"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="m12 8 4 4-4 4" />
            <path d="M8 12h8" />
          </motion.svg>
        );
      case 'clinic':
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-blue-500"
          >
            <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
            <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" />
            <path d="M12 3v6" />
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
          <h1 className="text-3xl font-bold">Emergency Services</h1>
          <p className="text-muted-foreground">
            Find emergency medical services, urgent care locations, and emergency contact information
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Alert className="bg-red-50 border-red-200">
            <motion.svg 
              variants={pulseAnimation}
              initial="hidden"
              animate="visible"
              className="h-4 w-4 text-red-600"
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
            <AlertTitle className="text-red-800 text-lg">In case of life-threatening emergency, call 911 immediately</AlertTitle>
            <AlertDescription className="text-red-700">
              Do not wait. If you are experiencing chest pain, difficulty breathing, severe bleeding, or other serious symptoms, call emergency services right away.
            </AlertDescription>
          </Alert>
        </motion.div>

        <motion.div variants={slideIn('up', 0.2)}>
          <Tabs defaultValue="emergency" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="emergency">Emergency Numbers</TabsTrigger>
              <TabsTrigger value="facilities">Nearby Facilities</TabsTrigger>
              <TabsTrigger value="tips">Emergency Tips</TabsTrigger>
            </TabsList>
            
            <TabsContent value="emergency" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {emergencyNumbers.map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={slideIn('up', index * 0.1)}
                    whileHover={{ scale: 1.02 }}
                    className="relative overflow-hidden"
                  >
                    <Card className="h-full">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium">{item.name}</h3>
                            <p className="text-muted-foreground text-sm">{item.description}</p>
                          </div>
                          <motion.a
                            href={`tel:${item.number.replace(/\D/g, '')}`}
                            variants={rotate3d}
                            whileHover="hover"
                            className="text-2xl font-bold text-primary"
                          >
                            {item.number}
                          </motion.a>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Emergency Contact Card</CardTitle>
                    <CardDescription>
                      Save this information for quick access during emergencies
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 border rounded-lg bg-muted/30">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Personal Information</h4>
                          <div className="space-y-1 text-sm">
                            <p><span className="font-medium">Name:</span> John Doe</p>
                            <p><span className="font-medium">DOB:</span> 01/01/1980</p>
                            <p><span className="font-medium">Blood Type:</span> O+</p>
                            <p><span className="font-medium">Allergies:</span> Penicillin, Peanuts</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Emergency Contacts</h4>
                          <div className="space-y-1 text-sm">
                            <p><span className="font-medium">Primary:</span> Jane Doe (555) 123-4567</p>
                            <p><span className="font-medium">Doctor:</span> Dr. Smith (555) 987-6543</p>
                            <p><span className="font-medium">Insurance:</span> ABC Health #12345678</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <h4 className="font-medium mb-2">Current Medications</h4>
                        <div className="text-sm">
                          <p>Lisinopril 10mg (daily), Metformin 500mg (twice daily)</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end space-x-2">
                    <Button variant="outline">Edit Information</Button>
                    <Button>Download Card</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="facilities" className="mt-4 space-y-4">
              <motion.div variants={fadeIn}>
                <div className="flex items-center space-x-2 mb-4">
                  <Input 
                    placeholder="Search facilities, services, or locations..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="max-w-md"
                  />
                  <Button variant="outline">Filter</Button>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    Near Me
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    Shortest Wait Time
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    Hospitals Only
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    Urgent Care Only
                  </Badge>
                </div>
              </motion.div>
              
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {filteredFacilities.map((facility, index) => (
                  <motion.div
                    key={facility.id}
                    variants={slideIn('right', index * 0.1)}
                    className="relative"
                  >
                    <Card className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getFacilityTypeIcon(facility.type)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{facility.name}</h3>
                                <p className="text-muted-foreground">{facility.address}</p>
                                <div className="flex items-center mt-1">
                                  <Badge variant="outline" className="mr-2">
                                    {facility.type === 'hospital' ? 'Hospital' : 
                                     facility.type === 'urgent-care' ? 'Urgent Care' : 'Clinic'}
                                  </Badge>
                                  <span className="text-sm">{facility.hours}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              {facility.waitTime && (
                                <div className="flex flex-col items-end">
                                  <span className="text-sm text-muted-foreground">Current Wait</span>
                                  <span className={`text-xl font-bold ${getWaitTimeColor(facility.waitTime)}`}>
                                    {facility.waitTime} min
                                  </span>
                                </div>
                              )}
                              {facility.distance && (
                                <div className="text-sm mt-1">
                                  {facility.distance} miles away
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <div>
                              <h4 className="text-sm font-medium mb-1">Services</h4>
                              <div className="flex flex-wrap gap-1">
                                {facility.services.map((service) => (
                                  <Badge key={service} variant="secondary" className="text-xs">
                                    {service}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium mb-1">Insurance Accepted</h4>
                              <div className="flex flex-wrap gap-1">
                                {facility.insurance.map((ins) => (
                                  <Badge key={ins} variant="outline" className="text-xs">
                                    {ins}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex border-t divide-x">
                          <a 
                            href={`tel:${facility.phone.replace(/\D/g, '')}`}
                            className="flex-1 p-3 text-center hover:bg-muted transition-colors"
                          >
                            <div className="flex items-center justify-center space-x-2">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                              </svg>
                              <span>Call</span>
                            </div>
                          </a>
                          <button className="flex-1 p-3 text-center hover:bg-muted transition-colors">
                            <div className="flex items-center justify-center space-x-2">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                              <span>Directions</span>
                            </div>
                          </button>
                          <button className="flex-1 p-3 text-center hover:bg-muted transition-colors">
                            <div className="flex items-center justify-center space-x-2">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                              </svg>
                              <span>Check In</span>
                            </div>
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-8">
                <div className="bg-muted p-6 rounded-lg">
                  <h3 className="text-lg font-medium mb-2">Emergency Facility Map</h3>
                  <div className="aspect-video bg-muted-foreground/10 rounded-md flex items-center justify-center">
                    <p className="text-muted-foreground">Interactive map would be displayed here</p>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="tips" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <motion.div variants={fadeIn}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Emergency Preparedness Tips</CardTitle>
                      <CardDescription>
                        Important information to help you prepare for medical emergencies
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-4">
                        {emergencyTips.map((tip, index) => (
                          <motion.li
                            key={index}
                            variants={slideIn('right', index * 0.1)}
                            className="flex items-start space-x-3"
                          >
                            <motion.div
                              variants={pulseAnimation}
                              className="mt-1 text-primary"
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <path d="m9 11 3 3L22 4" />
                              </svg>
                            </motion.div>
                            <span>{tip}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
                
                <motion.div variants={slideIn('up')}>
                  <Card>
                    <CardHeader>
                      <CardTitle>First Aid Basics</CardTitle>
                      <CardDescription>
                        Essential first aid techniques everyone should know
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                          variants={rotate3d}
                          whileHover="hover"
                          className="p-4 border rounded-lg"
                        >
                          <h3 className="font-medium mb-2">CPR (Cardiopulmonary Resuscitation)</h3>
                          <p className="text-sm text-muted-foreground">
                            Push hard and fast in the center of the chest at a rate of 100-120 compressions per minute. Allow the chest to fully recoil between compressions.
                          </p>
                          <Button variant="link" className="p-0 h-auto mt-2">
                            Learn More
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          variants={rotate3d}
                          whileHover="hover"
                          className="p-4 border rounded-lg"
                        >
                          <h3 className="font-medium mb-2">Choking</h3>
                          <p className="text-sm text-muted-foreground">
                            Stand behind the person and perform abdominal thrusts (Heimlich maneuver) until the object is expelled.
                          </p>
                          <Button variant="link" className="p-0 h-auto mt-2">
                            Learn More
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          variants={rotate3d}
                          whileHover="hover"
                          className="p-4 border rounded-lg"
                        >
                          <h3 className="font-medium mb-2">Bleeding Control</h3>
                          <p className="text-sm text-muted-foreground">
                            Apply direct pressure to the wound with a clean cloth or bandage. If blood soaks through, add more material without removing the first layer.
                          </p>
                          <Button variant="link" className="p-0 h-auto mt-2">
                            Learn More
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          variants={rotate3d}
                          whileHover="hover"
                          className="p-4 border rounded-lg"
                        >
                          <h3 className="font-medium mb-2">Recognizing Stroke (FAST)</h3>
                          <p className="text-sm text-muted-foreground">
                            <strong>F</strong>ace drooping, <strong>A</strong>rm weakness, <strong>S</strong>peech difficulty, <strong>T</strong>ime to call emergency services.
                          </p>
                          <Button variant="link" className="p-0 h-auto mt-2">
                            Learn More
                          </Button>
                        </motion.div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">Sign Up for First Aid Training</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
                
                <motion.div variants={fadeIn}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Emergency Kit Checklist</CardTitle>
                      <CardDescription>
                        Essential items to keep in your home emergency kit
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <h3 className="font-medium">First Aid Supplies</h3>
                          <ul className="text-sm space-y-1">
                            <li>• Adhesive bandages (various sizes)</li>
                            <li>• Sterile gauze pads</li>
                            <li>• Adhesive tape</li>
                            <li>• Scissors and tweezers</li>
                            <li>• Antiseptic wipes</li>
                            <li>• Disposable gloves</li>
                          </ul>
                        </div>
                        
                        <div className="space-y-2">
                          <h3 className="font-medium">Medications</h3>
                          <ul className="text-sm space-y-1">
                            <li>• Pain relievers</li>
                            <li>• Antihistamines</li>
                            <li>• Anti-diarrheal medication</li>
                            <li>• Personal prescriptions</li>
                            <li>• List of all medications</li>
                          </ul>
                        </div>
                        
                        <div className="space-y-2">
                          <h3 className="font-medium">Other Essentials</h3>
                          <ul className="text-sm space-y-1">
                            <li>• Emergency contact list</li>
                            <li>• Flashlight and batteries</li>
                            <li>• Emergency blanket</li>
                            <li>• Bottled water</li>
                            <li>• Non-perishable food</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">Download Complete Checklist</Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default EmergencyServicesContent;
