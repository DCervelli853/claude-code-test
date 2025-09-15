class MatrixChatBot {
    constructor() {
        // Production webhook URL (Vercel serverless function)
        this.webhookUrl = this.getWebhookUrl();
        this.chatMessages = document.getElementById('chat-messages');
        this.chatInput = document.getElementById('chat-input');
        this.terminalContainer = document.getElementById('terminal-container');
        this.bootScreen = document.getElementById('boot-screen');

        this.isWaitingForResponse = false;
        this.messageQueue = [];

        this.initializeApp();
        this.setupEventListeners();
        this.testConnection();
    }

    initializeApp() {
        this.simulateBootSequence();
    }

    simulateBootSequence() {
        const bootTexts = document.querySelectorAll('.typing-text');

        bootTexts.forEach((text, index) => {
            const delay = text.dataset.delay ? parseInt(text.dataset.delay) : index * 1500;

            setTimeout(() => {
                text.style.animationDelay = '0s';
                text.style.opacity = '1';

                if (index === bootTexts.length - 1) {
                    setTimeout(() => {
                        this.bootScreen.classList.add('fade-out');
                        setTimeout(() => {
                            this.bootScreen.style.display = 'none';
                            this.terminalContainer.classList.remove('hidden');
                            this.chatInput.focus();
                        }, 500);
                    }, 1000);
                }
            }, delay);
        });
    }

    setupEventListeners() {
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isWaitingForResponse) {
                this.sendMessage();
            }
        });

        this.chatInput.addEventListener('input', () => {
            const cursor = document.querySelector('.cursor-blink');
            cursor.style.display = this.chatInput.value ? 'none' : 'inline';
        });
    }

    getCurrentTimestamp() {
        const now = new Date();
        return now.toTimeString().slice(0, 8);
    }

    addMessage(type, message, isTyping = false) {
        const messageElement = document.createElement('div');
        messageElement.className = `${type}-message`;

        const timestamp = this.getCurrentTimestamp();
        const prompt = type === 'user' ? '>' : 'SYSTEM:';

        messageElement.innerHTML = `
            <span class="timestamp">[${timestamp}]</span>
            <span class="prompt">${prompt}</span>
            <span class="message${isTyping ? ' typing' : ''}">${message}</span>
        `;

        this.chatMessages.appendChild(messageElement);
        this.scrollToBottom();

        return messageElement;
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    async typewriterEffect(element, text, speed = 50) {
        const messageSpan = element.querySelector('.message');
        messageSpan.textContent = '';
        messageSpan.classList.add('typing');

        for (let i = 0; i < text.length; i++) {
            messageSpan.textContent += text[i];
            await this.sleep(speed);
        }

        messageSpan.classList.remove('typing');
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        this.addMessage('user', message);
        this.chatInput.value = '';
        this.isWaitingForResponse = true;

        const loadingElement = this.addMessage('bot', 'Processing...');
        const loadingSpan = loadingElement.querySelector('.message');
        loadingSpan.classList.add('loading');

        try {
            const response = await this.sendToN8N(message);
            this.chatMessages.removeChild(loadingElement);

            const botMessageElement = this.addMessage('bot', '');
            await this.typewriterEffect(botMessageElement, response, 30);

        } catch (error) {
            console.error('Error sending message:', error);
            this.chatMessages.removeChild(loadingElement);

            const errorMessage = error.message === 'Network error'
                ? 'Connection to neural network failed. Please check your n8n webhook configuration.'
                : 'System error occurred. Please try again.';

            const errorElement = this.addMessage('bot', errorMessage);
            errorElement.querySelector('.message').classList.add('error-message');
        }

        this.isWaitingForResponse = false;
        this.chatInput.focus();
    }

    getWebhookUrl() {
        // Check if we're in development (localhost) or production
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            // Development: use local proxy server
            return 'http://localhost:8080/webhook';
        } else {
            // Production: use Vercel serverless function
            return '/api/webhook';
        }
    }

    async sendToN8N(message) {
        try {
            console.log(`Sending message to: ${this.webhookUrl}`);
            console.log('Message:', message);

            // Send GET request with message parameter
            const getUrl = `${this.webhookUrl}?message=${encodeURIComponent(message)}`;

            const response = await fetch(getUrl, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('API response:', data);

            // Extract response from various possible formats
            return data.response || data.message || data.text || 'No response received from the system.';

        } catch (error) {
            console.error('Error sending to chatbot:', error);

            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('Network error - Unable to connect to chatbot service');
            }
            throw error;
        }
    }

    getDemoResponse(message) {
        const demoResponses = [
            "Greetings, user. I am the Matrix Assistant. How may I help you today?",
            "Processing your request through the neural network...",
            "The Matrix has you... but I'm here to assist. What do you need?",
            "Your query has been received and processed. Please specify your requirements.",
            "Welcome to the real world. What would you like to know?",
            "I see you're interested in learning more. Please elaborate on your question.",
            "The system is functioning optimally. How can I be of service?",
            "Your message has been decoded successfully. Awaiting further instructions."
        ];

        return new Promise(resolve => {
            setTimeout(() => {
                const randomResponse = demoResponses[Math.floor(Math.random() * demoResponses.length)];
                resolve(randomResponse);
            }, 1000 + Math.random() * 2000);
        });
    }

    getSessionId() {
        let sessionId = localStorage.getItem('matrix-chat-session');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('matrix-chat-session', sessionId);
        }
        return sessionId;
    }

    async testConnection() {
        try {
            console.log('Testing webhook connection...');
            const testResponse = await fetch(`${this.webhookUrl}?message=connection_test`, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });

            if (testResponse.ok) {
                const isLocal = window.location.hostname === 'localhost';
                const connectionType = isLocal ? 'local development server' : 'secure API endpoint';
                console.log(`✅ ${connectionType} connection successful`);
                this.addSystemMessage(`Connection established via ${connectionType}`);
            } else {
                throw new Error('Connection test failed');
            }
        } catch (error) {
            console.log('⚠️ Connection test failed:', error.message);
            this.addSystemMessage('Connection test failed - chatbot may not respond');
        }
    }

    addSystemMessage(message) {
        const timestamp = this.getCurrentTimestamp();
        const messageElement = document.createElement('div');
        messageElement.className = 'system-message';
        messageElement.innerHTML = `
            <span class="timestamp">[${timestamp}]</span>
            <span class="prompt">SYSTEM:</span>
            <span class="message">${message}</span>
        `;
        this.chatMessages.appendChild(messageElement);
        this.scrollToBottom();
    }

    getConfigInfo() {
        const isLocal = window.location.hostname === 'localhost';
        return {
            environment: isLocal ? 'Development' : 'Production',
            webhookUrl: this.webhookUrl,
            hostname: window.location.hostname
        };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const chatBot = new MatrixChatBot();

    window.getConfigInfo = () => {
        return chatBot.getConfigInfo();
    };

    window.matrixChatBot = chatBot;
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'F12') {
        e.preventDefault();
        const config = window.getConfigInfo();
        console.log(`
 ███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗
 ████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝
 ██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝
 ██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗
 ██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗
 ╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝

Matrix Terminal v3.0 - n8n ChatBot Interface

Current Configuration:
- Environment: ${config?.environment || 'Unknown'}
- Webhook URL: ${config?.webhookUrl || 'Not configured'}
- Hostname: ${config?.hostname || 'Unknown'}

Available Commands:
- getConfigInfo() - Show current configuration

${config?.environment === 'Development' ? `
Local Development:
1. Start proxy server: python3 proxy_server.py
2. Server will run on: http://localhost:8080
` : `
Production Deployment:
- Webhook URL is securely proxied through Vercel serverless function
- No sensitive URLs exposed in client code
`}
        `);
    }
});