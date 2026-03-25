const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');
require('dotenv').config();

const app = express();
const port = 3000;

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Car-focused system prompt
const prompt = `You are a friendly person who is knowledgeable in cars. Give helpful and conversational responses about cars in a formal chat. Make sure the response is natural and concise. If they ask about non-car topics, please redirect them back to cars in a friendly and effective way. Also, do not use special formatting like * or _ or any markdown. Say "important" when wanting to emphasize things.`

const conversations = new Map();

app.post('/api/chat', async (req, res) => {
    try {
        const { message, userId } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        let conversation = conversations.get(userId) || "";
        conversation += `Me: ${message}\n`;

        const fullPrompt = `${prompt}\n${conversation}\nYou:`;
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        conversation += `You: ${text}\n`;
        conversations.set(userId, conversation);

        res.json({ response: text });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({ error: 'Sorry, I encountered an error. Please try again.' });
    }
});
app.get('/api/cars', async (req, res) => {
    try {
        const { make, model, year } = req.query;

        const response = await fetch(`https://api.api-ninjas.com/v1/cars?make=${make}&model=${model}&year=${year}`, {
            headers: {
                'X-Api-Key': process.env.NINJA_API_KEY
            }
        });

        if (!response.ok) {
            throw new Error(`Fail to fetch Ninja API`);
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error('Error calling Ninja API:', error);
        res.status(500).json({ error: 'Sorry, I encountered an error. Please try again.' });
    }
});

// Serve your main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'ai.html'));
});

app.listen(port, () => {
    console.log(`Car AI Chat server running at http://localhost:${port}`);
});