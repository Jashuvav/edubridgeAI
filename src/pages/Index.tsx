import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { 
  ArrowRight, 
  Brain, 
  Target, 
  Zap, 
  TrendingUp,
  Users,
  Award,
  Code,
  BookOpen,
  Bot,
  CheckCircle,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Brain,
    title: "Logic Building Challenges",
    description: "Master programming fundamentals through interactive puzzles and pattern challenges",
    color: "text-primary"
  },
  {
    icon: Target,
    title: "Readiness Score Tracking",
    description: "Monitor your industry readiness with AI-powered skill assessment and progress tracking",
    color: "text-success"
  },
  {
    icon: Bot,
    title: "AI Learning Mentor",
    description: "Get personalized guidance, course recommendations, and instant answers to coding questions",
    color: "text-secondary"
  },
  {
    icon: BookOpen,
    title: "Curated Learning Paths",
    description: "Access industry-standard courses from Coursera, YouTube, and other top platforms",
    color: "text-accent"
  }
];

const stats = [
  { label: "Learning Challenges", value: "50+", icon: Code },
  { label: "Course Recommendations", value: "200+", icon: BookOpen },
  { label: "Success Stories", value: "1000+", icon: Users },
  { label: "Average Score Boost", value: "+35%", icon: TrendingUp }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30">
            <Zap className="h-4 w-4 mr-1" />
            AI-Powered Learning Platform
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Building Logic,
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Building Careers
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Master programming fundamentals through interactive challenges and get AI-powered 
            personalized recommendations to accelerate your journey to industry readiness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/challenges">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10 transition-all duration-300">
                View Dashboard
              </Button>
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-2">
                    <Icon className="h-6 w-6 text-white mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                  </div>
                  <p className="text-sm text-white/80">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools and resources designed to take you from beginner to industry-ready professional
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center shadow-card hover:shadow-lg transition-all duration-300 border-0">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-lg bg-gradient-primary mx-auto mb-4 flex items-center justify-center`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Your Learning Journey</h2>
            <p className="text-xl text-muted-foreground">Simple steps to master programming and boost your career readiness</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Take Challenges</h3>
              <p className="text-muted-foreground">
                Start with interactive coding puzzles designed to build your logical thinking and problem-solving skills
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-muted-foreground">
                Monitor your industry readiness score and get detailed insights on areas to improve
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Guided</h3>
              <p className="text-muted-foreground">
                Receive AI-powered recommendations for courses, projects, and career paths tailored to your goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Coding Journey?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who have accelerated their career growth with EduBridge AI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/challenges">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-300 shadow-lg">
                Start Your First Challenge
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/mentor">
              <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10">
                Chat with AI Mentor
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>Free to Start</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-current" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              <span>Industry-Focused</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
