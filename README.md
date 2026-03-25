# Smart Car Finder

A web app that helps users find their ideal car through three features: a car comparison tool, an AI chat assistant, and a recommendation quiz.

## Features

- **Car Comparison** – Compare cars side by side using real specs fetched from the API Ninjas car database
- **AI Chat** – Ask car-related questions and get conversational responses powered by Google Gemini AI
- **Car Quiz** – Answer 5 questions about your lifestyle and preferences to get a personalized car recommendation

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **APIs:** Google Gemini AI, API Ninjas

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key
   NINJA_API_KEY=your_ninja_api_key
   ```
4. Start the server:
   ```
   node server.js
   ```
5. Open your browser and go to `http://localhost:3000`

## Pages

- `index.html` – Car comparison page
- `ai.html` – AI chat page
- `quiz.html` – Car recommendation quiz
