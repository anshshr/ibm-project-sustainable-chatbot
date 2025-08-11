// API Base URL
const API_BASE = 'http://localhost:3000/api';

// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');
const tipsGrid = document.getElementById('tipsGrid');
const recyclingCenters = document.getElementById('recyclingCenters');
const randomTipBtn = document.getElementById('randomTipBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    loadTips();
    loadRecyclingCenters();
});

// Event Listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            switchTab(this.dataset.tab);
        });
    });

    // Chat functionality
    sendButton.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });

    // Random tip button
    randomTipBtn.addEventListener('click', getRandomTip);
}

// Tab Switching
function switchTab(tabName) {
    // Update active tab link
    document.querySelectorAll('.tab-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
}

// Chat Functionality
function handleSendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessageToChat(message, 'user');
    chatInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Send message to backend
    sendMessageToBot(message);
}

function sendMessage(message) {
    chatInput.value = message;
    handleSendMessage();
}

function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (sender === 'bot') {
        contentDiv.innerHTML = `<i class="fas fa-leaf"></i><span>${message}</span>`;
    } else {
        contentDiv.innerHTML = `<span>${message}</span>`;
    }

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-content">
            <i class="fas fa-leaf"></i>
            <span>EcoBot is typing...</span>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

async function sendMessageToBot(message) {
    try {
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        // Remove typing indicator
        removeTypingIndicator();

        // Add bot response
        addMessageToChat(data.response, 'bot');

        // Update suggestion chips with new suggestions
        if (data.suggestions) {
            updateSuggestionChips(data.suggestions);
        }

    } catch (error) {
        console.error('Error sending message:', error);
        removeTypingIndicator();
        addMessageToChat('Sorry, I encountered an error connecting to my knowledge base. Please try again in a moment! 🌱', 'bot');
    }
}

// Update suggestion chips with new suggestions
function updateSuggestionChips(suggestions) {
    const chipsContainer = document.getElementById('suggestionChips');

    // Clear existing chips except the first 4 default ones
    const defaultChips = chipsContainer.querySelectorAll('.chip');
    const customChips = Array.from(defaultChips).slice(4); // Remove any extra chips
    customChips.forEach(chip => chip.remove());

    // Add new suggestion chips
    suggestions.forEach(suggestion => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = suggestion;
        chip.onclick = () => sendMessage(suggestion);
        chipsContainer.appendChild(chip);
    });
}// Tips Functionality
async function loadTips(category = 'all') {
    try {
        showLoading(tipsGrid);

        const url = category === 'all' ? `${API_BASE}/tips` : `${API_BASE}/tips?category=${category}`;
        const response = await fetch(url);
        const data = await response.json();

        displayTips(data.tips);
    } catch (error) {
        console.error('Error loading tips:', error);
        tipsGrid.innerHTML = '<div class="loading">Error loading tips. Please try again.</div>';
    }
}

function displayTips(tips) {
    tipsGrid.innerHTML = '';

    if (tips.length === 0) {
        tipsGrid.innerHTML = '<div class="loading">No tips found for this category.</div>';
        return;
    }

    tips.forEach(tip => {
        const tipCard = document.createElement('div');
        tipCard.className = 'tip-card';
        tipCard.innerHTML = `
            <h3>${tip.title}</h3>
            <p>${tip.content}</p>
            <div class="tip-meta">
                <span class="category-tag">${tip.category}</span>
                <span class="carbon-saved">Saves: ${tip.carbonSaved} kg CO₂</span>
            </div>
        `;
        tipsGrid.appendChild(tipCard);
    });
}

function filterTips(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Load filtered tips
    loadTips(category);
}

async function getRandomTip() {
    try {
        const response = await fetch(`${API_BASE}/tips/random`);
        const data = await response.json();

        // Highlight the random tip
        displayTips([data.tip]);

        // Add animation effect
        const tipCard = tipsGrid.querySelector('.tip-card');
        if (tipCard) {
            tipCard.style.transform = 'scale(1.05)';
            tipCard.style.boxShadow = '0 8px 25px rgba(76, 175, 80, 0.3)';
            setTimeout(() => {
                tipCard.style.transform = 'scale(1)';
                tipCard.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            }, 300);
        }

    } catch (error) {
        console.error('Error getting random tip:', error);
    }
}

// Recycling Functionality
async function loadRecyclingCenters() {
    try {
        showLoading(recyclingCenters);

        const response = await fetch(`${API_BASE}/recycling/centers`);
        const data = await response.json();

        displayRecyclingCenters(data.centers);
    } catch (error) {
        console.error('Error loading recycling centers:', error);
        recyclingCenters.innerHTML = '<div class="loading">Error loading recycling centers. Please try again.</div>';
    }
}

function displayRecyclingCenters(centers) {
    recyclingCenters.innerHTML = '';

    centers.forEach(center => {
        const centerCard = document.createElement('div');
        centerCard.className = 'center-card';
        centerCard.innerHTML = `
            <h3>${center.name}</h3>
            <div class="center-address">
                <i class="fas fa-map-marker-alt"></i> ${center.address}
            </div>
            <div class="center-phone">
                <i class="fas fa-phone"></i> ${center.phone}
            </div>
            <div class="materials">
                <strong>Accepts:</strong>
                ${center.materials.map(material =>
            `<span class="material-tag">${material}</span>`
        ).join('')}
            </div>
        `;
        recyclingCenters.appendChild(centerCard);
    });
}

// Utility Functions
function showLoading(container) {
    container.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            Loading...
        </div>
    `;
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function () {
    // Add hover effects to cards
    document.addEventListener('mouseover', function (e) {
        if (e.target.closest('.tip-card, .center-card, .guideline-item')) {
            e.target.closest('.tip-card, .center-card, .guideline-item').style.transform = 'translateY(-3px)';
        }
    });

    document.addEventListener('mouseout', function (e) {
        if (e.target.closest('.tip-card, .center-card, .guideline-item')) {
            e.target.closest('.tip-card, .center-card, .guideline-item').style.transform = 'translateY(0)';
        }
    });

    // Add welcome message animation
    setTimeout(() => {
        const welcomeMessage = chatMessages.querySelector('.bot-message');
        if (welcomeMessage) {
            welcomeMessage.style.animation = 'fadeIn 0.5s ease-in';
        }
    }, 500);
});
