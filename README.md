# EcoBot - AI-Powered Eco-Conscious Chatbot

EcoBot is a comprehensive full-stack application that helps users make environmentally conscious decisions through an AI-powered chatbot interface. The application provides personalized sustainability tips, recycling guidance, habit tracking, and location-based environmental information.

## 🌱 Features

### Core Functionality

- **AI-Powered Chatbot**: Integrated with Google Gemini AI for intelligent, context-aware conversations about sustainability
- **Habit Tracking**: Create, track, and monitor sustainable habits with completion rates and carbon impact calculations
- **Sustainability Tips**: Daily personalized tips categorized by energy, transportation, waste, water, consumption, and food
- **Recycling Guide**: Comprehensive recycling center finder with material-specific guidelines and best practices
- **User Dashboard**: Visual analytics showing sustainability scores, carbon savings, and progress tracking
- **Location-Based Services**: Find nearby recycling centers and get localized environmental information

### Technical Features

- **Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Real-time Chat**: Interactive chat interface with typing indicators and suggestion chips
- **Data Visualization**: Charts and graphs using Chart.js for habit trends and statistics
- **Responsive Design**: Mobile-first design using Material-UI components
- **Form Validation**: Comprehensive client-side validation using React Hook Form and Yup
- **State Management**: Efficient data fetching and caching with React Query

## 🏗️ Architecture

### Backend (Node.js/Express)

```
backend/
├── server.js                 # Express server setup
├── models/                   # MongoDB schemas
│   ├── User.js              # User model with preferences
│   ├── Conversation.js      # Chat conversation model
│   └── Habit.js             # Habit tracking model
├── routes/                   # API route handlers
│   ├── auth.js              # Authentication routes
│   ├── chat.js              # Chat/AI integration
│   ├── user.js              # User profile management
│   ├── tips.js              # Sustainability tips
│   ├── recycling.js         # Recycling information
│   └── habits.js            # Habit tracking
├── middleware/               # Custom middleware
│   └── auth.js              # JWT authentication
└── services/                 # External service integrations
    └── geminiService.js     # Google Gemini AI integration
```

### Frontend (React/Vite)

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Layout.jsx       # Main app layout
│   │   └── ProtectedRoute.jsx # Route protection
│   ├── pages/               # Main application pages
│   │   ├── Home.jsx         # Landing page
│   │   ├── Login.jsx        # User authentication
│   │   ├── Register.jsx     # User registration
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   ├── Chat.jsx         # Chat interface
│   │   ├── Tips.jsx         # Tips browsing
│   │   ├── Recycling.jsx    # Recycling guide
│   │   ├── Habits.jsx       # Habit tracking
│   │   └── Profile.jsx      # User profile
│   ├── context/             # React context providers
│   │   └── AuthContext.jsx  # Authentication context
│   ├── services/            # API integration
│   │   └── api.js           # Axios API calls
│   ├── utils/               # Utility functions
│   │   └── helpers.js       # Common helper functions
│   └── App.jsx              # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Google Gemini API key

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ibm-project
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the backend directory:

   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/eco-chatbot
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   GEMINI_API_KEY=your-google-gemini-api-key
   ```

   Start the backend server:

   ```bash
   npm run dev
   ```

3. **Frontend Setup**

   ```bash
   cd ../frontend
   npm install
   ```

   Create a `.env` file in the frontend directory:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

   Start the frontend development server:

   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Management

- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/stats` - Get user statistics
- `POST /api/user/change-password` - Change password

### Chat System

- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/conversations` - Get chat history
- `DELETE /api/chat/conversations/:id` - Delete conversation

### Tips & Education

- `GET /api/tips` - Get sustainability tips
- `GET /api/tips/daily` - Get daily tip
- `GET /api/tips/random` - Get random tip
- `GET /api/tips/category/:category` - Get tips by category

### Recycling Information

- `GET /api/recycling/centers` - Find recycling centers
- `GET /api/recycling/guidelines` - Get recycling guidelines
- `GET /api/recycling/materials` - Get material information

### Habit Tracking

- `GET /api/habits` - Get user habits
- `POST /api/habits` - Create new habit
- `POST /api/habits/:id/complete` - Mark habit as complete
- `GET /api/habits/suggestions` - Get habit suggestions
- `GET /api/habits/stats` - Get habit statistics

## 🛡️ Security Features

- **Password Hashing**: bcrypt with salt rounds for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation using express-validator
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS Protection**: Configured CORS for secure cross-origin requests
- **Helmet**: Security headers for protection against common vulnerabilities

## 📊 Database Schema

### User Model

```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  location: String,
  preferences: {
    categories: [String],
    notifications: {
      tips: Boolean,
      habits: Boolean,
      achievements: Boolean
    }
  },
  sustainabilityScore: Number (default: 0),
  totalPoints: Number (default: 0),
  carbonSaved: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Habit Model

```javascript
{
  userId: ObjectId (ref: User),
  habitName: String (required),
  category: String (required),
  description: String,
  targetFrequency: String (daily/weekly/monthly),
  carbonImpact: Number,
  completions: [{
    date: Date,
    carbonSaved: Number,
    pointsEarned: Number
  }],
  streak: {
    current: Number,
    longest: Number
  },
  createdAt: Date,
  isActive: Boolean
}
```

### Conversation Model

```javascript
{
  userId: ObjectId (ref: User),
  title: String,
  messages: [{
    role: String (user/assistant),
    content: String,
    timestamp: Date
  }],
  category: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 UI/UX Features

- **Material-UI Design System**: Consistent, accessible component library
- **Responsive Layout**: Mobile-first design that works on all devices
- **Dark/Light Theme Support**: Built-in theme switching capability
- **Loading States**: Skeleton screens and loading indicators
- **Error Handling**: User-friendly error messages and fallbacks
- **Form Validation**: Real-time validation with helpful error messages
- **Accessibility**: ARIA labels and keyboard navigation support

## 🧪 Testing & Development

### Available Scripts

**Backend:**

- `npm start` - Production server
- `npm run dev` - Development server with nodemon
- `npm test` - Run tests

**Frontend:**

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - ESLint code checking

## 🚀 Deployment

### Backend Deployment

1. Set up environment variables on your hosting platform
2. Configure MongoDB connection string
3. Deploy using your preferred platform (Heroku, AWS, etc.)

### Frontend Deployment

1. Update `VITE_API_URL` to point to your deployed backend
2. Build the application: `npm run build`
3. Deploy the `dist` folder to your hosting platform

## 📈 Future Enhancements

- **Mobile App**: React Native implementation
- **Social Features**: Community challenges and leaderboards
- **Advanced Analytics**: More detailed environmental impact metrics
- **AI Recommendations**: Enhanced personalization based on user behavior
- **Integration**: Connect with smart home devices and IoT sensors
- **Gamification**: Achievement system and rewards program

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:

- Create an issue in the repository
- Contact the development team

## 🙏 Acknowledgments

- Google Gemini AI for providing the AI capabilities
- Material-UI team for the excellent component library
- MongoDB for the flexible database solution
- All contributors and the open-source community

---

**Built with ❤️ for a sustainable future 🌍**
