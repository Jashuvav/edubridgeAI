import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Code, 
  Puzzle, 
  Layout, 
  Star, 
  Play, 
  CheckCircle,
  Zap,
  ChevronRight,
  Brain,
  Briefcase,
  Sparkles
} from "lucide-react";

// Example of a CodeCombat-like game level
const gameLevels = [
  {
    id: 1,
    name: "The Forest Adventure",
    description: "Navigate through the forest using loops and conditions",
    difficulty: "Beginner",
    completed: true,
    skills: ["loops", "conditions"],
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Castle Defense",
    description: "Protect the castle by writing functions to control your character",
    difficulty: "Intermediate",
    completed: false,
    skills: ["functions", "parameters"],
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Treasure Hunt",
    description: "Use arrays and objects to find hidden treasures",
    difficulty: "Intermediate",
    completed: false,
    skills: ["arrays", "objects"],
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Dragon's Lair",
    description: "Defeat the dragon using advanced algorithms",
    difficulty: "Advanced",
    completed: false,
    skills: ["algorithms", "problem-solving"],
    image: "/placeholder.svg"
  }
];

// Example of visual block coding challenges
const blockChallenges = [
  {
    id: 1,
    name: "Loop Builder",
    description: "Create loops using visual blocks to generate patterns",
    difficulty: "Beginner",
    completed: false,
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Conditional Flow",
    description: "Build decision trees with condition blocks",
    difficulty: "Beginner",
    completed: false,
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Function Factory",
    description: "Create reusable function blocks with parameters",
    difficulty: "Intermediate",
    completed: false,
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Data Structures Builder",
    description: "Create arrays and objects visually",
    difficulty: "Intermediate",
    completed: false,
    image: "/placeholder.svg"
  }
];

// Example of CheckiO-style puzzles
const codePuzzles = [
  {
    id: 1,
    name: "First Word",
    description: "Extract the first word from a string",
    difficulty: "Beginner",
    completed: true,
    language: "Python",
    solved_by: 2145,
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Fizz Buzz",
    description: "Implement the classic Fizz Buzz problem",
    difficulty: "Beginner",
    completed: false,
    language: "JavaScript",
    solved_by: 1876,
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Password Checker",
    description: "Validate password strength based on criteria",
    difficulty: "Intermediate",
    completed: false,
    language: "Python",
    solved_by: 1243,
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Binary Search",
    description: "Implement binary search algorithm",
    difficulty: "Advanced",
    completed: false,
    language: "JavaScript",
    solved_by: 983,
    image: "/placeholder.svg"
  }
];

const GameCard = ({ level }) => (
  <Card className="overflow-hidden transition-all hover:shadow-md">
    <div className="relative h-32 bg-muted">
      <img 
        src={level.image} 
        alt={level.name} 
        className="w-full h-full object-cover opacity-60"
      />
      <div className="absolute bottom-2 left-2">
        <Badge variant={level.completed ? "secondary" : "outline"} className="mb-1">
          {level.completed ? "Completed" : level.difficulty}
        </Badge>
      </div>
      {level.completed && (
        <div className="absolute top-2 right-2">
          <CheckCircle className="h-5 w-5 text-success" />
        </div>
      )}
    </div>
    <CardContent className="p-4">
      <h3 className="text-lg font-semibold mb-1">{level.name}</h3>
      <p className="text-sm text-muted-foreground mb-3">{level.description}</p>
      <div className="flex gap-1 mb-3">
        {level.skills?.map(skill => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>
      <Button className="w-full gap-1" size="sm">
        {level.completed ? "Replay" : "Start"} <Play className="h-3 w-3" />
      </Button>
    </CardContent>
  </Card>
);

const LogicBuilding = () => {
  const [activeTab, setActiveTab] = useState("codecombat");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Brain className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Logic Building</h1>
            <p className="text-muted-foreground">
              Strengthen your coding skills through interactive challenges and games
            </p>
          </div>
        </div>
        
        <Tabs defaultValue="codecombat" className="mb-8">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="codecombat" onClick={() => setActiveTab("codecombat")} className="flex gap-2 items-center">
              <Code className="h-4 w-4" /> CodeCombat Style
            </TabsTrigger>
            <TabsTrigger value="checkio" onClick={() => setActiveTab("checkio")} className="flex gap-2 items-center">
              <Puzzle className="h-4 w-4" /> CheckiO Puzzles
            </TabsTrigger>
            <TabsTrigger value="visual" onClick={() => setActiveTab("visual")} className="flex gap-2 items-center">
              <Layout className="h-4 w-4" /> Visual Blocks
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="codecombat" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {gameLevels.map(level => (
                <GameCard key={level.id} level={level} />
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">View All Adventures <ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </TabsContent>
          
          <TabsContent value="checkio" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {codePuzzles.map(puzzle => (
                <Card key={puzzle.id} className="overflow-hidden transition-all hover:shadow-md">
                  <div className="relative h-32 bg-muted">
                    <img 
                      src={puzzle.image} 
                      alt={puzzle.name} 
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute bottom-2 left-2 flex gap-1">
                      <Badge variant={puzzle.completed ? "secondary" : "outline"} className="mb-1">
                        {puzzle.completed ? "Solved" : puzzle.difficulty}
                      </Badge>
                      <Badge variant="secondary" className="mb-1">
                        {puzzle.language}
                      </Badge>
                    </div>
                    {puzzle.completed && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-1">{puzzle.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{puzzle.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs text-muted-foreground">
                        Solved by {puzzle.solved_by} coders
                      </span>
                    </div>
                    <Button className="w-full gap-1" size="sm">
                      {puzzle.completed ? "View Solutions" : "Solve Challenge"} <Zap className="h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">View All Puzzles <ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </TabsContent>
          
          <TabsContent value="visual" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {blockChallenges.map(challenge => (
                <Card key={challenge.id} className="overflow-hidden transition-all hover:shadow-md">
                  <div className="relative h-32 bg-muted">
                    <img 
                      src={challenge.image} 
                      alt={challenge.name} 
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute bottom-2 left-2">
                      <Badge variant={challenge.completed ? "secondary" : "outline"} className="mb-1">
                        {challenge.completed ? "Completed" : challenge.difficulty}
                      </Badge>
                    </div>
                    {challenge.completed && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-1">{challenge.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                    <Button className="w-full gap-1" size="sm">
                      {challenge.completed ? "Edit Blocks" : "Start Building"} <Layout className="h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">View All Block Challenges <ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" /> Industry Readiness
                </CardTitle>
                <Badge variant="outline" className="font-normal">67%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Complete challenges to improve your readiness score for industry requirements
              </p>
              <Progress value={67} className="h-2 mb-4" />
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Logic Building</span>
                  <span className="text-primary">80%</span>
                </div>
                <Progress value={80} className="h-1.5 mb-2" />
                
                <div className="flex justify-between text-sm">
                  <span>Practical Projects</span>
                  <span className="text-primary">45%</span>
                </div>
                <Progress value={45} className="h-1.5 mb-2" />
                
                <div className="flex justify-between text-sm">
                  <span>Industry Technologies</span>
                  <span className="text-primary">65%</span>
                </div>
                <Progress value={65} className="h-1.5 mb-2" />
              </div>
              <Button variant="outline" size="sm" className="mt-4 w-full">
                View Detailed Analysis
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> AI Guidance
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Get personalized learning paths and mentor support
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <Brain className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium mb-1">Skill Gap Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      Our AI has analyzed your progress and identified gaps in Data Structures and Algorithms
                    </p>
                    <Button variant="link" className="h-auto p-0 text-sm mt-1">View Analysis</Button>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <Code className="h-8 w-8 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium mb-1">Recommended Next Steps</h4>
                    <p className="text-sm text-muted-foreground">
                      Focus on array manipulation challenges and basic sorting algorithms
                    </p>
                    <Button variant="link" className="h-auto p-0 text-sm mt-1">See Recommendations</Button>
                  </div>
                </div>
              </div>
              <Button className="mt-4 w-full">Talk to AI Mentor</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default LogicBuilding;
