import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Code, 
  Bot, 
  BookOpen, 
  Menu,
  X,
  Zap,
  Brain,
  Briefcase,
  MessageCircle
} from "lucide-react";

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Learning", href: "/learning", icon: BookOpen },
  { name: "AI Mentor", href: "/ai-mentor", icon: Bot },
  { name: "Chatbot Hub", href: "/chatbot-hub", icon: MessageCircle },
  { name: "Logic Building", href: "/visualization", icon: Brain },
  { name: "CheckiO Puzzles", href: "/checkio-puzzles", icon: Code },
  { name: "Industrial Projects", href: "/industrial-projects", icon: Briefcase },
  { name: "Skill Gap Analysis", href: "/skill-gap-analysis", icon: Brain },
];

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-card border-b shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-primary bg-clip-text text-transparent">
              EduBridge AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link key={item.name} to={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 ${
                      isActive ? "bg-primary text-primary-foreground" : ""
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* User Info & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              67% Ready
            </Badge>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                
                return (
                  <Link 
                    key={item.name} 
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start gap-2 ${
                        isActive ? "bg-primary text-primary-foreground" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </Button>
                  </Link>
                );
              })}
              
              <div className="pt-2 mt-2 border-t">
                <Badge variant="secondary" className="flex items-center gap-1 justify-center">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Industry Readiness: 67%
                </Badge>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};