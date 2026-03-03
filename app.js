// Mobile App JavaScript - Native App Feel

// DOM Elements
const settingsScreen = document.getElementById('settingsScreen');
const conversationScreen = document.getElementById('conversationScreen');
const pageScreen = document.getElementById('pageScreen');
const chatScreen = document.getElementById('chatScreen');

const alexaInputBar = document.getElementById('alexaInputBar');
const closeConversation = document.getElementById('closeConversation');
const textInput = document.getElementById('textInput');
const sendBtn = document.getElementById('sendBtn');
const autosuggestPanel = document.getElementById('autosuggestPanel');
const suggestionChips = document.getElementById('suggestionChips');

const pageBack = document.getElementById('pageBack');
const pageTitle = document.getElementById('pageTitle');
const pageHeading = document.getElementById('pageHeading');
const pageDescription = document.getElementById('pageDescription');
const pageAlexaInputBar = document.getElementById('pageAlexaInputBar');
const pageTextInput = document.getElementById('pageTextInput');

const closeChatScreen = document.getElementById('closeChatScreen');
const chatTextInput = document.getElementById('chatTextInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatAutosuggestPanel = document.getElementById('chatAutosuggestPanel');
const chatAlexaInputBar = document.getElementById('chatAlexaInputBar');

// Page content data
const pageData = {
    'Alexa Emergency Assist': {
        title: 'Emergency Assist',
        heading: 'Alexa Emergency Assist',
        description: 'Get help in an emergency by asking Alexa to call for help or contact your emergency contacts.',
        content: `
            <div class="page-section">
                <h4>How it works</h4>
                <p>Say "Alexa, call for help" to reach emergency services or your designated emergency contacts. Alexa can also detect certain sounds like smoke alarms and alert you.</p>
            </div>
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Emergency Assist</span>
                    <div class="toggle-switch active"></div>
                </div>
            </div>
        `
    },
    'Emergency Helpline Address': {
        title: 'Helpline Address',
        heading: 'Emergency Helpline Address',
        description: 'Configure the address that emergency services will receive when you call for help.',
        content: `
            <div class="page-section">
                <h4>Your Address</h4>
                <p>123 Main Street, Apt 4B<br>San Francisco, CA 94102<br>United States</p>
            </div>
            <div class="page-section">
                <h4>Important</h4>
                <p>Make sure your address is accurate so emergency responders can find you quickly.</p>
            </div>
        `
    },
    'Emergency Button': {
        title: 'Emergency Button',
        heading: 'Emergency Button',
        description: 'Enable a quick-access emergency button on your Echo devices.',
        content: `
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Emergency Button</span>
                    <div class="toggle-switch"></div>
                </div>
                <div class="page-toggle-row">
                    <span>Require Confirmation</span>
                    <div class="toggle-switch active"></div>
                </div>
            </div>
        `
    },
    'What is Sidewalk': {
        title: 'Amazon Sidewalk',
        heading: 'What is Amazon Sidewalk?',
        description: 'Amazon Sidewalk is a shared network that helps devices work better at home and beyond.',
        content: `
            <div class="page-section">
                <h4>How it works</h4>
                <p>Sidewalk creates a low-bandwidth network using Bluetooth and 900 MHz spectrum to extend the working range of devices like Echo, Ring, and Tile trackers.</p>
            </div>
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Sidewalk</span>
                    <div class="toggle-switch active"></div>
                </div>
            </div>
        `
    },
    'How do I set up Voice Purchasing': {
        title: 'Voice Purchasing',
        heading: 'Voice Purchasing Setup',
        description: 'Learn how to set up and manage voice purchasing with Alexa.',
        content: `
            <div class="page-section">
                <h4>Getting Started</h4>
                <p>Voice purchasing lets you order products from Amazon using just your voice. Say "Alexa, order [product name]" to get started.</p>
            </div>
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Voice Purchasing</span>
                    <div class="toggle-switch active"></div>
                </div>
                <div class="page-toggle-row">
                    <span>Require Voice Code</span>
                    <div class="toggle-switch"></div>
                </div>
            </div>
        `
    },
    'What is Follow-Up Mode': {
        title: 'Follow-Up Mode',
        heading: 'What is Follow-Up Mode?',
        description: 'Follow-Up Mode lets you speak to Alexa without saying the wake word again.',
        content: `
            <div class="page-section">
                <h4>How it works</h4>
                <p>After Alexa responds to your request, she'll continue listening for a few seconds so you can ask another question without saying "Alexa" again.</p>
            </div>
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Follow-Up Mode</span>
                    <div class="toggle-switch"></div>
                </div>
            </div>
        `
    },
    'Emergency Assist': {
        title: 'Emergency Assist',
        heading: 'Alexa Emergency Assist',
        description: 'Get help in an emergency by asking Alexa to call for help or contact your emergency contacts.',
        content: `
            <div class="page-section">
                <h4>How it works</h4>
                <p>Say "Alexa, call for help" to reach emergency services or your designated emergency contacts.</p>
            </div>
            <div class="page-section">
                <h4>Settings</h4>
                <div class="page-toggle-row">
                    <span>Enable Emergency Assist</span>
                    <div class="toggle-switch active"></div>
                </div>
                <div class="page-toggle-row">
                    <span>Sound Detection</span>
                    <div class="toggle-switch"></div>
                </div>
            </div>
        `
    }
};

// Autosuggest data based on query
const autosuggestData = {
    'emer': ['Alexa Emergency Assist', 'Emergency Helpline Address', 'Emergency Button'],
    'emergency': ['Alexa Emergency Assist', 'Emergency Helpline Address', 'Emergency Button'],
    'help': ['Alexa Emergency Assist', 'Emergency Helpline Address'],
    'side': ['What is Sidewalk'],
    'sidewalk': ['What is Sidewalk'],
    'voice': ['How do I set up Voice Purchasing'],
    'purchase': ['How do I set up Voice Purchasing'],
    'follow': ['What is Follow-Up Mode'],
    'mode': ['What is Follow-Up Mode']
};

// Current state
let currentQuery = '';
let activeScreen = 'settings';

// Haptic feedback (if available)
function triggerHaptic(style = 'light') {
    if ('vibrate' in navigator) {
        const patterns = {
            light: [10],
            medium: [20],
            heavy: [30]
        };
        navigator.vibrate(patterns[style] || patterns.light);
    }
}

// Navigation functions
function showScreen(screenName) {
    triggerHaptic('light');
    
    // Remove active from all screens
    [settingsScreen, conversationScreen, pageScreen, chatScreen].forEach(s => {
        s.classList.remove('active');
    });
    
    // Show the target screen
    switch(screenName) {
        case 'settings':
            settingsScreen.classList.add('active');
            alexaInputBar.classList.remove('hidden');
            break;
        case 'conversation':
            conversationScreen.classList.add('active');
            alexaInputBar.classList.add('hidden');
            setTimeout(() => textInput.focus(), 350);
            break;
        case 'page':
            pageScreen.classList.add('active');
            pageAlexaInputBar.classList.remove('hidden');
            break;
        case 'chat':
            chatScreen.classList.add('active');
            chatAlexaInputBar.classList.remove('hidden');
            break;
    }
    
    activeScreen = screenName;
}

function openConversation() {
    showScreen('conversation');
}

function closeConversationScreen() {
    showScreen('settings');
    textInput.value = '';
    autosuggestPanel.classList.remove('visible');
    sendBtn.classList.remove('active', 'visible');
    textInput.closest('.input-container').classList.remove('has-text');
}

function openPage(pageName) {
    const data = pageData[pageName];
    if (data) {
        pageTitle.textContent = data.title;
        pageHeading.textContent = data.heading;
        pageDescription.textContent = data.description;
        
        // Update page content
        const pageContent = document.getElementById('pageContent');
        pageContent.innerHTML = `
            <div class="page-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
            </div>
            <h2 class="page-heading">${data.heading}</h2>
            <p class="page-description">${data.description}</p>
            ${data.content}
        `;
        
        showScreen('page');
        
        // Re-attach toggle listeners
        attachToggleListeners();
    }
}

function openChatWithQuery(query) {
    currentQuery = query;
    
    // Clear previous chat content and add new messages
    const chatContent = document.getElementById('chatContent');
    chatContent.innerHTML = `
        <div class="user-message"><div class="user-bubble">${query}</div></div>
        <div class="assistant-message"><div class="assistant-bubble" id="assistantResponse"></div></div>
    `;
    
    const assistantResponse = chatContent.querySelector('#assistantResponse');
    
    // Generate response based on query
    const pageName = findMatchingPage(query);
    if (pageName && pageData[pageName]) {
        const data = pageData[pageName];
        assistantResponse.innerHTML = `
            <p>I can help you with that!</p>
            <div class="feature-card" data-page="${pageName}">
                <div class="feature-card-header">
                    <div class="feature-card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <div class="feature-card-title">${data.heading}</div>
                </div>
                <div class="feature-card-description">${data.description}</div>
                <button class="enable-btn" data-page="${pageName}">Enable ${data.title}</button>
            </div>
        `;
        
        // Add click handler for enable button
        const enableBtn = assistantResponse.querySelector('.enable-btn');
        if (enableBtn) {
            enableBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                triggerHaptic('medium');
                if (enableBtn.classList.contains('enabled')) {
                    enableBtn.classList.remove('enabled');
                    enableBtn.textContent = `Enable ${pageData[enableBtn.dataset.page].title}`;
                } else {
                    enableBtn.classList.add('enabled');
                    enableBtn.textContent = 'Enabled ✓';
                }
            });
        }
        
        // Add click handler for feature card (navigate to page)
        const featureCard = assistantResponse.querySelector('.feature-card');
        if (featureCard) {
            featureCard.addEventListener('click', (e) => {
                if (!e.target.classList.contains('enable-btn')) {
                    openPage(pageName);
                }
            });
        }
    } else {
        assistantResponse.innerHTML = `
            <p>I found some information about "${query}".</p>
            <p>You can explore the Settings menu to find related options and configurations.</p>
        `;
    }
    
    showScreen('chat');
}

function findMatchingPage(query) {
    const lowerQuery = query.toLowerCase();
    for (const [key, pages] of Object.entries(autosuggestData)) {
        if (lowerQuery.includes(key)) {
            return pages[0];
        }
    }
    // Check page data keys
    for (const pageName of Object.keys(pageData)) {
        if (lowerQuery.includes(pageName.toLowerCase().split(' ')[0])) {
            return pageName;
        }
    }
    return null;
}

function updateAutosuggest(query, panel) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (lowerQuery.length < 2) {
        panel.classList.remove('visible');
        return;
    }
    
    // Find matching suggestions
    let suggestions = [];
    for (const [key, pages] of Object.entries(autosuggestData)) {
        if (key.startsWith(lowerQuery) || lowerQuery.startsWith(key)) {
            suggestions = [...new Set([...suggestions, ...pages])];
        }
    }
    
    if (suggestions.length > 0) {
        panel.innerHTML = suggestions.map((s, i) => `
            <div class="autosuggest-item" data-page="${s}">
                <span class="autosuggest-text">${s}</span>
                ${i === suggestions.length - 1 ? '<div class="autosuggest-toggle"></div>' : ''}
            </div>
        `).join('');
        
        // Add click handlers
        panel.querySelectorAll('.autosuggest-item').forEach(item => {
            item.addEventListener('click', () => {
                triggerHaptic('light');
                openPage(item.dataset.page);
                panel.classList.remove('visible');
            });
        });
        
        panel.classList.add('visible');
    } else {
        panel.classList.remove('visible');
    }
}

function addMessageToChat(query) {
    const chatContent = document.getElementById('chatContent');
    
    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.className = 'user-message';
    userMessageDiv.innerHTML = `<div class="user-bubble">${query}</div>`;
    chatContent.appendChild(userMessageDiv);
    
    // Generate and add assistant response
    const pageName = findMatchingPage(query);
    const assistantMessageDiv = document.createElement('div');
    assistantMessageDiv.className = 'assistant-message';
    
    if (pageName && pageData[pageName]) {
        const data = pageData[pageName];
        assistantMessageDiv.innerHTML = `
            <div class="assistant-bubble">
                <p>I can help you with that!</p>
                <div class="feature-card" data-page="${pageName}">
                    <div class="feature-card-header">
                        <div class="feature-card-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                        </div>
                        <div class="feature-card-title">${data.heading}</div>
                    </div>
                    <div class="feature-card-description">${data.description}</div>
                    <button class="enable-btn" data-page="${pageName}">Enable ${data.title}</button>
                </div>
            </div>
        `;
    } else {
        assistantMessageDiv.innerHTML = `
            <div class="assistant-bubble">
                <p>I found some information about "${query}".</p>
                <p>You can explore the Settings menu to find related options and configurations.</p>
            </div>
        `;
    }
    
    chatContent.appendChild(assistantMessageDiv);
    
    // Add click handler for enable button
    const enableBtn = assistantMessageDiv.querySelector('.enable-btn');
    if (enableBtn) {
        enableBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic('medium');
            if (enableBtn.classList.contains('enabled')) {
                enableBtn.classList.remove('enabled');
                enableBtn.textContent = `Enable ${pageData[enableBtn.dataset.page].title}`;
            } else {
                enableBtn.classList.add('enabled');
                enableBtn.textContent = 'Enabled ✓';
            }
        });
    }
    
    // Add click handler for feature card
    const featureCard = assistantMessageDiv.querySelector('.feature-card');
    if (featureCard && pageName) {
        featureCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('enable-btn')) {
                openPage(pageName);
            }
        });
    }
    
    // Scroll to bottom
    chatContent.scrollTop = chatContent.scrollHeight;
}

function attachToggleListeners() {
    document.querySelectorAll('.toggle-switch').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic('medium');
            toggle.classList.toggle('active');
        });
    });
}

// Event Listeners

// Open conversation from Alexa input bar
alexaInputBar.addEventListener('click', openConversation);
if (pageAlexaInputBar) {
    pageAlexaInputBar.addEventListener('click', openConversation);
}

// Close conversation
closeConversation.addEventListener('click', closeConversationScreen);

// Text input handling
textInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const inputContainer = textInput.closest('.input-container');
    
    if (value.trim().length > 0) {
        sendBtn.classList.add('visible');
        inputContainer.classList.add('has-text');
        
        if (value.trim().toLowerCase() === 'emergency assist') {
            sendBtn.classList.add('active');
        } else {
            sendBtn.classList.remove('active');
        }
    } else {
        sendBtn.classList.remove('visible', 'active');
        inputContainer.classList.remove('has-text');
    }
    
    updateAutosuggest(value, autosuggestPanel);
});

// Send button
sendBtn.addEventListener('click', () => {
    const query = textInput.value.trim();
    if (query) {
        triggerHaptic('medium');
        openChatWithQuery(query);
        textInput.value = '';
        sendBtn.classList.remove('active', 'visible');
        textInput.closest('.input-container').classList.remove('has-text');
        autosuggestPanel.classList.remove('visible');
    }
});

// Handle Enter key
textInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = textInput.value.trim();
        if (query) {
            triggerHaptic('medium');
            openChatWithQuery(query);
            textInput.value = '';
            sendBtn.classList.remove('active', 'visible');
            textInput.closest('.input-container').classList.remove('has-text');
            autosuggestPanel.classList.remove('visible');
        }
    }
});

// Suggestion chips
suggestionChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.suggestion-chip');
    if (chip) {
        triggerHaptic('light');
        const query = chip.dataset.query;
        openChatWithQuery(query);
    }
});

// Page back button
pageBack.addEventListener('click', () => {
    showScreen('settings');
});

// Chat screen back button
closeChatScreen.addEventListener('click', () => {
    showScreen('settings');
    chatTextInput.value = '';
    chatSendBtn.classList.remove('visible', 'active');
    chatTextInput.closest('.input-container').classList.remove('has-text');
    chatAutosuggestPanel.classList.remove('visible');
});

// Chat text input handling
chatTextInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const inputContainer = chatTextInput.closest('.input-container');
    
    if (value.trim().length > 0) {
        chatSendBtn.classList.add('visible');
        inputContainer.classList.add('has-text');
        
        if (value.trim().toLowerCase() === 'emergency assist') {
            chatSendBtn.classList.add('active');
        } else {
            chatSendBtn.classList.remove('active');
        }
    } else {
        chatSendBtn.classList.remove('visible', 'active');
        inputContainer.classList.remove('has-text');
    }
    
    updateAutosuggest(value, chatAutosuggestPanel);
});

// Chat send button
chatSendBtn.addEventListener('click', () => {
    const query = chatTextInput.value.trim();
    if (query) {
        triggerHaptic('medium');
        addMessageToChat(query);
        chatTextInput.value = '';
        chatSendBtn.classList.remove('visible', 'active');
        chatTextInput.closest('.input-container').classList.remove('has-text');
        chatAutosuggestPanel.classList.remove('visible');
    }
});

// Handle Enter key in chat
chatTextInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = chatTextInput.value.trim();
        if (query) {
            triggerHaptic('medium');
            addMessageToChat(query);
            chatTextInput.value = '';
            chatSendBtn.classList.remove('visible', 'active');
            chatTextInput.closest('.input-container').classList.remove('has-text');
            chatAutosuggestPanel.classList.remove('visible');
        }
    }
});

// Chat Alexa input bar click (to focus input)
chatAlexaInputBar.addEventListener('click', (e) => {
    if (!e.target.closest('.send-btn')) {
        chatTextInput.focus();
    }
});

// Prevent pull-to-refresh on mobile
document.body.addEventListener('touchmove', (e) => {
    if (e.target.closest('.settings-content, .conversation-content, .page-content, .chat-content')) {
        // Allow scrolling in content areas
        return;
    }
    e.preventDefault();
}, { passive: false });

// Handle back gesture (for Android)
window.addEventListener('popstate', (e) => {
    if (activeScreen !== 'settings') {
        e.preventDefault();
        showScreen('settings');
        history.pushState(null, '', '');
    }
});

// Push initial state
history.pushState(null, '', '');

// Initialize
attachToggleListeners();
showScreen('settings');

// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}