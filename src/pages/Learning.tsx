import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { 
  BookOpen, 
  Play, 
  Clock, 
  Star, 
  ExternalLink,
  Youtube,
  Award,
  TrendingUp,
  Users,
  CheckCircle,
  Globe,
  Code,
  Monitor,
  Laptop,
  Database,
  Brain
} from "lucide-react";

// Helper function to handle external links safely
const handleExternalLink = (url: string, name?: string) => {
  console.log(`Opening link: ${name || 'Unknown'} - ${url}`);
  try {
    // Check if URL is valid
    if (!url || typeof url !== 'string') {
      console.error('Invalid URL provided:', url);
      return;
    }
    
    // Ensure URL has protocol
    const finalUrl = url.startsWith('http') ? url : `https://${url}`;
    
    const newWindow = window.open(finalUrl, '_blank', 'noopener,noreferrer');
    
    if (!newWindow) {
      console.warn('Popup blocked, trying alternative method');
      // Fallback: create a temporary link and click it
      const tempLink = document.createElement('a');
      tempLink.href = finalUrl;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    }
  } catch (error) {
    console.error('Error opening external link:', error);
    // Last resort: try direct navigation
    try {
      window.location.href = url.startsWith('http') ? url : `https://${url}`;
    } catch (navError) {
      console.error('Navigation also failed:', navError);
    }
  }
};

const coursePlatforms = [
  {
    name: "Coursera",
    courses: [
      {
        title: "Meta Front-End Developer Professional Certificate",
        provider: "Meta",
        rating: 4.7,
        duration: "7 months",
        level: "Beginner",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        students: "500K+",
        featured: true
      },
      {
        title: "Google IT Support Professional Certificate", 
        provider: "Google",
        rating: 4.6,
        duration: "6 months",
        level: "Beginner",
        skills: ["IT Support", "Networking", "Security"],
        students: "1M+"
      },
      {
        title: "Machine Learning by Andrew Ng",
        provider: "Stanford University",
        rating: 4.9,
        duration: "11 weeks",
        level: "Intermediate",
        skills: ["Python", "Machine Learning", "AI"],
        students: "4M+"
      }
    ]
  },
  {
    name: "YouTube",
    courses: [
      {
        title: "Complete Web Development Course",
        provider: "freeCodeCamp",
        rating: 4.8,
        duration: "12 hours",
        level: "Beginner",
        skills: ["HTML", "CSS", "JavaScript"],
        students: "2M+ views",
        featured: true
      },
      {
        title: "Python for Everybody",
        provider: "Programming with Mosh",
        rating: 4.9,
        duration: "6 hours",
        level: "Beginner", 
        skills: ["Python", "Programming Basics"],
        students: "5M+ views"
      },
      {
        title: "React JS Crash Course",
        provider: "Traversy Media",
        rating: 4.7,
        duration: "1.5 hours",
        level: "Intermediate",
        skills: ["React", "JavaScript", "Frontend"],
        students: "1M+ views"
      }
    ]
  }
];

const learningPaths = [
  {
    title: "Frontend Developer Path",
    description: "Master modern web development with React",
    duration: "6-8 months",
    difficulty: "Beginner to Advanced",
    steps: ["HTML/CSS Basics", "JavaScript Fundamentals", "React Framework", "Portfolio Projects"],
    relevance: "High"
  },
  {
    title: "Full Stack JavaScript",
    description: "Complete web development with Node.js",
    duration: "8-10 months", 
    difficulty: "Intermediate",
    steps: ["Frontend Basics", "Node.js & Express", "Database Design", "Deployment"],
    relevance: "High"
  },
  {
    title: "Data Science with Python",
    description: "Analytics and machine learning career path",
    duration: "10-12 months",
    difficulty: "Intermediate",
    steps: ["Python Basics", "Data Analysis", "Machine Learning", "Projects"],
    relevance: "Medium"
  }
];

// Comprehensive Learning Resources
const learningResources = {
  "Free Platforms": [
    {
      name: "freeCodeCamp",
      description: "Comprehensive coding curriculum with certificates",
      url: "https://www.freecodecamp.org/learn",
      icon: <Code className="h-5 w-5" />,
      topics: ["Web Development", "Data Analysis", "Machine Learning", "Responsive Design"],
      rating: 4.8,
      students: "400M+"
    },
    {
      name: "Codecademy",
      description: "Interactive coding lessons with hands-on practice",
      url: "https://www.codecademy.com/catalog",
      icon: <Monitor className="h-5 w-5" />,
      topics: ["Python", "JavaScript", "SQL", "Data Science"],
      rating: 4.6,
      students: "50M+"
    },
    {
      name: "Khan Academy",
      description: "Computer programming fundamentals and algorithms",
      url: "https://www.khanacademy.org/computing/computer-programming",
      icon: <Brain className="h-5 w-5" />,
      topics: ["Intro to Programming", "Algorithms", "Computer Science"],
      rating: 4.7,
      students: "120M+"
    }
  ],
  "Video Learning": [
    {
      name: "Traversy Media",
      description: "Modern web development tutorials and crash courses",
      url: "https://www.youtube.com/@TraversyMedia",
      icon: <Youtube className="h-5 w-5" />,
      topics: ["React", "Node.js", "Vue.js", "Full Stack"],
      rating: 4.9,
      students: "2M+"
    },
    {
      name: "Programming with Mosh",
      description: "Clear, practical programming tutorials",
      url: "https://www.youtube.com/@programmingwithmosh",
      icon: <Youtube className="h-5 w-5" />,
      topics: ["Python", "JavaScript", "C#", "React"],
      rating: 4.8,
      students: "3M+"
    },
    {
      name: "The Net Ninja",
      description: "Web development tutorials and modern frameworks",
      url: "https://www.youtube.com/@NetNinja",
      icon: <Youtube className="h-5 w-5" />,
      topics: ["JavaScript", "React", "Vue", "Firebase"],
      rating: 4.7,
      students: "1.5M+"
    }
  ],
  "Premium Platforms": [
    {
      name: "Coursera",
      description: "University-level courses and professional certificates",
      url: "https://www.coursera.org/browse/computer-science",
      icon: <Award className="h-5 w-5" />,
      topics: ["CS Fundamentals", "Machine Learning", "Software Engineering"],
      rating: 4.6,
      students: "100M+"
    },
    {
      name: "Udemy",
      description: "Practical, project-based coding courses",
      url: "https://www.udemy.com/courses/development/",
      icon: <Laptop className="h-5 w-5" />,
      topics: ["Web Development", "Mobile Apps", "Game Development"],
      rating: 4.5,
      students: "57M+"
    },
    {
      name: "Pluralsight",
      description: "Professional technology skills development",
      url: "https://www.pluralsight.com/browse/software-development",
      icon: <Database className="h-5 w-5" />,
      topics: ["Cloud Computing", "DevOps", "Cybersecurity"],
      rating: 4.4,
      students: "20M+"
    }
  ],
  "Practice Platforms": [
    {
      name: "LeetCode",
      description: "Algorithm and data structure practice for interviews",
      url: "https://leetcode.com/problemset/",
      icon: <Code className="h-5 w-5" />,
      topics: ["Algorithms", "Data Structures", "System Design"],
      rating: 4.6,
      students: "15M+"
    },
    {
      name: "HackerRank",
      description: "Coding challenges and skill assessment",
      url: "https://www.hackerrank.com/domains/tutorials",
      icon: <Monitor className="h-5 w-5" />,
      topics: ["Problem Solving", "SQL", "AI", "Interview Prep"],
      rating: 4.5,
      students: "21M+"
    },
    {
      name: "Codewars",
      description: "Coding kata and martial arts programming",
      url: "https://www.codewars.com/",
      icon: <Brain className="h-5 w-5" />,
      topics: ["JavaScript", "Python", "Java", "Problem Solving"],
      rating: 4.4,
      students: "3M+"
    }
  ]
};

const Learning = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="h-8 w-8 text-accent" />
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Industry Learning Hub
            </h1>
          </div>
          <p className="text-muted-foreground">AI-curated courses and learning paths to accelerate your career growth</p>
        </div>

        {/* Learning Paths Section */}
        <Card className="mb-8 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              Recommended Learning Paths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {learningPaths.map((path, index) => (
                <div key={index} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold">{path.title}</h3>
                    <Badge variant={path.relevance === "High" ? "default" : "secondary"} className="text-xs">
                      {path.relevance}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{path.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {path.duration}
                      </span>
                      <span>{path.difficulty}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1 mb-4">
                    {path.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-center gap-2 text-xs">
                        <div className={`w-2 h-2 rounded-full ${stepIndex === 0 ? 'bg-success' : 'bg-muted'}`} />
                        <span className={stepIndex === 0 ? 'font-medium' : 'text-muted-foreground'}>{step}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button size="sm" className="w-full" onClick={() => window.location.href = '/challenges'}>
                    Start Learning Path
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Course Platforms */}
        {coursePlatforms.map((platform) => (
          <Card key={platform.name} className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {platform.name === "YouTube" ? (
                  <Youtube className="h-5 w-5 text-red-500" />
                ) : (
                  <Award className="h-5 w-5 text-primary" />
                )}
                {platform.name} Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid lg:grid-cols-3 gap-6">
                {platform.courses.map((course, index) => (
                  <div 
                    key={index} 
                    className={`p-4 border rounded-lg hover:shadow-md transition-all duration-300 ${
                      course.featured ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                    }`}
                  >
                    {course.featured && (
                      <Badge className="mb-3 bg-gradient-primary">
                        ⭐ Featured
                      </Badge>
                    )}
                    
                    <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{course.provider}</p>
                    
                    <div className="flex items-center gap-4 mb-3 text-xs">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-warning text-warning" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{course.duration}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {course.level}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>{course.students}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {course.skills.slice(0, 3).map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {course.skills.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{course.skills.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => {
                        const courseUrls: { [key: string]: string } = {
                          'Meta Front-End Developer Professional Certificate': 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
                          'Google IT Support Professional Certificate': 'https://www.coursera.org/professional-certificates/google-it-support',
                          'Machine Learning by Andrew Ng': 'https://www.coursera.org/learn/machine-learning',
                          'Complete Web Development Course': 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
                          'Python for Everybody': 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
                          'React JS Crash Course': 'https://www.youtube.com/watch?v=w7ejDZ8SWv8'
                        };
                        handleExternalLink(courseUrls[course.title] || 'https://www.freecodecamp.org', course.title);
                      }}>
                        <Play className="h-3 w-3 mr-1" />
                        Start Course
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {
                        const courseUrls: { [key: string]: string } = {
                          'Meta Front-End Developer Professional Certificate': 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
                          'Google IT Support Professional Certificate': 'https://www.coursera.org/professional-certificates/google-it-support',
                          'Machine Learning by Andrew Ng': 'https://www.coursera.org/learn/machine-learning',
                          'Complete Web Development Course': 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
                          'Python for Everybody': 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
                          'React JS Crash Course': 'https://www.youtube.com/watch?v=w7ejDZ8SWv8'
                        };
                        handleExternalLink(courseUrls[course.title] || 'https://www.freecodecamp.org', course.title);
                      }}>
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Comprehensive Learning Resources */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Globe className="h-6 w-6 text-accent" />
            Comprehensive Learning Resources
          </h2>
          <p className="text-muted-foreground mb-6">
            Curated collection of the best learning platforms, tutorials, and practice resources for efficient learning
          </p>
          
          {Object.entries(learningResources).map(([category, resources]) => (
            <Card key={category} className="mb-6 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {resources.map((resource, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-all duration-200 hover:border-accent/30">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-accent/10 rounded-lg text-accent">
                          {resource.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">{resource.name}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{resource.description}</p>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {resource.topics.slice(0, 3).map((topic, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs px-2 py-0.5">
                              {topic}
                            </Badge>
                          ))}
                          {resource.topics.length > 3 && (
                            <Badge variant="outline" className="text-xs px-2 py-0.5">
                              +{resource.topics.length - 3}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{resource.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{resource.students}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button 
                        size="sm" 
                        className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                        onClick={() => handleExternalLink(resource.url, resource.name)}
                      >
                        <ExternalLink className="h-3 w-3 mr-2" />
                        Visit Platform
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Access Learning Links */}
        <Card className="mb-8 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Quick Start Learning Links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/5"
                onClick={() => handleExternalLink('https://www.freecodecamp.org/learn/responsive-web-design/', 'HTML & CSS Course')}
              >
                <Code className="h-6 w-6 text-accent" />
                <div className="text-center">
                  <div className="font-semibold text-sm">HTML & CSS</div>
                  <div className="text-xs text-muted-foreground">Start with basics</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/5"
                onClick={() => handleExternalLink('https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', 'JavaScript Course')}
              >
                <Monitor className="h-6 w-6 text-accent" />
                <div className="text-center">
                  <div className="font-semibold text-sm">JavaScript</div>
                  <div className="text-xs text-muted-foreground">Programming fundamentals</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/5"
                onClick={() => handleExternalLink('https://www.freecodecamp.org/learn/front-end-development-libraries/', 'React Course')}
              >
                <Laptop className="h-6 w-6 text-accent" />
                <div className="text-center">
                  <div className="font-semibold text-sm">React</div>
                  <div className="text-xs text-muted-foreground">Modern frameworks</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent/5"
                onClick={() => handleExternalLink('https://leetcode.com/explore/learn/', 'LeetCode Learn')}
              >
                <Brain className="h-6 w-6 text-accent" />
                <div className="text-center">
                  <div className="font-semibold text-sm">Practice</div>
                  <div className="text-xs text-muted-foreground">Coding challenges</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress Tracking */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Your Learning Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="mb-6">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Start Your Learning Journey</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Choose a course or learning path to begin tracking your progress
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <Button 
                    variant="outline" 
                    className="flex flex-col gap-2 h-auto p-4"
                    onClick={() => handleExternalLink('https://www.freecodecamp.org/learn', 'FreeCodeCamp')}
                  >
                    <Code className="h-5 w-5" />
                    <span className="text-sm">freeCodeCamp</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="flex flex-col gap-2 h-auto p-4"
                    onClick={() => handleExternalLink('https://www.codecademy.com/catalog', 'Codecademy')}
                  >
                    <Monitor className="h-5 w-5" />
                    <span className="text-sm">Codecademy</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="flex flex-col gap-2 h-auto p-4"
                    onClick={() => handleExternalLink('https://leetcode.com/problemset/', 'LeetCode')}
                  >
                    <Brain className="h-5 w-5" />
                    <span className="text-sm">LeetCode</span>
                  </Button>
                </div>
              </div>
              
              <Button 
                className="bg-gradient-primary hover:opacity-90 transition-opacity" 
                onClick={() => handleExternalLink('https://roadmap.sh/', 'Developer Roadmaps')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Developer Roadmaps
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Learning;