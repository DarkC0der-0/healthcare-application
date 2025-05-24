import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { fadeIn, slideIn, staggerContainer } from '@/utils/animation-utils';

interface ArticleDetailContentProps {
  id: string;
}

const ArticleDetailContent: React.FC<ArticleDetailContentProps> = ({ id }) => {
  const router = useRouter();
  
  // Simulated article data
  const article = {
    id,
    title: 'Understanding Hypertension: Causes, Symptoms, and Management',
    description: 'Learn about high blood pressure, its risk factors, and how to manage it effectively through lifestyle changes and medication.',
    content: `
      <h2>What is Hypertension?</h2>
      <p>Hypertension, or high blood pressure, is a common condition in which the long-term force of the blood against your artery walls is high enough that it may eventually cause health problems, such as heart disease.</p>
      
      <p>Blood pressure is determined both by the amount of blood your heart pumps and the amount of resistance to blood flow in your arteries. The more blood your heart pumps and the narrower your arteries, the higher your blood pressure.</p>
      
      <h2>Understanding Blood Pressure Readings</h2>
      <p>Blood pressure is measured using two numbers:</p>
      <ul>
        <li><strong>Systolic pressure</strong> (the first/top number) — indicates how much pressure your blood is exerting against your artery walls when the heart beats.</li>
        <li><strong>Diastolic pressure</strong> (the second/bottom number) — indicates how much pressure your blood is exerting against your artery walls while the heart is resting between beats.</li>
      </ul>
      
      <h2>Blood Pressure Categories</h2>
      <p>Blood pressure readings are classified as follows:</p>
      <ul>
        <li><strong>Normal:</strong> Less than 120/80 mm Hg</li>
        <li><strong>Elevated:</strong> Systolic between 120-129 and diastolic less than 80</li>
        <li><strong>Stage 1 hypertension:</strong> Systolic between 130-139 or diastolic between 80-89</li>
        <li><strong>Stage 2 hypertension:</strong> Systolic at least 140 or diastolic at least 90</li>
        <li><strong>Hypertensive crisis:</strong> Systolic over 180 and/or diastolic over 120</li>
      </ul>
      
      <h2>Causes of Hypertension</h2>
      <p>There are two types of hypertension:</p>
      
      <h3>Primary (Essential) Hypertension</h3>
      <p>For most adults, there's no identifiable cause of high blood pressure. This type of high blood pressure, called primary or essential hypertension, tends to develop gradually over many years.</p>
      
      <h3>Secondary Hypertension</h3>
      <p>Some people have high blood pressure caused by an underlying condition. This type of high blood pressure, called secondary hypertension, tends to appear suddenly and cause higher blood pressure than does primary hypertension. Various conditions and medications can lead to secondary hypertension, including:</p>
      <ul>
        <li>Kidney disease</li>
        <li>Adrenal gland tumors</li>
        <li>Thyroid problems</li>
        <li>Certain medications, such as birth control pills, cold remedies, decongestants, over-the-counter pain relievers and some prescription drugs</li>
        <li>Illegal drugs, such as cocaine and amphetamines</li>
        <li>Sleep apnea</li>
      </ul>
      
      <h2>Risk Factors</h2>
      <p>High blood pressure has many risk factors, including:</p>
      <ul>
        <li><strong>Age:</strong> The risk of high blood pressure increases as you age.</li>
        <li><strong>Family history:</strong> High blood pressure tends to run in families.</li>
        <li><strong>Race:</strong> High blood pressure is particularly common among people of African heritage.</li>
        <li><strong>Being overweight or obese:</strong> The more you weigh, the more blood you need to supply oxygen and nutrients to your tissues.</li>
        <li><strong>Not being physically active:</strong> People who are inactive tend to have higher heart rates.</li>
        <li><strong>Using tobacco:</strong> Smoking or chewing tobacco immediately raises your blood pressure temporarily.</li>
        <li><strong>Too much salt (sodium) in your diet:</strong> Too much sodium in your diet can cause your body to retain fluid, which increases blood pressure.</li>
        <li><strong>Too little potassium in your diet:</strong> Potassium helps balance the amount of sodium in your cells.</li>
        <li><strong>Drinking too much alcohol:</strong> Over time, heavy drinking can damage your heart.</li>
        <li><strong>Stress:</strong> High levels of stress can lead to a temporary increase in blood pressure.</li>
        <li><strong>Certain chronic conditions:</strong> Kidney disease, diabetes and sleep apnea can contribute to high blood pressure.</li>
      </ul>
      
      <h2>Symptoms of Hypertension</h2>
      <p>Most people with high blood pressure have no signs or symptoms, even if blood pressure readings reach dangerously high levels. A few people with high blood pressure may have:</p>
      <ul>
        <li>Headaches</li>
        <li>Shortness of breath</li>
        <li>Nosebleeds</li>
      </ul>
      <p>However, these signs and symptoms aren't specific and usually don't occur until high blood pressure has reached a severe or life-threatening stage.</p>
      
      <h2>Complications of Hypertension</h2>
      <p>The excessive pressure on your artery walls caused by high blood pressure can damage your blood vessels, as well as organs in your body. The higher your blood pressure and the longer it goes uncontrolled, the greater the damage.</p>
      <p>Uncontrolled high blood pressure can lead to complications including:</p>
      <ul>
        <li>Heart attack or stroke</li>
        <li>Aneurysm</li>
        <li>Heart failure</li>
        <li>Weakened and narrowed blood vessels in your kidneys</li>
        <li>Thickened, narrowed or torn blood vessels in the eyes</li>
        <li>Metabolic syndrome</li>
        <li>Trouble with memory or understanding</li>
        <li>Dementia</li>
      </ul>
      
      <h2>Managing Hypertension</h2>
      <p>Lifestyle changes can help you control and prevent high blood pressure, even if you're taking blood pressure medication. Here's what you can do:</p>
      <ul>
        <li><strong>Eat a healthy diet:</strong> Eat a diet that's rich in whole grains, fruits, vegetables and low-fat dairy products and low in saturated fat and cholesterol.</li>
        <li><strong>Reduce sodium in your diet:</strong> Aim to limit sodium to less than 2,300 milligrams (mg) a day or less.</li>
        <li><strong>Maintain a healthy weight:</strong> Losing even a small amount of weight if you're overweight or obese can help reduce your blood pressure.</li>
        <li><strong>Increase physical activity:</strong> Regular physical activity can help lower your blood pressure and keep your weight under control.</li>
        <li><strong>Limit alcohol:</strong> Even if you're healthy, alcohol can raise your blood pressure.</li>
        <li><strong>Don't smoke:</strong> Tobacco causes your blood pressure to increase and can damage your blood vessels.</li>
        <li><strong>Manage stress:</strong> Reduce stress as much as possible.</li>
        <li><strong>Monitor your blood pressure at home:</strong> Home monitoring can help you keep tabs on your blood pressure.</li>
        <li><strong>Practice relaxation or slow, deep breathing:</strong> Practice taking deep, slow breaths to help relax.</li>
        <li><strong>Control blood pressure during pregnancy:</strong> If you're a woman with high blood pressure, discuss with your doctor how to control your blood pressure during pregnancy.</li>
      </ul>
      
      <h2>Medications for Hypertension</h2>
      <p>If lifestyle changes alone aren't enough, your doctor may prescribe medications to help lower your blood pressure. These may include:</p>
      <ul>
        <li><strong>Diuretics:</strong> Help your kidneys eliminate sodium and water from your body.</li>
        <li><strong>ACE inhibitors:</strong> Help relax blood vessels by blocking the formation of a natural chemical that narrows blood vessels.</li>
        <li><strong>Angiotensin II receptor blockers (ARBs):</strong> Help relax blood vessels by blocking the action of a natural chemical that narrows blood vessels.</li>
        <li><strong>Calcium channel blockers:</strong> Help relax the muscles of your blood vessels and slow your heart rate.</li>
        <li><strong>Beta blockers:</strong> Reduce the workload on your heart and open your blood vessels.</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>High blood pressure is a common condition that, if left untreated, can lead to serious health problems. By understanding the causes, symptoms, and management strategies for hypertension, you can take steps to control your blood pressure and reduce your risk of complications.</p>
      
      <p>Remember to work closely with your healthcare provider to monitor your blood pressure and adjust your treatment plan as needed. With proper management, you can lead a healthy, active life even with hypertension.</p>
    `,
    author: {
      name: 'Dr. Emily Chen',
      title: 'Cardiologist',
      avatar: '/images/avatars/emily-chen.jpg'
    },
    date: '2025-04-15',
    readTime: '8 min read',
    category: 'Heart Health',
    tags: ['hypertension', 'blood pressure', 'heart health'],
    relatedArticles: [
      { id: '2', title: 'Heart-Healthy Diet: Foods to Embrace and Avoid' },
      { id: '3', title: 'Exercise and Cardiovascular Health: Finding the Right Balance' },
      { id: '4', title: 'Stress Management for Heart Health' }
    ]
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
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
            <Badge variant="outline">{article.category}</Badge>
            <span className="text-sm text-muted-foreground">{article.readTime}</span>
          </div>
          
          <h1 className="text-3xl font-bold">{article.title}</h1>
          
          <p className="text-lg text-muted-foreground">
            {article.description}
          </p>
          
          <div className="flex items-center space-x-3 pt-2">
            <Avatar>
              <AvatarImage src={article.author.avatar} alt={article.author.name} />
              <AvatarFallback>{article.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{article.author.name}</p>
              <p className="text-xs text-muted-foreground">{article.author.title} • {formatDate(article.date)}</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          variants={fadeIn}
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
        
        <motion.div variants={fadeIn} className="pt-6 border-t">
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>
        
        <motion.div variants={slideIn('up', 0.2)} className="pt-8">
          <Card>
            <CardHeader>
              <CardTitle>Related Articles</CardTitle>
              <CardDescription>
                You might also be interested in these articles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {article.relatedArticles.map((relatedArticle, index) => (
                  <motion.div
                    key={relatedArticle.id}
                    variants={fadeIn}
                    custom={index * 0.1}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-2 cursor-pointer"
                    onClick={() => router.push(`/health-education/articles/${relatedArticle.id}`)}
                  >
                    <motion.svg 
                      className="text-primary"
                      width="16" 
                      height="16" 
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
                    <span>{relatedArticle.title}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => router.push('/health-education')}>
                Browse All Articles
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ArticleDetailContent;
