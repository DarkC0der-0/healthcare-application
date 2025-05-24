import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type EducationalResource = {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'tutorial' | 'quiz';
  category: string;
  thumbnail?: string;
  duration?: string;
  author?: string;
  date: string;
  tags: string[];
  featured?: boolean;
  progress?: number;
};

const HealthEducationContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Sample educational resources
  const resources: EducationalResource[] = [
    {
      id: '1',
      title: 'Understanding Hypertension: Causes, Symptoms, and Management',
      description: 'Learn about high blood pressure, its risk factors, and how to manage it effectively through lifestyle changes and medication.',
      type: 'article',
      category: 'Heart Health',
      author: 'Dr. Emily Chen',
      date: '2025-04-15',
      tags: ['hypertension', 'blood pressure', 'heart health'],
      featured: true
    },
    {
      id: '2',
      title: 'Diabetes Management: A Comprehensive Guide',
      description: 'A detailed guide on managing diabetes through diet, exercise, medication, and regular monitoring.',
      type: 'article',
      category: 'Diabetes',
      author: 'Dr. James Wilson',
      date: '2025-03-22',
      tags: ['diabetes', 'blood sugar', 'insulin'],
      featured: true
    },
    {
      id: '3',
      title: 'Healthy Eating for a Healthy Heart',
      description: 'Video guide on heart-healthy nutrition with practical tips and meal ideas.',
      type: 'video',
      category: 'Nutrition',
      thumbnail: '/images/healthy-eating.jpg',
      duration: '18:45',
      author: 'Sarah Johnson, RD',
      date: '2025-02-10',
      tags: ['nutrition', 'heart health', 'diet'],
      featured: true,
      progress: 65
    },
    {
      id: '4',
      title: 'Stress Management Techniques',
      description: 'Interactive tutorial on effective stress management techniques including meditation, deep breathing, and progressive muscle relaxation.',
      type: 'tutorial',
      category: 'Mental Health',
      duration: '25:30',
      author: 'Dr. Michael Brown',
      date: '2025-01-05',
      tags: ['stress', 'mental health', 'relaxation'],
      progress: 30
    },
    {
      id: '5',
      title: 'Understanding Your Lab Results',
      description: 'Learn how to interpret common laboratory test results and what they mean for your health.',
      type: 'article',
      category: 'Medical Knowledge',
      author: 'Dr. Lisa Wang',
      date: '2024-12-18',
      tags: ['lab tests', 'blood work', 'health metrics']
    },
    {
      id: '6',
      title: 'Exercise Basics for Beginners',
      description: 'Video guide on starting a safe and effective exercise routine for beginners.',
      type: 'video',
      category: 'Fitness',
      thumbnail: '/images/exercise-basics.jpg',
      duration: '22:15',
      author: 'Mark Davis, PT',
      date: '2024-11-30',
      tags: ['exercise', 'fitness', 'physical activity']
    },
    {
      id: '7',
      title: 'Sleep Hygiene: Improving Your Sleep Quality',
      description: 'Learn about the importance of good sleep habits and techniques to improve your sleep quality.',
      type: 'article',
      category: 'Sleep Health',
      author: 'Dr. Rachel Green',
      date: '2024-10-25',
      tags: ['sleep', 'insomnia', 'rest']
    },
    {
      id: '8',
      title: 'Nutrition Quiz: Test Your Knowledge',
      description: 'Interactive quiz to test your knowledge about nutrition basics and healthy eating habits.',
      type: 'quiz',
      category: 'Nutrition',
      duration: '10 questions',
      date: '2024-09-15',
      tags: ['nutrition', 'quiz', 'diet']
    }
  ];
  
  const categories = ['all', ...Array.from(new Set(resources.map(r => r.category)))];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'article':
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
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </motion.svg>
        );
      case 'video':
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
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
            <line x1="10" y1="8" x2="10" y2="16" />
            <line x1="14" y1="8" x2="14" y2="16" />
          </motion.svg>
        );
      case 'tutorial':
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
            className="text-green-500"
          >
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </motion.svg>
        );
      case 'quiz':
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
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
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
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
            <polyline points="13 2 13 9 20 9" />
          </motion.svg>
        );
    }
  };
  
  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'article':
        return <Badge className="bg-blue-500">Article</Badge>;
      case 'video':
        return <Badge className="bg-red-500">Video</Badge>;
      case 'tutorial':
        return <Badge className="bg-green-500">Tutorial</Badge>;
      case 'quiz':
        return <Badge className="bg-purple-500">Quiz</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };
  
  const filteredResources = resources
    .filter(resource => 
      (selectedCategory === 'all' || resource.category === selectedCategory) &&
      (searchQuery === '' || 
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  
  const featuredResources = filteredResources.filter(r => r.featured);
  const articleResources = filteredResources.filter(r => r.type === 'article');
  const videoResources = filteredResources.filter(r => r.type === 'video');
  const interactiveResources = filteredResources.filter(r => r.type === 'tutorial' || r.type === 'quiz');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6">
        <motion.div variants={fadeIn} className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Health Education</h1>
          <p className="text-muted-foreground">
            Access educational resources, articles, videos, and interactive tutorials about health conditions and wellness
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)} className="flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search for topics, conditions, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  variants={fadeIn}
                  custom={index * 0.1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>

          <Tabs defaultValue="featured" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="articles">Articles</TabsTrigger>
              <TabsTrigger value="videos">Videos</TabsTrigger>
              <TabsTrigger value="interactive">Interactive</TabsTrigger>
            </TabsList>
            
            <TabsContent value="featured" className="mt-4">
              {featuredResources.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {featuredResources.map((resource, index) => (
                    <motion.div
                      key={resource.id}
                      variants={fadeIn}
                      custom={index * 0.1}
                      whileHover={{ y: -5 }}
                      className="relative"
                    >
                      <Card className="h-full flex flex-col">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            {getTypeBadge(resource.type)}
                            <div className="flex space-x-1">
                              {resource.tags.slice(0, 2).map(tag => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <CardTitle className="text-lg mt-2">{resource.title}</CardTitle>
                          <CardDescription>
                            {resource.author && `By ${resource.author}`}
                            {resource.author && ' • '}
                            {formatDate(resource.date)}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {resource.description}
                          </p>
                          
                          {resource.progress !== undefined && (
                            <div className="mt-4 space-y-1">
                              <div className="flex justify-between text-xs">
                                <span>Progress</span>
                                <span>{resource.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${resource.progress}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className="h-full bg-primary"
                                />
                              </div>
                            </div>
                          )}
                        </CardContent>
                        <CardFooter className="mt-auto">
                          <Button className="w-full">
                            {resource.type === 'article' ? 'Read Article' : 
                             resource.type === 'video' ? 'Watch Video' : 
                             resource.type === 'quiz' ? 'Take Quiz' : 'Start Tutorial'}
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  variants={fadeIn}
                  className="text-center p-12 bg-muted/30 rounded-lg"
                >
                  <p>No featured resources match your search criteria.</p>
                </motion.div>
              )}
            </TabsContent>
            
            <TabsContent value="articles" className="mt-4">
              {articleResources.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  className="space-y-4"
                >
                  {articleResources.map((resource, index) => (
                    <motion.div
                      key={resource.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {getResourceIcon(resource.type)}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{resource.title}</h3>
                                <p className="text-muted-foreground text-sm">
                                  {resource.author && `By ${resource.author}`}
                                  {resource.author && ' • '}
                                  {formatDate(resource.date)}
                                </p>
                                <p className="text-sm mt-2 line-clamp-2">{resource.description}</p>
                                <div className="flex space-x-1 mt-2">
                                  {resource.tags.map(tag => (
                                    <Badge key={tag} variant="outline" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <Button size="sm">Read Article</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  variants={fadeIn}
                  className="text-center p-12 bg-muted/30 rounded-lg"
                >
                  <p>No articles match your search criteria.</p>
                </motion.div>
              )}
            </TabsContent>
            
            <TabsContent value="videos" className="mt-4">
              {videoResources.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {videoResources.map((resource, index) => (
                    <motion.div
                      key={resource.id}
                      variants={fadeIn}
                      custom={index * 0.1}
                      className="relative"
                    >
                      <Card className="overflow-hidden">
                        <div className="relative aspect-video bg-muted">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer"
                            >
                              <motion.svg
                                variants={pulseAnimation}
                                width="24" 
                                height="24" 
                                viewBox="0 0 24 24" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                                className="text-white ml-1"
                              >
                                <polygon points="5 3 19 12 5 21 5 3" />
                              </motion.svg>
                            </motion.div>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium">{resource.title}</h3>
                              <p className="text-muted-foreground text-sm">
                                {resource.author && `By ${resource.author}`}
                                {resource.duration && ` • ${resource.duration}`}
                              </p>
                            </div>
                            {getTypeBadge(resource.type)}
                          </div>
                          
                          {resource.progress !== undefined && (
                            <div className="mt-4 space-y-1">
                              <div className="flex justify-between text-xs">
                                <span>Progress</span>
                                <span>{resource.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${resource.progress}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className="h-full bg-primary"
                                />
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  variants={fadeIn}
                  className="text-center p-12 bg-muted/30 rounded-lg"
                >
                  <p>No videos match your search criteria.</p>
                </motion.div>
              )}
            </TabsContent>
            
            <TabsContent value="interactive" className="mt-4">
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                className="mb-6"
              >
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">Interactive Learning Hub</h3>
                        <p className="text-muted-foreground">
                          Explore interactive 3D models of human body systems to enhance your understanding of anatomy and physiology.
                        </p>
                      </div>
                      <Button size="lg" className="mt-2 md:mt-0" asChild>
                        <a href="/health-education/interactive">Explore 3D Models</a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              {interactiveResources.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {interactiveResources.map((resource, index) => (
                    <motion.div
                      key={resource.id}
                      variants={rotate3d}
                      custom={index * 0.1}
                      whileHover="hover"
                      className="relative"
                    >
                      <Card>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            {getTypeBadge(resource.type)}
                            <Badge variant="outline">
                              {resource.duration}
                            </Badge>
                          </div>
                          <CardTitle className="mt-2">{resource.title}</CardTitle>
                          <CardDescription>
                            {resource.author && `By ${resource.author}`}
                            {resource.author && ' • '}
                            {formatDate(resource.date)}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {resource.description}
                          </p>
                          
                          {resource.progress !== undefined && (
                            <div className="mt-4 space-y-1">
                              <div className="flex justify-between text-xs">
                                <span>Progress</span>
                                <span>{resource.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${resource.progress}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className="h-full bg-primary"
                                />
                              </div>
                            </div>
                          )}
                        </CardContent>
                        <CardFooter>
                          <Button className="w-full">
                            {resource.type === 'quiz' ? 'Take Quiz' : 'Start Tutorial'}
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  variants={fadeIn}
                  className="text-center p-12 bg-muted/30 rounded-lg"
                >
                  <p>No interactive resources match your search criteria.</p>
                </motion.div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.2)} className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Personalized Recommendations</CardTitle>
              <CardDescription>
                Based on your health profile and recent activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-blue-50">
                  <div className="flex items-start space-x-3">
                    <motion.svg 
                      variants={pulseAnimation}
                      className="text-blue-500 mt-1"
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </motion.svg>
                    <div>
                      <h3 className="font-medium">Managing Hypertension Through Diet</h3>
                      <p className="text-sm">
                        Based on your recent blood pressure readings, this article may be helpful.
                      </p>
                      <Button variant="link" className="p-0 h-auto text-sm mt-1">Read Article</Button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg bg-green-50">
                  <div className="flex items-start space-x-3">
                    <motion.svg 
                      variants={pulseAnimation}
                      className="text-green-500 mt-1"
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                      <line x1="8" y1="2" x2="8" y2="18" />
                      <line x1="16" y1="6" x2="16" y2="22" />
                    </motion.svg>
                    <div>
                      <h3 className="font-medium">Medication Adherence Tutorial</h3>
                      <p className="text-sm">
                        This interactive guide can help you stay on track with your medications.
                      </p>
                      <Button variant="link" className="p-0 h-auto text-sm mt-1">Start Tutorial</Button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg bg-red-50">
                  <div className="flex items-start space-x-3">
                    <motion.svg 
                      variants={pulseAnimation}
                      className="text-red-500 mt-1"
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                      <line x1="10" y1="8" x2="10" y2="16" />
                      <line x1="14" y1="8" x2="14" y2="16" />
                    </motion.svg>
                    <div>
                      <h3 className="font-medium">Low-Impact Exercise for Joint Health</h3>
                      <p className="text-sm">
                        This video demonstrates exercises that are gentle on your joints.
                      </p>
                      <Button variant="link" className="p-0 h-auto text-sm mt-1">Watch Video</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HealthEducationContent;
