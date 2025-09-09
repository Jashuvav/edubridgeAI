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
  CheckCircle
} from "lucide-react";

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
                        window.open(courseUrls[course.title] || 'https://www.freecodecamp.org', '_blank');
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
                        window.open(courseUrls[course.title] || 'https://www.freecodecamp.org', '_blank');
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
              <div className="mb-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Start Your Learning Journey</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose a course or learning path to begin tracking your progress
                </p>
                <Button className="bg-gradient-primary hover:opacity-90 transition-opacity" onClick={() => window.open('https://www.freecodecamp.org/learn', '_blank')}>
                  Browse All Courses
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Learning;