import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer } from '@/utils/animation-utils';

type Language = {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean;
};

const LanguageSelector: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [showLanguageDialog, setShowLanguageDialog] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>({
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸'
  });
  
  // Sample languages data
  const languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', rtl: true },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' }
  ];
  
  const popularLanguages = languages.slice(0, 6);
  
  const handleSelectLanguage = (language: Language) => {
    setSelectedLanguage(language);
    setOpen(false);
    
    // In a real app, this would change the application language
    console.log(`Changing language to: ${language.name} (${language.code})`);
  };
  
  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <motion.button
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-1 px-2 py-1 rounded-md hover:bg-muted"
          >
            <span className="text-lg">{selectedLanguage.flag}</span>
            <span className="text-sm font-medium">{selectedLanguage.name}</span>
            <motion.svg
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="ml-1"
            >
              <path d="m6 9 6 6 6-6" />
            </motion.svg>
          </motion.button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-[200px]" align="end">
          <Command>
            <CommandList>
              <CommandGroup heading="Popular Languages">
                <AnimatePresence>
                  {popularLanguages.map((language, index) => (
                    <motion.div
                      key={language.code}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <CommandItem
                        onSelect={() => handleSelectLanguage(language)}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <span className="text-lg">{language.flag}</span>
                        <span>{language.name}</span>
                        {language.code === selectedLanguage.code && (
                          <motion.svg
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="h-4 w-4 ml-auto"
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </motion.svg>
                        )}
                      </CommandItem>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </CommandGroup>
              <CommandGroup>
                <CommandItem
                  onSelect={() => {
                    setOpen(false);
                    setShowLanguageDialog(true);
                  }}
                  className="flex items-center space-x-2 cursor-pointer text-primary"
                >
                  <motion.svg
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.5 }}
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </motion.svg>
                  <span>All Languages</span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      
      <Dialog open={showLanguageDialog} onOpenChange={setShowLanguageDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Select Language</DialogTitle>
            <DialogDescription>
              Choose your preferred language for the application interface
            </DialogDescription>
          </DialogHeader>
          
          <Command className="rounded-lg border shadow-md">
            <CommandInput placeholder="Search language..." />
            <CommandList>
              <CommandEmpty>No language found.</CommandEmpty>
              <CommandGroup className="max-h-[300px] overflow-auto">
                <AnimatePresence>
                  {languages.map((language, index) => (
                    <motion.div
                      key={language.code}
                      variants={slideIn('right', index * 0.02)}
                      initial="hidden"
                      animate="visible"
                    >
                      <CommandItem
                        onSelect={() => {
                          handleSelectLanguage(language);
                          setShowLanguageDialog(false);
                        }}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <span className="text-lg">{language.flag}</span>
                        <div className="flex flex-col">
                          <span>{language.name}</span>
                          <span className="text-xs text-muted-foreground">{language.nativeName}</span>
                        </div>
                        {language.code === selectedLanguage.code && (
                          <motion.svg
                            variants={drawPath}
                            initial="hidden"
                            animate="visible"
                            className="h-4 w-4 ml-auto text-primary"
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </motion.svg>
                        )}
                      </CommandItem>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </CommandGroup>
            </CommandList>
          </Command>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLanguageDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LanguageSelector;
