import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Briefcase, 
  BookOpen, 
  Youtube, 
  ExternalLink,
  TrendingUp,
  Globe,
  Monitor,
  Code,
  Database,
  CheckCircle,
  Star,
  ChevronRight,
  Award,
  Brain,
  FileCode,
  Users
} from "lucide-react";

// Example of industry-relevant course recommendations
const courseRecommendations = [
  {
    id: 1,
    title: "Google IT Support Professional Certificate",
    provider: "Google on Coursera",
    description: "Start your career in IT with foundational skills employers are looking for",
    skills: ["IT Support", "Networking", "Troubleshooting", "Security"],
    relevance: 95,
    duration: "3-6 months",
    free_alternative: "Professor Messer's CompTIA A+ Course (YouTube)",
    free_url: "https://www.youtube.com/playlist?list=PLG49S3nxzAnnjucMPRoCo9Mj6A5X8tcPW",
    url: "https://www.coursera.org/professional-certificates/google-it-support",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    title: "Meta Front-End Developer Professional Certificate",
    provider: "Meta on Coursera",
    description: "Launch your career as a front-end developer with hands-on training from Meta",
    skills: ["React", "JavaScript", "HTML/CSS", "UI/UX"],
    relevance: 92,
    duration: "4-8 months",
    free_alternative: "freeCodeCamp Front End Development Libraries Course",
    free_url: "https://www.freecodecamp.org/learn/front-end-development-libraries/",
    url: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    title: "IBM Data Science Professional Certificate",
    provider: "IBM on Coursera",
    description: "Develop skills in Python, SQL, data visualization, and machine learning",
    skills: ["Python", "SQL", "Data Analysis", "Machine Learning"],
    relevance: 87,
    duration: "4-6 months",
    free_alternative: "Codebasics Python for Data Science",
    free_url: "https://www.youtube.com/playlist?list=PLeo1K3hjS3us_ELKYSj_Fth2tIEkdKXvV",
    url: "https://www.coursera.org/professional-certificates/ibm-data-science",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    title: "Machine Learning Specialization",
    provider: "Stanford & DeepLearning.AI on Coursera",
    description: "Build ML models with Python and TensorFlow to make predictions and power applications",
    skills: ["Machine Learning", "Python", "TensorFlow", "AI"],
    relevance: 84,
    duration: "3 months",
    free_alternative: "Krish Naik ML Playlist",
    free_url: "https://www.youtube.com/playlist?list=PLZoTAELRMXVPBTrWtJkn3wWQxZkmTXGwe",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
    image: "/placeholder.svg"
  }
];

// Example of real-world projects aligned with industry needs
const projectSuggestions = [
  {
    id: 1,
    title: "E-commerce Product Recommendation System",
    description: "Build a system that recommends products based on user behavior and preferences",
    skills: ["Python", "Machine Learning", "Database Design"],
    difficulty: "Intermediate",
    industry_alignment: "Retail, E-commerce",
    estimated_time: "4-6 weeks",
    resources: ["Python Libraries (Pandas, Scikit-learn)", "Sample e-commerce dataset"]
  },
  {
    id: 2,
    title: "Full-Stack Task Management Application",
    description: "Create a responsive web app for task management with user authentication",
    skills: ["React", "Node.js", "Express", "MongoDB"],
    difficulty: "Intermediate",
    industry_alignment: "Software Development, Productivity",
    estimated_time: "3-5 weeks",
    resources: ["MERN stack tutorials", "UI component libraries"]
  },
  {
    id: 3,
    title: "Data Visualization Dashboard",
    description: "Develop an interactive dashboard to visualize and analyze business data",
    skills: ["JavaScript", "D3.js", "HTML/CSS", "Data Analysis"],
    difficulty: "Intermediate",
    industry_alignment: "Business Intelligence, Analytics",
    estimated_time: "2-4 weeks",
    resources: ["D3.js documentation", "Sample business datasets"]
  },
  {
    id: 4,
    title: "AI-Powered Chatbot for Customer Service",
    description: "Build a chatbot that can answer common customer queries using NLP",
    skills: ["Python", "Natural Language Processing", "API Integration"],
    difficulty: "Advanced",
    industry_alignment: "Customer Service, AI",
    estimated_time: "5-8 weeks",
    resources: ["NLTK or spaCy libraries", "Pre-trained language models"]
  }
];

// Example of job market data and skill demand analysis
const skillDemandData = [
  { skill: "JavaScript", demand: 87, trend: "increasing", jobs: 25400 },
  { skill: "Python", demand: 92, trend: "increasing", jobs: 32100 },
  { skill: "React", demand: 85, trend: "increasing", jobs: 19800 },
  { skill: "SQL", demand: 78, trend: "stable", jobs: 22600 },
  { skill: "AWS", demand: 80, trend: "increasing", jobs: 18300 },
  { skill: "Data Analysis", demand: 75, trend: "increasing", jobs: 15700 },
  { skill: "Machine Learning", demand: 70, trend: "increasing", jobs: 12900 },
  { skill: "DevOps", demand: 72, trend: "increasing", jobs: 14200 }
];

const CourseCard = ({ course }) => (
  <Card className="overflow-hidden hover:shadow-md transition-all">
    <div className="flex items-center p-4 border-b">
      <div className="w-12 h-12 mr-3 bg-muted rounded-md flex items-center justify-center">
        <img 
          src={course.image} 
          alt={course.provider} 
          className="w-10 h-10 object-contain"
        />
      </div>
      <div>
        <h3 className="font-medium line-clamp-1">{course.title}</h3>
        <div className="text-xs text-muted-foreground flex items-center">
          <span>{course.provider}</span>
          <span className="mx-1">•</span>
          <span>{course.duration}</span>
        </div>
      </div>
    </div>
    <CardContent className="p-4">
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {course.description}
      </p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {course.skills.map(skill => (
          <Badge key={skill} variant="outline" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>
      
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span>Relevance to your profile</span>
          <span className="font-medium">{course.relevance}%</span>
        </div>
        <Progress value={course.relevance} className="h-1" />
      </div>
      
      <div className="space-y-2">
        <Button size="sm" className="w-full">View Course <ExternalLink className="ml-1 h-3 w-3" /></Button>
        
        <div className="text-xs pt-2 border-t">
          <span className="text-muted-foreground">Free Alternative: </span>
          <Button variant="link" size="sm" className="h-auto p-0 text-xs">
            {course.free_alternative} <Youtube className="ml-1 h-3 w-3 text-destructive" />
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

const ProjectCard = ({ project }) => (
  <Card className="hover:shadow-md transition-all">
    <CardHeader className="pb-2">
      <div className="flex justify-between items-start">
        <CardTitle className="text-lg">{project.title}</CardTitle>
        <Badge variant="outline">{project.difficulty}</Badge>
      </div>
      <CardDescription>{project.description}</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <div>
          <span className="text-xs text-muted-foreground">Required Skills</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {project.skills.map(skill => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-1">
            <Briefcase className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Industry: {project.industry_alignment}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{project.estimated_time}</span>
          </div>
        </div>
        
        <Button size="sm" className="w-full">Start Project</Button>
      </div>
    </CardContent>
  </Card>
);

// Add the missing Clock component import
const Clock = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IndustrialLearning = () => {
  const [activeTab, setActiveTab] = useState("courses");
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Industrial Learning</h1>
            <p className="text-muted-foreground">
              Bridge the gap between education and industry requirements
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" /> Readiness Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center mb-2">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold">67%</span>
                  </div>
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle 
                      cx="50" cy="50" r="40" 
                      fill="none" 
                      stroke="#e2e8f0" 
                      strokeWidth="10" 
                    />
                    <circle 
                      cx="50" cy="50" r="40" 
                      fill="none" 
                      stroke="#3b82f6" 
                      strokeWidth="10" 
                      strokeDasharray="251.2" 
                      strokeDashoffset="83" 
                      transform="rotate(-90 50 50)" 
                    />
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground mb-4">
                Your industry readiness score
              </p>
              <Button size="sm" className="w-full">View Detailed Analysis</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" /> Skill Gap Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Key areas to focus on based on job market demand
              </p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Machine Learning</span>
                    <span className="text-primary">35%</span>
                  </div>
                  <Progress value={35} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>React.js</span>
                    <span className="text-primary">60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Cloud Computing</span>
                    <span className="text-primary">25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">See All Skills</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" /> AI Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Based on your profile and industry trends
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Focus on React.js to improve front-end skills</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Add 2-3 data structure projects to your portfolio</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Take the Meta Front-End Developer course</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Practice Python algorithms (ranked high in job listings)</span>
                </li>
              </ul>
              <Button variant="outline" size="sm" className="w-full mt-4">Get Custom Plan</Button>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="courses" className="mb-10">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="courses" onClick={() => setActiveTab("courses")} className="flex gap-2 items-center">
              <BookOpen className="h-4 w-4" /> Course Recommendations
            </TabsTrigger>
            <TabsTrigger value="projects" onClick={() => setActiveTab("projects")} className="flex gap-2 items-center">
              <FileCode className="h-4 w-4" /> Industry Projects
            </TabsTrigger>
            <TabsTrigger value="trends" onClick={() => setActiveTab("trends")} className="flex gap-2 items-center">
              <Globe className="h-4 w-4" /> Market Trends
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="courses" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {courseRecommendations.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">View All Recommendations <ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </TabsContent>
          
          <TabsContent value="projects" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectSuggestions.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">View All Projects <ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Job Market Skill Demand</CardTitle>
                <CardDescription>
                  Based on analysis of recent job postings and industry trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left font-medium text-sm p-2">Skill</th>
                        <th className="text-left font-medium text-sm p-2">Demand</th>
                        <th className="text-left font-medium text-sm p-2">Trend</th>
                        <th className="text-left font-medium text-sm p-2">Jobs</th>
                        <th className="text-left font-medium text-sm p-2">Your Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      {skillDemandData.map((skill, i) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="p-2 text-sm">{skill.skill}</td>
                          <td className="p-2">
                            <div className="flex items-center">
                              <Progress value={skill.demand} className="h-2 w-24" />
                              <span className="ml-2 text-xs">{skill.demand}%</span>
                            </div>
                          </td>
                          <td className="p-2">
                            <Badge variant={skill.trend === "increasing" ? "default" : "secondary"} className="text-xs">
                              {skill.trend}
                            </Badge>
                          </td>
                          <td className="p-2 text-sm">{skill.jobs.toLocaleString()}</td>
                          <td className="p-2">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                  key={star}
                                  className={`h-4 w-4 ${star <= (skill.skill === "JavaScript" || skill.skill === "Python" ? 3 : 2) 
                                    ? "text-warning fill-warning" 
                                    : "text-muted stroke-muted"}`}
                                />
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Button className="mt-6" size="sm">Compare Your Skills to Job Market</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        <div className="rounded-lg border p-6 mt-10">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Collaboration & Team Projects</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            Work with peers on industry-relevant projects and hackathon-style challenges
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Hackathon: AI Solutions</CardTitle>
                <CardDescription>Oct 15-17, 2023</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Build AI solutions for real-world problems in teams of 2-4
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">12 teams registered</Badge>
                  <Button size="sm">Join Team</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Group Project: E-Commerce</CardTitle>
                <CardDescription>Starting Oct 5, 2023</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Build a full-stack e-commerce platform with a team
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">5 teams registered</Badge>
                  <Button size="sm">Join Team</Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Open Source Contribution</CardTitle>
                <CardDescription>Ongoing</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Contribute to real open source projects with mentorship
                </p>
                <div className="flex justify-between items-center">
                  <Badge variant="outline">23 active contributors</Badge>
                  <Button size="sm">Get Started</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IndustrialLearning;
