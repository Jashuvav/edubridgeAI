import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { 
  ArrowRight, 
  Brain, 
  Zap, 
  TrendingUp,
  Users,
  Award,
  Code,
  BookOpen,
  Bot,
  CheckCircle,
  Star,
  Puzzle,
  Layout,
  Briefcase,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Puzzle,
    title: "CheckiO-Style Puzzles",
    description: "Solve coding puzzles and compare your solutions with others to improve your problem-solving skills",
    color: "text-success",
    link: "/checkio-puzzles"
  },
  {
    icon: Brain,
    title: "Logic Building Challenges",
    description: "Master programming fundamentals through interactive puzzles and pattern challenges",
    color: "text-secondary",
    link: "/challenges"
  },
  {
    icon: Bot,
    title: "AI Learning Mentor",
    description: "Get personalized guidance using our multi-model fusion approach combining LLaMA, BlenderBot, and DialoGPT",
    color: "text-teal-500",
    link: "/ai-mentor"
  },
  {
    icon: Briefcase,
    title: "Industrial Learning Paths",
    description: "Access industry-standard courses from Coursera, YouTube, and other top platforms aligned with job market demands",
    color: "text-violet-500",
    link: "/learning"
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
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 animate-fade-in-up">
            <Zap className="h-4 w-4 mr-1" />
            AI-Powered Learning Platform
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Building Logic,
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Building Careers
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
            Master programming fundamentals through interactive challenges and get AI-powered 
            personalized recommendations to accelerate your journey to industry readiness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/challenges">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-300 ease-smooth shadow-lg hover:shadow-xl hover:-translate-y-1">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-white/10 border-white/5 backdrop-blur-sm transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-xl animate-fade-in-up">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-white/80">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-soft"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              EduBridge AI combines logic-building fundamentals with industry-driven learning to bridge the college-to-corporate gap.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="h-full border-2 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ease-smooth hover:-translate-y-2 animate-shimmer-overlay">
                  <CardHeader>
                    <div className={`${feature.color} mb-3`}>
                      <feature.icon className="h-8 w-8" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Logic Building Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">
                <Brain className="h-4 w-4 mr-1" />
                Logic Building
              </Badge>
              <h2 className="text-4xl font-bold mb-6">Train Your Programming Mind</h2>
              <p className="text-xl text-muted-foreground mb-6">
                Our interactive challenges help you develop solid programming fundamentals through:
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">CodeCombat-Style Gameplay</p>
                    <p className="text-muted-foreground">Learn coding through interactive adventures in Python or JavaScript</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">CheckiO-Style Puzzles</p>
                    <p className="text-muted-foreground">Solve logic puzzles to unlock levels and view multiple solutions</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">Pattern + Visualization Challenges</p>
                    <p className="text-muted-foreground">Build loops & conditions with star patterns, ASCII art, and Scratch-style block coding</p>
                  </div>
                </li>
              </ul>
              
              <Link to="/challenges" className="mt-8 inline-block">
                <Button size="lg">
                  Try Challenges
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            
            <div className="bg-muted rounded-xl p-6">
              <div className="bg-background rounded-lg p-6 border-2 border-border shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    <Star className="h-3 w-3 mr-1" />
                    Pattern Challenge
                  </Badge>
                  <Badge variant="outline">Beginner</Badge>
                </div>
                <h3 className="text-lg font-semibold mb-4">Create a Pyramid Pattern</h3>
                <div className="bg-muted p-4 rounded-md font-mono text-sm mb-4">
                  <pre className="whitespace-pre overflow-x-auto">
{`    *
   ***
  *****
 *******
*********`}
                  </pre>
                </div>
                <p className="text-muted-foreground mb-4">Write code to generate this pyramid pattern with a variable height.</p>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline">Try It</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* AI Mentor Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-foreground text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-white/20 p-2 rounded-full">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 flex-1">
                    <p className="text-white/90">How can I improve my skills in loops and pattern printing?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="relative bg-white/20 p-2 rounded-full">
                    <Bot className="h-6 w-6 text-white" />
                    <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-yellow-300" />
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 flex-1">
                    <p className="text-white/90 mb-2">
                      To master loops and pattern printing, start with these exercises:
                    </p>
                    <ul className="space-y-2 mb-2">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span>Practice basic pyramid patterns with nested loops</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span>Try the "Pattern Challenge Pack" in the Challenges section</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span>Complete the visual loop builder exercise</span>
                      </li>
                    </ul>
                    <p className="text-white/90">
                      Would you like me to show you a step-by-step example of a specific pattern?
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Badge className="bg-white/20 hover:bg-white/30 cursor-pointer">Show example</Badge>
                      <Badge className="bg-white/20 hover:bg-white/30 cursor-pointer">Pattern list</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 text-xs text-white/60 flex items-center justify-end gap-4">
                  <div className="flex items-center">
                    <span className="mr-1">Processing:</span>
                    <Badge variant="outline" className="text-[10px] border-white/20">0.8s</Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Models:</span>
                    <Badge variant="outline" className="text-[10px] border-white/20">llama</Badge>
                    <Badge variant="outline" className="text-[10px] border-white/20">blender</Badge>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <Badge className="mb-4">
                <Bot className="h-4 w-4 mr-1" />
                AI Mentor
              </Badge>
              <h2 className="text-4xl font-bold mb-6">Multi-Model AI Guidance</h2>
              <p className="text-xl mb-6">
                Get personalized learning support from our AI system that combines three specialized models:
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">LLaMA Model</p>
                    <p className="text-white/80">Deep conceptual explanations and programming guidance</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">BlenderBot Model</p>
                    <p className="text-white/80">Conversational coaching and career guidance</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-6 w-6 text-white mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-lg">DialoGPT Model</p>
                    <p className="text-white/80">Quick, practical assistance and tips</p>
                  </div>
                </li>
              </ul>
              
              <Link to="/ai-mentor" className="mt-8 inline-block">
                <Button size="lg" className="bg-white text-secondary hover:bg-white/90">
                  Chat with AI Mentor
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
