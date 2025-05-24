"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Badge } from './ui/badge'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from './ui/breadcrumb'
import Link from 'next/link'
import { AnimatedMedicalIllustration } from './animated-medical-illustration'
import { fadeIn, slideIn, staggerContainer } from '@/utils/animation-utils'

// Define the model types and their descriptions
const modelData = {
  circulatory: {
    title: 'Circulatory System',
    description: 'The circulatory system is a network of vessels that transport blood throughout the body, delivering oxygen and nutrients while removing waste products.',
    models: [
      {
        id: 1,
        name: 'Heart Pumping',
        description: 'Visualize how the heart pumps blood through its chambers and into the circulatory system.',
        learningPoints: [
          'The heart has four chambers: two atria and two ventricles',
          'Blood flows from the atria to the ventricles, then out to the body',
          'Heart valves ensure one-way flow of blood',
          'The cardiac cycle consists of systole (contraction) and diastole (relaxation)'
        ]
      },
      {
        id: 2,
        name: 'Oxygen Delivery',
        description: 'See how oxygen-rich blood travels from the heart through arteries to deliver oxygen to body tissues.',
        learningPoints: [
          'Oxygen binds to hemoglobin in red blood cells',
          'Arteries carry oxygenated blood away from the heart',
          'Capillaries allow for exchange of gases and nutrients',
          'Oxygen diffuses from blood to tissues where it\'s needed'
        ]
      },
      {
        id: 3,
        name: 'Waste Collection',
        description: 'Observe how the venous system collects cellular waste and carbon dioxide from tissues.',
        learningPoints: [
          'Veins carry deoxygenated blood back to the heart',
          'Valves in veins prevent backflow of blood',
          'Carbon dioxide and waste products are carried in the blood',
          'The venous system works against gravity with help from muscle contractions'
        ]
      },
      {
        id: 4,
        name: 'Return to Heart',
        description: 'Follow the path of deoxygenated blood as it returns to the heart through the venous system.',
        learningPoints: [
          'Blood returns to the right atrium via the superior and inferior vena cavae',
          'From the right ventricle, blood is pumped to the lungs',
          'Pulmonary circulation oxygenates the blood',
          'Oxygenated blood returns to the left atrium via pulmonary veins'
        ]
      },
      {
        id: 5,
        name: 'Lung Oxygenation',
        description: 'Explore how blood becomes oxygenated as it passes through the lungs\' capillary network.',
        learningPoints: [
          'Blood flows through tiny capillaries surrounding alveoli',
          'Oxygen diffuses from air in alveoli into the bloodstream',
          'Carbon dioxide diffuses from blood into alveoli to be exhaled',
          'Hemoglobin in red blood cells binds with oxygen for transport'
        ]
      }
    ]
  },
  nervous: {
    title: 'Nervous System',
    description: 'The nervous system is a complex network that coordinates body activities, transmitting signals between different parts of the body.',
    models: [
      {
        id: 1,
        name: 'Brain Structure',
        description: 'Explore the structure of the human brain and its different regions.',
        learningPoints: [
          'The brain has distinct regions with specialized functions',
          'The cerebrum controls higher functions like thought and action',
          'The cerebellum coordinates movement and balance',
          'The brainstem controls basic life functions like breathing'
        ]
      },
      {
        id: 2,
        name: 'Neural Transmission',
        description: 'Visualize how neurons transmit electrical signals through the nervous system.',
        learningPoints: [
          'Neurons are the basic units of the nervous system',
          'Action potentials are electrical signals that travel along neurons',
          'Neurotransmitters carry signals across synapses',
          'Myelin sheaths increase transmission speed'
        ]
      },
      {
        id: 3,
        name: 'Synaptic Transmission',
        description: 'See how signals cross the synapse between neurons using neurotransmitters.',
        learningPoints: [
          'Synapses are junctions between neurons',
          'Neurotransmitters are released from presynaptic terminals',
          'Receptors on postsynaptic neurons receive the signals',
          'Signals can be excitatory or inhibitory'
        ]
      },
      {
        id: 4,
        name: 'Sensory Processing',
        description: 'Learn how sensory information is received and processed by the nervous system.',
        learningPoints: [
          'Sensory receptors detect environmental stimuli',
          'Afferent neurons carry signals to the central nervous system',
          'The brain processes and interprets sensory information',
          'Different brain regions process different types of sensory input'
        ]
      },
      {
        id: 5,
        name: 'Motor Control',
        description: 'Observe how the brain and spinal cord control voluntary and involuntary movements.',
        learningPoints: [
          'Motor neurons carry signals from the CNS to muscles',
          'The motor cortex plans and initiates voluntary movements',
          'The cerebellum coordinates precise movements',
          'Reflex arcs allow for rapid, automatic responses'
        ]
      }
    ]
  },
  respiratory: {
    title: 'Respiratory System',
    description: 'The respiratory system facilitates gas exchange, bringing oxygen into the body and removing carbon dioxide.',
    models: [
      {
        id: 1,
        name: 'Inhalation',
        description: 'See how the diaphragm and intercostal muscles work to draw air into the lungs.',
        learningPoints: [
          'The diaphragm contracts and flattens during inhalation',
          'Intercostal muscles lift the ribcage',
          'Lung volume increases, creating negative pressure',
          'Air flows from higher to lower pressure areas'
        ]
      },
      {
        id: 2,
        name: 'Alveolar Exchange',
        description: 'Explore the structure of alveoli and how they maximize surface area for gas exchange.',
        learningPoints: [
          'Alveoli are tiny air sacs at the end of bronchioles',
          'Their thin walls allow for rapid gas diffusion',
          'The lungs contain approximately 300 million alveoli',
          'Surfactant prevents alveoli from collapsing'
        ]
      },
      {
        id: 3,
        name: 'Gas Exchange',
        description: 'Visualize how oxygen and carbon dioxide are exchanged between the air and bloodstream.',
        learningPoints: [
          'Oxygen diffuses from alveoli into capillaries',
          'Carbon dioxide diffuses from capillaries into alveoli',
          'Diffusion occurs along concentration gradients',
          'Red blood cells contain hemoglobin that binds with oxygen'
        ]
      },
      {
        id: 4,
        name: 'Exhalation',
        description: 'Observe how the respiratory muscles relax to expel air from the lungs.',
        learningPoints: [
          'The diaphragm relaxes and moves upward',
          'Intercostal muscles relax, allowing the ribcage to lower',
          'Lung volume decreases, increasing air pressure',
          'Air flows out of the lungs'
        ]
      },
      {
        id: 5,
        name: 'Regulation',
        description: 'Learn how the respiratory center in the brain regulates breathing rate and depth.',
        learningPoints: [
          'The medulla oblongata contains the respiratory center',
          'Chemoreceptors detect changes in blood CO2 and pH',
          'Breathing rate increases when CO2 levels rise',
          'Both voluntary and involuntary control mechanisms exist'
        ]
      }
    ]
  },
  skeletal: {
    title: 'Skeletal System',
    description: 'The skeletal system provides structure, protection, and support for the body while enabling movement and producing blood cells.',
    models: [
      {
        id: 1,
        name: 'Structure & Support',
        description: 'Explore how bones provide structural support and shape to the human body.',
        learningPoints: [
          'The adult skeleton contains 206 bones',
          'Bones are living tissues with blood vessels and nerves',
          'The skeletal system provides the framework for the body',
          'Bones store minerals like calcium and phosphorus'
        ]
      },
      {
        id: 2,
        name: 'Protection',
        description: 'See how bones protect vital organs from injury.',
        learningPoints: [
          'The skull protects the brain',
          'The ribcage shields the heart and lungs',
          'The vertebral column protects the spinal cord',
          'The pelvis protects reproductive and digestive organs'
        ]
      },
      {
        id: 3,
        name: 'Movement',
        description: 'Visualize how joints and muscles work together to enable body movement.',
        learningPoints: [
          'Joints are where two or more bones meet',
          'Different joint types allow different movements',
          'Ligaments connect bones to other bones',
          'Tendons attach muscles to bones'
        ]
      },
      {
        id: 4,
        name: 'Blood Cell Production',
        description: 'Learn how bone marrow produces blood cells through hematopoiesis.',
        learningPoints: [
          'Red bone marrow produces red blood cells, white blood cells, and platelets',
          'Hematopoietic stem cells differentiate into different blood cell types',
          'The process is called hematopoiesis',
          'Bone marrow is found primarily in flat bones and long bone ends'
        ]
      },
      {
        id: 5,
        name: 'Mineral Storage',
        description: 'Observe how bones store and release minerals like calcium and phosphorus.',
        learningPoints: [
          'Bones store 99% of the body\'s calcium',
          'Osteoblasts build bone tissue',
          'Osteoclasts break down bone tissue to release minerals',
          'This process helps maintain blood calcium levels'
        ]
      }
    ]
  }
}

const InteractiveLearningHub: React.FC = () => {
  const [activeSystem, setActiveSystem] = useState<string>('circulatory')
  const [activeModel, setActiveModel] = useState<number>(1)
  const [viewMode, setViewMode] = useState<'grid' | 'detail'>('grid')
  
  const handleModelSelect = (system: string, modelId: number) => {
    setActiveSystem(system)
    setActiveModel(modelId)
    setViewMode('detail')
  }
  
  const handleBackToGrid = () => {
    setViewMode('grid')
  }
  
  return (
    <div className="container mx-auto py-8">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/health-education">Health Education</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>Interactive Learning</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">Interactive Learning Hub</h1>
        <p className="text-muted-foreground mb-6">
          Explore interactive 3D models of human body systems to enhance your understanding of anatomy and physiology.
        </p>
      </motion.div>
      
      {viewMode === 'grid' ? (
        <>
          <Tabs defaultValue={activeSystem} value={activeSystem} onValueChange={setActiveSystem} className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="circulatory">Circulatory</TabsTrigger>
              <TabsTrigger value="nervous">Nervous</TabsTrigger>
              <TabsTrigger value="respiratory">Respiratory</TabsTrigger>
              <TabsTrigger value="skeletal">Skeletal</TabsTrigger>
            </TabsList>
            
            {Object.entries(modelData).map(([system, data]) => (
              <TabsContent key={system} value={system} className="mt-6">
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>{data.title}</CardTitle>
                    <CardDescription>{data.description}</CardDescription>
                  </CardHeader>
                </Card>
                
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {data.models.map((model) => (
                    <motion.div
                      key={model.id}
                      variants={fadeIn}
                      whileHover={{ y: -5 }}
                      onClick={() => handleModelSelect(system, model.id)}
                      className="cursor-pointer"
                    >
                      <Card className="h-full flex flex-col">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <Badge variant="outline">{`Model ${model.id}`}</Badge>
                          </div>
                          <CardTitle className="text-lg mt-2">{model.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {model.description}
                          </p>
                        </CardContent>
                        <CardFooter className="mt-auto">
                          <Button className="w-full">
                            Explore Model
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Button 
            variant="outline" 
            onClick={handleBackToGrid}
            className="mb-4"
          >
            ← Back to All Models
          </Button>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <Card className="h-[500px] overflow-hidden">
                <CardContent className="p-0 h-full">
                  <div className="h-full w-full bg-gray-50 rounded-lg overflow-hidden">
                    <AnimatedMedicalIllustration 
                      modelType={activeSystem as any} 
                      step={activeModel} 
                      className="w-full h-full"
                    />
                  </div>
                </CardContent>
              </Card>
              
              <div className="mt-4 flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(`/test-models?system=${activeSystem}&model=${activeModel}`, '_blank')}
                >
                  Open in Full Screen
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                >
                  Reset View
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    {modelData[activeSystem as keyof typeof modelData].models[activeModel - 1].name}
                  </CardTitle>
                  <CardDescription>
                    {modelData[activeSystem as keyof typeof modelData].title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Description</h3>
                      <p className="text-sm text-muted-foreground">
                        {modelData[activeSystem as keyof typeof modelData].models[activeModel - 1].description}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Key Learning Points</h3>
                      <ul className="list-disc pl-5 space-y-1">
                        {modelData[activeSystem as keyof typeof modelData].models[activeModel - 1].learningPoints.map((point, index) => (
                          <motion.li 
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-sm text-muted-foreground"
                          >
                            {point}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Related Resources</h3>
                      <div className="space-y-2">
                        <Button variant="link" className="p-0 h-auto text-sm">
                          Read related article
                        </Button>
                        <Button variant="link" className="p-0 h-auto text-sm">
                          Watch video explanation
                        </Button>
                        <Button variant="link" className="p-0 h-auto text-sm">
                          Take a quiz on this topic
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>More Models in {modelData[activeSystem as keyof typeof modelData].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {modelData[activeSystem as keyof typeof modelData].models.map((model) => (
                  <Button
                    key={model.id}
                    variant={model.id === activeModel ? "default" : "outline"}
                    onClick={() => setActiveModel(model.id)}
                    className="whitespace-nowrap"
                  >
                    {model.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default InteractiveLearningHub
