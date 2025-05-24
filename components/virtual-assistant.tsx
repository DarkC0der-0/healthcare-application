import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { fadeIn, slideIn, rotate3d, drawPath, scaleIn, staggerContainer, floatAnimation, pulseAnimation } from '@/utils/animation-utils';

type Message = {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  isLoading?: boolean;
};

type QuickAction = {
  id: string;
  label: string;
  action: () => void;
};

type SuggestionCategory = {
  id: string;
  name: string;
  suggestions: string[];
};

const VirtualAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I am your healthcare assistant. How can I help you today?',
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Quick actions
  const quickActions: QuickAction[] = [
    {
      id: 'appointments',
      label: 'Book Appointment',
      action: () => handleSendMessage('I want to book an appointment')
    },
    {
      id: 'prescriptions',
      label: 'Refill Prescription',
      action: () => handleSendMessage('I need to refill my prescription')
    },
    {
      id: 'symptoms',
      label: 'Check Symptoms',
      action: () => handleSendMessage('I want to check my symptoms')
    },
    {
      id: 'insurance',
      label: 'Insurance Question',
      action: () => handleSendMessage('I have a question about my insurance')
    }
  ];
  
  // Suggestion categories
  const suggestionCategories: SuggestionCategory[] = [
    {
      id: 'general',
      name: 'General',
      suggestions: [
        'What are your hours?',
        'How do I update my information?',
        'Can I get a copy of my medical records?'
      ]
    },
    {
      id: 'appointments',
      name: 'Appointments',
      suggestions: [
        'How do I schedule an appointment?',
        'Can I reschedule my appointment?',
        'What should I bring to my appointment?'
      ]
    },
    {
      id: 'medications',
      name: 'Medications',
      suggestions: [
        'How do I refill my prescription?',
        'Are there any side effects to my medication?',
        'Can I get a generic version of my medication?'
      ]
    }
  ];
  
  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleSendMessage = (content: string = input) => {
    if (!content.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simulate assistant response
    setTimeout(() => {
      const assistantResponse = getAssistantResponse(content);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        content: assistantResponse,
        sender: 'assistant',
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1500);
  };
  
  const getAssistantResponse = (userMessage: string): string => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes('appointment')) {
      return "I'd be happy to help you with an appointment! You can schedule, reschedule, or cancel appointments through our appointment page. Would you like me to direct you there now?";
    }
    
    if (lowerCaseMessage.includes('prescription') || lowerCaseMessage.includes('refill')) {
      return "To refill a prescription, please provide your prescription number or the name of the medication. You can also visit the prescriptions page to manage all your medications.";
    }
    
    if (lowerCaseMessage.includes('symptom')) {
      return "I can help you check your symptoms. Please tell me what symptoms you're experiencing, or I can direct you to our symptom checker tool for a more comprehensive assessment.";
    }
    
    if (lowerCaseMessage.includes('insurance')) {
      return "For insurance questions, I'll need to know more about your specific concern. Are you asking about coverage, claims, or something else?";
    }
    
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return "Hello! How can I assist you with your healthcare needs today?";
    }
    
    if (lowerCaseMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with?";
    }
    
    return "I'm here to help with your healthcare needs. You can ask me about appointments, prescriptions, symptoms, insurance, and more. How can I assist you today?";
  };
  
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Floating button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg ${
            isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary/90'
          }`}
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <motion.svg 
              variants={drawPath}
              initial="hidden"
              animate="visible"
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
            </motion.svg>
          )}
        </motion.button>
      </motion.div>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-full max-w-md z-50"
          >
            <Card className="shadow-xl border-primary/10 overflow-hidden h-[600px] flex flex-col">
              <CardHeader className="bg-primary/5 border-b">
                <div className="flex items-center">
                  <Avatar className="h-10 w-10 mr-3">
                    <AvatarImage src="/assets/assistant-avatar.png" alt="AI Assistant" />
                    <AvatarFallback className="bg-primary text-primary-foreground">AI</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">Healthcare Assistant</CardTitle>
                    <CardDescription>
                      <span className="flex items-center">
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="h-2 w-2 rounded-full bg-green-500 mr-2"
                        />
                        Online
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 overflow-y-auto p-4">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="space-y-4"
                >
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      variants={message.sender === 'user' ? slideIn('left') : slideIn('right')}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        }`}
                      >
                        <p>{message.content}</p>
                        <div 
                          className={`text-xs mt-1 ${
                            message.sender === 'user' 
                              ? 'text-primary-foreground/70' 
                              : 'text-muted-foreground'
                          }`}
                        >
                          {formatTime(message.timestamp)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <motion.div
                      variants={fadeIn}
                      className="flex justify-start"
                    >
                      <div className="max-w-[80%] rounded-lg p-3 bg-muted">
                        <div className="flex space-x-2">
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'loop', delay: 0 }}
                            className="h-2 w-2 rounded-full bg-muted-foreground"
                          />
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'loop', delay: 0.2 }}
                            className="h-2 w-2 rounded-full bg-muted-foreground"
                          />
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'loop', delay: 0.4 }}
                            className="h-2 w-2 rounded-full bg-muted-foreground"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </motion.div>
              </CardContent>
              
              <div className="p-4 border-t">
                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  className="mb-4"
                >
                  <h4 className="text-sm font-medium mb-2">Quick Actions</h4>
                  <div className="flex flex-wrap gap-2">
                    {quickActions.map((action) => (
                      <motion.button
                        key={action.id}
                        variants={scaleIn}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={action.action}
                        className="px-3 py-1 text-sm bg-primary/10 hover:bg-primary/20 rounded-full"
                      >
                        {action.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
                
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          onClick={() => handleSendMessage()} 
                          size="icon" 
                          disabled={!input.trim()}
                        >
                          <motion.svg
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            width="18" 
                            height="18" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="m22 2-7 20-4-9-9-4Z" />
                            <path d="M22 2 11 13" />
                          </motion.svg>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Send message</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
              
              <motion.div
                variants={slideIn('up')}
                initial="hidden"
                animate="visible"
                className="p-4 bg-muted/30 border-t"
              >
                <h4 className="text-sm font-medium mb-2">Common Questions</h4>
                <div className="flex overflow-x-auto pb-2 space-x-2">
                  {suggestionCategories.map((category) => (
                    <motion.div
                      key={category.id}
                      variants={fadeIn}
                      className="flex-shrink-0"
                    >
                      <Badge variant="outline" className="mb-2">{category.name}</Badge>
                      <div className="flex flex-col space-y-1">
                        {category.suggestions.map((suggestion, index) => (
                          <motion.button
                            key={index}
                            variants={slideIn('right', index * 0.1)}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleSendMessage(suggestion)}
                            className="text-sm text-left px-2 py-1 hover:bg-muted rounded-md whitespace-nowrap"
                          >
                            {suggestion}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VirtualAssistant;
