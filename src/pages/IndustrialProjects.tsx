import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Code, ExternalLink, Share2, Star, Users } from 'lucide-react';

const projects = [
  {
    title: "E-Commerce Recommendation Engine",
    description: "Build a product recommendation system using collaborative filtering and machine learning techniques.",
    difficulty: "Advanced",
    duration: "4-6 weeks",
    technologies: ["Python", "TensorFlow", "SQL", "Flask"],
    stars: 4.9,
    participants: 156,
    githubUrl: "https://github.com/microsoft/recommenders",
    liveUrl: "https://recommenders-team.github.io/recommenders/",
    tutorialUrl: "https://github.com/microsoft/recommenders/tree/main/examples"
  },
  {
    title: "Real-Time Chat Application",
    description: "Develop a scalable real-time chat platform with private messaging, group chats, and file sharing.",
    difficulty: "Intermediate",
    duration: "3-4 weeks",
    technologies: ["JavaScript", "React", "Node.js", "Socket.io"],
    stars: 4.7,
    participants: 248,
    githubUrl: "https://github.com/socketio/socket.io",
    liveUrl: "https://socket.io/demos/chat/",
    tutorialUrl: "https://socket.io/get-started/chat"
  },
  {
    title: "Automated Trading Algorithm",
    description: "Create an algorithmic trading system that analyzes market data and executes trades based on predefined strategies.",
    difficulty: "Advanced",
    duration: "5-8 weeks",
    technologies: ["Python", "NumPy", "Pandas", "API Integration"],
    stars: 4.8,
    participants: 124,
    githubUrl: "https://github.com/quantopian/zipline",
    liveUrl: "https://zipline.ml4trading.io/",
    tutorialUrl: "https://github.com/stefan-jansen/machine-learning-for-trading"
  },
  {
    title: "Content Management System",
    description: "Build a full-featured CMS with user roles, content workflow, and dynamic page generation.",
    difficulty: "Intermediate",
    duration: "3-5 weeks",
    technologies: ["PHP", "JavaScript", "MySQL", "HTML/CSS"],
    stars: 4.6,
    participants: 187,
    githubUrl: "https://github.com/strapi/strapi",
    liveUrl: "https://strapi.io/demo",
    tutorialUrl: "https://docs.strapi.io/developer-docs/latest/getting-started/quick-start.html"
  },
  {
    title: "Machine Learning Dashboard",
    description: "Create an interactive ML dashboard for data visualization and model performance monitoring.",
    difficulty: "Advanced",
    duration: "4-5 weeks",
    technologies: ["Python", "Streamlit", "Plotly", "Scikit-learn"],
    stars: 4.9,
    participants: 203,
    githubUrl: "https://github.com/streamlit/streamlit",
    liveUrl: "https://streamlit.io/gallery",
    tutorialUrl: "https://docs.streamlit.io/library/get-started"
  },
  {
    title: "REST API with Authentication",
    description: "Build a secure REST API with JWT authentication, rate limiting, and comprehensive documentation.",
    difficulty: "Intermediate",
    duration: "2-3 weeks",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    stars: 4.8,
    participants: 312,
    githubUrl: "https://github.com/expressjs/express",
    liveUrl: "https://expressjs.com/",
    tutorialUrl: "https://github.com/bezkoder/node-js-jwt-authentication-mongodb"
  },
  {
    title: "Blockchain Voting System",
    description: "Develop a decentralized voting application using blockchain technology for transparency and security.",
    difficulty: "Advanced",
    duration: "6-8 weeks",
    technologies: ["Solidity", "JavaScript", "Web3.js", "Ethereum"],
    stars: 4.7,
    participants: 89,
    githubUrl: "https://github.com/ethereum/web3.js",
    liveUrl: "https://ethereum.org/en/developers/tutorials/",
    tutorialUrl: "https://github.com/dappuniversity/election"
  },
  {
    title: "Video Streaming Platform",
    description: "Build a Netflix-style video streaming service with user profiles, recommendations, and adaptive bitrate streaming.",
    difficulty: "Advanced",
    duration: "8-10 weeks",
    technologies: ["React", "Node.js", "FFmpeg", "AWS S3", "MongoDB"],
    stars: 4.9,
    participants: 167,
    githubUrl: "https://github.com/Netflix/videofjs-contrib-hls",
    liveUrl: "https://videojs.com/",
    tutorialUrl: "https://github.com/bradtraversy/netflix-clone-react"
  },
  {
    title: "IoT Environmental Monitor",
    description: "Create an IoT system to monitor environmental conditions with real-time alerts and data visualization.",
    difficulty: "Intermediate",
    duration: "4-6 weeks",
    technologies: ["Arduino", "Python", "MQTT", "InfluxDB", "Grafana"],
    stars: 4.6,
    participants: 134,
    githubUrl: "https://github.com/eclipse/paho.mqtt.python",
    liveUrl: "https://www.eclipse.org/paho/",
    tutorialUrl: "https://github.com/adafruit/Adafruit_CircuitPython_DHT"
  },
  {
    title: "Social Media Analytics Tool",
    description: "Build a tool to analyze social media trends, sentiment analysis, and engagement metrics across platforms.",
    difficulty: "Advanced",
    duration: "5-7 weeks",
    technologies: ["Python", "Pandas", "NLTK", "Twitter API", "Dash"],
    stars: 4.8,
    participants: 198,
    githubUrl: "https://github.com/tweepy/tweepy",
    liveUrl: "https://tweepy.readthedocs.io/",
    tutorialUrl: "https://github.com/twitterdev/Twitter-API-v2-sample-code"
  },
  {
    title: "Task Management System",
    description: "Develop a comprehensive project management tool with kanban boards, time tracking, and team collaboration.",
    difficulty: "Intermediate",
    duration: "4-5 weeks",
    technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    stars: 4.7,
    participants: 276,
    githubUrl: "https://github.com/trello/trello-developer-guide",
    liveUrl: "https://trello.com/",
    tutorialUrl: "https://github.com/bradtraversy/project-mgmt-graphql"
  },
  {
    title: "AI Chatbot Platform",
    description: "Create an intelligent chatbot with natural language processing and integration capabilities.",
    difficulty: "Advanced",
    duration: "6-8 weeks",
    technologies: ["Python", "NLTK", "TensorFlow", "Flask", "React"],
    stars: 4.9,
    participants: 142,
    githubUrl: "https://github.com/gunthercox/ChatterBot",
    liveUrl: "https://chatterbot.readthedocs.io/",
    tutorialUrl: "https://github.com/microsoft/BotFramework-WebChat"
  },
  {
    title: "Food Delivery App",
    description: "Build a complete food delivery platform with restaurant management, order tracking, and payment integration.",
    difficulty: "Advanced",
    duration: "8-10 weeks",
    technologies: ["React Native", "Node.js", "MongoDB", "Stripe API"],
    stars: 4.8,
    participants: 203,
    githubUrl: "https://github.com/expo/expo",
    liveUrl: "https://expo.dev/",
    tutorialUrl: "https://github.com/react-native-async-storage/async-storage"
  },
  {
    title: "Weather Prediction System",
    description: "Develop a machine learning model to predict weather patterns using historical data and real-time APIs.",
    difficulty: "Advanced",
    duration: "5-6 weeks",
    technologies: ["Python", "Scikit-learn", "Keras", "OpenWeather API"],
    stars: 4.7,
    participants: 165,
    githubUrl: "https://github.com/openweathermap/openweathermap-api",
    liveUrl: "https://openweathermap.org/api",
    tutorialUrl: "https://github.com/krishnaik06/Weather-Prediction"
  },
  {
    title: "Expense Tracker with Analytics",
    description: "Create a personal finance app with expense categorization, budget planning, and financial insights.",
    difficulty: "Intermediate",
    duration: "3-4 weeks",
    technologies: ["Flutter", "Firebase", "Chart.js", "Dart"],
    stars: 4.6,
    participants: 234,
    githubUrl: "https://github.com/flutter/flutter",
    liveUrl: "https://flutter.dev/",
    tutorialUrl: "https://github.com/abuanwar072/Flutter-Responsive-Admin-Panel-or-Dashboard"
  },
  {
    title: "Code Review Automation",
    description: "Build an automated code review system using static analysis and machine learning for quality assessment.",
    difficulty: "Advanced",
    duration: "6-7 weeks",
    technologies: ["Python", "AST", "GitHub API", "Machine Learning"],
    stars: 4.8,
    participants: 98,
    githubUrl: "https://github.com/github/CodeQL",
    liveUrl: "https://codeql.github.com/",
    tutorialUrl: "https://github.com/PyCQA/pylint"
  },
  {
    title: "Online Learning Platform",
    description: "Develop a comprehensive e-learning system with video streaming, quizzes, and progress tracking.",
    difficulty: "Advanced",
    duration: "8-12 weeks",
    technologies: ["React", "Node.js", "MongoDB", "Redis", "FFmpeg"],
    stars: 4.9,
    participants: 312,
    githubUrl: "https://github.com/moodle/moodle",
    liveUrl: "https://moodle.org/",
    tutorialUrl: "https://github.com/bradtraversy/devcamper-api"
  },
  {
    title: "Inventory Management System",
    description: "Create a comprehensive inventory tracking system with barcode scanning and automated reordering.",
    difficulty: "Intermediate",
    duration: "4-6 weeks",
    technologies: ["Java", "Spring Boot", "MySQL", "Angular"],
    stars: 4.7,
    participants: 187,
    githubUrl: "https://github.com/spring-projects/spring-boot",
    liveUrl: "https://spring.io/projects/spring-boot",
    tutorialUrl: "https://github.com/bezkoder/spring-boot-jwt-authentication"
  },
  {
    title: "Real Estate Platform",
    description: "Build a property listing platform with search filters, virtual tours, and mortgage calculator.",
    difficulty: "Advanced",
    duration: "6-8 weeks",
    technologies: ["Next.js", "PostgreSQL", "Mapbox", "Stripe"],
    stars: 4.8,
    participants: 156,
    githubUrl: "https://github.com/vercel/next.js",
    liveUrl: "https://nextjs.org/",
    tutorialUrl: "https://github.com/bradtraversy/realtor-react"
  },
  {
    title: "Music Streaming Service",
    description: "Develop a Spotify-like music streaming platform with playlists, recommendations, and social features.",
    difficulty: "Advanced",
    duration: "10-12 weeks",
    technologies: ["React", "Node.js", "MongoDB", "WebRTC", "AWS"],
    stars: 4.9,
    participants: 198,
    githubUrl: "https://github.com/spotify/web-api",
    liveUrl: "https://developer.spotify.com/",
    tutorialUrl: "https://github.com/bradtraversy/spotify-clone"
  }
];

const IndustrialProjects = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Industrial Projects</h1>
          <p className="text-muted-foreground mb-4">
            Apply your skills to real-world industrial projects. These comprehensive challenges simulate actual workplace tasks and scenarios.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">🚀 Direct Access to Real Projects</h3>
            <p className="text-blue-800 text-sm">
              Each project includes direct links to:
              <span className="font-medium"> GitHub repositories</span> for source code,
              <span className="font-medium"> live demos</span> to see working examples, and
              <span className="font-medium"> step-by-step tutorials</span> to guide your implementation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {project.description}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="ml-2">
                      {project.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-3">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="bg-secondary/40">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      <span>{project.stars}/5</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>{project.participants} participants</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <div className="flex justify-between w-full gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => window.open(project.tutorialUrl, '_blank')}
                    >
                      <Code className="h-4 w-4 mr-2" />
                      Start Tutorial
                    </Button>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                        title="View Source Code"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        GitHub
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => window.open(project.liveUrl, '_blank')}
                        title="View Live Demo"
                      >
                        <Share2 className="h-4 w-4 mr-1" />
                        Demo
                      </Button>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustrialProjects;
