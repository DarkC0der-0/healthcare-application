import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { fadeIn, slideIn, rotate3d, drawPath, staggerContainer } from '@/utils/animation-utils';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

type MetricData = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    fill: boolean;
    tension: number;
  }[];
};

type HealthMetric = {
  id: string;
  name: string;
  unit: string;
  data: MetricData;
  goal?: number;
  recentValue?: number;
  trend?: 'up' | 'down' | 'stable';
};

const HealthTracker: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<string>('weight');
  const [newValue, setNewValue] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Sample health metrics data
  const healthMetrics: Record<string, HealthMetric> = {
    weight: {
      id: 'weight',
      name: 'Weight',
      unit: 'kg',
      recentValue: 72.5,
      goal: 70,
      trend: 'down',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Weight',
            data: [75, 74.2, 73.5, 73.1, 72.8, 72.5],
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    },
    bloodPressure: {
      id: 'bloodPressure',
      name: 'Blood Pressure',
      unit: 'mmHg',
      recentValue: 120,
      goal: 120,
      trend: 'stable',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Systolic',
            data: [130, 128, 125, 122, 121, 120],
            borderColor: 'rgba(255, 99, 132, 1)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Diastolic',
            data: [85, 84, 82, 81, 80, 80],
            borderColor: 'rgba(54, 162, 235, 1)',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    },
    glucose: {
      id: 'glucose',
      name: 'Blood Glucose',
      unit: 'mg/dL',
      recentValue: 95,
      goal: 100,
      trend: 'up',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Glucose',
            data: [88, 90, 92, 91, 94, 95],
            borderColor: 'rgba(153, 102, 255, 1)',
            backgroundColor: 'rgba(153, 102, 255, 0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    },
    heartRate: {
      id: 'heartRate',
      name: 'Heart Rate',
      unit: 'bpm',
      recentValue: 68,
      goal: 70,
      trend: 'stable',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Heart Rate',
            data: [72, 70, 71, 69, 68, 68],
            borderColor: 'rgba(255, 159, 64, 1)',
            backgroundColor: 'rgba(255, 159, 64, 0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    },
    sleep: {
      id: 'sleep',
      name: 'Sleep',
      unit: 'hours',
      recentValue: 7.5,
      goal: 8,
      trend: 'up',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Sleep',
            data: [6.5, 6.8, 7, 7.2, 7.3, 7.5],
            borderColor: 'rgba(123, 104, 238, 1)',
            backgroundColor: 'rgba(123, 104, 238, 0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
      },
    },
  };

  const handleAddValue = () => {
    // In a real app, this would update the data
    console.log(`Adding new value: ${newValue} ${healthMetrics[activeMetric].unit}`);
    setNewValue('');
    setShowAddForm(false);
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-green-500"
          >
            <path d="m18 15-6-6-6 6"/>
          </motion.svg>
        );
      case 'down':
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-red-500"
          >
            <path d="m6 9 6 6 6-6"/>
          </motion.svg>
        );
      default:
        return (
          <motion.svg 
            variants={drawPath}
            initial="hidden"
            animate="visible"
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-blue-500"
          >
            <path d="M5 12h14"/>
          </motion.svg>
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
      <motion.div 
        variants={slideIn('up')}
        className="flex flex-col space-y-4"
      >
        <motion.h2 
          variants={fadeIn}
          className="text-2xl font-bold"
        >
          Health Tracker
        </motion.h2>
        
        <motion.div 
          variants={slideIn('up', 0.1)}
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6"
        >
          {Object.values(healthMetrics).map((metric, index) => (
            <motion.div 
              key={metric.id}
              variants={rotate3d}
              whileHover="hover"
              className="cursor-pointer"
              onClick={() => setActiveMetric(metric.id)}
            >
              <Card className={`h-full transition-all ${activeMetric === metric.id ? 'border-primary shadow-lg' : 'border-muted'}`}>
                <CardContent className="p-4 flex flex-col items-center justify-center">
                  <h3 className="font-medium text-sm">{metric.name}</h3>
                  <div className="flex items-center mt-1">
                    <span className="text-xl font-bold">{metric.recentValue}</span>
                    <span className="text-sm ml-1">{metric.unit}</span>
                    <span className="ml-2">{getTrendIcon(metric.trend)}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeIn}>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>{healthMetrics[activeMetric].name} Trends</CardTitle>
              <CardDescription>
                Track your {healthMetrics[activeMetric].name.toLowerCase()} over time
              </CardDescription>
              <div className="flex justify-end">
                <Button 
                  onClick={() => setShowAddForm(!showAddForm)}
                  variant="outline"
                  size="sm"
                >
                  {showAddForm ? 'Cancel' : 'Add New Value'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showAddForm && (
                <motion.div 
                  variants={slideIn('down')}
                  initial="hidden"
                  animate="visible"
                  className="mb-6 p-4 bg-muted rounded-md"
                >
                  <div className="flex flex-wrap gap-4 items-end">
                    <div className="flex-1">
                      <Label htmlFor="new-value">New {healthMetrics[activeMetric].name} Value</Label>
                      <div className="flex items-center mt-1">
                        <Input
                          id="new-value"
                          type="number"
                          value={newValue}
                          onChange={(e) => setNewValue(e.target.value)}
                          placeholder={`Enter ${healthMetrics[activeMetric].name.toLowerCase()}`}
                        />
                        <span className="ml-2">{healthMetrics[activeMetric].unit}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        defaultValue={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <Button onClick={handleAddValue}>Add</Button>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <motion.div
                variants={fadeIn}
                className="h-[350px]"
              >
                <Line 
                  data={healthMetrics[activeMetric].data} 
                  options={chartOptions} 
                />
              </motion.div>
              
              <motion.div 
                variants={slideIn('up', 0.2)}
                className="mt-6 p-4 bg-muted/50 rounded-md"
              >
                <div className="flex flex-wrap justify-between">
                  <div>
                    <h4 className="text-sm font-medium">Current</h4>
                    <p className="text-2xl font-bold">
                      {healthMetrics[activeMetric].recentValue} {healthMetrics[activeMetric].unit}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Goal</h4>
                    <p className="text-2xl font-bold">
                      {healthMetrics[activeMetric].goal} {healthMetrics[activeMetric].unit}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Progress</h4>
                    <div className="flex items-center">
                      <div className="w-32 h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ 
                            width: `${Math.min(100, (healthMetrics[activeMetric].recentValue! / healthMetrics[activeMetric].goal!) * 100)}%` 
                          }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-primary"
                        />
                      </div>
                      <span className="ml-2 text-sm">
                        {Math.round((healthMetrics[activeMetric].recentValue! / healthMetrics[activeMetric].goal!) * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HealthTracker;
