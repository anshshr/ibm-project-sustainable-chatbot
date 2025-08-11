# EcoBot - Simple Version 🌱

A minimal, lightweight eco-conscious chatbot application built with plain HTML, CSS, JavaScript, and Node.js (no authentication, no database, no React).

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd simple-backend
npm install
```

### 2. Start the Server

```bash
npm start
# or for development with auto-restart:
npm run dev
```

### 3. Open the Application

Open your browser and go to: **http://localhost:3000**

That's it! No database setup, no authentication, no complex configuration needed.

## 📁 Project Structure

```
ibm-project/
├── simple-backend/          # Node.js server
│   ├── server.js           # Main server file
│   ├── package.json        # Dependencies
│   └── .env               # Environment variables
└── simple-frontend/        # Static website
    ├── index.html          # Main HTML file
    ├── styles.css          # CSS styling
    └── script.js           # JavaScript functionality
```

## ✨ Features

### 🤖 AI Chat Assistant

- Simple keyword-based responses about sustainability
- Interactive chat interface with suggestion chips
- No external AI API required - uses predefined responses

### 💡 Sustainability Tips

- Browse tips by category (energy, transportation, waste, water, food)
- Get random tips with one click
- Each tip shows potential carbon savings

### ♻️ Recycling Guide

- Find local recycling centers
- Material-specific recycling guidelines
- Contact information for recycling facilities

## 🛠️ Technologies Used

**Backend:**

- Node.js with Express.js
- No database - uses in-memory storage
- CORS enabled for frontend communication

**Frontend:**

- Pure HTML5, CSS3, and JavaScript
- Font Awesome icons
- Responsive design
- No frameworks or libraries

## 🌟 Key Simplifications

✅ **No Authentication** - Direct access to all features
✅ **No Database** - All data stored in memory
✅ **No React** - Plain HTML/CSS/JS
✅ **No Complex Setup** - Just install and run
✅ **No External APIs** - Predefined responses
✅ **Minimal Dependencies** - Only Express and CORS

## 📊 Available Data

### Tips Categories:

- **Energy**: LED bulbs, power saving tips
- **Transportation**: Walking, biking, public transport
- **Waste**: Recycling, reducing consumption
- **Water**: Conservation, leak prevention
- **Food**: Local produce, sustainable eating

### Recycling Centers:

- Green Recycling Center
- City Waste Management
- Community Recycling Hub

### Chat Topics:

- Energy saving advice
- Recycling information
- Transportation options
- Water conservation
- Food sustainability
- Waste reduction

## 🔧 Customization

### Adding New Tips:

Edit the `tips` array in `simple-backend/server.js`:

```javascript
tips.push({
  id: 6,
  title: "Your New Tip",
  content: "Description of the tip...",
  category: "energy", // or transportation, waste, water, food
  carbonSaved: 1.2,
});
```

### Adding Chat Responses:

Edit the `chatResponses` object in `simple-backend/server.js`:

```javascript
chatResponses.newTopic = "Your response about the new topic...";
```

### Adding Recycling Centers:

Edit the `recyclingCenters` array in `simple-backend/server.js`.

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

## 📱 Mobile Friendly

The application is fully responsive and works great on:

- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

To deploy this simple version:

1. **Local Server**: Already set up - just run `npm start`
2. **Heroku**: Push the `simple-backend` folder
3. **Netlify/Vercel**: Deploy the `simple-frontend` folder (update API URL)
4. **Any Web Server**: Serve the frontend files statically

## 💡 Future Enhancements (Optional)

If you want to expand later:

- Add a simple JSON file for data persistence
- Integrate with a real AI API (like OpenAI)
- Add location-based features
- Include habit tracking
- Add more interactive elements

## 🆘 Troubleshooting

**Server won't start?**

- Make sure you're in the `simple-backend` directory
- Run `npm install` first
- Check if port 3000 is available

**Can't access the website?**

- Make sure the server is running
- Go to exactly `http://localhost:3000`
- Check browser console for errors

**Chat not working?**

- Ensure the server is running
- Check browser console for API errors
- Verify the API_BASE URL in `script.js`

---

**🌱 Built for simplicity, designed for sustainability!**
