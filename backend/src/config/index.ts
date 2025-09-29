import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface DatabaseConfig {
  uri: string;
}

interface JWTConfig {
  secret: string;
  expiresIn: string;
}

interface ServerConfig {
  port: number;
  nodeEnv: string;
}

interface CORSConfig {
  origin: string | string[];
  credentials: boolean;
}

interface SecurityConfig {
  bcryptSaltRounds: number;
  rateLimitWindowMs: number;
  rateLimitMax: number;
}

interface Config {
  database: DatabaseConfig;
  jwt: JWTConfig;
  server: ServerConfig;
  cors: CORSConfig;
  security: SecurityConfig;
  admin: {
    username: string;
    password: string;
  };
  frontend: {
    url: string;
  };
}

const config: Config = {
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/rhcsa-simulator'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback-secret-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },
  server: {
    port: parseInt(process.env.PORT || '5000', 10),
    nodeEnv: process.env.NODE_ENV || 'development'
  },
  cors: {
    origin: process.env.NODE_ENV === 'production'
      ? process.env.FRONTEND_URL || ''
      : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:5173'],
    credentials: true
  },
  security: {
    bcryptSaltRounds: 12,
    rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
    rateLimitMax: 100
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  },
  frontend: {
    url: process.env.FRONTEND_URL || 'http://localhost:3000'
  }
};

export default config;
