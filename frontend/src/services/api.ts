const API_BASE_URL = 'http://localhost:5000/api';

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      username: string;
      role: string;
    };
    token: string;
  };
  message: string;
}

interface Scenario {
  _id: string;
  id: string;
  name: string;
  description: string;
  mode: 'learning' | 'test';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  environmentType: 'standard-ssh' | 'multi-ssh' | 'system-console';
  multiTerminal: boolean;
  terminals: string[];
  timeLimit?: number;
  steps: any[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

interface ScenariosResponse {
  success: boolean;
  data: Scenario[];
  message: string;
}

interface UserProgress {
  _id: string;
  userId: string;
  scenarioId: string;
  mode: 'learning' | 'test';
  score: number;
  correctAnswers: number;
  totalSteps: number;
  timeSpent: number;
  completedAt: string;
  answers: any[];
  createdAt: string;
  updatedAt: string;
}

interface ProgressResponse {
  success: boolean;
  data: UserProgress[];
  message: string;
}

interface SaveProgressRequest {
  scenarioId: string;
  mode: 'learning' | 'test';
  score: number;
  correctAnswers: number;
  totalSteps: number;
  timeSpent: number;
  answers: any[];
}

interface SaveProgressResponse {
  success: boolean;
  data: UserProgress;
  message: string;
}

class ApiService {
  private token: string | null = null;

  constructor() {
    // Load token from localStorage if available
    this.token = localStorage.getItem('authToken');
  }

  private getHeaders(includeAuth: boolean = true) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (includeAuth && this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error(`Login failed: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.success && data.data.token) {
      this.token = data.data.token;
      localStorage.setItem('authToken', this.token);
    }

    return data;
  }

  async logout(): Promise<void> {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  async getScenarios(mode?: string): Promise<Scenario[]> {
    const url = mode ? `${API_BASE_URL}/scenarios/modes/${mode}` : `${API_BASE_URL}/scenarios`;
    const response = await fetch(url, {
      headers: this.getHeaders(false),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch scenarios: ${response.statusText}`);
    }

    const data: ScenariosResponse = await response.json();
    return data.data;
  }

  async getScenarioById(id: string): Promise<Scenario> {
    const response = await fetch(`${API_BASE_URL}/scenarios/${id}`, {
      headers: this.getHeaders(false),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch scenario: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data;
  }

  async getUserProgress(scenarioId?: string, mode?: string): Promise<UserProgress[]> {
    let url = `${API_BASE_URL}/users/progress`;
    const params = new URLSearchParams();

    if (scenarioId) params.append('scenarioId', scenarioId);
    if (mode) params.append('mode', mode);

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url, {
      headers: this.getHeaders(true),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch progress: ${response.statusText}`);
    }

    const data: ProgressResponse = await response.json();
    return data.data;
  }

  async saveUserProgress(progressData: SaveProgressRequest): Promise<UserProgress> {
    const response = await fetch(`${API_BASE_URL}/users/progress`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(progressData),
    });

    if (!response.ok) {
      throw new Error(`Failed to save progress: ${response.statusText}`);
    }

    const data: SaveProgressResponse = await response.json();
    return data.data;
  }

  async createScenario(scenarioData: any): Promise<Scenario> {
    const response = await fetch(`${API_BASE_URL}/scenarios`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(scenarioData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create scenario: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data;
  }

  async updateScenario(id: string, scenarioData: any): Promise<Scenario> {
    const response = await fetch(`${API_BASE_URL}/scenarios/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(true),
      body: JSON.stringify(scenarioData),
    });

    if (!response.ok) {
      throw new Error(`Failed to update scenario: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data;
  }

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  getToken(): string | null {
    return this.token;
  }
}

export const apiService = new ApiService();
export type { Scenario, UserProgress, LoginRequest, LoginResponse };
