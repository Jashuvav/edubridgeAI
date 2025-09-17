// API configuration and base service for EduBridge AI Backend
const API_BASE_URL = process.env.VITE_API_BASE_URL || 'http://localhost:8000';

export interface ChatRequest {
  message: string;
  bot_type?: 'mentor' | 'coach' | 'assistant' | 'general';
  session_id?: string;
  user_id?: string;
}

export interface ChatResponse {
  response: string;
  bot_type: string;
  session_id: string;
  confidence?: number;
}

export interface ModelStatus {
  model_name: string;
  status: string;
  loaded: boolean;
  description?: string;
  type?: string;
}

export interface HealthCheck {
  status: string;
  models_loaded: string[];
}

export interface ChatSession {
  session_id: string;
  created_at: string;
  last_activity: string;
  message_count: number;
}

class APIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

class APIService {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      console.log(`API Request: ${options.method || 'GET'} ${url}`);
      const response = await fetch(url, { ...defaultOptions, ...options });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error (${response.status}): ${errorText || response.statusText}`);
        throw new APIError(response.status, errorText || response.statusText);
      }

      const data = await response.json();
      console.log(`API Response: ${options.method || 'GET'} ${url}`, data);
      return data;
    } catch (error) {
      console.error(`API Request Failed: ${options.method || 'GET'} ${url}`, error);
      if (error instanceof APIError) {
        throw error;
      }
      throw new APIError(0, error instanceof Error ? error.message : 'Unknown error');
    }
  }

  // Health and status endpoints
  async healthCheck(): Promise<HealthCheck> {
    return this.request<HealthCheck>('/health');
  }

  async getModelsStatus(): Promise<ModelStatus[]> {
    return this.request<ModelStatus[]>('/models/status');
  }

  async loadModel(modelName: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/models/load/${modelName}`, {
      method: 'POST',
    });
  }

  async unloadModel(modelName: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/models/unload/${modelName}`, {
      method: 'POST',
    });
  }

  // Chat endpoints
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    return this.request<ChatResponse>('/chat', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getUserSessions(userId: string): Promise<ChatSession[]> {
    return this.request<ChatSession[]>(`/chat/sessions/${userId}`);
  }

  async deleteSession(sessionId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/chat/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  }

  // Utility methods
  isServerAvailable(): Promise<boolean> {
    return this.healthCheck()
      .then(() => true)
      .catch(() => false);
  }

  async testConnection(): Promise<{
    available: boolean;
    latency?: number;
    error?: string;
  }> {
    const startTime = Date.now();
    
    try {
      await this.healthCheck();
      const latency = Date.now() - startTime;
      return { available: true, latency };
    } catch (error) {
      return {
        available: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

// Export singleton instance
export const apiService = new APIService();

// Export the class for testing or custom instances
export { APIService };

// Convenience functions
export const chatAPI = {
  sendMessage: (request: ChatRequest) => apiService.sendMessage(request),
  healthCheck: () => apiService.healthCheck(),
  getModelsStatus: () => apiService.getModelsStatus(),
  loadModel: (modelName: string) => apiService.loadModel(modelName),
  unloadModel: (modelName: string) => apiService.unloadModel(modelName),
  getUserSessions: (userId: string) => apiService.getUserSessions(userId),
  deleteSession: (sessionId: string) => apiService.deleteSession(sessionId),
  testConnection: () => apiService.testConnection(),
};
