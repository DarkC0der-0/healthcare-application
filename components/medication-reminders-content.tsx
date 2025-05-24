import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { fadeIn, slideIn, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

const MedicationRemindersContent: React.FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('schedule');
  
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
            <h1 className="text-3xl font-bold">Medication Reminders</h1>
            <p className="text-muted-foreground">
              Manage your medication reminders and notification preferences
            </p>
          </div>
          <Button 
            variant="outline"
            onClick={() => router.push('/medication-management')}
          >
            Back to Medications
          </Button>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="schedule" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="schedule">Reminder Schedule</TabsTrigger>
              <TabsTrigger value="preferences">Notification Preferences</TabsTrigger>
              <TabsTrigger value="contacts">Caregiver Notifications</TabsTrigger>
            </TabsList>
            
            <TabsContent value="schedule" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Daily Medication Schedule</CardTitle>
                    <CardDescription>
                      Set up specific times for your medication reminders
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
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
                              <p className="text-sm text-muted-foreground">8:00 AM</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="morning" defaultChecked />
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </div>
                        
                        <div className="mt-4 pl-12">
                          <div className="text-sm font-medium mb-2">Medications:</div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                              <span className="text-sm">Lisinopril 10mg</span>
                              <Switch id="lisinopril-morning" defaultChecked className="h-5 w-9" />
                            </div>
                            <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                              <span className="text-sm">Metformin 500mg</span>
                              <Switch id="metformin-morning" defaultChecked className="h-5 w-9" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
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
                              <h3 className="font-medium">Afternoon</h3>
                              <p className="text-sm text-muted-foreground">1:00 PM</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="afternoon" defaultChecked />
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </div>
                        
                        <div className="mt-4 pl-12">
                          <div className="text-sm font-medium mb-2">Medications:</div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                              <span className="text-sm">Metformin 500mg</span>
                              <Switch id="metformin-afternoon" defaultChecked />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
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
                              <h3 className="font-medium">Evening</h3>
                              <p className="text-sm text-muted-foreground">8:00 PM</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="evening" defaultChecked />
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </div>
                        
                        <div className="mt-4 pl-12">
                          <div className="text-sm font-medium mb-2">Medications:</div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                              <span className="text-sm">Atorvastatin 20mg</span>
                              <Switch id="atorvastatin-evening" defaultChecked className="h-5 w-9" />
                            </div>
                            <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                              <span className="text-sm">Metformin 500mg</span>
                              <Switch id="metformin-evening" defaultChecked className="h-5 w-9" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button>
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
                          Add New Reminder Time
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Schedule</CardTitle>
                    <CardDescription>
                      Set up reminders for medications taken on specific days
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-medium">Vitamin D Supplement</h3>
                            <p className="text-sm text-muted-foreground">
                              Every Sunday at 9:00 AM
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="vitamin-d" defaultChecked />
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-medium">B12 Injection</h3>
                            <p className="text-sm text-muted-foreground">
                              Every 4 weeks on Monday
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="b12" defaultChecked />
                            <Button variant="ghost" size="sm">Edit</Button>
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
                          Add Weekly Medication
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="preferences" className="mt-4">
              <motion.div
                variants={fadeIn}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>
                      Choose how you want to receive medication reminders
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Push Notifications</h3>
                          <p className="text-sm text-muted-foreground">Receive reminders on your device</p>
                        </div>
                        <Switch id="push-notifications" defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">SMS Reminders</h3>
                          <p className="text-sm text-muted-foreground">Receive text message reminders</p>
                        </div>
                        <Switch id="sms-reminders" defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Email Reminders</h3>
                          <p className="text-sm text-muted-foreground">Receive daily medication schedules</p>
                        </div>
                        <Switch id="email-reminders" />
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Smart Device Notifications</h3>
                          <p className="text-sm text-muted-foreground">Connect with smart speakers or watches</p>
                        </div>
                        <Switch id="smart-device" />
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg space-y-4">
                      <h3 className="font-medium">Reminder Timing</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="reminder-timing" className="text-sm">Send reminders</Label>
                          <Select defaultValue="15">
                            <SelectTrigger>
                              <SelectValue placeholder="Select timing" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">At the exact time</SelectItem>
                              <SelectItem value="5">5 minutes before</SelectItem>
                              <SelectItem value="10">10 minutes before</SelectItem>
                              <SelectItem value="15">15 minutes before</SelectItem>
                              <SelectItem value="30">30 minutes before</SelectItem>
                              <SelectItem value="60">1 hour before</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="reminder-repeat" className="text-sm">Repeat reminders if not taken</Label>
                          <Select defaultValue="15">
                            <SelectTrigger>
                              <SelectValue placeholder="Select repeat interval" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">Don't repeat</SelectItem>
                              <SelectItem value="15">Every 15 minutes</SelectItem>
                              <SelectItem value="30">Every 30 minutes</SelectItem>
                              <SelectItem value="60">Every hour</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="max-repeats" className="text-sm">Maximum number of repeats</Label>
                        <Select defaultValue="3">
                          <SelectTrigger>
                            <SelectValue placeholder="Select maximum repeats" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 time</SelectItem>
                            <SelectItem value="2">2 times</SelectItem>
                            <SelectItem value="3">3 times</SelectItem>
                            <SelectItem value="5">5 times</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg space-y-4">
                      <h3 className="font-medium">Quiet Hours</h3>
                      <p className="text-sm text-muted-foreground">
                        Set a time period when you don't want to receive notifications
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Enable Quiet Hours</span>
                        <Switch id="quiet-hours" />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="quiet-start" className="text-sm">Start Time</Label>
                          <Input id="quiet-start" type="time" defaultValue="22:00" />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="quiet-end" className="text-sm">End Time</Label>
                          <Input id="quiet-end" type="time" defaultValue="07:00" />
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
            
            <TabsContent value="contacts" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Caregiver Notifications</CardTitle>
                    <CardDescription>
                      Set up notifications for caregivers or family members
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">Enable Caregiver Notifications</h3>
                        <p className="text-sm text-muted-foreground">
                          Alert your caregivers about missed doses
                        </p>
                      </div>
                      <Switch id="caregiver-notifications" />
                    </div>
                    
                    <div className="p-4 border rounded-lg space-y-4">
                      <h3 className="font-medium">Notification Triggers</h3>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Switch id="missed-dose" />
                          <Label htmlFor="missed-dose">Missed dose</Label>
                        </div>
                        <p className="text-xs text-muted-foreground pl-10">
                          Notify when a dose is missed after all reminders
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Switch id="low-supply" />
                          <Label htmlFor="low-supply">Low medication supply</Label>
                        </div>
                        <p className="text-xs text-muted-foreground pl-10">
                          Notify when medication supply is running low
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Switch id="refill-needed" />
                          <Label htmlFor="refill-needed">Refill needed</Label>
                        </div>
                        <p className="text-xs text-muted-foreground pl-10">
                          Notify when a prescription needs to be refilled
                        </p>
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium">Caregivers</h3>
                        <Button variant="outline" size="sm">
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
                          Add Caregiver
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="p-3 bg-muted/30 rounded-lg flex justify-between items-center">
                          <div>
                            <p className="font-medium">Sarah Johnson</p>
                            <p className="text-sm text-muted-foreground">
                              (555) 123-4567 • sarah.j@example.com
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Relationship: Daughter
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-muted/30 rounded-lg flex justify-between items-center">
                          <div>
                            <p className="font-medium">Michael Brown</p>
                            <p className="text-sm text-muted-foreground">
                              (555) 987-6543 • michael.b@example.com
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Relationship: Son
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Save Caregiver Settings</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default MedicationRemindersContent;
