// Chat service for managing AI conversations
import { chatAPI, ChatRequest, ChatResponse, ChatSession } from './api';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  botType?: string;
  confidence?: number;
}

export interface ConversationSession {
  sessionId: string;
  userId?: string;
  messages: Message[];
  createdAt: Date;
  lastActivity: Date;
  botType: string;
}

export type BotType = 'mentor' | 'coach' | 'assistant' | 'general';

export interface BotInfo {
  type: BotType;
  name: string;
  description: string;
  icon: string;
  color: string;
  capabilities: string[];
}

export const BOT_CONFIGS: Record<BotType, BotInfo> = {
  mentor: {
    type: 'mentor',
    name: 'AI Mentor',
    description: 'Deep guidance and logic-building walkthroughs',
    icon: '🎓',
    color: 'blue',
    capabilities: [
      'Step-by-step explanations',
      'Complex problem solving',
      'Logic building tutorials',
      'Detailed feedback',
      'Long-form guidance'
    ]
  },
  coach: {
    type: 'coach',
    name: 'AI Coach',
    description: 'Interactive coaching and personalized learning',
    icon: '💪',
    color: 'green',
    capabilities: [
      'Interactive Q&A sessions',
      'Personalized learning paths',
      'Skill assessments',
      'Practice exercises',
      'Progress tracking'
    ]
  },
  assistant: {
    type: 'assistant',
    name: 'AI Assistant',
    description: 'Quick tips and motivational support',
    icon: '🤝',
    color: 'purple',
    capabilities: [
      'Quick answers',
      'Motivational support',
      'General help',
      'Tips and tricks',
      'Friendly conversation'
    ]
  },
  general: {
    type: 'general',
    name: 'Smart Assistant',
    description: 'Adaptive AI that chooses the best approach',
    icon: '🧠',
    color: 'gray',
    capabilities: [
      'Automatic bot selection',
      'Context-aware responses',
      'Multi-purpose assistance',
      'Flexible interaction',
      'Balanced approach'
    ]
  }
};

class ChatService {
  private sessions: Map<string, ConversationSession> = new Map();
  private currentSessionId: string | null = null;

  // Session management
  createSession(botType: BotType = 'general', userId?: string): string {
    const sessionId = this.generateSessionId();
    const session: ConversationSession = {
      sessionId,
      userId,
      messages: [],
      createdAt: new Date(),
      lastActivity: new Date(),
      botType,
    };

    this.sessions.set(sessionId, session);
    this.currentSessionId = sessionId;
    
    return sessionId;
  }

  getSession(sessionId: string): ConversationSession | null {
    return this.sessions.get(sessionId) || null;
  }

  getCurrentSession(): ConversationSession | null {
    if (!this.currentSessionId) return null;
    return this.getSession(this.currentSessionId);
  }

  setCurrentSession(sessionId: string): boolean {
    if (this.sessions.has(sessionId)) {
      this.currentSessionId = sessionId;
      return true;
    }
    return false;
  }

  deleteSession(sessionId: string): boolean {
    const deleted = this.sessions.delete(sessionId);
    if (this.currentSessionId === sessionId) {
      this.currentSessionId = null;
    }
    return deleted;
  }

  getAllSessions(): ConversationSession[] {
    return Array.from(this.sessions.values()).sort(
      (a, b) => b.lastActivity.getTime() - a.lastActivity.getTime()
    );
  }

  // Message handling
  async sendMessage(
    content: string,
    botType: BotType = 'general',
    sessionId?: string
  ): Promise<Message> {
    // Get or create session
    const useSessionId = sessionId || this.currentSessionId || this.createSession(botType);
    const session = this.getSession(useSessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    // Create user message
    const userMessage: Message = {
      id: this.generateMessageId(),
      role: 'user',
      content,
      timestamp: new Date(),
      botType,
    };

    // Add user message to session
    session.messages.push(userMessage);
    session.lastActivity = new Date();

    try {
      // Send to backend
      const request: ChatRequest = {
        message: content,
        bot_type: botType,
        session_id: useSessionId,
        user_id: session.userId,
      };

      const response = await chatAPI.sendMessage(request);

      // Create assistant message
      const assistantMessage: Message = {
        id: this.generateMessageId(),
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        botType: response.bot_type,
        confidence: response.confidence,
      };

      // Add assistant message to session
      session.messages.push(assistantMessage);
      session.lastActivity = new Date();

      return assistantMessage;

    } catch (error) {
      // Create error message
      const errorMessage: Message = {
        id: this.generateMessageId(),
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble connecting to the AI service right now. Please try again later.',
        timestamp: new Date(),
        botType,
        confidence: 0.1,
      };

      session.messages.push(errorMessage);
      session.lastActivity = new Date();

      console.error('Chat service error:', error);
      return errorMessage;
    }
  }

  // Bot management
  getBotInfo(botType: BotType): BotInfo {
    return BOT_CONFIGS[botType];
  }

  getAllBots(): BotInfo[] {
    return Object.values(BOT_CONFIGS);
  }

  switchBot(sessionId: string, newBotType: BotType): boolean {
    const session = this.getSession(sessionId);
    if (session) {
      session.botType = newBotType;
      session.lastActivity = new Date();
      return true;
    }
    return false;
  }

  // Utility methods
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Export/Import for persistence
  exportSessions(): string {
    const sessionsData = Array.from(this.sessions.entries()).map(([id, session]) => ({
      ...session,
      createdAt: session.createdAt.toISOString(),
      lastActivity: session.lastActivity.toISOString(),
      messages: session.messages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
      })),
    }));

    return JSON.stringify({
      sessions: sessionsData,
      currentSessionId: this.currentSessionId,
    });
  }

  importSessions(data: string): void {
    try {
      const parsed = JSON.parse(data);
      
      this.sessions.clear();
      
      parsed.sessions.forEach((sessionData: any) => {
        const session: ConversationSession = {
          ...sessionData,
          createdAt: new Date(sessionData.createdAt),
          lastActivity: new Date(sessionData.lastActivity),
          messages: sessionData.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          })),
        };
        
        this.sessions.set(session.sessionId, session);
      });

      this.currentSessionId = parsed.currentSessionId;
    } catch (error) {
      console.error('Error importing sessions:', error);
    }
  }

  // Clear all data
  clearAllSessions(): void {
    this.sessions.clear();
    this.currentSessionId = null;
  }

  // Test backend connection
  async testConnection(): Promise<{
    available: boolean;
    latency?: number;
    error?: string;
  }> {
    try {
      return await chatAPI.testConnection();
    } catch (error) {
      return {
        available: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

// Export singleton instance
export const chatService = new ChatService();

// Export the class for testing or custom instances
export { ChatService };
