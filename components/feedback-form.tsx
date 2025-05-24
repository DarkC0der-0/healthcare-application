import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { fadeIn, slideIn, rotate3d, scaleIn, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type FeedbackCategory = 'general' | 'appointment' | 'doctor' | 'facility' | 'app' | 'other';
type SatisfactionLevel = 'very-dissatisfied' | 'dissatisfied' | 'neutral' | 'satisfied' | 'very-satisfied';

const FeedbackForm: React.FC = () => {
  const [category, setCategory] = useState<FeedbackCategory>('general');
  const [satisfaction, setSatisfaction] = useState<SatisfactionLevel | null>(null);
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setCategory('general');
        setSatisfaction(null);
        setSubject('');
        setMessage('');
        setContactInfo('');
        setIsAnonymous(false);
        setIsSubmitted(false);
      }, 5000);
    }, 2000);
  };
  
  const getSatisfactionEmoji = (level: SatisfactionLevel) => {
    switch (level) {
      case 'very-dissatisfied': return '😠';
      case 'dissatisfied': return '🙁';
      case 'neutral': return '😐';
      case 'satisfied': return '🙂';
      case 'very-satisfied': return '😄';
    }
  };
  
  const getSatisfactionLabel = (level: SatisfactionLevel) => {
    switch (level) {
      case 'very-dissatisfied': return 'Very Dissatisfied';
      case 'dissatisfied': return 'Dissatisfied';
      case 'neutral': return 'Neutral';
      case 'satisfied': return 'Satisfied';
      case 'very-satisfied': return 'Very Satisfied';
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-4">
        <motion.div variants={fadeIn}>
          <h2 className="text-2xl font-bold">Feedback</h2>
          <p className="text-muted-foreground">
            We value your feedback to improve our services
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full"
            >
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <motion.div
                    animate={{ 
                      scale: [0.8, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  </motion.div>
                  <h3 className="text-xl font-bold text-green-800">Thank You for Your Feedback!</h3>
                  <p className="text-green-700 mt-2">
                    Your feedback has been submitted successfully. We appreciate your input and will use it to improve our services.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              variants={fadeIn}
              className="w-full"
            >
              <Card>
                <form onSubmit={handleSubmit}>
                  <CardHeader>
                    <CardTitle>Share Your Experience</CardTitle>
                    <CardDescription>
                      Let us know what you think about our services, facilities, or application
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <motion.div
                      variants={staggerContainer}
                      className="space-y-6"
                    >
                      <motion.div variants={slideIn('right')}>
                        <Label htmlFor="category" className="text-base">Feedback Category</Label>
                        <Select 
                          value={category} 
                          onValueChange={(value) => setCategory(value as FeedbackCategory)}
                        >
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Feedback</SelectItem>
                            <SelectItem value="appointment">Appointment Experience</SelectItem>
                            <SelectItem value="doctor">Doctor/Provider Feedback</SelectItem>
                            <SelectItem value="facility">Facility Feedback</SelectItem>
                            <SelectItem value="app">Application/Website Feedback</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </motion.div>
                      
                      <motion.div variants={slideIn('right', 0.1)}>
                        <Label className="text-base">How satisfied are you?</Label>
                        <div className="mt-3">
                          <RadioGroup 
                            value={satisfaction || ''} 
                            onValueChange={(value) => setSatisfaction(value as SatisfactionLevel)}
                            className="flex flex-wrap gap-1 sm:gap-2"
                          >
                            {(['very-dissatisfied', 'dissatisfied', 'neutral', 'satisfied', 'very-satisfied'] as SatisfactionLevel[]).map((level) => (
                              <motion.div
                                key={level}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 min-w-[80px]"
                              >
                                <Label
                                  htmlFor={level}
                                  className={`flex flex-col items-center justify-center p-3 rounded-lg border cursor-pointer transition-all ${
                                    satisfaction === level 
                                      ? 'border-primary bg-primary/5' 
                                      : 'border-muted hover:border-muted-foreground/20'
                                  }`}
                                >
                                  <motion.span 
                                    animate={satisfaction === level ? {
                                      scale: [1, 1.2, 1],
                                      rotate: [0, 5, -5, 0]
                                    } : {}}
                                    transition={{ duration: 0.5 }}
                                    className="text-2xl mb-1"
                                  >
                                    {getSatisfactionEmoji(level)}
                                  </motion.span>
                                  <RadioGroupItem 
                                    value={level} 
                                    id={level} 
                                    className="sr-only" 
                                  />
                                  <span className="text-xs text-center">{getSatisfactionLabel(level)}</span>
                                </Label>
                              </motion.div>
                            ))}
                          </RadioGroup>
                        </div>
                      </motion.div>
                      
                      <motion.div variants={slideIn('right', 0.2)}>
                        <Label htmlFor="subject" className="text-base">Subject</Label>
                        <Input 
                          id="subject" 
                          placeholder="Brief subject of your feedback"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="mt-1.5"
                        />
                      </motion.div>
                      
                      <motion.div variants={slideIn('right', 0.3)}>
                        <Label htmlFor="message" className="text-base">Your Feedback</Label>
                        <Textarea 
                          id="message" 
                          placeholder="Please share your detailed feedback, suggestions, or concerns..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="mt-1.5 min-h-[120px]"
                        />
                      </motion.div>
                      
                      <motion.div variants={slideIn('right', 0.4)}>
                        <div className="flex items-center space-x-2 mb-3">
                          <Checkbox 
                            id="anonymous" 
                            checked={isAnonymous}
                            onCheckedChange={(checked) => {
                              setIsAnonymous(!!checked);
                              if (checked) setContactInfo('');
                            }}
                          />
                          <Label htmlFor="anonymous">Submit anonymously</Label>
                        </div>
                        
                        {!isAnonymous && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <Label htmlFor="contact" className="text-base">Contact Information (Optional)</Label>
                            <Input 
                              id="contact" 
                              placeholder="Email or phone number for follow-up"
                              value={contactInfo}
                              onChange={(e) => setContactInfo(e.target.value)}
                              className="mt-1.5"
                            />
                            <p className="text-sm text-muted-foreground mt-1">
                              We'll only use this to follow up on your feedback if needed
                            </p>
                          </motion.div>
                        )}
                      </motion.div>
                    </motion.div>
                  </CardContent>
                  
                  <CardFooter className="flex justify-between border-t p-6">
                    <Button variant="outline" type="button">
                      Cancel
                    </Button>
                    <Button 
                      type="submit"
                      disabled={!message || isSubmitting || !satisfaction}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                            </svg>
                          </motion.div>
                          Submitting...
                        </>
                      ) : (
                        'Submit Feedback'
                      )}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.div 
          variants={slideIn('up', 0.5)}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Why Your Feedback Matters</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                <motion.div
                  variants={rotate3d}
                  whileHover="hover"
                  className="flex flex-col items-center text-center p-4"
                >
                  <motion.div
                    variants={pulseAnimation}
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
                      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                    </svg>
                  </motion.div>
                  <h3 className="font-medium">Improve Services</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your feedback helps us identify areas where we can improve our healthcare services.
                  </p>
                </motion.div>
                
                <motion.div
                  variants={rotate3d}
                  whileHover="hover"
                  className="flex flex-col items-center text-center p-4"
                >
                  <motion.div
                    variants={pulseAnimation}
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </motion.div>
                  <h3 className="font-medium">Patient-Centered Care</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    We're committed to patient-centered care and value your perspective to enhance your experience.
                  </p>
                </motion.div>
                
                <motion.div
                  variants={rotate3d}
                  whileHover="hover"
                  className="flex flex-col items-center text-center p-4"
                >
                  <motion.div
                    variants={pulseAnimation}
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </motion.div>
                  <h3 className="font-medium">Continuous Improvement</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your insights drive our continuous improvement process and help us deliver better healthcare.
                  </p>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default FeedbackForm;
