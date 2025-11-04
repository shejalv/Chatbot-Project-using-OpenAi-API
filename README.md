# AI Assistant

A beautiful AI assistant application with light blue neon UI, powered by OpenAI.

<img width="1919" height="888" alt="Screenshot 2025-11-05 000021" src="https://github.com/user-attachments/assets/014e9299-408a-43e1-a400-69c2f66ad4d5" />


## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Add Your OpenAI API Key

1. Get your API key from: https://platform.openai.com/api-keys
2. Create a `.env` file in the backend folder
3. Add your API key:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3000
```

### 3. Run the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### 4. Open the Application

Open your browser and go to:
```
http://localhost:3000
```

## How to Get OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Click "Create new secret key"
5. Copy the key and paste it in your `.env` file

## Features

- ✨ Beautiful light blue neon UI
- 💬 Real-time chat interface
- 🎨 Smooth animations
- 📱 Responsive design
- 🔒 Secure API communication

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **AI**: OpenAI GPT-3.5-turbo

## Note

Make sure your OpenAI account has credits available for API usage.
