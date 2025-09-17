import { Navigation } from "@/components/Navigation";
import { Chatbot } from "@/components/Chatbot";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Code, 
  Zap,
  CheckCircle
} from "lucide-react";

const ChatbotDemo = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Standalone Chatbot Demo</h1>
          <p className="text-muted-foreground">
            This page demonstrates how the standalone chatbot component can be integrated anywhere in your application.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left side - Info and Examples */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Component Usage
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Basic Implementation</h4>
                  <div className="bg-muted p-3 rounded-lg text-sm font-mono">
                    {`import { Chatbot } from "@/components/Chatbot";

<Chatbot 
  title="Support Assistant"
  apiUrl="http://localhost:8001/chat"
  placeholder="How can I help you?"
/>`}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Features</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Auto-connects to backend API</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Fallback responses when offline</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Minimizable and closeable</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Real-time typing indicators</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Interactive suggestion buttons</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Props</h4>
                  <div className="space-y-2 text-sm">
                    <div><code className="bg-muted px-1 rounded">apiUrl</code> - Backend API endpoint</div>
                    <div><code className="bg-muted px-1 rounded">title</code> - Chatbot window title</div>
                    <div><code className="bg-muted px-1 rounded">placeholder</code> - Input placeholder text</div>
                    <div><code className="bg-muted px-1 rounded">minimizable</code> - Enable minimize/maximize</div>
                    <div><code className="bg-muted px-1 rounded">className</code> - Custom CSS classes</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Integration Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1">1</Badge>
                    <div>
                      <h4 className="font-semibold">Plug-and-Play</h4>
                      <p className="text-sm text-muted-foreground">
                        Drop the component anywhere in your React app - no additional setup required.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1">2</Badge>
                    <div>
                      <h4 className="font-semibold">Self-Contained</h4>
                      <p className="text-sm text-muted-foreground">
                        Manages its own state, API connections, and UI interactions independently.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1">3</Badge>
                    <div>
                      <h4 className="font-semibold">Customizable</h4>
                      <p className="text-sm text-muted-foreground">
                        Configure appearance, behavior, and API endpoints per instance.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Live Chatbot */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Live Demo
              </h2>
              <Badge variant="outline">Interactive</Badge>
            </div>
            
            <div className="relative">
              <Chatbot
                title="Demo Assistant"
                apiUrl="http://localhost:8001/chat"
                placeholder="Try asking me something..."
                minimizable={true}
                className="h-[600px] shadow-lg"
              />
            </div>
            
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      Try It Out!
                    </h4>
                    <p className="text-sm text-blue-700 dark:text-blue-200">
                      This is a fully functional chatbot connected to your backend API. 
                      Try asking questions, using suggestions, or testing the minimize/maximize features.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatbotDemo;