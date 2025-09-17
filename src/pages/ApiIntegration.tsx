import React from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ExternalLink, 
  Key, 
  Lock, 
  Settings, 
  Shield, 
  AlertCircle, 
  Info, 
  CheckCircle
} from "lucide-react";

const ApiIntegration = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">API Integration Guide</h1>
          <p className="text-muted-foreground">
            Learn how to obtain and configure API keys for CodeCombat and CheckiO integrations.
          </p>
        </div>
        
        <Tabs defaultValue="codecombat">
          <TabsList className="mb-6">
            <TabsTrigger value="codecombat">CodeCombat Integration</TabsTrigger>
            <TabsTrigger value="checkio">CheckiO Integration</TabsTrigger>
            <TabsTrigger value="security">Security Best Practices</TabsTrigger>
          </TabsList>
          
          <TabsContent value="codecombat">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>CodeCombat API Setup</CardTitle>
                  <CardDescription>
                    Follow these steps to integrate CodeCombat functionality
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md bg-blue-50 dark:bg-blue-950/20 p-4 border border-blue-200 dark:border-blue-800">
                      <div className="flex">
                        <Info className="h-5 w-5 text-blue-500 mr-3 shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-medium text-blue-900 dark:text-blue-400">What is CodeCombat?</h3>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                            CodeCombat is an educational platform that teaches coding through a programming game. It allows students to write code to control game characters and solve challenges.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold mt-4">Step-by-Step API Setup</h3>
                    <ol className="space-y-4 mt-2">
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">1</div>
                        <div>
                          <h4 className="font-medium">Create a CodeCombat Account</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sign up for a CodeCombat account if you don't already have one at <a href="https://codecombat.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">codecombat.com</a>.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">2</div>
                        <div>
                          <h4 className="font-medium">Visit the Developer Portal</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Navigate to the CodeCombat Developer Portal and sign in with your account.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">3</div>
                        <div>
                          <h4 className="font-medium">Register a New Application</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Create a new application and provide the required information:
                          </p>
                          <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-2">
                            <li>Application Name: "EduBridge AI"</li>
                            <li>Application Website: Your website URL</li>
                            <li>Redirect URI: Your application's callback URL</li>
                            <li>Description: "Educational platform for learning programming"</li>
                          </ul>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">4</div>
                        <div>
                          <h4 className="font-medium">Obtain API Credentials</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            After registering, you'll receive:
                          </p>
                          <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-2">
                            <li>Client ID</li>
                            <li>Client Secret</li>
                            <li>API Key</li>
                          </ul>
                          <p className="text-sm text-muted-foreground mt-1">
                            Save these credentials securely as you'll need them for the integration.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">5</div>
                        <div>
                          <h4 className="font-medium">Configure Your EduBridge AI Account</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            In your EduBridge AI settings, enter the API credentials in the "Integrations" section.
                          </p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">
                    <Key className="mr-2 h-4 w-4" />
                    Enter API Key
                  </Button>
                </CardFooter>
              </Card>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>API Features</CardTitle>
                    <CardDescription>
                      What you can do with the CodeCombat integration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Access to 120+ Levels</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Get access to CodeCombat's extensive library of coding challenges and puzzles.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Progress Tracking</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sync your progress between EduBridge AI and CodeCombat.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Custom Level Creation</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Create and share your own coding challenges with other users.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Multiplayer Functionality</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Challenge your friends to coding duels and competitions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Troubleshooting</CardTitle>
                    <CardDescription>
                      Common issues and how to resolve them
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-md bg-amber-50 dark:bg-amber-950/20 p-3 border border-amber-200 dark:border-amber-800">
                        <div className="flex">
                          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-medium text-amber-900 dark:text-amber-400">Authentication Errors</h3>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                              If you receive authentication errors, verify that your API key and client credentials are entered correctly.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-md bg-amber-50 dark:bg-amber-950/20 p-3 border border-amber-200 dark:border-amber-800">
                        <div className="flex">
                          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-medium text-amber-900 dark:text-amber-400">Rate Limiting</h3>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                              The CodeCombat API has rate limits. If you encounter "too many requests" errors, wait a few minutes before trying again.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Visit CodeCombat API Docs
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="checkio">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>CheckiO API Setup</CardTitle>
                  <CardDescription>
                    Follow these steps to integrate CheckiO functionality
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md bg-blue-50 dark:bg-blue-950/20 p-4 border border-blue-200 dark:border-blue-800">
                      <div className="flex">
                        <Info className="h-5 w-5 text-blue-500 mr-3 shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-medium text-blue-900 dark:text-blue-400">What is CheckiO?</h3>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                            CheckiO is a gamified coding platform where users solve coding puzzles to improve their programming skills. It features a variety of challenges for different programming languages.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold mt-4">Step-by-Step API Setup</h3>
                    <ol className="space-y-4 mt-2">
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">1</div>
                        <div>
                          <h4 className="font-medium">Create a CheckiO Account</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sign up for a CheckiO account if you don't already have one at <a href="https://checkio.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">checkio.org</a>.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">2</div>
                        <div>
                          <h4 className="font-medium">Apply for API Access</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Contact CheckiO support to apply for API access. Explain that you're building an educational platform and need access to their API.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">3</div>
                        <div>
                          <h4 className="font-medium">Register Your Application</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Once approved, register your application with the following details:
                          </p>
                          <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 ml-2">
                            <li>Application Name: "EduBridge AI"</li>
                            <li>Application URL: Your website URL</li>
                            <li>Callback URL: Your application's callback URL</li>
                            <li>Description: "Educational platform for learning programming"</li>
                          </ul>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">4</div>
                        <div>
                          <h4 className="font-medium">Obtain API Key</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            After registering, you'll receive an API key. Keep this key secure as it grants access to the CheckiO API.
                          </p>
                        </div>
                      </li>
                      
                      <li className="flex items-start">
                        <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 shrink-0 mt-0.5">5</div>
                        <div>
                          <h4 className="font-medium">Configure Your EduBridge AI Account</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            In your EduBridge AI settings, enter the API key in the "Integrations" section under CheckiO.
                          </p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">
                    <Key className="mr-2 h-4 w-4" />
                    Enter API Key
                  </Button>
                </CardFooter>
              </Card>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>API Features</CardTitle>
                    <CardDescription>
                      What you can do with the CheckiO integration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Access to 300+ Coding Puzzles</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Integrate CheckiO's extensive library of coding challenges into your learning experience.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Solution Comparison</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Compare your solutions with other users to learn different approaches.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Skill Assessment</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Get detailed analytics on your coding skills and areas for improvement.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Automated Testing</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Run your code against test cases to verify its correctness.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Troubleshooting</CardTitle>
                    <CardDescription>
                      Common issues and how to resolve them
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-md bg-amber-50 dark:bg-amber-950/20 p-3 border border-amber-200 dark:border-amber-800">
                        <div className="flex">
                          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-medium text-amber-900 dark:text-amber-400">API Key Validation Errors</h3>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                              If your API key doesn't work, verify that it's entered correctly and hasn't expired.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-md bg-amber-50 dark:bg-amber-950/20 p-3 border border-amber-200 dark:border-amber-800">
                        <div className="flex">
                          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-medium text-amber-900 dark:text-amber-400">Code Execution Timeout</h3>
                            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                              If your code takes too long to execute, you might encounter timeout errors. Optimize your code or simplify your solution.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Visit CheckiO API Docs
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>API Security Best Practices</CardTitle>
                <CardDescription>
                  Keeping your API keys and user data secure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="rounded-md bg-red-50 dark:bg-red-950/20 p-4 border border-red-200 dark:border-red-800">
                    <div className="flex">
                      <AlertCircle className="h-5 w-5 text-red-500 mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-red-900 dark:text-red-400">Never Share Your API Keys</h3>
                        <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                          API keys are like passwords. Never share them publicly, include them in client-side code, or commit them to public repositories.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Key Security Measures</h3>
                    
                    <div className="flex items-start">
                      <Shield className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Use Environment Variables</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Store API keys as environment variables rather than hardcoding them in your application.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Lock className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Implement Server-Side Proxies</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Use a server-side proxy to make API calls rather than making them directly from the client-side.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Settings className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Set IP Restrictions</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          If the API provider allows it, restrict API access to specific IP addresses.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Key className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Rotate Keys Regularly</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Change your API keys periodically, especially if you suspect they might have been compromised.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Data Protection</h3>
                    
                    <div className="flex items-start">
                      <Shield className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Use HTTPS</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Always use HTTPS to encrypt data transmission between your application and the APIs.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Lock className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Implement Proper Authentication</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Ensure that your application uses proper authentication mechanisms like OAuth 2.0 when available.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Settings className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Limit API Permissions</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Request only the permissions your application needs, following the principle of least privilege.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Learn More About API Security
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ApiIntegration;
