import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  username: string;
  email?: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IScenario extends Document {
  _id: mongoose.Types.ObjectId;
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
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserProgress extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  scenarioId: string;
  mode: 'learning' | 'test';
  score: number;
  correctAnswers: number;
  totalSteps: number;
  timeSpent: number;
  completedAt: Date;
  answers: any[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [50, 'Username cannot exceed 50 characters']
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Index for performance
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const hashedPassword = await require('bcryptjs').hash(this.password, 12);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Instance method to compare password
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  const bcrypt = require('bcryptjs');
  return bcrypt.compare(candidatePassword, this.password as string);
};

const scenarioSchema = new Schema<IScenario>({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Scenario name is required'],
    trim: true,
    maxlength: [100, 'Scenario name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Scenario description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  mode: {
    type: String,
    enum: ['learning', 'test'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  environmentType: {
    type: String,
    enum: ['standard-ssh', 'multi-ssh', 'system-console'],
    required: true
  },
  multiTerminal: {
    type: Boolean,
    default: false
  },
  terminals: [{
    type: String,
    required: true
  }],
  timeLimit: {
    type: Number,
    min: [1, 'Time limit must be at least 1 minute']
  },
  steps: [{
    stepNumber: { type: Number, required: true },
    targetTerminal: String,
    interactionType: {
      type: String,
      enum: ['STANDARD_CLI', 'MULTI_INPUT', 'EDITOR'],
      required: true
    },
    instruction: { type: String, required: true },
    expectedInputs: [{
      input: { type: String, required: true },
      response: { type: String, required: true },
      isPassword: { type: Boolean, default: false }
    }],
    fileConfig: {
      filePath: String,
      initialContent: String,
      expectedFinalContent: String
    },
    responses: {
      success: { type: String, required: true },
      error: { type: String, required: true },
      hint: { type: String, required: true }
    },
    nextPromptConfig: {
      user: String,
      host: String,
      directory: String,
      symbol: String
    }
  }],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

const userProgressSchema = new Schema<IUserProgress>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  scenarioId: {
    type: String,
    required: true
  },
  mode: {
    type: String,
    enum: ['learning', 'test'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  correctAnswers: {
    type: Number,
    required: true,
    min: 0
  },
  totalSteps: {
    type: Number,
    required: true,
    min: 1
  },
  timeSpent: {
    type: Number,
    required: true,
    min: 0
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  answers: [{
    stepNumber: { type: Number, required: true },
    userInput: { type: String, required: true },
    isCorrect: { type: Boolean, required: true },
    timeSpent: { type: Number, required: true, min: 0 },
    attempts: { type: Number, required: true, min: 1, default: 1 }
  }]
}, {
  timestamps: true
});

// Compound index to ensure unique user-scenario-mode combination
userProgressSchema.index({ userId: 1, scenarioId: 1, mode: 1 }, { unique: true });

export const UserModel = mongoose.model<IUser>('User', userSchema);
export const ScenarioModel = mongoose.model<IScenario>('Scenario', scenarioSchema);
export const UserProgressModel = mongoose.model<IUserProgress>('UserProgress', userProgressSchema);
