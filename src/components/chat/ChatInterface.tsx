import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Loader2, Send, Bot, User, Brain, GraduationCap, Heart, Zap } from 'lucide-react';
import { chatService, Message, BotType, BOT_CONFIGS } from '@/services/chatService';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ChatInterfaceProps {
  initialBotType?: BotType;
  className?: string;
}

const BotIcon = ({ botType }: { botType: BotType }) => {
  const iconMap = {
    mentor: GraduationCap,
    coach: Zap,
    assistant: Heart,
    general: Brain,
  };
  
  const IconComponent = iconMap[botType];
  return <IconComponent className="h-4 w-4" />;
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  initialBotType = 'general',
  className = ''
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentBotType, setCurrentBotType] = useState<BotType>(initialBotType);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize session and check connection
  useEffect(() => {
    const initializeChat = async () => {
      // Create new session
      const newSessionId = chatService.createSession(currentBotType);
      setSessionId(newSessionId);
      
      // Check backend connection
      try {
        const connectionTest = await chatService.testConnection();
        setIsConnected(connectionTest.available);
        
        if (connectionTest.available) {
          // Send welcome message
          const welcomeMessage = BOT_CONFIGS[currentBotType].description;
          const botResponse = await chatService.sendMessage(
            `Hello! I'm ready to help. ${welcomeMessage}`,
            currentBotType,
            newSessionId
          );
          
          const session = chatService.getSession(newSessionId);
          if (session) {
            setMessages([...session.messages]);
          }
        } else {
          // Add offline message
          const offlineMessage: Message = {
            id: 'offline_msg',
            role: 'assistant',
            content: 'I\'m currently working in offline mode. Some features may be limited, but I can still help with basic questions and guidance.',
            timestamp: new Date(),
            botType: currentBotType,
            confidence: 0.5,
          };
          setMessages([offlineMessage]);
        }
      } catch (error) {
        console.error('Connection test failed:', error);
        setIsConnected(false);
      }
    };

    initializeChat();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userInput = inputValue.trim();
    setInputValue('');
    setIsLoading(true);

    try {
      if (sessionId) {
        // Send message through chat service
        await chatService.sendMessage(userInput, currentBotType, sessionId);
        
        // Update messages from session
        const session = chatService.getSession(sessionId);
        if (session) {
          setMessages([...session.messages]);
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: 'I encountered an error processing your message. Please try again.',
        timestamp: new Date(),
        botType: currentBotType,
        confidence: 0.1,
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBotTypeChange = (newBotType: BotType) => {
    setCurrentBotType(newBotType);
    
    if (sessionId) {
      chatService.switchBot(sessionId, newBotType);
      
      // Add bot switch message
      const switchMessage: Message = {
        id: `switch_${Date.now()}`,
        role: 'assistant',
        content: `I've switched to ${BOT_CONFIGS[newBotType].name} mode. ${BOT_CONFIGS[newBotType].description}`,
        timestamp: new Date(),
        botType: newBotType,
        confidence: 1.0,
      };
      
      setMessages(prev => [...prev, switchMessage]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getConfidenceColor = (confidence?: number) => {
    if (!confidence) return 'gray';
    if (confidence >= 0.8) return 'green';
    if (confidence >= 0.5) return 'yellow';
    return 'red';
  };

  return (
    <Card className={`flex flex-col h-[600px] ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            EduBridge AI Chat
            {!isConnected && (
              <Badge variant="secondary" className="text-xs">
                Offline Mode
              </Badge>
            )}
          </CardTitle>
          
          <Select value={currentBotType} onValueChange={handleBotTypeChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(BOT_CONFIGS).map(([key, bot]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <BotIcon botType={bot.type} />
                    {bot.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {BOT_CONFIGS[currentBotType].description}
        </div>
      </CardHeader>

      <Separator />

      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <BotIcon botType={(message.botType as BotType) || currentBotType} />
                    </div>
                  </div>
                )}
                
                <div className={`max-w-[70%] ${message.role === 'user' ? 'order-last' : ''}`}>
                  <div
                    className={`rounded-lg px-3 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span>{formatTimestamp(message.timestamp)}</span>
                    {message.confidence && (
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getConfidenceColor(message.confidence)}`}
                      >
                        {Math.round(message.confidence * 100)}%
                      </Badge>
                    )}
                  </div>
                </div>

                {message.role === 'user' && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <User className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <BotIcon botType={currentBotType} />
                  </div>
                </div>
                <div className="bg-muted rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Thinking...
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </ScrollArea>
      </CardContent>

      <Separator />

      <CardFooter className="p-4">
        <div className="flex gap-2 w-full">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Ask ${BOT_CONFIGS[currentBotType].name} anything...`}
            disabled={isLoading}
            className="flex-1"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            size="icon"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ChatInterface;
