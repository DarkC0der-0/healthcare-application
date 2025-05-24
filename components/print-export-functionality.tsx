import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { fadeIn, slideIn, rotate3d, scaleIn, staggerContainer } from '@/utils/animation-utils';

type ExportFormat = 'pdf' | 'csv' | 'json' | 'fhir';
type RecordType = 'medical-history' | 'prescriptions' | 'lab-results' | 'appointments' | 'immunizations' | 'billing';

const PrintExportFunctionality: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('export');
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('pdf');
  const [selectedRecords, setSelectedRecords] = useState<RecordType[]>([]);
  const [dateRange, setDateRange] = useState<string>('all-time');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  
  const recordTypes = [
    { id: 'medical-history', label: 'Medical History' },
    { id: 'prescriptions', label: 'Prescriptions' },
    { id: 'lab-results', label: 'Lab Results' },
    { id: 'appointments', label: 'Appointments' },
    { id: 'immunizations', label: 'Immunizations' },
    { id: 'billing', label: 'Billing Records' }
  ];
  
  const handleRecordToggle = (recordType: RecordType) => {
    setSelectedRecords(prev => 
      prev.includes(recordType)
        ? prev.filter(r => r !== recordType)
        : [...prev, recordType]
    );
  };
  
  const handleExport = () => {
    setIsProcessing(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsProcessing(false);
      // In a real app, this would trigger a download
      console.log(`Exporting ${selectedRecords.join(', ')} as ${selectedFormat}`);
    }, 2000);
  };
  
  const handlePrint = () => {
    setIsProcessing(true);
    
    // Simulate print process
    setTimeout(() => {
      setIsProcessing(false);
      // In a real app, this would open the print dialog
      console.log(`Printing ${selectedRecords.join(', ')}`);
    }, 1500);
  };
  
  const getFormatIcon = (format: ExportFormat) => {
    switch (format) {
      case 'pdf':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
            <path d="M10 9H8" />
          </svg>
        );
      case 'csv':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h2" />
            <path d="M8 17h2" />
            <path d="M14 13h2" />
            <path d="M14 17h2" />
          </svg>
        );
      case 'json':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
            <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
          </svg>
        );
      case 'fhir':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M12 18v-6" />
            <path d="M8 12h8" />
          </svg>
        );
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
        <motion.div variants={fadeIn} className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Print & Export Records</h2>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)}>
          <Card>
            <CardHeader>
              <CardTitle>Manage Your Medical Records</CardTitle>
              <CardDescription>
                Print or export your medical records for personal use or to share with healthcare providers
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Tabs defaultValue="export" value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="export">Export Records</TabsTrigger>
                  <TabsTrigger value="print">Print Records</TabsTrigger>
                </TabsList>
                
                <TabsContent value="export" className="space-y-4 mt-4">
                  <motion.div
                    variants={staggerContainer}
                    className="space-y-6"
                  >
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Export Format</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {(['pdf', 'csv', 'json', 'fhir'] as ExportFormat[]).map((format) => (
                          <motion.div
                            key={format}
                            variants={scaleIn}
                            whileHover={{ scale: 1.05 }}
                            className={`cursor-pointer p-4 rounded-lg border flex flex-col items-center justify-center ${
                              selectedFormat === format ? 'border-primary bg-primary/5' : 'border-muted'
                            }`}
                            onClick={() => setSelectedFormat(format)}
                          >
                            <div className={selectedFormat === format ? 'text-primary' : 'text-muted-foreground'}>
                              {getFormatIcon(format)}
                            </div>
                            <span className="mt-2 text-sm font-medium uppercase">{format}</span>
                            {format === 'fhir' && (
                              <Badge variant="outline" className="mt-1 text-xs">Healthcare Standard</Badge>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                    
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Select Records</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recordTypes.map((record) => (
                          <motion.div
                            key={record.id}
                            variants={slideIn('right')}
                            className="flex items-center space-x-3 p-3 rounded-lg border"
                          >
                            <Checkbox 
                              id={record.id} 
                              checked={selectedRecords.includes(record.id as RecordType)}
                              onCheckedChange={() => handleRecordToggle(record.id as RecordType)}
                            />
                            <Label htmlFor={record.id} className="font-medium cursor-pointer flex-1">
                              {record.label}
                            </Label>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                    
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Date Range</h3>
                      <Select value={dateRange} onValueChange={setDateRange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select date range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="last-month">Last Month</SelectItem>
                          <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                          <SelectItem value="last-year">Last Year</SelectItem>
                          <SelectItem value="all-time">All Time</SelectItem>
                          <SelectItem value="custom">Custom Range</SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>
                    
                    <motion.div variants={scaleIn}>
                      <Alert className="bg-blue-50 border-blue-200">
                        <AlertTitle className="text-blue-800">Privacy Notice</AlertTitle>
                        <AlertDescription className="text-blue-700">
                          Exported files may contain sensitive health information. Please store them securely and share only with trusted parties.
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  </motion.div>
                </TabsContent>
                
                <TabsContent value="print" className="space-y-4 mt-4">
                  <motion.div
                    variants={staggerContainer}
                    className="space-y-6"
                  >
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Select Records to Print</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recordTypes.map((record) => (
                          <motion.div
                            key={record.id}
                            variants={slideIn('right')}
                            className="flex items-center space-x-3 p-3 rounded-lg border"
                          >
                            <Checkbox 
                              id={`print-${record.id}`} 
                              checked={selectedRecords.includes(record.id as RecordType)}
                              onCheckedChange={() => handleRecordToggle(record.id as RecordType)}
                            />
                            <Label htmlFor={`print-${record.id}`} className="font-medium cursor-pointer flex-1">
                              {record.label}
                            </Label>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                    
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Print Options</h3>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <Checkbox id="print-header" defaultChecked />
                          <Label htmlFor="print-header">Include header and footer</Label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Checkbox id="print-charts" defaultChecked />
                          <Label htmlFor="print-charts">Include charts and graphs</Label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Checkbox id="print-notes" defaultChecked />
                          <Label htmlFor="print-notes">Include doctor's notes</Label>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div variants={fadeIn}>
                      <h3 className="text-lg font-medium mb-2">Date Range</h3>
                      <Select value={dateRange} onValueChange={setDateRange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select date range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="last-month">Last Month</SelectItem>
                          <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                          <SelectItem value="last-year">Last Year</SelectItem>
                          <SelectItem value="all-time">All Time</SelectItem>
                          <SelectItem value="custom">Custom Range</SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>
                  </motion.div>
                </TabsContent>
              </Tabs>
            </CardContent>
            
            <CardFooter className="flex justify-between border-t p-6">
              <Button variant="outline">Cancel</Button>
              <Button 
                onClick={activeTab === 'export' ? handleExport : handlePrint}
                disabled={selectedRecords.length === 0 || isProcessing}
              >
                {isProcessing ? (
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
                    {activeTab === 'export' ? 'Exporting...' : 'Preparing Print...'}
                  </>
                ) : (
                  activeTab === 'export' ? 'Export Records' : 'Print Records'
                )}
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
        
        <motion.div 
          variants={slideIn('up', 0.2)}
          className="mt-4"
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Exports</CardTitle>
              <CardDescription>
                Your recently exported or printed records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                variants={staggerContainer}
                className="space-y-3"
              >
                <motion.div
                  variants={fadeIn}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div>
                    <h4 className="font-medium">Complete Medical History</h4>
                    <p className="text-sm text-muted-foreground">PDF • 2.4 MB • Exported on May 18, 2025</p>
                  </div>
                  <Button variant="outline" size="sm">Download</Button>
                </motion.div>
                
                <motion.div
                  variants={fadeIn}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div>
                    <h4 className="font-medium">Prescription Records</h4>
                    <p className="text-sm text-muted-foreground">CSV • 156 KB • Exported on May 15, 2025</p>
                  </div>
                  <Button variant="outline" size="sm">Download</Button>
                </motion.div>
                
                <motion.div
                  variants={fadeIn}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div>
                    <h4 className="font-medium">Lab Results (Q1 2025)</h4>
                    <p className="text-sm text-muted-foreground">PDF • 1.1 MB • Printed on April 10, 2025</p>
                  </div>
                  <Button variant="outline" size="sm">Print Again</Button>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default PrintExportFunctionality;
