import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DatePicker } from './ui/date-picker';
import { Checkbox } from './ui/checkbox';
import { fadeIn, slideIn, staggerContainer } from '@/utils/animation-utils';

const AddMedicationForm: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/medication-management');
    }, 1500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6 max-w-3xl mx-auto">
        <motion.div variants={fadeIn} className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Add Medication</h1>
          <p className="text-muted-foreground">
            Add details about a medication you're taking to keep track of your prescriptions
          </p>
        </motion.div>

        <motion.div variants={fadeIn}>
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>Medication Information</CardTitle>
                <CardDescription>
                  Enter the details of your medication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="medication-name">Medication Name</Label>
                    <Input id="medication-name" placeholder="Enter medication name" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage</Label>
                    <div className="flex space-x-2">
                      <Input id="dosage" placeholder="e.g. 10" className="w-24" />
                      <Select defaultValue="mg">
                        <SelectTrigger className="w-24">
                          <SelectValue placeholder="Unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mg">mg</SelectItem>
                          <SelectItem value="mcg">mcg</SelectItem>
                          <SelectItem value="g">g</SelectItem>
                          <SelectItem value="ml">ml</SelectItem>
                          <SelectItem value="tablet">tablet</SelectItem>
                          <SelectItem value="capsule">capsule</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select defaultValue="">
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="once-daily">Once daily</SelectItem>
                        <SelectItem value="twice-daily">Twice daily</SelectItem>
                        <SelectItem value="three-times-daily">Three times daily</SelectItem>
                        <SelectItem value="four-times-daily">Four times daily</SelectItem>
                        <SelectItem value="every-other-day">Every other day</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="as-needed">As needed</SelectItem>
                        <SelectItem value="custom">Custom schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="route">Administration Route</Label>
                    <Select defaultValue="">
                      <SelectTrigger>
                        <SelectValue placeholder="Select route" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="oral">Oral</SelectItem>
                        <SelectItem value="topical">Topical</SelectItem>
                        <SelectItem value="injection">Injection</SelectItem>
                        <SelectItem value="inhaled">Inhaled</SelectItem>
                        <SelectItem value="sublingual">Sublingual</SelectItem>
                        <SelectItem value="rectal">Rectal</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date</Label>
                    <DatePicker />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date (if applicable)</Label>
                    <DatePicker />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="prescribed-by">Prescribed By</Label>
                    <Input id="prescribed-by" placeholder="Doctor or healthcare provider" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="pharmacy">Pharmacy</Label>
                    <Input id="pharmacy" placeholder="Where you fill your prescription" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="refills">Refills Remaining</Label>
                    <Input id="refills" type="number" min="0" placeholder="Number of refills" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="next-refill">Next Refill Date</Label>
                    <DatePicker />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="instructions">Instructions</Label>
                  <Textarea 
                    id="instructions" 
                    placeholder="Special instructions for taking this medication"
                    className="min-h-[100px]"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Known Side Effects (optional)</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-1" />
                      <label htmlFor="side-effect-1" className="text-sm">Nausea</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-2" />
                      <label htmlFor="side-effect-2" className="text-sm">Dizziness</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-3" />
                      <label htmlFor="side-effect-3" className="text-sm">Headache</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-4" />
                      <label htmlFor="side-effect-4" className="text-sm">Drowsiness</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-5" />
                      <label htmlFor="side-effect-5" className="text-sm">Dry mouth</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="side-effect-6" />
                      <label htmlFor="side-effect-6" className="text-sm">Fatigue</label>
                    </div>
                  </div>
                  <Input className="mt-2" placeholder="Other side effects" />
                </div>
                
                <div className="space-y-2">
                  <Label>Set Reminders</Label>
                  <div className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="reminder-enabled" defaultChecked />
                      <label htmlFor="reminder-enabled" className="text-sm font-medium">Enable medication reminders</label>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reminder-time-1" className="text-sm">Morning</Label>
                        <Input id="reminder-time-1" type="time" defaultValue="08:00" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reminder-time-2" className="text-sm">Evening</Label>
                        <Input id="reminder-time-2" type="time" defaultValue="20:00" />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="reminder-notification" defaultChecked />
                      <label htmlFor="reminder-notification" className="text-sm">Push notifications</label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="reminder-sms" />
                      <label htmlFor="reminder-sms" className="text-sm">SMS reminders</label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="reminder-email" />
                      <label htmlFor="reminder-email" className="text-sm">Email reminders</label>
                    </div>
                    
                    <Button variant="outline" size="sm" className="mt-2">
                      Advanced Reminder Settings
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Upload Medication Image (optional)</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center space-y-2">
                      <motion.svg 
                        whileHover={{ scale: 1.1 }}
                        className="text-muted-foreground"
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </motion.svg>
                      <p className="text-sm text-muted-foreground">
                        Drag and drop an image of your medication or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Supports JPG, PNG up to 5MB
                      </p>
                    </div>
                    <input type="file" className="hidden" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => router.push('/medication-management')}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="mr-2 h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </motion.svg>
                      Saving...
                    </>
                  ) : (
                    'Save Medication'
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default AddMedicationForm;
