import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, LineChart, PieChart } from 'lucide-react';

const Visualization = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Data Visualization</h1>
          <p className="text-muted-foreground">
            Visualize your progress and learning data to better understand your growth trajectory.
          </p>
        </div>
        
        <Tabs defaultValue="progress" className="space-y-4">
          <TabsList>
            <TabsTrigger value="progress">
              <LineChart className="h-4 w-4 mr-2" />
              Progress Tracking
            </TabsTrigger>
            <TabsTrigger value="skills">
              <PieChart className="h-4 w-4 mr-2" />
              Skills Breakdown
            </TabsTrigger>
            <TabsTrigger value="challenges">
              <BarChart className="h-4 w-4 mr-2" />
              Challenge Analytics
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>
                  Your progression over time across different skill areas
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-muted-foreground">Progress visualization coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Skills Distribution</CardTitle>
                <CardDescription>
                  Breakdown of your current skill levels across different domains
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-muted-foreground">Skills visualization coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="challenges" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Challenge Performance</CardTitle>
                <CardDescription>
                  Your performance metrics across different types of coding challenges
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-muted-foreground">Challenge analytics coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Visualization;
