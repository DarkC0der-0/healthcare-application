import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type LabResult = {
  id: string;
  testName: string;
  testDate: string;
  category: 'blood' | 'imaging' | 'pathology' | 'urine' | 'other';
  status: 'completed' | 'pending' | 'processing';
  provider: string;
  isAbnormal: boolean;
  isViewed: boolean;
  values?: {
    name: string;
    value: string;
    unit: string;
    referenceRange: string;
    isAbnormal: boolean;
  }[];
  summary?: string;
  notes?: string;
};

const LabResultsContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('recent');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  
  // Sample lab results data
  const labResults: LabResult[] = [
    {
      id: '1',
      testName: 'Complete Blood Count (CBC)',
      testDate: '2025-05-10',
      category: 'blood',
      status: 'completed',
      provider: 'Dr. Emily Chen',
      isAbnormal: false,
      isViewed: true,
      values: [
        { name: 'White Blood Cell Count', value: '7.5', unit: 'x10^9/L', referenceRange: '4.5-11.0', isAbnormal: false },
        { name: 'Red Blood Cell Count', value: '4.8', unit: 'x10^12/L', referenceRange: '4.5-5.9', isAbnormal: false },
        { name: 'Hemoglobin', value: '14.2', unit: 'g/dL', referenceRange: '13.5-17.5', isAbnormal: false },
        { name: 'Hematocrit', value: '42', unit: '%', referenceRange: '41-50', isAbnormal: false },
        { name: 'Platelet Count', value: '250', unit: 'x10^9/L', referenceRange: '150-450', isAbnormal: false }
      ],
      summary: 'All values within normal range.'
    },
    {
      id: '2',
      testName: 'Lipid Panel',
      testDate: '2025-05-10',
      category: 'blood',
      status: 'completed',
      provider: 'Dr. Emily Chen',
      isAbnormal: true,
      isViewed: true,
      values: [
        { name: 'Total Cholesterol', value: '210', unit: 'mg/dL', referenceRange: '<200', isAbnormal: true },
        { name: 'LDL Cholesterol', value: '130', unit: 'mg/dL', referenceRange: '<100', isAbnormal: true },
        { name: 'HDL Cholesterol', value: '45', unit: 'mg/dL', referenceRange: '>40', isAbnormal: false },
        { name: 'Triglycerides', value: '150', unit: 'mg/dL', referenceRange: '<150', isAbnormal: false }
      ],
      summary: 'Elevated total cholesterol and LDL levels.',
      notes: 'Recommend lifestyle modifications and follow-up in 3 months.'
    },
    {
      id: '3',
      testName: 'Chest X-Ray',
      testDate: '2025-04-28',
      category: 'imaging',
      status: 'completed',
      provider: 'Dr. James Wilson',
      isAbnormal: false,
      isViewed: true,
      summary: 'No acute cardiopulmonary process. Clear lung fields bilaterally. Normal heart size and mediastinal contour.',
      notes: 'Routine follow-up recommended in one year.'
    },
    {
      id: '4',
      testName: 'Urinalysis',
      testDate: '2025-04-15',
      category: 'urine',
      status: 'completed',
      provider: 'Dr. Sarah Johnson',
      isAbnormal: false,
      isViewed: false,
      values: [
        { name: 'Color', value: 'Yellow', unit: '', referenceRange: 'Yellow', isAbnormal: false },
        { name: 'Clarity', value: 'Clear', unit: '', referenceRange: 'Clear', isAbnormal: false },
        { name: 'pH', value: '6.0', unit: '', referenceRange: '4.5-8.0', isAbnormal: false },
        { name: 'Protein', value: 'Negative', unit: '', referenceRange: 'Negative', isAbnormal: false },
        { name: 'Glucose', value: 'Negative', unit: '', referenceRange: 'Negative', isAbnormal: false },
        { name: 'Ketones', value: 'Negative', unit: '', referenceRange: 'Negative', isAbnormal: false },
        { name: 'Blood', value: 'Negative', unit: '', referenceRange: 'Negative', isAbnormal: false }
      ],
      summary: 'Normal urinalysis results.'
    },
    {
      id: '5',
      testName: 'Thyroid Function Panel',
      testDate: '2025-03-22',
      category: 'blood',
      status: 'completed',
      provider: 'Dr. Emily Chen',
      isAbnormal: false,
      isViewed: true,
      values: [
        { name: 'TSH', value: '2.5', unit: 'mIU/L', referenceRange: '0.4-4.0', isAbnormal: false },
        { name: 'Free T4', value: '1.2', unit: 'ng/dL', referenceRange: '0.8-1.8', isAbnormal: false },
        { name: 'Free T3', value: '3.1', unit: 'pg/mL', referenceRange: '2.3-4.2', isAbnormal: false }
      ],
      summary: 'Normal thyroid function.'
    },
    {
      id: '6',
      testName: 'MRI - Right Knee',
      testDate: '2025-05-18',
      category: 'imaging',
      status: 'pending',
      provider: 'Dr. Michael Brown',
      isAbnormal: false,
      isViewed: false
    }
  ];
  
  const filteredResults = labResults
    .filter(result => 
      (filterCategory === 'all' || result.category === filterCategory) &&
      (result.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
       result.provider.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => new Date(b.testDate).getTime() - new Date(a.testDate).getTime());
  
  const recentResults = filteredResults.filter(result => result.status === 'completed').slice(0, 5);
  const pendingResults = filteredResults.filter(result => result.status !== 'completed');
  const abnormalResults = filteredResults.filter(result => result.isAbnormal);
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const getCategoryIcon = (category: 'blood' | 'imaging' | 'pathology' | 'urine' | 'other') => {
    switch (category) {
      case 'blood':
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
            className="text-red-500"
          >
            <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2" />
            <path d="M8.5 2h7" />
            <path d="M14.5 16h-5" />
          </motion.svg>
        );
      case 'imaging':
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
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </motion.svg>
        );
      case 'pathology':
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
            className="text-purple-500"
          >
            <path d="M21 11H7.5a2.5 2.5 0 0 1 0-5h11a2.5 2.5 0 0 0 0-5H4" />
            <path d="M3 11h13.5a2.5 2.5 0 0 1 0 5h-11a2.5 2.5 0 0 0 0 5H21" />
          </motion.svg>
        );
      case 'urine':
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
            <path d="M10 2v7.31" />
            <path d="M14 9.3V2" />
            <path d="M8.5 2h7" />
            <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
            <path d="M5.58 16.5h12.85" />
          </motion.svg>
        );
      default:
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
            className="text-gray-500"
          >
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </motion.svg>
        );
    }
  };
  
  const getStatusBadge = (status: 'completed' | 'pending' | 'processing') => {
    switch (status) {
      case 'completed':
        return <Badge variant="default">Completed</Badge>;
      case 'pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'processing':
        return <Badge variant="secondary">Processing</Badge>;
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
          <h1 className="text-3xl font-bold">Lab Results</h1>
          <p className="text-muted-foreground">
            View and manage your laboratory test results and diagnostic reports
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Input 
                placeholder="Search tests or providers..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-xs"
              />
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="blood">Blood Tests</SelectItem>
                  <SelectItem value="imaging">Imaging</SelectItem>
                  <SelectItem value="pathology">Pathology</SelectItem>
                  <SelectItem value="urine">Urinalysis</SelectItem>
                  <SelectItem value="other">Other Tests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>Schedule New Test</Button>
          </div>
          
          <Tabs defaultValue="recent" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="recent">Recent Results</TabsTrigger>
              <TabsTrigger value="pending">Pending Tests</TabsTrigger>
              <TabsTrigger value="abnormal">Abnormal Results</TabsTrigger>
            </TabsList>
            
            <TabsContent value="recent" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {recentResults.length > 0 ? (
                  recentResults.map((result, index) => (
                    <motion.div
                      key={result.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                      onClick={() => setSelectedResult(result)}
                    >
                      <Card className={`cursor-pointer transition-all hover:border-primary ${
                        !result.isViewed ? 'border-blue-300 bg-blue-50/50' : ''
                      } ${result.isAbnormal ? 'border-l-4 border-l-red-500' : ''}`}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getCategoryIcon(result.category)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium flex items-center">
                                  {result.testName}
                                  {!result.isViewed && (
                                    <Badge variant="default" className="ml-2 bg-blue-500">New</Badge>
                                  )}
                                </h3>
                                <p className="text-muted-foreground">
                                  {formatDate(result.testDate)} • {result.provider}
                                </p>
                                {result.isAbnormal && (
                                  <Badge variant="outline" className="mt-1 text-red-500 border-red-200 bg-red-50">
                                    Abnormal Results
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center">
                              {getStatusBadge(result.status)}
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
                          
                          {result.summary && (
                            <div className="mt-4 pt-4 border-t text-sm">
                              <p className="font-medium">Summary:</p>
                              <p className="text-muted-foreground">{result.summary}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    variants={fadeIn}
                    className="text-center p-12 bg-muted/30 rounded-lg"
                  >
                    <p>No results found matching your criteria.</p>
                  </motion.div>
                )}
              </motion.div>
              
              <motion.div variants={fadeIn} className="flex justify-center mt-6">
                <Button variant="outline">View All Results</Button>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="pending" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {pendingResults.length > 0 ? (
                  pendingResults.map((result, index) => (
                    <motion.div
                      key={result.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getCategoryIcon(result.category)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{result.testName}</h3>
                                <p className="text-muted-foreground">
                                  Scheduled: {formatDate(result.testDate)} • {result.provider}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {getStatusBadge(result.status)}
                              <Button variant="outline" size="sm">Track</Button>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-sm text-muted-foreground">
                                  {result.status === 'pending' ? 'Appointment scheduled' : 'Sample collected, processing'}
                                </p>
                              </div>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">Reschedule</Button>
                                <Button variant="ghost" size="sm" className="text-red-500">Cancel</Button>
                              </div>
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
                    <p>No pending tests at this time.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="abnormal" className="mt-4 space-y-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {abnormalResults.length > 0 ? (
                  abnormalResults.map((result, index) => (
                    <motion.div
                      key={result.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                      onClick={() => setSelectedResult(result)}
                    >
                      <Card className="cursor-pointer transition-all hover:border-primary border-l-4 border-l-red-500">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getCategoryIcon(result.category)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{result.testName}</h3>
                                <p className="text-muted-foreground">
                                  {formatDate(result.testDate)} • {result.provider}
                                </p>
                                <Badge variant="outline" className="mt-1 text-red-500 border-red-200 bg-red-50">
                                  Abnormal Results
                                </Badge>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <Button variant="outline" size="sm">Follow Up</Button>
                            </div>
                          </div>
                          
                          {result.values && (
                            <div className="mt-4 pt-4 border-t">
                              <div className="space-y-2">
                                {result.values
                                  .filter(v => v.isAbnormal)
                                  .map((value, i) => (
                                    <div key={i} className="flex justify-between text-sm">
                                      <span className="font-medium">{value.name}</span>
                                      <div>
                                        <span className="text-red-500 font-medium">{value.value} {value.unit}</span>
                                        <span className="text-muted-foreground ml-2">
                                          (Reference: {value.referenceRange})
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          )}
                          
                          {result.notes && (
                            <div className="mt-4 pt-4 border-t text-sm">
                              <p className="font-medium">Provider Notes:</p>
                              <p className="text-muted-foreground">{result.notes}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    variants={fadeIn}
                    className="text-center p-12 bg-muted/30 rounded-lg"
                  >
                    <p>No abnormal results found.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
        
        <motion.div 
          variants={slideIn('up', 0.2)}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Test History</CardTitle>
              <CardDescription>
                Complete history of your lab tests and diagnostic procedures
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          {getCategoryIcon(result.category)}
                          <span>{result.testName}</span>
                          {result.isAbnormal && (
                            <span className="ml-2 h-2 w-2 rounded-full bg-red-500" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(result.testDate)}</TableCell>
                      <TableCell>
                        {result.category.charAt(0).toUpperCase() + result.category.slice(1)}
                      </TableCell>
                      <TableCell>{result.provider}</TableCell>
                      <TableCell>{getStatusBadge(result.status)}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedResult(result)}
                          disabled={result.status !== 'completed'}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Export Results</Button>
              <Button variant="outline">Print Selected</Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
      
      {/* Lab Result Detail Dialog */}
      <Dialog open={!!selectedResult} onOpenChange={(open) => !open && setSelectedResult(null)}>
        {selectedResult && (
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>{selectedResult.testName}</DialogTitle>
              <DialogDescription>
                {formatDate(selectedResult.testDate)} • {selectedResult.provider}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              {selectedResult.values && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead>Reference Range</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedResult.values.map((value, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{value.name}</TableCell>
                        <TableCell>
                          <span className={value.isAbnormal ? 'text-red-500 font-bold' : ''}>
                            {value.value} {value.unit}
                          </span>
                        </TableCell>
                        <TableCell>{value.referenceRange}</TableCell>
                        <TableCell>
                          {value.isAbnormal ? (
                            <Badge variant="outline" className="text-red-500 border-red-200 bg-red-50">
                              Abnormal
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-green-500 border-green-200 bg-green-50">
                              Normal
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
              
              {selectedResult.summary && (
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Summary</h3>
                  <p className="text-muted-foreground">{selectedResult.summary}</p>
                </div>
              )}
              
              {selectedResult.notes && (
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Provider Notes</h3>
                  <p className="text-muted-foreground">{selectedResult.notes}</p>
                </div>
              )}
              
              {selectedResult.category === 'imaging' && (
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Images</h3>
                  <div className="aspect-video bg-muted flex items-center justify-center rounded-md">
                    <p className="text-muted-foreground">Image viewer would be displayed here</p>
                  </div>
                </div>
              )}
            </div>
            
            <DialogFooter className="flex justify-between">
              <div className="flex space-x-2">
                <Button variant="outline">Print</Button>
                <Button variant="outline">Download</Button>
                <Button variant="outline">Share</Button>
              </div>
              <Button onClick={() => setSelectedResult(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </motion.div>
  );
};

export default LabResultsContent;
