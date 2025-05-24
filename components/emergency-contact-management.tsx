import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { fadeIn, slideIn, rotate3d, drawPath, scaleIn, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type EmergencyContact = {
  id: string;
  name: string;
  relationship: string;
  phoneNumber: string;
  email?: string;
  address?: string;
  isPrimary: boolean;
  canAccessMedicalInfo: boolean;
  notes?: string;
  lastUpdated: string;
};

const EmergencyContactManagement: React.FC = () => {
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      relationship: 'Spouse',
      phoneNumber: '(555) 123-4567',
      email: 'sarah.johnson@example.com',
      address: '123 Main St, Anytown, USA',
      isPrimary: true,
      canAccessMedicalInfo: true,
      notes: 'Works as a nurse at Memorial Hospital',
      lastUpdated: '2025-04-15'
    },
    {
      id: '2',
      name: 'Michael Smith',
      relationship: 'Brother',
      phoneNumber: '(555) 987-6543',
      email: 'michael.smith@example.com',
      isPrimary: false,
      canAccessMedicalInfo: true,
      lastUpdated: '2025-03-22'
    },
    {
      id: '3',
      name: 'Dr. Emily Chen',
      relationship: 'Primary Care Physician',
      phoneNumber: '(555) 456-7890',
      email: 'dr.chen@medicalcenter.com',
      address: '456 Health Ave, Anytown, USA',
      isPrimary: false,
      canAccessMedicalInfo: true,
      notes: 'Available for emergency consultations',
      lastUpdated: '2025-05-10'
    }
  ]);
  
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  const handleAddContact = () => {
    // In a real app, this would add the new contact
    setShowAddForm(false);
  };
  
  const handleEditContact = () => {
    // In a real app, this would update the contact
    setEditingContact(null);
  };
  
  const handleDeleteContact = (id: string) => {
    setContacts(contacts.filter(contact => contact.id !== id));
    setShowDeleteConfirm(null);
  };
  
  const handleSetPrimary = (id: string) => {
    setContacts(contacts.map(contact => ({
      ...contact,
      isPrimary: contact.id === id
    })));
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
          <h2 className="text-2xl font-bold">Emergency Contacts</h2>
          <Button onClick={() => setShowAddForm(true)}>Add Contact</Button>
        </motion.div>

        <motion.div variants={fadeIn} className="mb-4">
          <Alert className="bg-blue-50 border-blue-200">
            <motion.svg 
              variants={drawPath}
              initial="hidden"
              animate="visible"
              className="h-4 w-4 text-blue-600"
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </motion.svg>
            <AlertTitle className="text-blue-800">Important</AlertTitle>
            <AlertDescription className="text-blue-700">
              Keep your emergency contacts up to date. In case of emergency, these contacts will be notified and may be asked to make decisions on your behalf.
            </AlertDescription>
          </Alert>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.id}
              variants={slideIn('up', index * 0.1)}
              className="relative"
            >
              <Card className={`h-full ${contact.isPrimary ? 'border-primary' : ''}`}>
                {contact.isPrimary && (
                  <motion.div 
                    variants={scaleIn}
                    className="absolute -top-2 -right-2 z-10"
                  >
                    <Badge className="bg-primary text-primary-foreground">Primary</Badge>
                  </motion.div>
                )}
                
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{contact.name}</CardTitle>
                      <CardDescription>{contact.relationship}</CardDescription>
                    </div>
                    <div className="flex space-x-1">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setEditingContact(contact)}
                        className="p-1 rounded-full hover:bg-muted"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                          <path d="m15 5 4 4" />
                        </svg>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowDeleteConfirm(contact.id)}
                        className="p-1 rounded-full hover:bg-muted text-red-500"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                      </motion.button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pb-2">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <motion.svg 
                        variants={drawPath}
                        initial="hidden"
                        animate="visible"
                        className="h-4 w-4 mr-2 text-muted-foreground"
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </motion.svg>
                      <a href={`tel:${contact.phoneNumber}`} className="hover:underline">
                        {contact.phoneNumber}
                      </a>
                    </div>
                    
                    {contact.email && (
                      <div className="flex items-center">
                        <motion.svg 
                          variants={drawPath}
                          initial="hidden"
                          animate="visible"
                          className="h-4 w-4 mr-2 text-muted-foreground"
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </motion.svg>
                        <a href={`mailto:${contact.email}`} className="hover:underline truncate">
                          {contact.email}
                        </a>
                      </div>
                    )}
                    
                    {contact.address && (
                      <div className="flex items-start">
                        <motion.svg 
                          variants={drawPath}
                          initial="hidden"
                          animate="visible"
                          className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground"
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </motion.svg>
                        <span className="text-sm">{contact.address}</span>
                      </div>
                    )}
                    
                    {contact.notes && (
                      <div className="mt-2 pt-2 border-t">
                        <p className="text-sm text-muted-foreground">{contact.notes}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter className="flex justify-between pt-2">
                  <div className="text-xs text-muted-foreground">
                    Updated: {contact.lastUpdated}
                  </div>
                  
                  {!contact.isPrimary && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleSetPrimary(contact.id)}
                    >
                      Set as Primary
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
          
          <motion.div
            variants={fadeIn}
            whileHover={{ scale: 1.02 }}
            onClick={() => setShowAddForm(true)}
            className="cursor-pointer"
          >
            <Card className="h-full border-dashed flex flex-col items-center justify-center p-6">
              <motion.div
                variants={pulseAnimation}
                initial="hidden"
                animate="visible"
                className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </motion.div>
              <p className="text-center text-muted-foreground">Add a new emergency contact</p>
            </Card>
          </motion.div>
        </motion.div>
        
        <motion.div 
          variants={slideIn('up', 0.3)}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Medical Power of Attorney</CardTitle>
              <CardDescription>
                Designate someone to make medical decisions on your behalf if you're unable to do so.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Current Designee</h3>
                    <p className="text-muted-foreground">
                      {contacts.find(c => c.isPrimary)?.name || 'None designated'}
                    </p>
                  </div>
                  <Button variant="outline">Update Document</Button>
                </div>
                
                <Separator />
                
                <div className="flex items-start space-x-2">
                  <motion.svg 
                    variants={drawPath}
                    initial="hidden"
                    animate="visible"
                    className="h-5 w-5 mt-0.5 text-amber-500"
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
                  <p className="text-sm">
                    A Medical Power of Attorney is a legal document that designates a person of your choosing to make medical decisions for you in the event you cannot make them for yourself. It's an important part of advance care planning.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
      
      {/* Add Contact Dialog */}
      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Emergency Contact</DialogTitle>
            <DialogDescription>
              Add a new emergency contact to your profile.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" placeholder="Full name" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="relationship" className="text-right">
                Relationship
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select relationship" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spouse">Spouse</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="child">Child</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="friend">Friend</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">
                Phone
              </Label>
              <Input id="phone" placeholder="Phone number" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input id="email" type="email" placeholder="Email address" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="address" className="text-right">
                Address
              </Label>
              <Input id="address" placeholder="Address (optional)" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notes" className="text-right">
                Notes
              </Label>
              <Input id="notes" placeholder="Additional notes" className="col-span-3" />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="text-right">Options</div>
              <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="primary" />
                  <Label htmlFor="primary">Set as primary contact</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="medical-info" defaultChecked />
                  <Label htmlFor="medical-info">Can access medical information</Label>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddContact}>Add Contact</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Edit Contact Dialog */}
      <Dialog open={!!editingContact} onOpenChange={(open) => !open && setEditingContact(null)}>
        {editingContact && (
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit Contact</DialogTitle>
              <DialogDescription>
                Update information for {editingContact.name}
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Name
                </Label>
                <Input id="edit-name" defaultValue={editingContact.name} className="col-span-3" />
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-relationship" className="text-right">
                  Relationship
                </Label>
                <Select defaultValue={editingContact.relationship.toLowerCase()}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spouse">Spouse</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="child">Child</SelectItem>
                    <SelectItem value="sibling">Sibling</SelectItem>
                    <SelectItem value="friend">Friend</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-phone" className="text-right">
                  Phone
                </Label>
                <Input id="edit-phone" defaultValue={editingContact.phoneNumber} className="col-span-3" />
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-email" className="text-right">
                  Email
                </Label>
                <Input id="edit-email" type="email" defaultValue={editingContact.email} className="col-span-3" />
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-address" className="text-right">
                  Address
                </Label>
                <Input id="edit-address" defaultValue={editingContact.address} className="col-span-3" />
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-notes" className="text-right">
                  Notes
                </Label>
                <Input id="edit-notes" defaultValue={editingContact.notes} className="col-span-3" />
              </div>
              
              <div className="grid grid-cols-4 items-center gap-4">
                <div className="text-right">Options</div>
                <div className="col-span-3 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Switch id="edit-primary" checked={editingContact.isPrimary} />
                    <Label htmlFor="edit-primary">Set as primary contact</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="edit-medical-info" checked={editingContact.canAccessMedicalInfo} />
                    <Label htmlFor="edit-medical-info">Can access medical information</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingContact(null)}>
                Cancel
              </Button>
              <Button onClick={handleEditContact}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={!!showDeleteConfirm} onOpenChange={(open) => !open && setShowDeleteConfirm(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this contact? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            {showDeleteConfirm && (
              <div className="p-4 border rounded-md">
                <p className="font-medium">
                  {contacts.find(c => c.id === showDeleteConfirm)?.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {contacts.find(c => c.id === showDeleteConfirm)?.relationship}
                </p>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => showDeleteConfirm && handleDeleteContact(showDeleteConfirm)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default EmergencyContactManagement;
