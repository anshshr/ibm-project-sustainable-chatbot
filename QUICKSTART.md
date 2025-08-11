# EcoBot - Quick Start Guide

## 🚀 Running the Application Locally

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas connection)
- Google Gemini API key

### Step 1: Clone and Setup

```bash
# Clone the project
git clone <repository-url>
cd ibm-project
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file and configure
copy .env.example .env
# Edit .env file with your database and API keys

# Start the backend server
npm run dev
```

The backend will start on http://localhost:5000

### Step 3: Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Copy environment file and configure
copy .env.example .env
# Edit .env file if needed (default should work for local development)

# Start the frontend development server
npm run dev
```

The frontend will start on http://localhost:5173

### Step 4: Access the Application

1. Open your browser and go to http://localhost:5173
2. Create a new account or login
3. Start exploring the eco-friendly features!

## 🔧 Environment Configuration

### Backend (.env)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eco-chatbot
JWT_SECRET=your-secret-key-here
GEMINI_API_KEY=your-gemini-api-key-here
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## 📊 Default Features Available

### 1. User Registration & Authentication

- Secure account creation and login
- JWT-based authentication
- Password encryption

### 2. AI-Powered Chat

- Integrated Google Gemini AI
- Context-aware sustainability conversations
- Chat history and session management

### 3. Habit Tracking

- Create sustainable habits
- Track completions and streaks
- Calculate carbon impact

### 4. Sustainability Tips

- Daily personalized tips
- Category-based browsing
- Random tip discovery

### 5. Recycling Guide

- Find nearby recycling centers
- Material-specific guidelines
- Best practices and tips

### 6. User Dashboard

- Sustainability score tracking
- Visual progress charts
- Statistics and achievements

## 🛠️ Development Commands

### Backend Commands

```bash
npm start          # Start production server
npm run dev        # Start development server with hot reload
npm test           # Run tests
```

### Frontend Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Check code quality
```

## 🔍 Testing the Application

### 1. User Registration

- Go to http://localhost:5173
- Click "Sign Up" and create an account
- Login with your credentials

### 2. Chat with AI

- Navigate to the Chat page
- Ask questions like:
  - "How can I reduce my carbon footprint?"
  - "What are some energy-saving tips?"
  - "Tell me about sustainable transportation"

### 3. Create Habits

- Go to the Habits page
- Click the "+" button to create a new habit
- Set goals and track your progress

### 4. Explore Tips

- Visit the Tips page
- Browse different categories
- Get daily sustainability recommendations

### 5. Recycling Guide

- Check the Recycling page
- Search for recycling centers
- Learn about proper waste disposal

## 🐛 Common Issues and Solutions

### Backend Issues

**Problem**: Cannot connect to MongoDB

```bash
# Solution: Make sure MongoDB is running
# For local MongoDB:
mongod

# Or check your MONGODB_URI in .env file
```

**Problem**: Gemini API errors

```bash
# Solution: Verify your GEMINI_API_KEY in .env
# Make sure you have a valid Google AI Studio API key
```

### Frontend Issues

**Problem**: API connection errors

```bash
# Solution: Check if backend is running on port 5000
# Verify VITE_API_URL in frontend/.env
```

**Problem**: Build errors

```bash
# Solution: Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Production Deployment

### Backend Deployment (Heroku Example)

```bash
# Add Heroku remote
heroku create your-app-name-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-atlas-uri
heroku config:set JWT_SECRET=your-production-secret
heroku config:set GEMINI_API_KEY=your-api-key

# Deploy
git push heroku main
```

### Frontend Deployment (Netlify/Vercel Example)

```bash
# Build the application
npm run build

# Deploy the dist folder to your hosting provider
# Update VITE_API_URL to point to your deployed backend
```

## 🎯 Next Steps

After getting the application running:

1. **Customize the AI prompts** in `backend/services/geminiService.js`
2. **Add more habit categories** in the frontend components
3. **Implement additional sustainability metrics**
4. **Add more recycling center data sources**
5. **Enhance the user dashboard with more charts**

## 📞 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that MongoDB and the backend server are running

Happy coding for a sustainable future! 🌱
