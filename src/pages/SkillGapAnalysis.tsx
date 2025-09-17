import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, BookOpen, Code, Database, FileCode, GitBranch, Globe, LineChart, Server, Trophy, Clock } from 'lucide-react';

const SkillGapAnalysis = () => {
  // Sample skill data
  const frontendSkills = [
    { name: "HTML/CSS", current: 85, required: 90, gap: 5 },
    { name: "JavaScript", current: 75, required: 90, gap: 15 },
    { name: "React", current: 70, required: 85, gap: 15 },
    { name: "TypeScript", current: 60, required: 80, gap: 20 },
    { name: "UI/UX Principles", current: 65, required: 75, gap: 10 }
  ];
  
  const backendSkills = [
    { name: "Node.js", current: 65, required: 85, gap: 20 },
    { name: "Databases", current: 60, required: 80, gap: 20 },
    { name: "API Design", current: 70, required: 85, gap: 15 },
    { name: "Authentication", current: 55, required: 80, gap: 25 },
    { name: "Server Management", current: 40, required: 70, gap: 30 }
  ];
  
  const devOpsSkills = [
    { name: "Git", current: 75, required: 85, gap: 10 },
    { name: "CI/CD", current: 50, required: 75, gap: 25 },
    { name: "Docker", current: 45, required: 80, gap: 35 },
    { name: "Cloud Services", current: 55, required: 80, gap: 25 },
    { name: "Testing", current: 60, required: 80, gap: 20 }
  ];
  
  // Recommended courses
  const recommendedCourses = [
    {
      title: "Advanced TypeScript Techniques",
      platform: "Udemy",
      duration: "12 hours",
      difficulty: "Intermediate",
      matches: ["TypeScript"]
    },
    {
      title: "Docker for Developers",
      platform: "Coursera",
      duration: "18 hours",
      difficulty: "Intermediate",
      matches: ["Docker", "CI/CD"]
    },
    {
      title: "Complete Authentication Guide",
      platform: "Frontend Masters",
      duration: "8 hours",
      difficulty: "Advanced",
      matches: ["Authentication", "API Design"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Skill Gap Analysis</h1>
          <p className="text-muted-foreground">
            Identify your current skill levels, target requirements, and get personalized learning recommendations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center">
                <Trophy className="h-5 w-5 mr-2 text-primary" />
                Overall Readiness
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="inline-flex items-center justify-center rounded-full h-28 w-28 bg-primary/10 mb-4">
                  <span className="text-3xl font-bold text-primary">72%</span>
                </div>
                <p className="text-sm text-muted-foreground">Your overall job readiness score</p>
                <Button className="mt-4 w-full" size="sm">Update Skills</Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2 text-green-500" />
                Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {[
                  { name: "HTML/CSS", icon: Code, score: 85 },
                  { name: "Git", icon: GitBranch, score: 75 },
                  { name: "API Design", icon: Server, score: 70 }
                ].map((skill, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <skill.icon className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{skill.name}</span>
                    </div>
                    <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 dark:bg-green-950/20 dark:border-green-800 dark:text-green-400">
                      {skill.score}%
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center">
                <BarChart className="h-5 w-5 mr-2 text-red-500" />
                Areas to Improve
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {[
                  { name: "Docker", icon: Database, score: 45 },
                  { name: "Server Management", icon: Server, score: 40 },
                  { name: "CI/CD", icon: GitBranch, score: 50 }
                ].map((skill, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <skill.icon className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{skill.name}</span>
                    </div>
                    <Badge variant="outline" className="bg-red-50 border-red-200 text-red-700 dark:bg-red-950/20 dark:border-red-800 dark:text-red-400">
                      {skill.score}%
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="frontend" className="space-y-4">
          <TabsList>
            <TabsTrigger value="frontend">
              <Globe className="h-4 w-4 mr-2" />
              Frontend
            </TabsTrigger>
            <TabsTrigger value="backend">
              <Server className="h-4 w-4 mr-2" />
              Backend
            </TabsTrigger>
            <TabsTrigger value="devops">
              <GitBranch className="h-4 w-4 mr-2" />
              DevOps
            </TabsTrigger>
            <TabsTrigger value="courses">
              <BookOpen className="h-4 w-4 mr-2" />
              Recommended Courses
            </TabsTrigger>
          </TabsList>
          
          {/* Frontend Skills Tab */}
          <TabsContent value="frontend">
            <Card>
              <CardHeader>
                <CardTitle>Frontend Development Skills</CardTitle>
                <CardDescription>Your current frontend skills compared to job market requirements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {frontendSkills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.current}% / {skill.required}%</span>
                      </div>
                      <div className="relative pt-1">
                        <div className="h-2 bg-muted rounded-full">
                          <div 
                            className="h-2 rounded-full bg-primary" 
                            style={{ width: `${skill.current}%` }}
                          ></div>
                          <div 
                            className="absolute h-4 w-1 bg-red-500 rounded-full top-0 transform -translate-y-1" 
                            style={{ left: `${skill.required}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Backend Skills Tab */}
          <TabsContent value="backend">
            <Card>
              <CardHeader>
                <CardTitle>Backend Development Skills</CardTitle>
                <CardDescription>Your current backend skills compared to job market requirements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {backendSkills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.current}% / {skill.required}%</span>
                      </div>
                      <div className="relative pt-1">
                        <div className="h-2 bg-muted rounded-full">
                          <div 
                            className="h-2 rounded-full bg-primary" 
                            style={{ width: `${skill.current}%` }}
                          ></div>
                          <div 
                            className="absolute h-4 w-1 bg-red-500 rounded-full top-0 transform -translate-y-1" 
                            style={{ left: `${skill.required}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* DevOps Skills Tab */}
          <TabsContent value="devops">
            <Card>
              <CardHeader>
                <CardTitle>DevOps Skills</CardTitle>
                <CardDescription>Your current DevOps skills compared to job market requirements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {devOpsSkills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.current}% / {skill.required}%</span>
                      </div>
                      <div className="relative pt-1">
                        <div className="h-2 bg-muted rounded-full">
                          <div 
                            className="h-2 rounded-full bg-primary" 
                            style={{ width: `${skill.current}%` }}
                          ></div>
                          <div 
                            className="absolute h-4 w-1 bg-red-500 rounded-full top-0 transform -translate-y-1" 
                            style={{ left: `${skill.required}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Recommended Courses Tab */}
          <TabsContent value="courses">
            <Card>
              <CardHeader>
                <CardTitle>Personalized Course Recommendations</CardTitle>
                <CardDescription>Courses selected to help close your skill gaps</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendedCourses.map((course, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium mb-1">{course.title}</h3>
                          <div className="flex items-center text-sm text-muted-foreground mb-2">
                            <Globe className="h-3.5 w-3.5 mr-1" />
                            <span>{course.platform}</span>
                            <span className="mx-2">•</span>
                            <Clock className="h-3.5 w-3.5 mr-1" />
                            <span>{course.duration}</span>
                          </div>
                        </div>
                        <Badge>{course.difficulty}</Badge>
                      </div>
                      <div className="mt-2">
                        <div className="text-xs text-muted-foreground mb-1">Addresses gaps in:</div>
                        <div className="flex flex-wrap gap-1">
                          {course.matches.map((match, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {match}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button size="sm" className="mt-3 w-full">View Course</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;
