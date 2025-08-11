# 🤖 EcoBot with Gemini AI - Setup Instructions

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
cd simple-backend
npm install
```

### 2. Verify Environment Variables

Your `.env` file should contain:

```bash
PORT=3000
GEMINI_API_KEY=AIzaSyCJ914dGXjAjP3e49AoquyZ_zY08jtWrX4
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent
```

### 3. Start the Server

```bash
npm start
```

### 4. Open the Application

Go to: **http://localhost:3000**

## 🎯 What's New - AI Integration

### ✨ **Real Gemini AI Chatbot**

- Connected to Google's Gemini 2.0 Flash model
- Comprehensive knowledge base about sustainability
- Intelligent, contextual responses
- Fallback responses if API is unavailable

### 🧠 **Knowledge Base Includes:**

- **Energy Conservation**: LED bulbs, appliances, insulation, solar power
- **Waste & Recycling**: Best practices, composting, zero waste lifestyle
- **Transportation**: Electric vehicles, public transport, biking, carpooling
- **Water Conservation**: Low-flow fixtures, leak prevention, greywater systems
- **Sustainable Food**: Local produce, plant-based meals, food waste reduction
- **Green Living**: Natural products, minimalism, indoor plants

### 📊 **Rich Information:**

- Specific carbon footprint data
- Energy and water savings statistics
- Practical, actionable advice
- Personalized recommendations based on user questions

### 💬 **Enhanced Chat Features:**

- Dynamic suggestion chips based on conversation
- Contextual follow-up questions
- Encouraging and educational responses
- Comprehensive sustainability guidance

## 🔧 Technical Features

### **API Endpoints:**

- `POST /api/chat` - AI-powered chat with Gemini
- `GET /api/tips` - Sustainability tips (enhanced)
- `GET /api/tips/random` - Random eco-tip
- `GET /api/recycling/centers` - Recycling centers
- `GET /api/health` - Server health check

### **Error Handling:**

- Graceful fallback if Gemini API is unavailable
- Comprehensive error messages
- Retry mechanisms for better reliability

### **Performance:**

- Optimized prompts for faster responses
- Intelligent token limits
- Efficient knowledge base structure

## 📝 Example Conversations

**User:** "How can I save energy at home?"

**EcoBot:** "🔋 Great question! Here are some effective ways to save energy at home:

1. **Switch to LED bulbs** - They use 75% less energy and last 25 times longer than incandescent bulbs
2. **Unplug electronics** when not in use - This prevents phantom energy draw, which accounts for 5-10% of home electricity use
3. **Use a programmable thermostat** - Can save 10% on heating and cooling costs

Did you know the average American household spends about $1,500 annually on energy? These simple changes could save you $200+ per year while reducing your carbon footprint!

What specific area of your home uses the most energy that you'd like to optimize?"

## 🎉 Ready to Use!

Your EcoBot now has:

- ✅ Real AI responses from Gemini 2.0
- ✅ Comprehensive sustainability knowledge base
- ✅ Interactive and engaging conversations
- ✅ Practical, actionable advice
- ✅ Fallback responses for reliability

Start chatting about any sustainability topic and see the AI in action! 🌱
