import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Code, Trophy, Zap } from "lucide-react";
import { toast } from "sonner";

const challenges = [
  {
    id: 1,
    title: "Star Pattern Challenge",
    description: "Create a star pattern using loops",
    difficulty: "Beginner",
    points: 10,
    expected: "*\n**\n***\n****\n*****",
    hint: "Use nested loops to print stars in increasing pattern"
  },
  {
    id: 2,
    title: "Number Pyramid",
    description: "Create a number pyramid pattern",
    difficulty: "Intermediate", 
    points: 20,
    expected: "1\n12\n123\n1234\n12345",
    hint: "Print numbers from 1 to row number for each row"
  }
];

const Challenges = () => {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);

  const challenge = challenges[currentChallenge];

  const handleSubmit = () => {
    // Simple pattern matching for demo
    const userOutput = userCode.trim();
    const expectedOutput = challenge.expected;
    
    if (userOutput === expectedOutput) {
      setCompletedChallenges(prev => [...prev, challenge.id]);
      toast.success(`Challenge completed! +${challenge.points} points`, {
        description: "Great work! Moving to next challenge."
      });
      if (currentChallenge < challenges.length - 1) {
        setCurrentChallenge(prev => prev + 1);
        setUserCode("");
      }
    } else {
      toast.error("Not quite right", {
        description: "Check your pattern and try again!"
      });
    }
  };

  const progressPercentage = (completedChallenges.length / challenges.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Code className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Logic Building Challenges
            </h1>
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{completedChallenges.length}/{challenges.length} completed</span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
            </div>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Trophy className="h-4 w-4" />
              {completedChallenges.length * 10} points
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Challenge Description */}
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-warning" />
                  {challenge.title}
                </CardTitle>
                <Badge variant={challenge.difficulty === "Beginner" ? "secondary" : "default"}>
                  {challenge.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{challenge.description}</p>
              
              <div>
                <h4 className="font-semibold mb-2">Expected Output:</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm whitespace-pre">
                  {challenge.expected}
                </div>
              </div>
              
              <div className="bg-accent/10 p-3 rounded-md">
                <p className="text-sm text-accent-foreground">
                  <strong>Hint:</strong> {challenge.hint}
                </p>
              </div>
              
              <div className="flex items-center gap-2 pt-2">
                <Trophy className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium">{challenge.points} points</span>
              </div>
            </CardContent>
          </Card>

          {/* Code Editor */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Your Solution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Enter your output pattern:
                </label>
                <Textarea
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  placeholder="Type your pattern here..."
                  className="font-mono min-h-[200px]"
                />
              </div>
              
              <div className="flex gap-3">
                <Button 
                  onClick={handleSubmit}
                  className="bg-gradient-primary hover:opacity-90 transition-opacity"
                >
                  Submit Solution
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setUserCode("")}
                >
                  Clear
                </Button>
              </div>
              
              {completedChallenges.includes(challenge.id) && (
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Challenge Completed!</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Challenge Navigation */}
        <div className="mt-8 flex justify-center gap-2">
          {challenges.map((_, index) => (
            <Button
              key={index}
              variant={index === currentChallenge ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentChallenge(index)}
              className="relative"
            >
              {index + 1}
              {completedChallenges.includes(challenges[index].id) && (
                <CheckCircle className="h-3 w-3 absolute -top-1 -right-1 text-success" />
              )}
            </Button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Challenges;