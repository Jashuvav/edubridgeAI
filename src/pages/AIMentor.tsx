import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { 
  Bot, 
  Send, 
  User, 
  BookOpen, 
  Code, 
  Lightbulb,
  MessageCircle,
  Zap
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: string[];
}

const quickQuestions = [
  "What should I learn next?",
  "Help me with coding patterns",
  "Suggest some projects for my level",
  "How to improve my readiness score?",
  "Best free coding resources"
];

const AIMentor = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! 👋 I'm your AI Learning Mentor. I'm here to help you navigate your coding journey, suggest personalized learning paths, and answer any questions about programming concepts. What would you like to explore today?",
      sender: 'ai',
      timestamp: new Date(),
      suggestions: ["Get learning recommendations", "Ask about coding concepts", "Discuss career paths"]
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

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

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text.toLowerCase());
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponse.text,
        sender: 'ai',
        timestamp: new Date(),
        suggestions: aiResponse.suggestions
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Bot className="h-8 w-8 text-secondary" />
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI Learning Mentor
            </h1>
          </div>
          <p className="text-muted-foreground">Get personalized guidance, course recommendations, and answers to your coding questions</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Quick Questions Sidebar */}
          <Card className="lg:col-span-1 shadow-card">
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

          {/* Chat Interface */}
          <Card className="lg:col-span-3 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                Chat with AI Mentor
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Messages */}
              <div className="h-96 overflow-y-auto mb-4 space-y-4 p-4 border rounded-lg bg-muted/20">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                      <div className={`flex items-center gap-2 mb-1 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {message.sender === 'ai' ? (
                          <Bot className="h-4 w-4 text-secondary" />
                        ) : (
                          <User className="h-4 w-4 text-primary" />
                        )}
                        <span className="text-xs text-muted-foreground">
                          {message.sender === 'ai' ? 'AI Mentor' : 'You'}
                        </span>
                      </div>
                      
                      <div className={`p-3 rounded-lg whitespace-pre-line text-sm ${
                        message.sender === 'user' 
                          ? 'bg-primary text-primary-foreground ml-auto' 
                          : 'bg-card border shadow-sm'
                      }`}>
                        {message.text}
                      </div>
                      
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
                      <Bot className="h-4 w-4 text-secondary" />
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