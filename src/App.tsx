import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import Index from "./pages/Index";
import Challenges from "./pages/Challenges";
import AIMentor from "./pages/AIMentor";
import Learning from "./pages/Learning";
import NotFound from "./pages/NotFound";
import CheckiOPuzzles from "./pages/CheckiOPuzzles";
import ApiIntegration from "./pages/ApiIntegration";
import Visualization from "./pages/Visualization";
import IndustrialProjects from "./pages/IndustrialProjects";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import ChatbotHub from "./pages/ChatbotHub";
import ChatbotDemo from "./pages/ChatbotDemo";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <PWAInstallPrompt />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/ai-mentor" element={<AIMentor />} />
          <Route path="/chatbot-hub" element={<ChatbotHub />} />
          <Route path="/chatbot-demo" element={<ChatbotDemo />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/checkio-puzzles" element={<CheckiOPuzzles />} />
          <Route path="/api-integration" element={<ApiIntegration />} />
          <Route path="/visualization" element={<Visualization />} />
          <Route path="/industrial-projects" element={<IndustrialProjects />} />
          <Route path="/skill-gap-analysis" element={<SkillGapAnalysis />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
