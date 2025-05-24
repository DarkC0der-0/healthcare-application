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
import { fadeIn, slideIn, staggerContainer } from '@/utils/animation-utils';

const AddVaccinationForm: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/vaccination-records');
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
          <h1 className="text-3xl font-bold">Add Vaccination Record</h1>
          <p className="text-muted-foreground">
            Add details about a vaccination you've received to keep your records up to date
          </p>
        </motion.div>

        <motion.div variants={fadeIn}>
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>Vaccination Information</CardTitle>
                <CardDescription>
                  Enter the details of your vaccination
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="vaccine-name">Vaccine Name</Label>
                    <Select defaultValue="">
                      <SelectTrigger>
                        <SelectValue placeholder="Select vaccine" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="covid-19-pfizer">COVID-19 (Pfizer)</SelectItem>
                        <SelectItem value="covid-19-moderna">COVID-19 (Moderna)</SelectItem>
                        <SelectItem value="covid-19-jj">COVID-19 (Johnson & Johnson)</SelectItem>
                        <SelectItem value="influenza">Influenza (Seasonal)</SelectItem>
                        <SelectItem value="tdap">Tdap (Tetanus, Diphtheria, Pertussis)</SelectItem>
                        <SelectItem value="mmr">MMR (Measles, Mumps, Rubella)</SelectItem>
                        <SelectItem value="hepatitis-a">Hepatitis A</SelectItem>
                        <SelectItem value="hepatitis-b">Hepatitis B</SelectItem>
                        <SelectItem value="pneumococcal">Pneumococcal</SelectItem>
                        <SelectItem value="shingles">Shingles (Shingrix)</SelectItem>
                        <SelectItem value="other">Other (Please specify)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="other-vaccine">Other Vaccine (if applicable)</Label>
                    <Input id="other-vaccine" placeholder="Enter vaccine name" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date of Vaccination</Label>
                    <DatePicker />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="dose-number">Dose Number</Label>
                    <div className="flex space-x-4">
                      <Select defaultValue="1">
                        <SelectTrigger className="w-24">
                          <SelectValue placeholder="Dose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="4">4</SelectItem>
                          <SelectItem value="booster">Booster</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Select defaultValue="1">
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Total doses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 dose total</SelectItem>
                          <SelectItem value="2">2 doses total</SelectItem>
                          <SelectItem value="3">3 doses total</SelectItem>
                          <SelectItem value="4">4 doses total</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="provider">Healthcare Provider</Label>
                    <Input id="provider" placeholder="Name of doctor or clinic" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="Where you received the vaccine" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="lot-number">Lot Number (if available)</Label>
                    <Input id="lot-number" placeholder="Vaccine lot number" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="expiration">Expiration Date (if available)</Label>
                    <DatePicker />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Any additional information or side effects experienced"
                    className="min-h-[100px]"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Upload Vaccination Card (optional)</Label>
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
                        Drag and drop your vaccination card or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Supports JPG, PNG, PDF up to 5MB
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
                  onClick={() => router.push('/vaccination-records')}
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
                    'Save Vaccination Record'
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

export default AddVaccinationForm;
