import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { fadeIn, slideIn, staggerContainer, pulseAnimation } from '@/utils/animation-utils';

interface VideoDetailContentProps {
  id: string;
}

const VideoDetailContent: React.FC<VideoDetailContentProps> = ({ id }) => {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Simulated video data
  const video = {
    id,
    title: 'Healthy Eating for a Healthy Heart',
    description: 'Video guide on heart-healthy nutrition with practical tips and meal ideas.',
    duration: '18:45',
    thumbnail: '/images/healthy-eating.jpg',
    author: {
      name: 'Sarah Johnson, RD',
      title: 'Registered Dietitian',
      avatar: '/images/avatars/sarah-johnson.jpg'
    },
    date: '2025-02-10',
    category: 'Nutrition',
    tags: ['nutrition', 'heart health', 'diet'],
    transcript: `
      [00:00] Introduction
      Hello and welcome to "Healthy Eating for a Healthy Heart." I'm Sarah Johnson, a registered dietitian specializing in cardiovascular nutrition. Today, we're going to explore how the foods you eat can significantly impact your heart health, and I'll share practical tips and meal ideas to help you maintain a heart-healthy diet.

      [01:15] Understanding Heart-Healthy Nutrition
      Before we dive into specific foods, let's understand what makes a diet "heart-healthy." A heart-healthy diet is one that helps maintain healthy blood pressure, cholesterol levels, and weight, while reducing inflammation and improving overall cardiovascular function. The key components include:
      
      - Plenty of fruits and vegetables
      - Whole grains
      - Lean proteins
      - Healthy fats
      - Limited sodium, added sugars, and unhealthy fats
      
      [03:30] Foods to Embrace
      Let's start with foods you should aim to include more of in your diet:
      
      1. Colorful fruits and vegetables: These are packed with antioxidants, vitamins, minerals, and fiber. Aim for at least 5 servings daily, with an emphasis on dark leafy greens, berries, and orange/red produce.
      
      2. Whole grains: Choose brown rice, whole wheat bread, oats, quinoa, and barley instead of refined grains. These provide more fiber, which helps lower cholesterol.
      
      3. Lean proteins: Opt for fish (especially fatty fish like salmon, which is rich in omega-3 fatty acids), skinless poultry, beans, lentils, and tofu.
      
      4. Healthy fats: Include sources of monounsaturated and polyunsaturated fats like olive oil, avocados, nuts, and seeds.
      
      5. Low-fat dairy or dairy alternatives: These provide calcium without excessive saturated fat.
      
      [07:45] Foods to Limit
      Now, let's discuss foods you should try to limit:
      
      1. Saturated and trans fats: Found in fatty meats, full-fat dairy, butter, and many processed foods. These can raise LDL ("bad") cholesterol.
      
      2. Sodium: Limit processed foods, canned soups, and excessive salt use. High sodium intake can contribute to high blood pressure.
      
      3. Added sugars: Found in sodas, desserts, and many processed foods. Excessive sugar intake can contribute to weight gain and inflammation.
      
      4. Refined carbohydrates: White bread, white rice, and many packaged snacks can raise triglycerides and contribute to insulin resistance.
      
      [10:30] Practical Meal Ideas
      Let's look at some practical meal ideas that incorporate these principles:
      
      Breakfast options:
      - Oatmeal topped with berries, nuts, and a drizzle of honey
      - Whole grain toast with avocado and a poached egg
      - Greek yogurt parfait with fruit and a sprinkle of nuts
      
      Lunch options:
      - Quinoa bowl with roasted vegetables and chickpeas
      - Lentil soup with a side salad
      - Tuna salad (made with olive oil instead of mayo) on whole grain bread
      
      Dinner options:
      - Baked salmon with roasted sweet potatoes and steamed broccoli
      - Stir-fry with plenty of vegetables, tofu, and brown rice
      - Bean and vegetable chili with a small portion of whole grain cornbread
      
      Snack options:
      - A piece of fruit with a small handful of nuts
      - Hummus with vegetable sticks
      - Greek yogurt with berries
      
      [14:15] Reading Food Labels
      Learning to read food labels is essential for heart-healthy eating. Pay attention to:
      
      - Serving size (all nutrition information is based on this)
      - Sodium content (aim for less than 2,300mg daily, ideally less than 1,500mg)
      - Added sugars (limit to less than 25g daily for women, 36g for men)
      - Trans fats (aim for zero)
      - Fiber content (aim for foods with at least 3g per serving)
      
      [16:30] Conclusion
      Remember, heart-healthy eating doesn't mean depriving yourself of all your favorite foods. It's about making informed choices most of the time and finding balance. Small, consistent changes can make a significant difference in your heart health over time.
      
      Thank you for watching. If you have specific dietary concerns or medical conditions, please consult with your healthcare provider or a registered dietitian for personalized advice.
    `,
    relatedVideos: [
      { id: '4', title: 'Understanding Food Labels: A Guide to Healthy Choices' },
      { id: '5', title: 'Mediterranean Diet: Benefits and Meal Planning' },
      { id: '6', title: 'Exercise and Nutrition: The Perfect Partnership' }
    ]
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };
  
  const formatTranscript = (transcript: string) => {
    const lines = transcript.split('\n').filter(line => line.trim() !== '');
    
    return lines.map((line, index) => {
      if (line.match(/^\s*\[\d+:\d+\]/)) {
        const [timestamp, ...rest] = line.split(' ');
        return (
          <div key={index} className="mb-4">
            <div className="text-sm font-medium text-primary">{timestamp}</div>
            <p className="font-medium">{rest.join(' ')}</p>
          </div>
        );
      } else {
        return <p key={index} className="mb-2">{line}</p>;
      }
    });
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="container py-8"
    >
      <motion.div variants={slideIn('up')} className="flex flex-col space-y-6 max-w-4xl mx-auto">
        <motion.div variants={fadeIn} className="flex justify-between items-center">
          <Button 
            variant="ghost"
            onClick={() => router.push('/health-education')}
            className="flex items-center space-x-1"
          >
            <motion.svg 
              className="mr-1"
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </motion.svg>
            Back to Health Education
          </Button>
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <motion.svg 
                className="mr-1"
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M7 11v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1z" />
                <path d="M14 10V4a2 2 0 0 0-2-2l-1 1v5l-2 3v8a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-8l-2-3V3l1-1a2 2 0 0 0-2 2v6" />
                <path d="M17 11v8a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1z" />
              </motion.svg>
              Helpful
            </Button>
            <Button variant="outline" size="sm">
              <motion.svg 
                className="mr-1"
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
              </motion.svg>
              Save
            </Button>
            <Button variant="outline" size="sm">
              <motion.svg 
                className="mr-1"
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </motion.svg>
              Share
            </Button>
          </div>
        </motion.div>
        
        <motion.div variants={fadeIn} className="space-y-4">
          <div className="flex items-center space-x-2">
            <Badge variant="outline">{video.category}</Badge>
            <span className="text-sm text-muted-foreground">{video.duration}</span>
          </div>
          
          <h1 className="text-3xl font-bold">{video.title}</h1>
          
          <p className="text-lg text-muted-foreground">
            {video.description}
          </p>
        </motion.div>
        
        <motion.div variants={fadeIn} className="relative aspect-video bg-muted rounded-lg overflow-hidden">
          {!isPlaying ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer"
                onClick={() => setIsPlaying(true)}
              >
                <motion.svg
                  variants={pulseAnimation}
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white"
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="ml-1"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </motion.svg>
              </motion.div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <p className="text-white">Video player would be displayed here</p>
            </div>
          )}
        </motion.div>
        
        <motion.div variants={fadeIn} className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={video.author.avatar} alt={video.author.name} />
              <AvatarFallback>{video.author.name.split(' ')[0][0]}{video.author.name.split(' ')[1][0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{video.author.name}</p>
              <p className="text-xs text-muted-foreground">{video.author.title} • {formatDate(video.date)}</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <motion.svg 
                className="mr-1"
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </motion.svg>
              Download
            </Button>
            <Button size="sm">
              <motion.svg 
                className="mr-1"
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </motion.svg>
              Add to Library
            </Button>
          </div>
        </motion.div>
        
        <motion.div variants={fadeIn} className="pt-4">
          <div className="flex flex-wrap gap-2">
            {video.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.2)} className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Video Transcript</CardTitle>
              <CardDescription>
                Full transcript of the video content
              </CardDescription>
            </CardHeader>
            <CardContent className="max-h-96 overflow-y-auto">
              <div className="space-y-2 text-sm">
                {formatTranscript(video.transcript)}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Download Transcript
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.3)} className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Related Videos</CardTitle>
              <CardDescription>
                You might also be interested in these videos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {video.relatedVideos.map((relatedVideo, index) => (
                  <motion.div
                    key={relatedVideo.id}
                    variants={fadeIn}
                    custom={index * 0.1}
                    whileHover={{ y: -5 }}
                    className="cursor-pointer"
                    onClick={() => router.push(`/health-education/videos/${relatedVideo.id}`)}
                  >
                    <div className="aspect-video bg-muted rounded-md mb-2 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center"
                        >
                          <motion.svg
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="white"
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                            className="ml-0.5"
                          >
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </motion.svg>
                        </motion.div>
                      </div>
                    </div>
                    <h3 className="text-sm font-medium line-clamp-2">{relatedVideo.title}</h3>
                  </motion.div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => router.push('/health-education')}>
                Browse All Videos
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default VideoDetailContent;
