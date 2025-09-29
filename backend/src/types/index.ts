import { Types } from 'mongoose';

export interface User {
  _id: Types.ObjectId;
  username: string;
  email?: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export interface Scenario {
  _id: Types.ObjectId;
  id: string;
  name: string;
  description: string;
  mode: 'learning' | 'test';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  environmentType: 'standard-ssh' | 'multi-ssh' | 'system-console';
  multiTerminal: boolean;
  terminals: string[];
  timeLimit?: number; // in minutes, only for test mode
  steps: Step[];
  createdBy: Types.ObjectId; // Admin user ID
  createdAt: Date;
  updatedAt: Date;
}

export interface Step {
  stepNumber: number;
  targetTerminal?: string | null;
  interactionType: 'STANDARD_CLI' | 'MULTI_INPUT' | 'EDITOR';
  instruction: string;
  expectedInputs: ExpectedInput[];
  fileConfig?: FileConfig | null;
  responses: StepResponses;
  nextPromptConfig?: NextPromptConfig | null;
}

export interface ExpectedInput {
  input: string;
  response: string;
  isPassword?: boolean;
}

export interface FileConfig {
  filePath: string;
  initialContent: string;
  expectedFinalContent: string;
}

export interface StepResponses {
  success: string;
  error: string;
  hint: string;
}

export interface NextPromptConfig {
  user: string;
  host: string;
  directory: string;
  symbol: string;
}

export interface UserProgress {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  scenarioId: string;
  mode: 'learning' | 'test';
  score: number;
  correctAnswers: number;
  totalSteps: number;
  timeSpent: number; // in seconds
  completedAt: Date;
  answers: UserAnswer[];
}

export interface UserAnswer {
  stepNumber: number;
  userInput: string;
  isCorrect: boolean;
  timeSpent: number; // in seconds
  attempts: number;
}

export interface AuthRequest extends Request {
  user?: User;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
