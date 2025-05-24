import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { fadeIn, slideIn, rotate3d, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

type Review = {
  id: string;
  providerName: string;
  providerType: string;
  rating: number;
  date: string;
  reviewText: string;
  patientName?: string;
  verified: boolean;
  helpful: number;
  tags?: string[];
  response?: {
    text: string;
    date: string;
    name: string;
    title: string;
  };
};

const ReviewsContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('top-rated');
  const [selectedProvider, setSelectedProvider] = useState<string>('all');
  
  // Sample review data
  const reviews: Review[] = [
    {
      id: '1',
      providerName: 'Dr. Emily Chen',
      providerType: 'Cardiologist',
      rating: 5,
      date: '2025-04-15',
      reviewText: 'Dr. Chen is an excellent cardiologist. She took the time to explain my condition in detail and answered all my questions. The treatment plan she recommended has been very effective.',
      patientName: 'John D.',
      verified: true,
      helpful: 24,
      tags: ['knowledgeable', 'compassionate', 'thorough']
    },
    {
      id: '2',
      providerName: 'Dr. James Wilson',
      providerType: 'Endocrinologist',
      rating: 4,
      date: '2025-03-22',
      reviewText: 'Dr. Wilson is very knowledgeable about diabetes management. He provided practical advice that has helped me maintain better control of my blood sugar. The only reason for 4 stars instead of 5 is the long wait times at his office.',
      patientName: 'Sarah M.',
      verified: true,
      helpful: 18,
      tags: ['knowledgeable', 'practical', 'wait-times']
    },
    {
      id: '3',
      providerName: 'Memorial General Hospital',
      providerType: 'Hospital',
      rating: 5,
      date: '2025-02-10',
      reviewText: 'I had an excellent experience at Memorial General. The staff was attentive and professional. The facilities were clean and modern. My procedure went smoothly, and the follow-up care was exceptional.',
      patientName: 'Robert J.',
      verified: true,
      helpful: 32,
      tags: ['clean', 'professional', 'attentive'],
      response: {
        text: 'Thank you for your kind words, Robert. We are glad to hear about your positive experience and will share your feedback with our staff.',
        date: '2025-02-12',
        name: 'Sarah Johnson',
        title: 'Patient Relations Manager'
      }
    },
    {
      id: '4',
      providerName: 'Cityview Clinic',
      providerType: 'Clinic',
      rating: 3,
      date: '2025-01-05',
      reviewText: 'The medical care at Cityview Clinic is good, but the administrative processes need improvement. Scheduling appointments is difficult, and there are often billing errors that take time to resolve.',
      patientName: 'Lisa T.',
      verified: true,
      helpful: 15,
      tags: ['good-care', 'billing-issues', 'scheduling-problems']
    },
    {
      id: '5',
      providerName: 'Dr. Michael Brown',
      providerType: 'Primary Care Physician',
      rating: 5,
      date: '2024-12-18',
      reviewText: 'Dr. Brown is an exceptional doctor who truly cares about his patients. He listens carefully and develops personalized treatment plans. His staff is also friendly and efficient.',
      patientName: 'David K.',
      verified: true,
      helpful: 29,
      tags: ['attentive', 'personalized', 'efficient']
    },
    {
      id: '6',
      providerName: 'Community Health Center',
      providerType: 'Clinic',
      rating: 4,
      date: '2024-11-30',
      reviewText: 'The Community Health Center provides quality care at affordable prices. The doctors are knowledgeable and caring. The only downside is that the facility is a bit outdated.',
      patientName: 'Maria G.',
      verified: true,
      helpful: 12,
      tags: ['affordable', 'quality-care', 'outdated-facility']
    }
  ];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };
  
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.svg
            key={star}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: star * 0.1 }}
            className={`w-5 h-5 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </motion.svg>
        ))}
      </div>
    );
  };
  
  const providers = [
    'all',
    ...Array.from(new Set(reviews.map(r => r.providerType)))
  ];
  
  const filteredReviews = reviews.filter(review => 
    selectedProvider === 'all' || review.providerType === selectedProvider
  );
  
  const topRatedReviews = [...filteredReviews]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  
  const recentReviews = [...filteredReviews]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const myReviews = filteredReviews.filter(r => r.patientName === 'John D.');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6">
        <motion.div variants={fadeIn} className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Reviews & Ratings</h1>
          <p className="text-muted-foreground">
            View and submit reviews and ratings for healthcare providers, facilities, and services
          </p>
        </motion.div>

        <motion.div variants={slideIn('up', 0.1)} className="flex flex-col space-y-4">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {providers.map((provider, index) => (
              <motion.button
                key={provider}
                variants={fadeIn}
                custom={index * 0.1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedProvider(provider)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                  selectedProvider === provider
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {provider === 'all' ? 'All Providers' : provider}
              </motion.button>
            ))}
          </div>

          <Tabs defaultValue="top-rated" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="top-rated">Top Rated</TabsTrigger>
              <TabsTrigger value="recent">Recent Reviews</TabsTrigger>
              <TabsTrigger value="my-reviews">My Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="top-rated" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                {topRatedReviews.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {topRatedReviews.map((review, index) => (
                        <motion.div
                          key={review.id}
                          variants={rotate3d}
                          custom={index * 0.1}
                          whileHover="hover"
                          className="relative"
                        >
                          <Card className="h-full flex flex-col">
                            <CardHeader>
                              <div className="flex justify-between items-start">
                                <div>
                                  <CardTitle className="text-lg">{review.providerName}</CardTitle>
                                  <CardDescription>{review.providerType}</CardDescription>
                                </div>
                                <Badge variant="outline">{review.rating}/5</Badge>
                              </div>
                              <div className="mt-2">
                                {renderStars(review.rating)}
                              </div>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm text-muted-foreground line-clamp-4">
                                "{review.reviewText}"
                              </p>
                              
                              <div className="mt-4 flex flex-wrap gap-1">
                                {review.tags?.map(tag => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </CardContent>
                            <CardFooter className="mt-auto flex justify-between text-sm text-muted-foreground">
                              <div>
                                {review.patientName && `${review.patientName} • `}
                                {formatDate(review.date)}
                              </div>
                              <div className="flex items-center space-x-1">
                                <motion.svg
                                  whileHover={{ scale: 1.2 }}
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                                </motion.svg>
                                <span>{review.helpful}</span>
                              </div>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                    
                    <motion.div variants={fadeIn} className="flex justify-center">
                      <Button variant="outline">View All Top-Rated Providers</Button>
                    </motion.div>
                  </>
                ) : (
                  <motion.div
                    variants={fadeIn}
                    className="text-center p-12 bg-muted/30 rounded-lg"
                  >
                    <p>No reviews match your selected provider type.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="recent" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {recentReviews.length > 0 ? (
                  recentReviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="text-lg font-medium">{review.providerName}</h3>
                                <Badge variant="outline">{review.providerType}</Badge>
                                {review.verified && (
                                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                                )}
                              </div>
                              
                              <div className="mt-1">
                                {renderStars(review.rating)}
                              </div>
                              
                              <p className="mt-3 text-sm">
                                {review.reviewText}
                              </p>
                              
                              {review.tags && (
                                <div className="mt-3 flex flex-wrap gap-1">
                                  {review.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              
                              {review.response && (
                                <div className="mt-4 p-3 bg-muted/30 rounded-md">
                                  <div className="text-sm font-medium">Response from {review.response.name}</div>
                                  <div className="text-xs text-muted-foreground">{review.response.title} • {formatDate(review.response.date)}</div>
                                  <p className="mt-2 text-sm">{review.response.text}</p>
                                </div>
                              )}
                            </div>
                            
                            <div className="flex flex-col items-end space-y-2">
                              <div className="text-sm text-muted-foreground">
                                {review.patientName && `${review.patientName} • `}
                                {formatDate(review.date)}
                              </div>
                              
                              <div className="flex items-center space-x-1">
                                <Button variant="ghost" size="sm" className="h-8 px-2">
                                  <motion.svg
                                    whileHover={{ scale: 1.2 }}
                                    className="w-4 h-4 mr-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                                  </motion.svg>
                                  Helpful ({review.helpful})
                                </Button>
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
                    <p>No reviews match your selected provider type.</p>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="my-reviews" className="mt-4">
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {myReviews.length > 0 ? (
                  myReviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      variants={slideIn('right', index * 0.1)}
                      className="relative"
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="text-lg font-medium">{review.providerName}</h3>
                                <Badge variant="outline">{review.providerType}</Badge>
                              </div>
                              
                              <div className="mt-1">
                                {renderStars(review.rating)}
                              </div>
                              
                              <p className="mt-3 text-sm">
                                {review.reviewText}
                              </p>
                              
                              {review.tags && (
                                <div className="mt-3 flex flex-wrap gap-1">
                                  {review.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                            
                            <div className="flex flex-col items-end space-y-2">
                              <div className="text-sm text-muted-foreground">
                                {formatDate(review.date)}
                              </div>
                              
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">Edit</Button>
                                <Button variant="outline" size="sm" className="text-destructive">Delete</Button>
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
                    <p>You haven't submitted any reviews yet.</p>
                    <Button className="mt-4">Write Your First Review</Button>
                  </motion.div>
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.2)} className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Write a Review</CardTitle>
              <CardDescription>
                Share your experience with a healthcare provider or facility
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Provider Type</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option value="">Select Provider Type</option>
                      {providers.filter(p => p !== 'all').map(provider => (
                        <option key={provider} value={provider}>{provider}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Provider Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter provider name" 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rating</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.svg
                        key={star}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 cursor-pointer text-gray-300 hover:text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Review</label>
                  <textarea 
                    placeholder="Share your experience..." 
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags (optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {['knowledgeable', 'compassionate', 'efficient', 'thorough', 'professional', 'wait-times', 'clean', 'modern'].map(tag => (
                      <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-muted">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Submit Review</Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ReviewsContent;
