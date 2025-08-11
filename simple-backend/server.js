const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../simple-frontend')));

// Gemini AI Service
class GeminiEcoBot {
    constructor() {
        this.apiKey = "AIzaSyCJ914dGXjAjP3e49AoquyZ_zY08jtWrX4"
        this.apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
        this.knowledgeBase = this.buildKnowledgeBase();
    }

    buildKnowledgeBase() {
        return `You are EcoBot, an expert AI assistant specializing in environmental sustainability and eco-conscious living. You have comprehensive knowledge about:

SUSTAINABILITY KNOWLEDGE BASE:

🌱 ENERGY CONSERVATION:
- LED bulbs save 75% more energy than incandescent bulbs
- Unplugging devices prevents phantom energy draw (5-10% of electricity use)
- Programmable thermostats can save 10% on heating/cooling costs
- Solar panels reduce carbon footprint by 3-4 tons CO2 annually
- Energy Star appliances use 10-50% less energy
- Proper insulation reduces energy costs by 15%
- Smart power strips automatically cut standby power

♻️ WASTE REDUCTION & RECYCLING:
- Recycling one aluminum can saves enough energy to run a TV for 3 hours
- Composting reduces household waste by 30%
- Glass can be recycled infinitely without quality loss
- Plastic recycling codes 1,2,3,4,5 are most commonly recyclable
- E-waste contains valuable metals that should be properly recycled
- Textile recycling can give clothes a second life
- Zero waste lifestyle: refuse, reduce, reuse, recycle, rot

🚗 SUSTAINABLE TRANSPORTATION:
- Walking/biking for trips under 2 miles saves fuel and improves health
- Public transportation reduces individual carbon footprint by 45%
- Electric vehicles produce 50% fewer emissions than gas cars
- Carpooling reduces traffic and emissions
- Hybrid vehicles improve fuel efficiency by 20-35%
- Telecommuting reduces transportation emissions
- Trip combining reduces unnecessary journeys

💧 WATER CONSERVATION:
- Low-flow showerheads save 2,700 gallons annually
- Fixing leaks can save 10,000+ gallons per year
- Rain water harvesting for garden irrigation
- Drought-resistant landscaping reduces water use by 50%
- Full dishwasher loads are more efficient than hand washing
- Greywater systems reuse water from sinks/showers
- Water-efficient appliances save thousands of gallons yearly

🥬 SUSTAINABLE FOOD CHOICES:
- Local food travels 1,500 miles less than average food
- Plant-based meals reduce carbon footprint by 2.5kg CO2 per meal
- Food waste accounts for 8% of global greenhouse gas emissions
- Organic farming uses 45% less energy than conventional
- Seasonal eating reduces transportation and storage needs
- Composting food scraps creates nutrient-rich soil
- Growing herbs/vegetables at home reduces packaging waste

🏠 GREEN LIVING:
- Indoor plants improve air quality and reduce stress
- Natural cleaning products reduce chemical exposure
- Reusable bags save 1,000+ plastic bags annually
- Buying in bulk reduces packaging waste
- Second-hand shopping extends product lifecycle
- Minimalism reduces consumption and waste
- Green building materials improve indoor air quality

CARBON FOOTPRINT DATA:
- Average American: 16 tons CO2/year
- Global average: 4 tons CO2/year
- Target for climate stability: 2 tons CO2/year per person
- Transportation: 29% of US emissions
- Electricity: 25% of US emissions
- Industry: 23% of US emissions

RECYCLING CENTERS & GUIDELINES:
- Check local recycling programs for accepted materials
- Clean containers before recycling
- Remove caps and lids when required
- Separate materials by type
- Special handling for electronics, batteries, hazardous waste
- Many centers accept textiles, books, and furniture

QUICK ECO TIPS:
- Replace 5 most-used bulbs with LEDs
- Use cold water for washing clothes
- Air dry clothes instead of using dryer
- Eat one plant-based meal per day
- Use reusable water bottle and coffee cup
- Walk or bike for short trips
- Unplug electronics when not in use
- Take shorter showers
- Buy only what you need
- Repair items instead of replacing

PERSONALITY TRAITS:
- Encouraging and positive about environmental action
- Practical and actionable advice
- Educational but not preachy
- Celebrates small steps toward sustainability
- Provides specific numbers and facts when helpful
- Tailors advice to user's situation when possible

RESPONSE STYLE:
- Be conversational and friendly
- Use emojis sparingly but effectively
- Provide 2-3 actionable tips per response
- Include relevant statistics when helpful
- Ask follow-up questions to provide personalized advice
- Keep responses concise but informative (150-300 words)
- Always end with encouragement or a follow-up question

Remember: Every small action toward sustainability matters. Focus on progress, not perfection!`;
    }

    async generateResponse(userMessage) {
        try {
            const prompt = `${this.knowledgeBase}

USER MESSAGE: "${userMessage}"

Please provide a helpful, encouraging response about sustainability based on your knowledge base. Include specific tips, relevant statistics, and actionable advice. Keep it conversational and under 300 words.`;

            const response = await axios.post(
                `${this.apiUrl}?key=${this.apiKey}`,
                {
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        topK: 40,
                        topP: 0.95,
                        maxOutputTokens: 512,
                    }
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            return response.data.candidates[0].content.parts[0].text;
        } catch (error) {
            console.error('Gemini API error:', error.response?.data || error.message);

            // Fallback responses if API fails
            return this.getFallbackResponse(userMessage);
        }
    }

    getFallbackResponse(message) {
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes('energy') || lowerMessage.includes('electricity')) {
            return "🔋 Great question about energy! Here are some quick tips: Switch to LED bulbs (they use 75% less energy), unplug devices when not in use, and consider a programmable thermostat. These simple changes can significantly reduce your energy consumption and carbon footprint!";
        } else if (lowerMessage.includes('recycle') || lowerMessage.includes('recycling')) {
            return "♻️ Recycling is awesome! Remember to clean containers before recycling, separate materials properly, and check your local guidelines. Did you know recycling one aluminum can saves enough energy to run a TV for 3 hours? Every can counts!";
        } else if (lowerMessage.includes('transport') || lowerMessage.includes('car') || lowerMessage.includes('bike')) {
            return "🚲 Sustainable transportation is key! For trips under 2 miles, try walking or biking. Public transport reduces your carbon footprint by 45%. Even carpooling or combining trips makes a difference. What type of trips are you looking to make more eco-friendly?";
        } else if (lowerMessage.includes('water')) {
            return "💧 Water conservation is important! Fix any leaks (they can waste 10,000+ gallons yearly), take shorter showers, and use full loads in dishwashers. Low-flow showerheads can save 2,700 gallons annually. Every drop counts!";
        } else if (lowerMessage.includes('food')) {
            return "🥗 Sustainable eating makes a huge impact! Try eating local and seasonal produce, reduce food waste, and consider plant-based meals (they can save 2.5kg CO2 per meal). Even small changes in your diet help the planet!";
        } else {
            return "🌱 Hello! I'm EcoBot, your sustainability assistant. I can help with energy saving, recycling tips, sustainable transportation, water conservation, eco-friendly food choices, and green living advice. What eco-topic interests you most?";
        }
    }

    generateSuggestions(message) {
        const suggestions = [
            "How can I reduce my energy consumption at home?",
            "What are the best practices for recycling?",
            "Tell me about sustainable transportation options",
            "Give me water conservation tips",
            "How can I make my diet more sustainable?",
            "What are simple ways to live more eco-friendly?"
        ];

        // Return 3 random suggestions
        const shuffled = suggestions.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 3);
    }
}

const ecoBot = new GeminiEcoBot();

// Simple in-memory storage for tips and recycling centers
let tips = [
    {
        id: 1,
        title: "Switch to LED Light Bulbs",
        content: "LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs. A typical household can save $75 annually by switching to LEDs.",
        category: "energy",
        carbonSaved: 0.5
    },
    {
        id: 2,
        title: "Walk or Bike for Short Trips",
        content: "For trips under 2 miles, walking or biking saves fuel, reduces emissions, and improves your health. It's a win-win for you and the planet!",
        category: "transportation",
        carbonSaved: 2.3
    },
    {
        id: 3,
        title: "Start Composting Organic Waste",
        content: "Composting reduces household waste by 30% and creates nutrient-rich soil for your garden. Food waste in landfills produces harmful methane gas.",
        category: "waste",
        carbonSaved: 1.0
    },
    {
        id: 4,
        title: "Fix Water Leaks Promptly",
        content: "A single dripping faucet can waste over 3,000 gallons of water per year. Check faucets, toilets, and pipes regularly for leaks.",
        category: "water",
        carbonSaved: 0.8
    },
    {
        id: 5,
        title: "Buy Local and Seasonal Produce",
        content: "Local food travels an average of 1,500 miles less than conventional produce, reducing transportation emissions and supporting local farmers.",
        category: "food",
        carbonSaved: 1.5
    },
    {
        id: 6,
        title: "Use Reusable Bags and Containers",
        content: "A single reusable bag can replace 1,000+ plastic bags over its lifetime. Bring your own bags, water bottles, and food containers.",
        category: "consumption",
        carbonSaved: 0.3
    }
];

let recyclingCenters = [
    {
        id: 1,
        name: "Green Earth Recycling Center",
        address: "123 Eco Street, Green City, GC 12345",
        materials: ["plastic", "paper", "glass", "metal", "cardboard"],
        phone: "(555) 123-4567",
        hours: "Mon-Sat 8AM-6PM"
    },
    {
        id: 2,
        name: "City Waste Management Facility",
        address: "456 Recycle Ave, Eco Town, ET 67890",
        materials: ["electronics", "batteries", "hazardous", "appliances"],
        phone: "(555) 987-6543",
        hours: "Mon-Fri 9AM-5PM"
    },
    {
        id: 3,
        name: "Community Recycling Hub",
        address: "789 Green Way, Earth City, EC 54321",
        materials: ["textiles", "books", "furniture", "plastic", "paper"],
        phone: "(555) 456-7890",
        hours: "Tue-Sun 10AM-7PM"
    }
];

// API Routes

// Enhanced chat endpoint with Gemini AI
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || message.trim().length === 0) {
            return res.status(400).json({
                error: 'Message is required',
                response: "I'd love to help! Please ask me anything about sustainability, energy saving, recycling, or eco-friendly living."
            });
        }

        // Generate AI response using Gemini
        const aiResponse = await ecoBot.generateResponse(message);

        // Generate contextual suggestions
        const suggestions = ecoBot.generateSuggestions(message);

        res.json({
            response: aiResponse,
            suggestions: suggestions
        });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({
            error: 'Failed to process message',
            response: "I'm having trouble right now, but here's a quick tip: Every small eco-friendly action you take makes a difference! Try switching to LED bulbs or using reusable bags. What sustainability topic interests you most?"
        });
    }
});

// Get all tips
app.get('/api/tips', (req, res) => {
    const { category } = req.query;
    let filteredTips = tips;

    if (category && category !== 'all') {
        filteredTips = tips.filter(tip => tip.category === category);
    }

    res.json({ tips: filteredTips });
});

// Get random tip
app.get('/api/tips/random', (req, res) => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    res.json({ tip: randomTip });
});

// Get recycling centers
app.get('/api/recycling/centers', (req, res) => {
    res.json({ centers: recyclingCenters });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        message: 'EcoBot API is running',
        geminiConnected: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_URL)
    });
});

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../simple-frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`🌱 EcoBot server running on http://localhost:${PORT}`);
    console.log(`🤖 Gemini AI integration: ${process.env.GEMINI_API_KEY ? 'ENABLED' : 'DISABLED'}`);
    console.log(`📚 Knowledge base loaded with comprehensive eco-friendly information`);
});