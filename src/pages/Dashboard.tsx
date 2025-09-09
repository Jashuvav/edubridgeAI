import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Target, 
  BookOpen, 
  Code, 
  TrendingUp, 
  Award,
  Clock,
  CheckCircle
} from "lucide-react";

const Dashboard = () => {
  const readinessScore = 67;
  const totalChallenges = 15;
  const completedChallenges = 8;
  const totalPoints = 180;
  
  const recentActivity = [
    { id: 1, type: "challenge", title: "Star Pattern Challenge", completed: true, points: 10 },
    { id: 2, type: "challenge", title: "Number Pyramid", completed: true, points: 20 },
    { id: 3, type: "course", title: "JavaScript Fundamentals", completed: false, points: 0 },
  ];

  const skillAreas = [
    { name: "Loops & Patterns", progress: 80, status: "strong" },
    { name: "Conditionals", progress: 60, status: "good" },
    { name: "Functions", progress: 40, status: "needs-work" },
    { name: "Data Structures", progress: 20, status: "beginner" }
  ];

  const recommendations = [
    {
      type: "course",
      title: "JavaScript Functions Mastery",
      provider: "freeCodeCamp",
      duration: "3 hours",
      relevance: "High"
    },
    {
      type: "project",
      title: "Build a Calculator App",
      provider: "Project Ideas",
      duration: "2-3 days",
      relevance: "Medium"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Learning Dashboard</h1>
          <p className="text-muted-foreground">Track your progress and discover your next learning path</p>
        </div>

        {/* Readiness Score Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 shadow-card bg-gradient-primary text-primary-foreground">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Industry Readiness Score</h2>
                  <p className="text-primary-foreground/80">Your current skill level assessment</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">{readinessScore}%</div>
                  <Badge variant="secondary" className="mt-2">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Growing
                  </Badge>
                </div>
              </div>
              
              <Progress value={readinessScore} className="h-3 bg-primary-foreground/20" />
              
              <div className="mt-4 p-3 bg-primary-foreground/10 rounded-lg">
                <p className="text-sm font-medium">💡 Next Steps:</p>
                <p className="text-sm text-primary-foreground/90">
                  Focus on Functions and Data Structures to reach 80% readiness
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-warning" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{totalPoints}</div>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Challenges</span>
                  <span className="text-sm font-medium">{completedChallenges}/{totalChallenges}</span>
                </div>
                <Progress value={(completedChallenges / totalChallenges) * 100} className="h-2" />
              </div>

              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  <Award className="h-3 w-3 mr-1" />
                  Pattern Master
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  <Code className="h-3 w-3 mr-1" />
                  Logic Builder
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills Breakdown */}
        <Card className="mb-8 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              Skill Areas Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {skillAreas.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{skill.name}</span>
                    <Badge 
                      variant={skill.status === "strong" ? "default" : 
                              skill.status === "good" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {skill.progress}%
                    </Badge>
                  </div>
                  <Progress 
                    value={skill.progress} 
                    className={`h-2 ${
                      skill.status === "strong" ? "bg-success/20" :
                      skill.status === "good" ? "bg-warning/20" : "bg-muted"
                    }`}
                  />
                  <p className="text-xs text-muted-foreground">
                    {skill.status === "strong" ? "Excellent progress!" :
                     skill.status === "good" ? "Good foundation" :
                     skill.status === "needs-work" ? "Keep practicing" : "Just getting started"}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      {activity.completed ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">{activity.type}</p>
                      </div>
                    </div>
                    {activity.points > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        +{activity.points}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-secondary" />
                AI Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border hover:shadow-sm transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{rec.title}</h4>
                      <Badge 
                        variant={rec.relevance === "High" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {rec.relevance}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{rec.provider} • {rec.duration}</p>
                    <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => window.open('https://www.freecodecamp.org/learn', '_blank')}>
                      Start Learning
                    </Button>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="w-full mt-4" onClick={() => window.location.href = '/learning'}>
                View All Recommendations
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;