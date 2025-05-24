import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { fadeIn, slideIn, rotate3d, drawPath, scaleIn, staggerContainer, waveAnimation, gradientFlow } from '@/utils/animation-utils';

type BodyPart = {
  id: string;
  name: string;
  svgPath: string;
};

type Symptom = {
  id: string;
  name: string;
  bodyParts: string[];
  description: string;
  severity?: number;
  duration?: string;
  selected: boolean;
};

type Assessment = {
  condition: string;
  probability: number;
  description: string;
  recommendation: string;
  urgency: 'low' | 'medium' | 'high' | 'emergency';
};

const SymptomChecker: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [assessmentResults, setAssessmentResults] = useState<Assessment[] | null>(null);
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [additionalInfo, setAdditionalInfo] = useState<string>('');
  const [isAssessing, setIsAssessing] = useState<boolean>(false);
  
  // Sample body parts data
  const bodyParts: BodyPart[] = [
    { id: 'head', name: 'Head', svgPath: 'M12 2a8 8 0 0 0-8 8v1a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-1a8 8 0 0 0-8-8z' },
    { id: 'chest', name: 'Chest', svgPath: 'M6 11v-4a6 6 0 1 1 12 0v4M6 15h12M6 19h12' },
    { id: 'abdomen', name: 'Abdomen', svgPath: 'M6 11v8a6 6 0 0 0 12 0v-8' },
    { id: 'back', name: 'Back', svgPath: 'M9 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM8 20V9m8 11V9' },
    { id: 'arms', name: 'Arms', svgPath: 'M7 6l-3 3m13-3 3 3M5 21l5-5m9 5-5-5' },
    { id: 'legs', name: 'Legs', svgPath: 'M8 13v8m8-8v8M4 7l4 6m12-6-4 6' },
    { id: 'skin', name: 'Skin', svgPath: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' },
  ];
  
  // Sample symptoms data
  const symptoms: Symptom[] = [
    { id: 's1', name: 'Headache', bodyParts: ['head'], description: 'Pain in the head or upper neck', selected: false },
    { id: 's2', name: 'Fever', bodyParts: ['skin'], description: 'Elevated body temperature', selected: false },
    { id: 's3', name: 'Cough', bodyParts: ['chest'], description: 'Sudden expulsion of air from the lungs', selected: false },
    { id: 's4', name: 'Shortness of breath', bodyParts: ['chest'], description: 'Difficulty breathing or catching your breath', selected: false },
    { id: 's5', name: 'Nausea', bodyParts: ['abdomen'], description: 'Feeling of sickness with an inclination to vomit', selected: false },
    { id: 's6', name: 'Abdominal pain', bodyParts: ['abdomen'], description: 'Pain felt in the area between the chest and groin', selected: false },
    { id: 's7', name: 'Back pain', bodyParts: ['back'], description: 'Pain in the back, often in the lower or upper back', selected: false },
    { id: 's8', name: 'Joint pain', bodyParts: ['arms', 'legs'], description: 'Pain, stiffness, or swelling in or around a joint', selected: false },
    { id: 's9', name: 'Rash', bodyParts: ['skin'], description: 'Area of irritated or swollen skin', selected: false },
    { id: 's10', name: 'Dizziness', bodyParts: ['head'], description: 'Feeling faint, lightheaded, or unsteady', selected: false },
    { id: 's11', name: 'Fatigue', bodyParts: ['chest', 'arms', 'legs'], description: 'Extreme tiredness or lack of energy', selected: false },
    { id: 's12', name: 'Sore throat', bodyParts: ['head'], description: 'Pain or irritation in the throat', selected: false },
  ];
  
  // Filter symptoms based on selected body part
  const filteredSymptoms = selectedBodyPart 
    ? symptoms.filter(symptom => symptom.bodyParts.includes(selectedBodyPart))
    : symptoms;
  
  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms(prev => {
      const symptom = symptoms.find(s => s.id === symptomId);
      if (!symptom) return prev;
      
      const isAlreadySelected = prev.some(s => s.id === symptomId);
      
      if (isAlreadySelected) {
        return prev.filter(s => s.id !== symptomId);
      } else {
        return [...prev, { ...symptom, selected: true }];
      }
    });
  };
  
  const handleAssessment = () => {
    setIsAssessing(true);
    
    // Simulate assessment process
    setTimeout(() => {
      // Sample assessment results based on selected symptoms
      const results: Assessment[] = [];
      
      if (selectedSymptoms.some(s => s.id === 's3' || s.id === 's4')) {
        results.push({
          condition: 'Respiratory Infection',
          probability: 75,
          description: 'Infection affecting the respiratory system, which could be viral or bacterial.',
          recommendation: 'Rest, hydration, and over-the-counter medications for symptom relief. Consult a doctor if symptoms persist or worsen.',
          urgency: 'medium'
        });
      }
      
      if (selectedSymptoms.some(s => s.id === 's1') && selectedSymptoms.some(s => s.id === 's10')) {
        results.push({
          condition: 'Migraine',
          probability: 65,
          description: 'A headache of varying intensity, often accompanied by nausea and sensitivity to light and sound.',
          recommendation: 'Rest in a dark, quiet room. Over-the-counter pain relievers may help. Consult a doctor for recurring migraines.',
          urgency: 'low'
        });
      }
      
      if (selectedSymptoms.some(s => s.id === 's5' || s.id === 's6')) {
        results.push({
          condition: 'Gastroenteritis',
          probability: 70,
          description: 'Inflammation of the stomach and intestines, typically resulting from a viral or bacterial infection.',
          recommendation: 'Stay hydrated, rest, and eat bland foods. Seek medical attention if symptoms persist or if you become dehydrated.',
          urgency: 'medium'
        });
      }
      
      if (selectedSymptoms.some(s => s.id === 's2') && selectedSymptoms.some(s => s.id === 's3')) {
        results.push({
          condition: 'Influenza',
          probability: 80,
          description: 'A contagious respiratory illness caused by influenza viruses.',
          recommendation: 'Rest, hydration, and over-the-counter fever reducers. Consult a doctor if symptoms are severe or you are at high risk for complications.',
          urgency: 'medium'
        });
      }
      
      if (selectedSymptoms.some(s => s.id === 's9')) {
        results.push({
          condition: 'Allergic Reaction',
          probability: 60,
          description: 'An immune system response to a substance that the body mistakenly identifies as harmful.',
          recommendation: 'Avoid the allergen if known. Over-the-counter antihistamines may help. Seek immediate medical attention if experiencing difficulty breathing or swelling of the face, lips, or tongue.',
          urgency: 'low'
        });
      }
      
      if (selectedSymptoms.some(s => s.id === 's4') && selectedSymptoms.some(s => s.id === 's10')) {
        results.push({
          condition: 'Possible Cardiac Issue',
          probability: 40,
          description: 'Symptoms that could potentially be related to heart problems.',
          recommendation: 'Seek immediate medical attention, especially if experiencing chest pain, severe shortness of breath, or if symptoms are new or severe.',
          urgency: 'high'
        });
      }
      
      // If no specific conditions match, provide a general assessment
      if (results.length === 0) {
        results.push({
          condition: 'Non-specific Symptoms',
          probability: 50,
          description: 'Your symptoms is not clearly point to a specific condition.',
          recommendation: 'Monitor your symptoms. If they persist or worsen, consult a healthcare provider.',
          urgency: 'low'
        });
      }
      
      setAssessmentResults(results);
      setIsAssessing(false);
      setStep(3);
    }, 3000);
  };
  
  const resetChecker = () => {
    setStep(1);
    setSelectedBodyPart(null);
    setSelectedSymptoms([]);
    setAssessmentResults(null);
    setAge('');
    setGender('');
    setAdditionalInfo('');
  };
  
  const getUrgencyBadge = (urgency: 'low' | 'medium' | 'high' | 'emergency') => {
    const urgencyMap = {
      low: { color: 'bg-green-100 text-green-800', label: 'Low Urgency' },
      medium: { color: 'bg-yellow-100 text-yellow-800', label: 'Medium Urgency' },
      high: { color: 'bg-orange-100 text-orange-800', label: 'High Urgency' },
      emergency: { color: 'bg-red-100 text-red-800', label: 'Emergency' }
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${urgencyMap[urgency].color}`}>
        {urgencyMap[urgency].label}
      </span>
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
          <h2 className="text-2xl font-bold">Symptom Checker</h2>
          {step > 1 && (
            <Button variant="outline" onClick={resetChecker}>
              Start Over
            </Button>
          )}
        </motion.div>

        <motion.div 
          variants={slideIn('up', 0.1)}
          className="w-full"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                {step === 1 && "Select Body Area & Symptoms"}
                {step === 2 && "Additional Information"}
                {step === 3 && "Assessment Results"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Identify where you're experiencing symptoms"}
                {step === 2 && "Help us better understand your symptoms"}
                {step === 3 && "Based on the information you provided"}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              {/* Step 1: Body Part Selection and Symptoms */}
              {step === 1 && (
                <motion.div
                  variants={staggerContainer}
                  className="space-y-6"
                >
                  <motion.div variants={fadeIn} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Where are you experiencing symptoms?</h3>
                      <motion.div 
                        variants={staggerContainer}
                        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                      >
                        {bodyParts.map((part, index) => (
                          <motion.div
                            key={part.id}
                            variants={scaleIn}
                            whileHover={{ scale: 1.05 }}
                            className={`cursor-pointer p-3 rounded-lg border flex flex-col items-center justify-center ${
                              selectedBodyPart === part.id ? 'border-primary bg-primary/5' : 'border-muted'
                            }`}
                            onClick={() => setSelectedBodyPart(part.id)}
                          >
                            <motion.svg 
                              variants={drawPath}
                              initial="hidden"
                              animate="visible"
                              width="40" 
                              height="40" 
                              viewBox="0 0 24 24" 
                              fill="none" 
                              stroke="currentColor" 
                              strokeWidth="1.5" 
                              strokeLinecap="round" 
                              strokeLinejoin="round"
                              className={selectedBodyPart === part.id ? 'text-primary' : 'text-muted-foreground'}
                            >
                              <path d={part.svgPath} />
                            </motion.svg>
                            <span className="mt-2 text-sm font-medium">{part.name}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-4">Select your symptoms</h3>
                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                        {filteredSymptoms.length > 0 ? (
                          filteredSymptoms.map((symptom, index) => (
                            <motion.div
                              key={symptom.id}
                              variants={slideIn('right', index * 0.05)}
                              className={`flex items-start space-x-3 p-3 rounded-lg border ${
                                selectedSymptoms.some(s => s.id === symptom.id) 
                                  ? 'border-primary bg-primary/5' 
                                  : 'border-muted'
                              }`}
                            >
                              <Checkbox 
                                id={symptom.id} 
                                checked={selectedSymptoms.some(s => s.id === symptom.id)}
                                onCheckedChange={() => handleSymptomToggle(symptom.id)}
                              />
                              <div className="flex-1">
                                <Label htmlFor={symptom.id} className="font-medium cursor-pointer">
                                  {symptom.name}
                                </Label>
                                <p className="text-sm text-muted-foreground">{symptom.description}</p>
                              </div>
                            </motion.div>
                          ))
                        ) : (
                          <motion.div
                            variants={fadeIn}
                            className="text-center p-6"
                          >
                            {selectedBodyPart ? (
                              <p>No symptoms found for this body part. Please select another area or continue.</p>
                            ) : (
                              <p>Please select a body part to see related symptoms.</p>
                            )}
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                  
                  {selectedSymptoms.length > 0 && (
                    <motion.div
                      variants={slideIn('up')}
                      className="pt-4 border-t"
                    >
                      <h3 className="text-lg font-medium mb-3">Selected Symptoms</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedSymptoms.map((symptom) => (
                          <Badge 
                            key={symptom.id}
                            variant="secondary"
                            className="flex items-center gap-1 px-3 py-1.5"
                          >
                            {symptom.name}
                            <button 
                              className="ml-1 text-muted-foreground hover:text-foreground"
                              onClick={() => handleSymptomToggle(symptom.id)}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                              </svg>
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
              
              {/* Step 2: Additional Information */}
              {step === 2 && (
                <motion.div
                  variants={staggerContainer}
                  className="space-y-6"
                >
                  <motion.div variants={fadeIn}>
                    <h3 className="text-lg font-medium mb-4">About You</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input 
                          id="age" 
                          type="number" 
                          placeholder="Enter your age"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select value={gender} onValueChange={setGender}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div variants={slideIn('up', 0.1)}>
                    <h3 className="text-lg font-medium mb-4">Symptom Details</h3>
                    <div className="space-y-4">
                      {selectedSymptoms.map((symptom, index) => (
                        <motion.div
                          key={symptom.id}
                          variants={fadeIn}
                          className="p-4 border rounded-lg"
                        >
                          <h4 className="font-medium">{symptom.name}</h4>
                          
                          <div className="mt-3 space-y-4">
                            <div className="space-y-2">
                              <Label>Severity</Label>
                              <div className="flex items-center space-x-2">
                                <span className="text-sm">Mild</span>
                                <Slider
                                  defaultValue={[3]}
                                  max={10}
                                  step={1}
                                  className="flex-1"
                                />
                                <span className="text-sm">Severe</span>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Duration</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="hours">Hours</SelectItem>
                                  <SelectItem value="days">Days</SelectItem>
                                  <SelectItem value="weeks">Weeks</SelectItem>
                                  <SelectItem value="months">Months</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  <motion.div variants={slideIn('up', 0.2)}>
                    <div className="space-y-2">
                      <Label htmlFor="additional-info">Additional Information</Label>
                      <Textarea 
                        id="additional-info" 
                        placeholder="Any other details that might be relevant..."
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}
              
              {/* Step 3: Assessment Results */}
              {step === 3 && assessmentResults && (
                <motion.div
                  variants={staggerContainer}
                  className="space-y-6"
                >
                  <motion.div variants={fadeIn} className="mb-4">
                    <Alert className="bg-blue-50 text-blue-800 border-blue-200">
                      <AlertTitle className="text-blue-800">Important Disclaimer</AlertTitle>
                      <AlertDescription className="text-blue-700">
                        This assessment is not a medical diagnosis. Always consult with a healthcare professional for proper evaluation.
                      </AlertDescription>
                    </Alert>
                  </motion.div>
                  
                  <motion.div variants={staggerContainer} className="space-y-4">
                    {assessmentResults.map((result, index) => (
                      <motion.div
                        key={index}
                        variants={slideIn('up', index * 0.1)}
                        className="border rounded-lg overflow-hidden"
                      >
                        <div className="p-4 bg-muted/30">
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-medium">{result.condition}</h3>
                            {getUrgencyBadge(result.urgency)}
                          </div>
                          <div className="mt-2">
                            <div className="flex items-center">
                              <div className="text-sm font-medium mr-2">Match:</div>
                              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${result.probability}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className={`h-full ${
                                    result.probability > 70 
                                      ? 'bg-green-500' 
                                      : result.probability > 40 
                                        ? 'bg-yellow-500' 
                                        : 'bg-red-500'
                                  }`}
                                />
                              </div>
                              <div className="ml-2 text-sm font-medium">{result.probability}%</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-4">
                          <div className="mb-3">
                            <h4 className="text-sm font-medium text-muted-foreground">Description</h4>
                            <p>{result.description}</p>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-muted-foreground">Recommendation</h4>
                            <p>{result.recommendation}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                  
                  <motion.div 
                    variants={scaleIn}
                    className="mt-6 flex justify-center"
                  >
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90"
                    >
                      Book an Appointment
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </CardContent>
            
            <CardFooter className="flex justify-between border-t p-6">
              {step > 1 && (
                <Button 
                  variant="outline" 
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </Button>
              )}
              
              {step === 1 && (
                <Button 
                  onClick={() => setStep(2)} 
                  disabled={selectedSymptoms.length === 0}
                >
                  Continue
                </Button>
              )}
              
              {step === 2 && (
                <Button 
                  onClick={handleAssessment}
                  disabled={isAssessing}
                >
                  {isAssessing ? (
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
                      Analyzing Symptoms...
                    </>
                  ) : (
                    'Get Assessment'
                  )}
                </Button>
              )}
            </CardFooter>
          </Card>
        </motion.div>
        
        {/* Animated Human Body Background */}
        <motion.div 
          variants={fadeIn}
          className="fixed -z-10 bottom-0 right-0 w-[500px] h-[500px] opacity-5 pointer-events-none"
        >
          <motion.svg
            width="100%"
            height="100%"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M12 2a8 8 0 0 0-8 8v1a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-1a8 8 0 0 0-8-8z"
              variants={waveAnimation}
            />
            <motion.path
              d="M10 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
              variants={waveAnimation}
            />
            <motion.path
              d="M14 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
              variants={waveAnimation}
            />
            <motion.path
              d="M9 16c.5.5 1.5 1 3 1s2.5-.5 3-1"
              variants={waveAnimation}
            />
            <motion.path
              d="M6 11v8a6 6 0 0 0 12 0v-8"
              variants={waveAnimation}
            />
            <motion.path
              d="M6 19l-2 3h16l-2-3"
              variants={waveAnimation}
            />
          </motion.svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SymptomChecker;
