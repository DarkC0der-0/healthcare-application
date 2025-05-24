import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

interface CategoryDetailContentProps {
  id: string;
}

const CategoryDetailContent: React.FC<CategoryDetailContentProps> = ({ id }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Decode category name from ID
  const categoryName = id.replace(/-/g, ' ').split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
  
  // Simulated resources for this category
  const resources = [
    {
      id: '1',
      title: 'Understanding Hypertension: Causes, Symptoms, and Management',
      description: 'Learn about high blood pressure, its risk factors, and how to manage it effectively through lifestyle changes and medication.',
      type: 'article',
      author: 'Dr. Emily Chen',
      date: '2025-04-15',
      tags: ['hypertension', 'blood pressure', 'heart health'],
      featured: true
    },
    {
      id: '2',
      title: 'Heart-Healthy Diet: Foods to Embrace and Avoid',
      description: 'A comprehensive guide to eating for optimal heart health, including foods to include and limit in your diet.',
      type: 'article',
      author: 'Sarah Johnson, RD',
      date: '2025-03-10',
      tags: ['nutrition', 'diet', 'heart health'],
      featured: true
    },
    {
      id: '3',
      title: 'Exercise and Cardiovascular Health',
      description: 'Video guide on the best exercises for heart health and how to incorporate them into your routine.',
      type: 'video',
      thumbnail: '/images/exercise-cardio.jpg',
      duration: '22:15',
      author: 'Mark Davis, PT',
      date: '2025-02-05',
      tags: ['exercise', 'fitness', 'heart health'],
      featured: true,
      progress: 45
    },
    {
      id: '4',
      title: 'Understanding ECG Results',
      description: 'Learn how to interpret basic ECG patterns and what they mean for your heart health.',
      type: 'article',
      author: 'Dr. James Wilson',
      date: '2025-01-20',
      tags: ['ECG', 'diagnostics', 'heart health']
    },
    {
      id: '5',
      title: 'Stress Management for Heart Health',
      description: 'Interactive tutorial on effective stress management techniques to protect your heart.',
      type: 'tutorial',
      duration: '15:30',
      author: 'Dr. Michael Brown',
      date: '2024-12-12',
      tags: ['stress', 'mental health', 'heart health'],
      progress: 0
    },
    {
      id: '6',
      title: 'Heart Health Quiz: Test Your Knowledge',
      description: 'Interactive quiz to test your knowledge about heart health basics.',
      type: 'quiz',
      duration: '10 questions',
      date: '2024-11-30',
      tags: ['quiz', 'heart health', 'education']
    },
    {
      id: '7',
      title: 'Cholesterol Management',
      description: 'Video guide on understanding and managing cholesterol levels for better heart health.',
      type: 'video',
      thumbnail: '/images/cholesterol.jpg',
      duration: '19:45',
      author: 'Dr. Lisa Wang',
      date: '2024-10-25',
      tags: ['cholesterol', 'lipids', 'heart health']
    },
    {
      id: '8',
      title: 'Heart-Healthy Cooking Demonstration',
      description: 'Watch a professional chef prepare delicious meals that are good for your heart.',
      type: 'video',
      thumbnail: '/images/cooking.jpg',
      duration: '32:10',
      author: 'Chef Robert Green',
      date: '2024-09-15',
      tags: ['cooking', 'nutrition', 'heart health']
    }
  ];
  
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
  
  const filteredResources = resources.filter(resource => 
    searchQuery === '' || 
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  const allResources = filteredResources;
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
        <motion.div variants={fadeIn} className="flex justify-between items-center">
          <div className="flex flex-col space-y-1">
            <h1 className="text-3xl font-bold">{categoryName}</h1>
            <p className="text-muted-foreground">
              Educational resources about {categoryName.toLowerCase()}
            </p>
          </div>
          <Button 
            variant="outline"
            onClick={() => router.push('/health-education')}
          >
            Back to All Categories
          </Button>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)} className="flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder={`Search ${categoryName} resources...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Resources</TabsTrigger>
              <TabsTrigger value="articles">Articles</TabsTrigger>
              <TabsTrigger value="videos">Videos</TabsTrigger>
              <TabsTrigger value="interactive">Interactive</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              {allResources.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {allResources.map((resource, index) => (
                    <motion.div
                      key={resource.id}
                      variants={fadeIn}
                      custom={index * 0.1}
                      whileHover={{ y: -5 }}
                      className="relative"
                      onClick={() => router.push(`/health-education/${resource.type}s/${resource.id}`)}
                    >
                      <Card className="h-full flex flex-col cursor-pointer">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            {getTypeBadge(resource.type)}
                            {resource.featured && (
                              <Badge variant="outline" className="bg-yellow-100">Featured</Badge>
                            )}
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
                          
                          {'progress' in resource && resource.progress !== undefined && (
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
                  <p>No resources match your search criteria.</p>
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
                      <Card className="cursor-pointer" onClick={() => router.push(`/health-education/articles/${resource.id}`)}>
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
                                <div className="flex flex-wrap gap-1 mt-2">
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
                      className="relative cursor-pointer"
                      onClick={() => router.push(`/health-education/videos/${resource.id}`)}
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
                          
                          {'progress' in resource && resource.progress !== undefined && (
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
                      className="relative cursor-pointer"
                      onClick={() => router.push(`/health-education/${resource.type}s/${resource.id}`)}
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
                          
                          {'progress' in resource && resource.progress !== undefined && (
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
              <CardTitle>About {categoryName}</CardTitle>
              <CardDescription>
                Learn more about this health topic
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">
                Heart health refers to the condition and functioning of your heart, which is one of the most vital organs in your body. 
                Maintaining good heart health is essential for overall wellbeing and longevity. This category provides resources to help 
                you understand how your heart works, common heart conditions, prevention strategies, and treatment options.
              </p>
              
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2">Key Topics</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <Badge variant="outline" className="justify-center">Blood Pressure</Badge>
                  <Badge variant="outline" className="justify-center">Cholesterol</Badge>
                  <Badge variant="outline" className="justify-center">Exercise</Badge>
                  <Badge variant="outline" className="justify-center">Diet</Badge>
                  <Badge variant="outline" className="justify-center">Stress Management</Badge>
                  <Badge variant="outline" className="justify-center">Heart Conditions</Badge>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2">Expert Contributors</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-sm font-medium">EC</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Dr. Emily Chen</p>
                      <p className="text-xs text-muted-foreground">Cardiologist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-sm font-medium">JW</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Dr. James Wilson</p>
                      <p className="text-xs text-muted-foreground">Cardiologist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-sm font-medium">SJ</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Sarah Johnson, RD</p>
                      <p className="text-xs text-muted-foreground">Registered Dietitian</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-sm font-medium">MD</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Mark Davis, PT</p>
                      <p className="text-xs text-muted-foreground">Physical Therapist</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => window.open('https://www.heart.org', '_blank')}>
                Visit American Heart Association
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CategoryDetailContent;
