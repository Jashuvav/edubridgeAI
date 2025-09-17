import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Code, 
  RefreshCw, 
  Check, 
  ChevronRight, 
  Award, 
  Eye, 
  Lightbulb,
  List,
  AlertCircle,
  BookOpen
} from "lucide-react";
import { Navigation } from "@/components/Navigation";

interface CheckiOPuzzlesProps {
  apiKey?: string;
  onRequestApiKey?: () => void;
}

// Sample puzzle data - in a real implementation, this would come from an API
const puzzles = [
  {
    id: "palindrome-check",
    title: "Palindrome Check",
    description: "Create a function that checks if a given string is a palindrome (reads the same forwards and backwards).",
    difficulty: "easy",
    category: "Strings",
    language: "python",
    initialCode: `def is_palindrome(text):
    # Your code here
    # Remove all non-alphanumeric characters and convert to lowercase
    processed_text = ''.join(char.lower() for char in text if char.isalnum())
    
    # Check if the processed text is equal to its reverse
    return processed_text == processed_text[::-1]

# Test your function
print(is_palindrome("A man, a plan, a canal: Panama"))  # Should return True
print(is_palindrome("race a car"))  # Should return False`,
    hints: [
      "Remember to ignore spaces, punctuation, and capitalization",
      "You might want to clean the string before checking",
      "Python has a simple way to reverse strings"
    ],
    tests: [
      { input: "A man, a plan, a canal: Panama", expected: "True" },
      { input: "race a car", expected: "False" },
      { input: "No 'x' in Nixon", expected: "True" },
      { input: "Was it a car or a cat I saw?", expected: "True" },
      { input: "Hello, World!", expected: "False" }
    ],
    solutions: [
      {
        author: "PyMaster",
        code: `def is_palindrome(text):
    # Remove all non-alphanumeric characters and convert to lowercase
    processed_text = ''.join(char.lower() for char in text if char.isalnum())
    
    # Check if the processed text is equal to its reverse
    return processed_text == processed_text[::-1]`,
        explanation: "This solution first cleans the string by removing non-alphanumeric characters and converting to lowercase. Then it uses string slicing with [::-1] to reverse the string and check equality."
      },
      {
        author: "CodeNinja",
        code: `def is_palindrome(text):
    # Process the string
    processed_text = ''.join(c.lower() for c in text if c.isalnum())
    
    # Check palindrome using two pointers
    left, right = 0, len(processed_text) - 1
    while left < right:
        if processed_text[left] != processed_text[right]:
            return False
        left += 1
        right -= 1
    return True`,
        explanation: "This solution uses a two-pointer technique, moving from both ends toward the middle and comparing characters. This is more memory efficient than creating a reversed string."
      }
    ]
  },
  {
    id: "fibonacci-sequence",
    title: "Fibonacci Sequence",
    description: "Write a function to generate the n-th Fibonacci number efficiently.",
    difficulty: "medium",
    category: "Algorithms",
    language: "python",
    initialCode: `def fibonacci(n):
    # Your code here
    # Remember: F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n > 1
    if n <= 0:
        return 0
    if n == 1:
        return 1
        
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

# Test your function
print(fibonacci(0))   # Should return 0
print(fibonacci(1))   # Should return 1
print(fibonacci(10))  # Should return 55`,
    hints: [
      "The naive recursive solution works but is inefficient for large n",
      "Consider using an iterative approach to save memory",
      "You can use dynamic programming to store previously calculated values"
    ],
    tests: [
      { input: "0", expected: "0" },
      { input: "1", expected: "1" },
      { input: "2", expected: "1" },
      { input: "10", expected: "55" },
      { input: "20", expected: "6765" }
    ],
    solutions: [
      {
        author: "FibMaster",
        code: `def fibonacci(n):
    if n <= 0:
        return 0
    if n == 1:
        return 1
        
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
        explanation: "This is an efficient iterative solution that uses constant space. We keep track of the last two numbers in the sequence and generate the next ones by adding them together."
      },
      {
        author: "RecursionPro",
        code: `def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 0:
        return 0
    if n == 1:
        return 1
    
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]`,
        explanation: "This is a memoized recursive solution that uses a dictionary to store previously calculated values. This makes it much more efficient than the naive recursive approach."
      }
    ]
  }
];

const CheckiOPuzzles: React.FC<CheckiOPuzzlesProps> = ({ apiKey, onRequestApiKey }) => {
  const [selectedPuzzle, setSelectedPuzzle] = useState(puzzles[0]);
  const [userCode, setUserCode] = useState(selectedPuzzle.initialCode);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(!!apiKey);
  const [showSolutions, setShowSolutions] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [testResults, setTestResults] = useState<{ input: string; expected: string; actual: string; passed: boolean; }[]>([]);
  
  useEffect(() => {
    setUserCode(selectedPuzzle.initialCode);
    setOutput("");
    setTestResults([]);
    setShowSolutions(false);
    setActiveTab("description");
  }, [selectedPuzzle]);

  const handleRunCode = () => {
    if (!hasApiKey) {
      onRequestApiKey?.();
      return;
    }
    
    setIsRunning(true);
    setOutput("Running your code...");
    
    // Simulate code execution with a timeout
    setTimeout(() => {
      // In a real implementation, this would send the code to an API for execution
      // For demo purposes, we're simulating the output
      const results = selectedPuzzle.tests.map(test => {
        const passed = Math.random() > 0.3; // 70% chance of passing each test
        return {
          input: test.input,
          expected: test.expected,
          actual: passed ? test.expected : (test.expected === "True" ? "False" : (test.expected === "False" ? "True" : "Error")),
          passed
        };
      });
      
      setTestResults(results);
      
      const numPassed = results.filter(r => r.passed).length;
      setOutput(`Passed ${numPassed} of ${results.length} tests`);
      
      setIsRunning(false);
    }, 2000);
  };

  const handleReset = () => {
    setUserCode(selectedPuzzle.initialCode);
    setOutput("");
    setTestResults([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">CheckiO-Style Puzzles</h1>
          <p className="text-muted-foreground">
            Improve your logical thinking by solving coding puzzles and comparing your solutions with others.
          </p>
        </div>
        
        {!hasApiKey && (
          <Card className="mb-6 border-yellow-300 bg-yellow-50 dark:bg-yellow-950/20">
            <CardContent className="py-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div>
                  <h3 className="font-semibold">API Key Required</h3>
                  <p className="text-sm text-muted-foreground">
                    To run your code and test your solutions, you'll need to provide an API key.
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                    onClick={onRequestApiKey}
                  >
                    Enter API Key
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Puzzle list sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Puzzles</CardTitle>
                <CardDescription>Choose a puzzle to solve</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {puzzles.map((puzzle) => (
                    <div 
                      key={puzzle.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedPuzzle.id === puzzle.id 
                          ? "bg-primary/10 border border-primary/20" 
                          : "hover:bg-muted"
                      }`}
                      onClick={() => setSelectedPuzzle(puzzle)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{puzzle.title}</h3>
                        {selectedPuzzle.id === puzzle.id && (
                          <ChevronRight className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {puzzle.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {puzzle.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {puzzle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Puzzle content and code editor */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="description">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Description
                </TabsTrigger>
                <TabsTrigger value="code">
                  <Code className="h-4 w-4 mr-2" />
                  Solution
                </TabsTrigger>
                <TabsTrigger value="tests">
                  <List className="h-4 w-4 mr-2" />
                  Tests
                </TabsTrigger>
                <TabsTrigger value="solutions" disabled={!showSolutions}>
                  <Eye className="h-4 w-4 mr-2" />
                  Others' Solutions
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="description">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{selectedPuzzle.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">
                            {selectedPuzzle.difficulty}
                          </Badge>
                          <Badge variant="outline">
                            {selectedPuzzle.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-6">{selectedPuzzle.description}</p>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2">Hints:</h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {selectedPuzzle.hints.map((hint, index) => (
                            <li key={index} className="text-muted-foreground">{hint}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold mb-2">Test Cases:</h3>
                        <div className="space-y-2">
                          {selectedPuzzle.tests.slice(0, 3).map((test, index) => (
                            <div key={index} className="bg-muted p-2 rounded-md font-mono text-sm">
                              <span className="text-muted-foreground">Input:</span> {test.input}
                              <br />
                              <span className="text-muted-foreground">Expected:</span> {test.expected}
                            </div>
                          ))}
                          {selectedPuzzle.tests.length > 3 && (
                            <p className="text-xs text-muted-foreground">
                              + {selectedPuzzle.tests.length - 3} more test cases
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      onClick={() => setActiveTab("code")}
                      className="w-full"
                    >
                      Start Coding
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              
              <TabsContent value="code">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle>Your Solution</CardTitle>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={handleReset}
                        >
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Reset
                        </Button>
                        <Button 
                          size="sm"
                          onClick={handleRunCode}
                          disabled={isRunning}
                        >
                          <Play className="h-4 w-4 mr-1" />
                          Run Tests
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={userCode}
                      onChange={(e) => setUserCode(e.target.value)}
                      className="font-mono h-[400px] resize-none"
                    />
                  </CardContent>
                </Card>
                
                <Card className="mt-4">
                  <CardHeader className="pb-3">
                    <CardTitle>Output</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-black text-white p-4 rounded-md font-mono text-sm min-h-[100px]">
                      {isRunning ? (
                        <div className="flex items-center gap-2 animate-pulse">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                          <div className="w-2 h-2 bg-white rounded-full" style={{animationDelay: '0.2s'}}></div>
                          <div className="w-2 h-2 bg-white rounded-full" style={{animationDelay: '0.4s'}}></div>
                          <span>Running tests...</span>
                        </div>
                      ) : (
                        output || "Run your code to see the output here"
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    {testResults.length > 0 && testResults.every(r => r.passed) && (
                      <Button
                        className="w-full"
                        onClick={() => setShowSolutions(true)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Other Solutions
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </TabsContent>
              
              <TabsContent value="tests">
                <Card>
                  <CardHeader>
                    <CardTitle>Test Results</CardTitle>
                    <CardDescription>
                      {testResults.length === 0 
                        ? "Run your code to see test results" 
                        : `Passed ${testResults.filter(r => r.passed).length} of ${testResults.length} tests`}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {testResults.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Lightbulb className="h-12 w-12 mx-auto mb-3 opacity-20" />
                        <p>No test results yet. Run your code first!</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {testResults.map((result, index) => (
                          <div 
                            key={index} 
                            className={`p-3 rounded-md border ${
                              result.passed ? "border-green-200 bg-green-50 dark:bg-green-950/20" : "border-red-200 bg-red-50 dark:bg-red-950/20"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="font-medium flex items-center">
                                  {result.passed ? (
                                    <Check className="h-4 w-4 text-green-500 mr-1" />
                                  ) : (
                                    <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                                  )}
                                  Test Case {index + 1}
                                </div>
                                <div className="font-mono text-xs mt-1">
                                  <div><span className="opacity-70">Input:</span> {result.input}</div>
                                  <div><span className="opacity-70">Expected:</span> {result.expected}</div>
                                  {!result.passed && (
                                    <div><span className="opacity-70">Actual:</span> {result.actual}</div>
                                  )}
                                </div>
                              </div>
                              <Badge 
                                variant={result.passed ? "default" : "destructive"}
                                className="ml-2"
                              >
                                {result.passed ? "PASS" : "FAIL"}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="solutions">
                <Card>
                  <CardHeader>
                    <CardTitle>Other Solutions</CardTitle>
                    <CardDescription>
                      View how other users solved this puzzle
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {selectedPuzzle.solutions.map((solution, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="font-mono">
                                Solution #{index + 1}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                by {solution.author}
                              </span>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setUserCode(solution.code)}
                            >
                              Use This Solution
                            </Button>
                          </div>
                          
                          <div className="font-mono text-sm bg-muted p-4 rounded-md mb-3 overflow-x-auto">
                            {solution.code.split('\n').map((line, i) => (
                              <div key={i} className="whitespace-pre-wrap">
                                {line}
                              </div>
                            ))}
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-1">Explanation:</h4>
                            <p className="text-sm text-muted-foreground">
                              {solution.explanation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckiOPuzzles;
