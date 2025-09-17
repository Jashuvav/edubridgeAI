import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Navigation } from "@/components/Navigation";
import { 
  Bot, 
  Send, 
  User, 
  BookOpen, 
  Code, 
  Lightbulb,
  MessageCircle,
  Zap,
  Wifi,
  WifiOff,
  Brain,
  Sparkles,
  Settings,
  RotateCcw,
  Mic,
  Users,
  Clock,
  Target,
  Globe
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: string[];
  modelInfo?: {
    processingTime?: number;
    confidence?: number;
    models?: string[];
    modelTimes?: {
      llama?: number;
      blender?: number;
      dialogpt?: number;
      fusion?: number;
      total?: number;
    }
  }
}

// Backend API URLs
const BACKEND_URLS = {
  original: "http://localhost:8001", // Unified backend API
  transformers: "http://localhost:8001"
};

const quickQuestions = [
  "Start a mock interview session",
  "Explain Python loops like board games",
  "How to join a study room?",
  "Suggest projects for my skill level",
  "Explain recursion with real-world examples",
  "Conduct technical interview practice",
  "How to build a programming portfolio?",
  "Explain databases like library systems"
];

const AIMentor = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! 👋 I'm your AI Learning Mentor powered by advanced language models. I offer multiple learning modes:\n\n🎯 **Mock Interview Mode** - Practice technical interviews with real-time feedback\n🌍 **Real-World Analogies** - Complex concepts explained through everyday examples\n👥 **Collaborative Learning** - Join study rooms with other learners\n\nWhat would you like to explore today?",
      sender: 'ai',
      timestamp: new Date(),
      suggestions: ["Start Mock Interview", "Explain with analogies", "Join Study Room"],
      modelInfo: {
        confidence: 0.98
      }
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mockInterviewMode, setMockInterviewMode] = useState(false);
  const [analogyMode, setAnalogyMode] = useState(true); // Enable by default
  const [studyRoomMode, setStudyRoomMode] = useState(false);
  const [interviewProgress, setInterviewProgress] = useState({ question: 0, total: 5 });
  const [backendConnected, setBackendConnected] = useState(false);
  const [transformersConnected, setTransformersConnected] = useState(false);
  const [useBackend, setUseBackend] = useState(true); // Toggle to control whether to use backend or fallback
  const [useTransformers, setUseTransformers] = useState(false); // Toggle to use Transformers API
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [transformersSessionId, setTransformersSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [preventAutoScroll, setPreventAutoScroll] = useState(false);

  // Scroll to bottom whenever messages change (with controlled behavior)
  useEffect(() => {
    // Only scroll if there are messages and auto-scroll is not prevented
    if (messages.length > 0 && !preventAutoScroll) {
      // Small delay to allow UI updates before scrolling
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 300);
    }
    
    // Reset scroll prevention after a delay
    if (preventAutoScroll) {
      setTimeout(() => setPreventAutoScroll(false), 2000);
    }
  }, [messages, preventAutoScroll]);

  // Test backend connections
  useEffect(() => {
    const testBackends = async () => {
      try {
        // Test original backend
        console.log('Testing original backend connection...');
        const response = await fetch(`${BACKEND_URLS.original}/health`);
        console.log('Original backend health response status:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Original backend health data:', data);
          setBackendConnected(true);
          console.log('Original backend connected successfully!');
        } else {
          console.error('Original backend health check failed:', await response.text());
          setBackendConnected(false);
        }
      } catch (error) {
        console.error('Error connecting to original backend:', error);
        setBackendConnected(false);
      }

      try {
        // Test transformers backend
        console.log('Testing transformers backend connection...');
        const response = await fetch(`${BACKEND_URLS.transformers}/health`);
        console.log('Transformers backend health response status:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Transformers backend health data:', data);
          setTransformersConnected(true);
          console.log('Transformers backend connected successfully!');
        } else {
          console.error('Transformers backend health check failed:', await response.text());
          setTransformersConnected(false);
        }
      } catch (error) {
        console.error('Error connecting to transformers backend:', error);
        setTransformersConnected(false);
      }
    };
    
    testBackends();
    
    // Periodic health check every 30 seconds
    const intervalId = setInterval(testBackends, 30000);
    return () => clearInterval(intervalId);
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    try {
      let aiResponseData;
      
      // Determine which backend to use
      const useTransformersBackend = useTransformers && transformersConnected;
      const useOriginalBackend = useBackend && backendConnected && !useTransformersBackend;
      
      if (useTransformersBackend || useOriginalBackend) {
        let backendUrl;
        let currentSessionId = null;
        
        if (useTransformersBackend) {
          backendUrl = BACKEND_URLS.transformers;
          currentSessionId = transformersSessionId;
          console.log('Using Transformers backend API for chat response');
        } else {
          backendUrl = BACKEND_URLS.original;
          currentSessionId = sessionId;
          console.log('Using Original backend API for chat response');
        }
        
        // Prepare message history for context
        const history = messages
          .filter(msg => msg.id !== 1) // Exclude welcome message
          .map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
          }));
        
        // Format request body based on the backend and active modes
        let requestBody;
        let enhancedMessage = text.trim();
        
        // Add mode-specific prompts
        if (mockInterviewMode) {
          enhancedMessage = `[MOCK INTERVIEW MODE] Conduct a technical interview. Ask question ${interviewProgress.question + 1} of ${interviewProgress.total}. User's answer: ${text.trim()}. Provide feedback and next question.`;
        } else if (analogyMode) {
          enhancedMessage = `[ANALOGY MODE] Explain the following using real-world analogies and everyday examples: ${text.trim()}`;
        } else if (studyRoomMode) {
          enhancedMessage = `[STUDY ROOM MODE] You are guiding multiple learners. Respond in a collaborative learning style: ${text.trim()}`;
        }
        
        if (useTransformersBackend || useOriginalBackend) {
          requestBody = {
            message: enhancedMessage,
            session_id: currentSessionId,
            history: history
          };
        } else {
          requestBody = {
            user_input: enhancedMessage,
            history: history
          };
        }
        
        console.log('Sending request to backend:', requestBody);
        
        // Use backend API
        const startTime = Date.now();
        const response = await fetch(`${backendUrl}/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody)
        });
        
        console.log('Backend response status:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Backend response data:', data);
          const processingTime = (Date.now() - startTime) / 1000;
          
          // Store the session ID for future requests if it exists
          if (data.session_id) {
            if (useTransformersBackend) {
              setTransformersSessionId(data.session_id);
              console.log('Transformers session ID set or updated:', data.session_id);
            } else if (useOriginalBackend) {
              setSessionId(data.session_id);
              console.log('Session ID set or updated:', data.session_id);
            }
          }
          
          // Format response data
          aiResponseData = {
            text: data.response,
            suggestions: data.suggestions || ["Ask follow-up question", "Request more details", "Try another topic"],
            modelInfo: {
              processingTime: processingTime,
              confidence: data.model_metadata?.confidence || 0.95,
              models: data.model_metadata?.models_used || ["fusion"],
              modelTimes: {
                llama: data.model_metadata?.llama_time,
                blender: data.model_metadata?.blender_time,
                dialogpt: data.model_metadata?.dialogpt_time,
                fusion: data.model_metadata?.fusion_time,
                total: data.model_metadata?.total_time
              }
            }
          };
        } else {
          console.error('Backend request failed:', await response.text());
          throw new Error('Backend request failed');
        }
      } else {
        console.log('Using fallback responses');
        // Fallback to local responses
        aiResponseData = generateAIResponse(text.toLowerCase());
      }
      
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponseData.text,
        sender: 'ai',
        timestamp: new Date(),
        suggestions: aiResponseData.suggestions,
        modelInfo: aiResponseData.modelInfo
      };
      
      // Update interview progress if in mock interview mode
      if (mockInterviewMode && interviewProgress.question < interviewProgress.total - 1) {
        setInterviewProgress(prev => ({ ...prev, question: prev.question + 1 }));
      } else if (mockInterviewMode && interviewProgress.question >= interviewProgress.total - 1) {
        // Interview completed
        setMockInterviewMode(false);
        setInterviewProgress({ question: 0, total: 5 });
      }
      
      setMessages(prev => [...prev, aiMessage]);
      } catch (error) {
        console.error('Error sending message:', error);
        
        // Fallback response on error
        const errorMessage = error instanceof Error ? error.message : String(error);
        const fallbackResponse = {
          text: `I'm sorry, but I encountered an error while processing your request: ${errorMessage}. Let me try with a fallback response instead.\n\n${generateAIResponse(text.toLowerCase()).text}`,
          suggestions: ["Try again", "Ask a different question", "Check connection"]
        };
        
        const aiMessage: Message = {
          id: Date.now() + 1,
          text: fallbackResponse.text,
          sender: 'ai',
          timestamp: new Date(),
          suggestions: fallbackResponse.suggestions
        };      setMessages(prev => [...prev, aiMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const generateAIResponse = (input: string) => {
    if (input.includes("what should i learn") || input.includes("learn next")) {
      return {
        text: "Based on your current progress, I recommend focusing on Functions and Data Structures! Here's a personalized learning path:\n\n📚 **Immediate Focus:**\n• JavaScript Functions (2-3 hours)\n• Array methods and manipulation\n\n🎯 **Practice Projects:**\n• Build a simple calculator\n• Create a todo list app\n\n📖 **Recommended Resources:**\n• freeCodeCamp JavaScript course\n• MDN Web Docs for reference\n\nThis will boost your readiness score from 67% to 80%! Would you like specific links to these resources?",
        suggestions: ["Get resource links", "More project ideas", "Explain functions basics"]
      };
    }
    
    if (input.includes("pattern") || input.includes("coding pattern")) {
      return {
        text: "Great question! Coding patterns are fundamental problem-solving templates. Here are key patterns to master:\n\n🔄 **Loop Patterns:**\n• Nested loops for 2D patterns\n• Single loops with conditions\n\n🧩 **Common Patterns:**\n• Star patterns (triangles, pyramids)\n• Number sequences\n• Character patterns\n\n💡 **Pro Tips:**\n• Start with simple patterns\n• Understand the row-column relationship\n• Practice drawing before coding\n\nWant me to walk you through a specific pattern?",
        suggestions: ["Show me star patterns", "Explain number patterns", "Practice recommendations"]
      };
    }
    
    if (input.includes("project") || input.includes("build")) {
      return {
        text: "Perfect! Projects are the best way to apply your learning. Based on your current level, here are some great project ideas:\n\n🚀 **Beginner Projects:**\n• Pattern Generator Tool\n• Simple Calculator\n• Number Guessing Game\n\n🎯 **Intermediate Projects:**\n• Todo List with local storage\n• Weather App using APIs\n• Quiz Application\n\n🏆 **Advanced Projects:**\n• Personal Portfolio Website\n• Mini E-commerce Site\n• Task Management Dashboard\n\nWhich type of project interests you most?",
        suggestions: ["Start with calculator", "Show me todo list guide", "Help with portfolio"]
      };
    }
    
    if (input.includes("readiness score") || input.includes("improve")) {
      return {
        text: "Your readiness score is currently 67% - you're doing great! Here's how to boost it:\n\n📈 **Quick Wins (+10-15%):**\n• Complete remaining loop challenges\n• Practice function problems daily\n\n🎯 **Medium Impact (+15-20%):**\n• Build 2-3 small projects\n• Learn array methods thoroughly\n\n🚀 **High Impact (+20%+):**\n• Master data structures (arrays, objects)\n• Complete a full project portfolio\n\n⏱️ **Timeline:** With consistent daily practice (1-2 hours), you can reach 85% in 2-3 weeks!",
        suggestions: ["Show practice schedule", "Explain data structures", "Project timeline help"]
      };
    }
    
    if (input.includes("resource") || input.includes("free")) {
      return {
        text: "Here are my top free coding resources tailored for your level:\n\n🎓 **Interactive Learning:**\n• freeCodeCamp - Comprehensive JS course\n• Codecademy Free Track\n• Khan Academy Programming\n\n📺 **Video Tutorials:**\n• Traversy Media (YouTube)\n• Programming with Mosh\n• The Net Ninja\n\n💻 **Practice Platforms:**\n• HackerRank for algorithms\n• Codewars for challenges\n• LeetCode for interview prep\n\n📚 **Documentation:**\n• MDN Web Docs\n• W3Schools\n• JavaScript.info\n\nWant specific links for any of these?",
        suggestions: ["Get specific links", "Practice platform guide", "Learning schedule help"]
      };
    }
    
    // Default response
    return {
      text: "That's an interesting question! I'm here to help with:\n\n🎯 **Learning Guidance:**\n• Personalized course recommendations\n• Skill assessment and improvement tips\n\n💻 **Coding Help:**\n• Concept explanations\n• Pattern and algorithm guidance\n• Debugging tips\n\n🚀 **Career Advice:**\n• Project ideas for your portfolio\n• Industry readiness preparation\n\nCould you be more specific about what you'd like help with?",
      suggestions: ["Get learning path", "Ask coding question", "Career guidance"]
    };
  };

  const resetChat = () => {
    // Reset the chat history but keep the welcome message
    setMessages([
      {
        id: Date.now(),
        text: "Chat has been reset. I'm your AI Learning Mentor powered by advanced language models. I'm here to provide detailed and educational responses. How can I help you today?",
        sender: 'ai',
        timestamp: new Date(),
        suggestions: ["Get learning recommendations", "Ask about coding concepts", "Discuss career paths"]
      }
    ]);
    
    // Reset session IDs to create new conversations
    setSessionId(null);
    setTransformersSessionId(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative w-12 h-12">
              <img src="/ai-mentor-logo.svg" alt="AI Mentor Logo" className="w-full h-full" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AI Learning Mentor
              </h1>
              <div className="flex items-center text-xs text-muted-foreground gap-2 mt-1">
                <Brain className="h-3 w-3" />
                <span>Powered by {useTransformers && transformersConnected ? 'language model' : 'multi-model fusion'} technology</span>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground">Get personalized guidance, course recommendations, and answers to your coding questions</p>
        </div>

        {/* Advanced Learning Modes Feature Banner */}
        <Card className="mb-6 border-2 border-gradient-to-r from-blue-200 to-purple-200 bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">🚀 New Advanced Learning Modes</h2>
                  <p className="text-sm text-gray-600">Unlock powerful AI-driven learning experiences</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300 animate-pulse">
                NEW FEATURES
              </Badge>
            </div>
            {/* Mode Activation Feedback */}
            {(mockInterviewMode || analogyMode || studyRoomMode) && (
              <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-lg shadow-sm animate-in slide-in-from-top-1 duration-500">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-green-700">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <div className="font-semibold">
                        {mockInterviewMode && "🎯 Mock Interview Mode Activated!"}
                        {analogyMode && "🌍 Real-World Analogies Mode Activated!"}
                        {studyRoomMode && "👥 Study Room Mode Activated!"}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-200 text-green-800 border-green-400">
                    ACTIVE
                  </Badge>
                </div>
                <p className="text-xs text-green-600 mt-1 ml-5">
                  {mockInterviewMode && "Ready to practice technical interview questions and receive feedback."}
                  {analogyMode && "Complex concepts will be explained using everyday examples and analogies."}
                  {studyRoomMode && "Collaborative learning mode - responses will be group-oriented."}
                </p>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Mock Interview Mode */}
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-green-100 rounded-full mb-3">
                  <Mic className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Mock Interviews</h3>
                <p className="text-xs text-gray-600 mb-3">
                  Practice technical interviews with AI-generated questions and feedback
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full bg-green-50 border-green-300 text-green-700 hover:bg-green-100"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setMockInterviewMode(true);
                    setStudyRoomMode(false);
                    setAnalogyMode(false);
                    setInterviewProgress({ question: 0, total: 5 });
                    // Delay message sending to allow user to see mode activation
                    setTimeout(() => {
                      handleSendMessage("Start a technical interview session for a software developer role");
                    }, 500);
                  }}
                >
                  Start Interview
                </Button>
              </div>

              {/* Real-World Analogies */}
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-blue-100 rounded-full mb-3">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Real-World Analogies</h3>
                <p className="text-xs text-gray-600 mb-3">
                  Understand complex concepts through relatable everyday examples
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setAnalogyMode(true);
                    setMockInterviewMode(false);
                    setStudyRoomMode(false);
                    // Delay message sending to allow user to see mode activation
                    setTimeout(() => {
                      handleSendMessage("Explain object-oriented programming using real-world analogies");
                    }, 500);
                  }}
                >
                  Get Analogies
                </Button>
              </div>

              {/* Collaborative Learning */}
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-3 bg-purple-100 rounded-full mb-3">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Study Rooms</h3>
                <p className="text-xs text-gray-600 mb-3">
                  Join collaborative learning sessions with group study dynamics
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full bg-purple-50 border-purple-300 text-purple-700 hover:bg-purple-100"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setStudyRoomMode(true);
                    setMockInterviewMode(false);
                    setAnalogyMode(false);
                    // Delay message sending to allow user to see mode activation
                    setTimeout(() => {
                      handleSendMessage("Join a collaborative study room for learning algorithms");
                    }, 500);
                  }}
                >
                  Join Study Room
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Quick Questions Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-warning" />
                  Quick Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left h-auto p-3 text-xs"
                    onClick={() => handleSendMessage(question)}
                  >
                    <MessageCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>
            
            {/* Settings Card */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Backend Status */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Backend Status</h4>
                  <div className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                    <span className="text-muted-foreground">
                      Original Backend: {backendConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full ${transformersConnected ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                    <span className="text-muted-foreground">
                      Transformers Backend: {transformersConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>
                
                {/* AI Learning Modes */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">AI Learning Modes</h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={mockInterviewMode} 
                        onCheckedChange={(checked) => {
                          setMockInterviewMode(checked);
                          if (checked) {
                            setStudyRoomMode(false);
                            setInterviewProgress({ question: 0, total: 5 });
                          }
                        }} 
                        id="mock-interview" 
                      />
                      <Label htmlFor="mock-interview" className="text-xs text-muted-foreground flex items-center gap-1">
                        <Mic className="h-3 w-3" />
                        Mock Interview Mode
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={analogyMode} 
                        onCheckedChange={setAnalogyMode} 
                        id="analogy-mode" 
                      />
                      <Label htmlFor="analogy-mode" className="text-xs text-muted-foreground flex items-center gap-1">
                        <Globe className="h-3 w-3" />
                        Real-World Analogies
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={studyRoomMode} 
                        onCheckedChange={(checked) => {
                          setStudyRoomMode(checked);
                          if (checked) {
                            setMockInterviewMode(false);
                          }
                        }} 
                        id="study-room" 
                      />
                      <Label htmlFor="study-room" className="text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        Study Room Mode
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Interview Progress */}
                {mockInterviewMode && (
                  <div className="p-2 bg-blue-50 rounded border">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="h-3 w-3 text-blue-600" />
                      <span className="text-xs font-medium text-blue-800">Interview Progress</span>
                    </div>
                    <div className="text-xs text-blue-700">
                      Question {interviewProgress.question + 1} of {interviewProgress.total}
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-1 mt-1">
                      <div 
                        className="bg-blue-600 h-1 rounded-full transition-all duration-300" 
                        style={{ width: `${((interviewProgress.question + 1) / interviewProgress.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Study Room Status */}
                {studyRoomMode && (
                  <div className="p-2 bg-green-50 rounded border">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="h-3 w-3 text-green-600" />
                      <span className="text-xs font-medium text-green-800">Study Room Active</span>
                    </div>
                    <div className="text-xs text-green-700">
                      Collaborative learning mode enabled
                    </div>
                  </div>
                )}
                
                {/* Backend Toggle */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Backend Settings</h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={useBackend} 
                        onCheckedChange={setUseBackend} 
                        id="use-backend" 
                        disabled={useTransformers && transformersConnected}
                      />
                      <Label htmlFor="use-backend" className="text-xs text-muted-foreground">
                        {useBackend ? 'Using Backend API' : 'Using Fallback Responses'}
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={useTransformers && transformersConnected} 
                        onCheckedChange={setUseTransformers} 
                        id="use-transformers" 
                        disabled={!transformersConnected}
                      />
                      <Label htmlFor="use-transformers" className="text-xs text-muted-foreground">
                        {useTransformers && transformersConnected ? 'Using Transformers API' : 'Use Transformers API'}
                        {!transformersConnected && ' (Unavailable)'}
                      </Label>
                    </div>
                  </div>
                </div>
                
                {/* Reset Chat */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full text-xs flex items-center gap-1"
                  onClick={resetChat}
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Chat
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface */}
          <Card className="lg:col-span-3 shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-accent" />
                  Chat with AI Mentor
                </CardTitle>
                <div className="flex items-center gap-3 text-xs">
                  <Badge variant={useTransformers && transformersConnected ? "secondary" : "default"}>
                    {useTransformers && transformersConnected ? 'Language Model' : 'Multi-Model Fusion'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Messages */}
              <div className="h-96 overflow-y-auto mb-4 space-y-4 p-4 border rounded-lg bg-muted/20">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                      <div className={`flex items-center gap-2 mb-1 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {message.sender === 'ai' ? (
                          <>
                            <div className="relative">
                              <img src="/ai-mentor-logo.svg" alt="AI Mentor" className="h-4 w-4" />
                              {message.modelInfo?.confidence && message.modelInfo.confidence > 0.9 && (
                                <Sparkles className="h-2 w-2 text-warning absolute -top-1 -right-1" />
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">AI Mentor</span>
                            {message.modelInfo?.confidence && (
                              <Badge variant="outline" className="text-[10px] px-1 h-4">
                                {(message.modelInfo.confidence * 100).toFixed(0)}% confidence
                              </Badge>
                            )}
                          </>
                        ) : (
                          <>
                            <User className="h-4 w-4 text-primary" />
                            <span className="text-xs text-muted-foreground">You</span>
                          </>
                        )}
                      </div>
                      
                      <div className={`p-3 rounded-lg whitespace-pre-line text-sm ${
                        message.sender === 'user' 
                          ? 'bg-primary text-primary-foreground ml-auto' 
                          : 'bg-card border shadow-sm'
                      }`}>
                        {message.text}
                      </div>
                      
                      {message.modelInfo?.processingTime && (
                        <div className="text-[10px] text-muted-foreground mt-1 ml-1 flex flex-col">
                          <span>Processed in {message.modelInfo.processingTime.toFixed(2)}s</span>
                          
                          {/* Display model contributions if available */}
                          {message.modelInfo?.modelTimes && (
                            <div className="mt-1 flex gap-1 items-center">
                              <span className="text-[9px]">Models:</span>
                              {message.modelInfo.modelTimes.llama && (
                                <Badge variant="secondary" className="text-[8px] px-1 h-3">
                                  llama {message.modelInfo.modelTimes.llama.toFixed(2)}s
                                </Badge>
                              )}
                              {message.modelInfo.modelTimes.blender && (
                                <Badge variant="secondary" className="text-[8px] px-1 h-3">
                                  blender {message.modelInfo.modelTimes.blender.toFixed(2)}s
                                </Badge>
                              )}
                              {message.modelInfo.modelTimes.dialogpt && (
                                <Badge variant="secondary" className="text-[8px] px-1 h-3">
                                  dialogpt {message.modelInfo.modelTimes.dialogpt.toFixed(2)}s
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      
                      {message.suggestions && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs h-6"
                              onClick={() => handleSendMessage(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <img src="/ai-mentor-logo.svg" alt="AI Mentor" className="h-4 w-4" />
                        <Brain className="h-2 w-2 text-accent absolute -top-1 -right-1 animate-pulse" />
                      </div>
                      <div className="bg-card border shadow-sm p-3 rounded-lg">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
              
              {/* Quick Mode Actions */}
              <div className="flex flex-wrap gap-2 mb-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 flex items-center gap-1"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setMockInterviewMode(true);
                    setStudyRoomMode(false);
                    setAnalogyMode(false);
                    setInterviewProgress({ question: 0, total: 5 });
                    setTimeout(() => {
                      handleSendMessage("Start a technical interview session");
                    }, 500);
                  }}
                >
                  <Mic className="h-3 w-3" />
                  Start Interview
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 flex items-center gap-1"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setAnalogyMode(true);
                    setMockInterviewMode(false);
                    setStudyRoomMode(false);
                    setTimeout(() => {
                      handleSendMessage("Explain recursion using real-world analogies");
                    }, 500);
                  }}
                >
                  <Globe className="h-3 w-3" />
                  Get Analogies
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 flex items-center gap-1"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setPreventAutoScroll(true);
                    setStudyRoomMode(true);
                    setMockInterviewMode(false);
                    setAnalogyMode(false);
                    setTimeout(() => {
                      handleSendMessage("Join a collaborative study room");
                    }, 500);
                  }}
                >
                  <Users className="h-3 w-3" />
                  Join Study Room
                </Button>
              </div>
              
              {/* Input Area */}
              <div className="flex gap-2">
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask me anything about your learning journey..."
                  className="flex-1 min-h-[60px] resize-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(inputText);
                    }
                  }}
                />
                <Button
                  onClick={() => handleSendMessage(inputText)}
                  disabled={!inputText.trim() || isTyping}
                  className="bg-gradient-primary hover:opacity-90 transition-opacity"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-2">
                Press Enter to send, Shift+Enter for new line
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AIMentor;