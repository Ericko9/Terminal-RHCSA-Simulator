# Terminal RHCSA Simulator Backend

Backend API untuk Terminal RHCSA Simulator yang dibangun dengan Node.js, Express, dan TypeScript.

## Fitur

- 🔐 Authentication & Authorization (JWT)
- 📊 User Progress Tracking
- 🎯 Scenario Management
- 🛡️ Security middleware (Rate limiting, CORS, Helmet)
- 📝 Input validation
- 🗄️ MongoDB database integration
- ✅ TypeScript untuk type safety

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB dengan Mongoose
- **Authentication**: JWT
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

## Instalasi

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment variables:**
   Copy `.env` file dan sesuaikan konfigurasi:
   ```bash
   cp .env.example .env
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

### Scenarios
- `GET /api/scenarios` - Get all scenarios
- `GET /api/scenarios/:id` - Get scenario by ID
- `POST /api/scenarios` - Create new scenario (Admin only)
- `PUT /api/scenarios/:id` - Update scenario (Admin only)
- `DELETE /api/scenarios/:id` - Delete scenario (Admin only)

### User Progress
- `GET /api/users/progress` - Get user progress
- `POST /api/users/progress` - Save user progress
- `GET /api/users/stats` - Get user statistics

## Development

### Scripts
- `npm run dev` - Start development server dengan nodemon
- `npm run build` - Build TypeScript ke JavaScript
- `npm start` - Start production server
- `npm test` - Run tests

### Project Structure
```
backend/
├── src/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   └── server.ts       # Main server file
├── dist/               # Compiled JavaScript
├── tests/              # Test files
└── package.json
```

## Environment Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/rhcsa-simulator

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Admin Configuration
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Security
BCRYPT_ROUNDS=12
```

## Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured untuk frontend URLs
- **Helmet**: Security headers
- **Input Validation**: Express validator untuk semua inputs
- **Password Hashing**: Bcrypt dengan 12 rounds
- **JWT Authentication**: Secure token-based authentication

## Database Models

### User
- username (unique)
- email (optional)
- password (hashed)
- role (admin/user)

### Scenario
- id (unique)
- name, description
- mode (learning/test)
- difficulty (beginner/intermediate/advanced)
- steps (array of step objects)
- createdBy (admin user)

### UserProgress
- userId
- scenarioId
- mode
- score, correctAnswers, totalSteps
- timeSpent
- answers (array of user answers)

## Testing

```bash
npm test
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Update environment variables
3. Build the project: `npm run build`
4. Start the server: `npm start`

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License
