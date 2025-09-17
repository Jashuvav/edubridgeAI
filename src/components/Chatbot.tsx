import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Send, 
  User, 
  MessageCircle,
  Zap,
  Wifi,
  WifiOff,
  Minimize2,
  Maximize2,
  X
} from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

interface ChatbotProps {
  apiUrl?: string;
  title?: string;
  placeholder?: string;
  minimizable?: boolean;
  className?: string;
}

export const Chatbot = ({ 
  apiUrl = "http://localhost:8001/chat",
  title = "AI Assistant",
  placeholder = "Type your message here...",
  minimizable = true,
  className = ""
}: ChatbotProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
      suggestions: ["Ask a question", "Get help", "Learn something new"]
    }
  ]);
  
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Test connection on mount
  useEffect(() => {
    const testConnection = async () => {
      try {
        const healthUrl = apiUrl.replace('/chat', '/health');
        const response = await fetch(healthUrl);
        setIsConnected(response.ok);
      } catch (error) {
        console.log('Backend not available, using fallback responses');
        setIsConnected(false);
      }
    };
    testConnection();
  }, [apiUrl]);

  // Fallback responses for when backend is not available
  const getFallbackResponse = (message: string) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return {
        text: "Hello! I'm here to help you. What would you like to know?",
        suggestions: ["Ask about coding", "Get learning tips", "Help with projects"]
      };
    }
    
    if (lowerMessage.includes("help")) {
      return {
        text: "I can help you with:\n• Programming questions\n• Learning guidance\n• Project ideas\n• Technical concepts\n\nWhat specific topic interests you?",
        suggestions: ["Programming basics", "Project ideas", "Learning path"]
      };
    }
    
    if (lowerMessage.includes("code") || lowerMessage.includes("programming")) {
      return {
        text: "Great! I love talking about programming. Are you interested in:\n• Learning a new language?\n• Solving coding problems?\n• Understanding concepts?\n• Building projects?",
        suggestions: ["JavaScript basics", "Python tutorials", "Project ideas"]
      };
    }
    
    // Default response
    return {
      text: "That's an interesting question! I'm here to help with programming, learning, and technical topics. Could you be more specific about what you'd like to know?",
      suggestions: ["Ask about coding", "Learning resources", "Project help"]
    };
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    try {
      let botResponse;
      
      if (isConnected) {
        // Try to use backend API
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message: userMessage.text })
        });

        if (response.ok) {
          const data = await response.json();
          botResponse = {
            text: data.response,
            suggestions: data.suggestions || ["Continue", "Ask more", "Help me"]
          };
        } else {
          throw new Error('Backend request failed');
        }
      } else {
        // Use fallback response
        botResponse = getFallbackResponse(userMessage.text);
      }

      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback response on error
      const fallbackResponse = getFallbackResponse(userMessage.text);
      const errorMessage: ChatMessage = {
        id: Date.now() + 1,
        text: fallbackResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: fallbackResponse.suggestions
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
  };

  if (!isVisible) return null;

  return (
    <Card className={`w-full max-w-md mx-auto ${isMinimized ? 'h-16' : 'h-96'} transition-all duration-300 ${className}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bot className="h-5 w-5 text-primary" />
            {title}
            <Badge variant={isConnected ? "secondary" : "outline"} className="ml-2">
              {isConnected ? (
                <><Wifi className="h-3 w-3 mr-1" />Online</>
              ) : (
                <><WifiOff className="h-3 w-3 mr-1" />Offline</>
              )}
            </Badge>
          </CardTitle>
          
          <div className="flex items-center gap-1">
            {minimizable && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-8 w-8 p-0"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {!isMinimized && (
        <CardContent className="flex flex-col h-full">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-3 p-2 border rounded-lg bg-muted/20">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-center gap-2 mb-1 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.sender === 'bot' ? (
                      <Bot className="h-4 w-4 text-primary" />
                    ) : (
                      <User className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  <div className={`p-3 rounded-lg text-sm whitespace-pre-wrap ${
                    message.sender === 'user' 
                      ? 'bg-primary text-primary-foreground ml-8' 
                      : 'bg-card border mr-8'
                  }`}>
                    {message.text}
                  </div>
                  
                  {/* Suggestions */}
                  {message.suggestions && message.sender === 'bot' && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {message.suggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="text-xs h-6 px-2"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bot className="h-4 w-4" />
                <span className="text-sm">Typing...</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input */}
          <div className="flex gap-2">
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              className="min-h-[40px] max-h-[100px] resize-none"
              disabled={isTyping}
            />
            <Button 
              onClick={sendMessage} 
              disabled={!inputText.trim() || isTyping}
              size="sm"
              className="px-3"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  );
};