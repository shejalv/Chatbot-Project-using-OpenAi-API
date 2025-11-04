const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesArea = document.getElementById('messagesArea');
const welcomeScreen = document.getElementById('welcomeScreen');

// API endpoint (update with your server URL)
const API_URL = 'http://localhost:3000/api/chat';

// Toggle sidebar
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('hidden');
});

// Send message
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;

    // Hide welcome screen
    if (welcomeScreen) {
        welcomeScreen.style.display = 'none';
    }

    // Add user message to UI
    addMessage(message, 'user');
    messageInput.value = '';
    sendBtn.disabled = true;

    // Show loading animation
    const loadingId = showLoading();

    try {
        // Send to backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        // Remove loading animation
        removeLoading(loadingId);

        // Add AI response to UI
        if (data.response) {
            addMessage(data.response, 'assistant');
        } else if (data.error) {
            addMessage('Error: ' + data.error, 'assistant');
        }
    } catch (error) {
        removeLoading(loadingId);
        addMessage('Error connecting to server. Please make sure the backend is running.', 'assistant');
        console.error('Error:', error);
    }

    sendBtn.disabled = false;
}

// Add message to chat
function addMessage(text, role) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    messagesArea.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Show loading animation
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message assistant';
    loadingDiv.id = 'loading-' + Date.now();
    
    const loadingContent = document.createElement('div');
    loadingContent.className = 'loading';
    loadingContent.innerHTML = `
        <div class="loading-dot"></div>
        <div class="loading-dot"></div>
        <div class="loading-dot"></div>
    `;
    
    loadingDiv.appendChild(loadingContent);
    messagesArea.appendChild(loadingDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;
    
    return loadingDiv.id;
}

// Remove loading animation
function removeLoading(id) {
    const loadingElement = document.getElementById(id);
    if (loadingElement) {
        loadingElement.remove();
    }
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Enable/disable send button based on input
messageInput.addEventListener('input', () => {
    sendBtn.disabled = !messageInput.value.trim();
});