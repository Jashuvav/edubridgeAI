import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Chatbot } from "@/components/Chatbot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Bot, 
  Plus,
  Grid3X3,
  Maximize,
  Settings,
  Zap
} from "lucide-react";

const ChatbotPage = () => {
  const [chatbots, setChatbots] = useState([
    {
      id: 1,
      title: "General Assistant",
      apiUrl: "http://localhost:8001/chat",
      placeholder: "Ask me anything...",
      visible: true
    }
  ]);

  const addNewChatbot = () => {
    const newChatbot = {
      id: Date.now(),
      title: `Assistant ${chatbots.length + 1}`,
      apiUrl: "http://localhost:8001/chat",
      placeholder: "Type your message...",
      visible: true
    };
    setChatbots([...chatbots, newChatbot]);
  };

  const removeChatbot = (id: number) => {
    setChatbots(chatbots.filter(bot => bot.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  AI Chatbot Hub
                </h1>
                <p className="text-muted-foreground">
                  Standalone chatbot components for any use case
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Bot className="h-3 w-3" />
                {chatbots.length} Active
              </Badge>
              <Button onClick={addNewChatbot} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Chatbot
              </Button>
            </div>
          </div>
          
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-none">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Standalone Components</h3>
                  <p className="text-sm text-muted-foreground">
                    Each chatbot works independently with its own state
                  </p>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    <Zap className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold">API Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    Connects to backend API with fallback responses
                  </p>
                </div>
                
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <Settings className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold">Customizable</h3>
                  <p className="text-sm text-muted-foreground">
                    Configurable titles, placeholders, and styles
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chatbot Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Grid3X3 className="h-5 w-5" />
              Active Chatbots
            </h2>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Tip: Each chatbot can be minimized, maximized, or closed independently</span>
            </div>
          </div>

          {chatbots.length === 0 ? (
            <Card className="p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <Bot className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">No chatbots active</h3>
                  <p className="text-muted-foreground mb-4">
                    Add your first chatbot to get started
                  </p>
                  <Button onClick={addNewChatbot} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Chatbot
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {chatbots.map((chatbot) => (
                <div key={chatbot.id} className="relative">
                  <Chatbot
                    title={chatbot.title}
                    apiUrl={chatbot.apiUrl}
                    placeholder={chatbot.placeholder}
                    minimizable={true}
                    className="h-[500px]"
                  />
                  
                  {/* Remove button */}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeChatbot(chatbot.id)}
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full opacity-70 hover:opacity-100"
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Usage Examples */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Usage Examples
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Basic Usage</h4>
                  <div className="bg-muted p-3 rounded-lg text-sm font-mono">
                    {`<Chatbot 
  title="AI Assistant"
  apiUrl="http://localhost:8001/chat"
  placeholder="Ask me anything..."
/>`}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Custom Configuration</h4>
                  <div className="bg-muted p-3 rounded-lg text-sm font-mono">
                    {`<Chatbot 
  title="Custom Bot"
  apiUrl="https://api.example.com/chat"
  placeholder="Type here..."
  minimizable={false}
  className="custom-style"
/>`}
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-2">Features</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Auto-connects to backend API with health checks</li>
                  <li>• Fallback responses when backend is unavailable</li>
                  <li>• Suggestion buttons for enhanced user interaction</li>
                  <li>• Minimizable and closeable interface</li>
                  <li>• Real-time typing indicators</li>
                  <li>• Responsive design with proper scrolling</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ChatbotPage;