import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Code, Trophy, Zap, Star, AlertCircle, Clock, PenTool, Lightbulb, ChevronRight, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

const challenges = [
  {
    id: 1,
    title: "Star Pattern Challenge",
    description: "Create a star pattern using loops that displays an increasing pattern of stars as shown in the expected output",
    difficulty: "Beginner",
    points: 10,
    expected: "*\n**\n***\n****\n*****",
    hint: "Use nested loops to print stars in increasing pattern",
    category: "Patterns",
    timeEstimate: "5 minutes"
  },
  {
    id: 2,
    title: "Number Pyramid",
    description: "Create a number pyramid pattern that displays numbers in each row increasing from 1 to the row number",
    difficulty: "Intermediate", 
    points: 20,
    expected: "1\n12\n123\n1234\n12345",
    hint: "Print numbers from 1 to row number for each row",
    category: "Patterns",
    timeEstimate: "10 minutes"
  },
  {
    id: 3,
    title: "Fibonacci Sequence",
    description: "Generate the first 10 numbers of the Fibonacci sequence (each number is the sum of the two preceding ones)",
    difficulty: "Intermediate", 
    points: 25,
    expected: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34",
    hint: "Start with 0 and 1, then calculate next numbers by adding the previous two",
    category: "Algorithms",
    timeEstimate: "15 minutes"
  },
  {
    id: 4,
    title: "Palindrome Checker",
    description: "Create a function that checks if a word is a palindrome (reads the same forward and backward)",
    difficulty: "Advanced", 
    points: 30,
    expected: "isPalindrome('radar') => true\nisPalindrome('hello') => false",
    hint: "Compare characters from beginning and end working inward, or reverse the string and compare",
    category: "Strings",
    timeEstimate: "20 minutes"
  },
  {
    id: 5,
    title: "Array Sum",
    description: "Calculate the sum of all numbers in an array: [1, 2, 3, 4, 5]",
    difficulty: "Beginner",
    points: 15,
    expected: "15",
    hint: "Use a loop to iterate through the array and add each number to a sum variable",
    category: "Arrays",
    timeEstimate: "5 minutes"
  }
];

const Challenges = () => {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const challenge = challenges[currentChallenge];
  const progressPercentage = (completedChallenges.length / challenges.length) * 100;
  const totalPoints = completedChallenges.reduce((sum, id) => {
    const challenge = challenges.find(c => c.id === id);
    return sum + (challenge?.points || 0);
  }, 0);

  const handleSubmit = () => {
    // Simple pattern matching for demo
    const userOutput = userCode.trim();
    const expectedOutput = challenge.expected;
    
    if (userOutput === expectedOutput) {
      if (!completedChallenges.includes(challenge.id)) {
        setCompletedChallenges(prev => [...prev, challenge.id]);
        toast.success(`Challenge completed! +${challenge.points} points`, {
          description: "Great work! You can move to the next challenge."
        });
      } else {
        toast.success("Challenge already completed!", {
          description: "You've already earned points for this challenge."
        });
      }
    } else {
      toast.error("Not quite right", {
        description: "Your output doesn't match the expected result. Try again!"
      });
    }
  };

  const handleNextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(prev => prev + 1);
      setShowHint(false);
      setUserCode("");
    }
  };

  const handlePrevChallenge = () => {
    if (currentChallenge > 0) {
      setCurrentChallenge(prev => prev - 1);
      setShowHint(false);
      setUserCode("");
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Code className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Logic Building Challenges
            </h1>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{completedChallenges.length}/{challenges.length} completed</span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
            </div>
            <Badge variant="secondary" className="flex items-center gap-1 py-2 px-3">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-semibold">{totalPoints} points</span>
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
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <PenTool className="h-4 w-4" />
                <span>Category: {challenge.category}</span>
                <Clock className="h-4 w-4 ml-4" />
                <span>{challenge.timeEstimate}</span>
              </div>

              <p className="text-muted-foreground">{challenge.description}</p>
              
              <div>
                <h4 className="font-semibold mb-2">Expected Output:</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm whitespace-pre">
                  {challenge.expected}
                </div>
              </div>
              
              {showHint ? (
                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-md">
                  <div className="flex items-center gap-2 text-yellow-800 mb-2">
                    <Lightbulb className="h-4 w-4" />
                    <h4 className="font-semibold">Hint:</h4>
                  </div>
                  <p className="text-sm text-yellow-700">{challenge.hint}</p>
                </div>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-muted-foreground"
                  onClick={() => setShowHint(true)}
                >
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Show Hint
                </Button>
              )}
              
              <div className="flex items-center gap-2 pt-2">
                <Trophy className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium">{challenge.points} points</span>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevChallenge}
                  disabled={currentChallenge === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Badge variant="outline" className="px-3">
                  Challenge {currentChallenge + 1} of {challenges.length}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextChallenge}
                  disabled={currentChallenge === challenges.length - 1}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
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