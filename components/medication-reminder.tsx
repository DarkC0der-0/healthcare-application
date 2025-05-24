import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { fadeIn, slideIn, rotate3d, floatAnimation, pulseAnimation, staggerContainer } from '@/utils/animation-utils';

type Medication = {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  timeOfDay: string[];
  startDate: string;
  endDate?: string;
  instructions?: string;
  refillDate?: string;
  refillReminder: boolean;
  taken: boolean[];
  nextDose: Date;
};

const MedicationReminder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('today');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);
  
  // Sample medications data
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: '1',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'daily',
      timeOfDay: ['morning'],
      startDate: '2025-01-15',
      refillReminder: true,
      refillDate: '2025-06-15',
      instructions: 'Take with food',
      taken: [false],
      nextDose: new Date(new Date().setHours(8, 0, 0, 0))
    },
    {
      id: '2',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'twice-daily',
      timeOfDay: ['morning', 'evening'],
      startDate: '2025-02-10',
      refillReminder: true,
      refillDate: '2025-06-10',
      instructions: 'Take with meals',
      taken: [true, false],
      nextDose: new Date(new Date().setHours(19, 0, 0, 0))
    },
    {
      id: '3',
      name: 'Vitamin D',
      dosage: '2000 IU',
      frequency: 'daily',
      timeOfDay: ['morning'],
      startDate: '2025-03-01',
      refillReminder: false,
      taken: [false],
      nextDose: new Date(new Date().setHours(8, 0, 0, 0))
    }
  ]);

  const handleMarkAsTaken = (medId: string, doseIndex: number) => {
    setMedications(meds => 
      meds.map(med => 
        med.id === medId 
          ? { 
              ...med, 
              taken: med.taken.map((t, i) => i === doseIndex ? true : t) 
            } 
          : med
      )
    );
  };

  const handleAddMedication = () => {
    // In a real app, this would add a new medication
    setShowAddForm(false);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getUpcomingMedications = () => {
    const now = new Date();
    return medications
      .flatMap(med => 
        med.timeOfDay.map((time, index) => ({
          ...med,
          doseIndex: index,
          taken: med.taken[index]
        }))
      )
      .filter(med => !med.taken)
      .sort((a, b) => a.nextDose.getTime() - b.nextDose.getTime());
  };

  const getTimeUntilNextDose = (nextDose: Date) => {
    const now = new Date();
    const diffMs = nextDose.getTime() - now.getTime();
    if (diffMs < 0) return 'Overdue';
    
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffHrs > 0) {
      return `${diffHrs}h ${diffMins}m`;
    } else {
      return `${diffMins}m`;
    }
  };

  const getPillIcon = (taken: boolean, animate: boolean = false) => {
    if (taken) {
      return (
        <motion.div
          variants={fadeIn}
          className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </motion.div>
      );
    }
    
    return (
      <motion.div
        variants={animate ? pulseAnimation : fadeIn}
        initial="hidden"
        animate="visible"
        className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 6 4 6-8 6 4-12" />
        </svg>
      </motion.div>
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
          <h2 className="text-2xl font-bold">Medication Reminder</h2>
          <Button onClick={() => setShowAddForm(true)}>Add Medication</Button>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Tabs defaultValue="today" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="all">All Medications</TabsTrigger>
            </TabsList>

            <TabsContent value="today" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Medications</CardTitle>
                  <CardDescription>Medications you need to take today</CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    variants={staggerContainer}
                    className="space-y-4"
                  >
                    {getUpcomingMedications().length > 0 ? (
                      getUpcomingMedications().map((med, index) => (
                        <motion.div
                          key={`${med.id}-${med.doseIndex}`}
                          variants={slideIn('right', index * 0.1)}
                          className="flex items-center justify-between p-4 rounded-lg border"
                        >
                          <div className="flex items-center space-x-4">
                            {getPillIcon(med.taken, true)}
                            <div>
                              <h3 className="font-medium">{med.name} {med.dosage}</h3>
                              <p className="text-sm text-muted-foreground">{med.instructions}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end space-y-2">
                            <div className="flex items-center">
                              <motion.div
                                variants={floatAnimation}
                                className="text-sm font-medium mr-2"
                              >
                                {formatTime(med.nextDose)}
                              </motion.div>
                              <Badge variant={med.taken ? "outline" : "default"}>
                                {med.taken ? 'Taken' : getTimeUntilNextDose(med.nextDose)}
                              </Badge>
                            </div>
                            {!med.taken && (
                              <Button 
                                size="sm" 
                                onClick={() => handleMarkAsTaken(med.id, med.doseIndex)}
                              >
                                Mark as Taken
                              </Button>
                            )}
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <motion.div
                        variants={fadeIn}
                        className="p-8 text-center"
                      >
                        <motion.div 
                          variants={floatAnimation}
                          className="inline-block mb-4"
                        >
                          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                        </motion.div>
                        <p>All medications taken for today!</p>
                      </motion.div>
                    )}
                  </motion.div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="upcoming" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Refills</CardTitle>
                  <CardDescription>Medications that need to be refilled soon</CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    variants={staggerContainer}
                    className="space-y-4"
                  >
                    {medications
                      .filter(med => med.refillReminder && med.refillDate)
                      .map((med, index) => (
                        <motion.div
                          key={med.id}
                          variants={rotate3d}
                          whileHover="hover"
                          className="p-4 rounded-lg border flex justify-between items-center"
                        >
                          <div className="flex items-center space-x-4">
                            <motion.div
                              variants={pulseAnimation}
                              className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M10 2v1" />
                                <path d="M14 2v1" />
                                <path d="M12 14v-4" />
                                <path d="M12 19v-1" />
                                <path d="M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
                              </svg>
                            </motion.div>
                            <div>
                              <h3 className="font-medium">{med.name} {med.dosage}</h3>
                              <p className="text-sm text-muted-foreground">Refill by {med.refillDate}</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">Schedule Refill</Button>
                        </motion.div>
                      ))}
                  </motion.div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="all" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>All Medications</CardTitle>
                  <CardDescription>View and manage all your medications</CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {medications.map((med, index) => (
                      <motion.div
                        key={med.id}
                        variants={slideIn('up', index * 0.1)}
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-lg border cursor-pointer"
                        onClick={() => setSelectedMed(med)}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-center space-x-3">
                            {getPillIcon(med.taken.every(t => t))}
                            <h3 className="font-medium">{med.name}</h3>
                          </div>
                          <Badge>{med.dosage}</Badge>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Frequency:</span> {med.frequency}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Time:</span> {med.timeOfDay.join(', ')}
                          </div>
                          {med.instructions && (
                            <div className="col-span-2">
                              <span className="text-muted-foreground">Instructions:</span> {med.instructions}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>

      {/* Add Medication Dialog */}
      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
            <DialogDescription>
              Enter the details of your medication to set up reminders.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" placeholder="Medication name" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dosage" className="text-right">
                Dosage
              </Label>
              <Input id="dosage" placeholder="e.g. 10mg" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="frequency" className="text-right">
                Frequency
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="twice-daily">Twice Daily</SelectItem>
                  <SelectItem value="three-times-daily">Three Times Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="as-needed">As Needed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="time" className="text-right">
                Time of Day
              </Label>
              <div className="col-span-3 flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Morning
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Afternoon
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Evening
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  Bedtime
                </Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="instructions" className="text-right">
                Instructions
              </Label>
              <Input id="instructions" placeholder="e.g. Take with food" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="refill-reminder" className="text-right">
                Refill Reminder
              </Label>
              <div className="flex items-center space-x-2 col-span-3">
                <Switch id="refill-reminder" />
                <Label htmlFor="refill-reminder">Enable refill reminders</Label>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddMedication}>Add Medication</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Medication Details Dialog */}
      <Dialog open={!!selectedMed} onOpenChange={(open) => !open && setSelectedMed(null)}>
        {selectedMed && (
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{selectedMed.name} Details</DialogTitle>
              <DialogDescription>
                View and manage your medication details
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-muted rounded-md">
                <div>
                  <h3 className="font-medium text-lg">{selectedMed.name}</h3>
                  <p className="text-muted-foreground">{selectedMed.dosage}</p>
                </div>
                <Badge variant="outline">{selectedMed.frequency}</Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-1">Start Date</h4>
                  <p>{selectedMed.startDate}</p>
                </div>
                {selectedMed.endDate && (
                  <div>
                    <h4 className="text-sm font-medium mb-1">End Date</h4>
                    <p>{selectedMed.endDate}</p>
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-medium mb-1">Time of Day</h4>
                  <p>{selectedMed.timeOfDay.join(', ')}</p>
                </div>
                {selectedMed.refillDate && (
                  <div>
                    <h4 className="text-sm font-medium mb-1">Next Refill</h4>
                    <p>{selectedMed.refillDate}</p>
                  </div>
                )}
              </div>
              
              {selectedMed.instructions && (
                <div>
                  <h4 className="text-sm font-medium mb-1">Instructions</h4>
                  <p className="p-3 bg-muted/50 rounded-md">{selectedMed.instructions}</p>
                </div>
              )}
              
              <div className="flex justify-between mt-6">
                <Button variant="outline">Edit</Button>
                <Button variant="destructive">Delete</Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </motion.div>
  );
};

export default MedicationReminder;
