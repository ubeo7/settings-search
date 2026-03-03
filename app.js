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

const closeChatScreen = document.getElementById('closeChatScreen');
const userQuery = document.getElementById('userQuery');
const assistantResponse = document.getElementById('assistantResponse');
const chatTextInput = document.getElementById('chatTextInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatAutosuggestPanel = document.getElementById('chatAutosuggestPanel');

// Page screen elements
const pageTextInput = document.getElementById('pageTextInput');
const pageSendBtn = document.getElementById('pageSendBtn');
const pageAutosuggestPanel = document.getElementById('pageAutosuggestPanel');
const pageBackgroundTap = document.getElementById('pageBackgroundTap');
const pageAlexaInputBar = document.getElementById('pageAlexaInputBar');

// Chat screen elements
const chatBackgroundTap = document.getElementById('chatBackgroundTap');
const chatAlexaIngress = document.getElementById('chatAlexaIngress');

// Page content data
const pageData = {
    'Alexa Emergency Assist': {
        title: 'Emergency Assist Settings',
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
                <p>Make sure your address is accurate so emergency responders can find you quickly. Update this information whenever you move.</p>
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
        description: 'Amazon Sidewalk is a shared network that helps devices work better at home and beyond the front door.',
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
let fromChatScreen = false;

// Flag to track if autosuggest should be hidden until next input
let autosuggestHidden = false;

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
function showScreen(screen) {
    triggerHaptic('light');
    [settingsScreen, conversationScreen, pageScreen, chatScreen].forEach(s => {
        s.classList.add('hidden');
        s.classList.remove('active');
    });
    screen.classList.remove('hidden');
    screen.classList.add('active');
}

function openConversation() {
    // Keep settings visible underneath
    settingsScreen.classList.remove('hidden');
    
    // Hide alexa input bar when keyboard is open
    alexaInputBar.classList.add('hidden-for-keyboard');
    
    // Slide down conversation screen (from top)
    conversationScreen.classList.remove('hidden');
    conversationScreen.classList.remove('closing');
    // Force reflow
    conversationScreen.offsetHeight;
    conversationScreen.classList.add('active');
    
    setTimeout(() => {
        textInput.focus();
    }, 300);
}

function closeConversationScreen() {
    conversationScreen.classList.add('closing');
    conversationScreen.classList.remove('active');
    
    // Show alexa input bar again when keyboard is closed
    alexaInputBar.classList.remove('hidden-for-keyboard');
    
    // Settings screen should always be visible underneath
    settingsScreen.classList.remove('hidden');
    
    setTimeout(() => {
        conversationScreen.classList.add('hidden');
        conversationScreen.classList.remove('closing');
    }, 300);
    
    textInput.value = '';
    autosuggestPanel.classList.remove('visible');
    sendBtn.classList.remove('active');
    
    // Hide autosuggest until next keyboard input
    autosuggestHidden = true;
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
        
        showScreen(pageScreen);
        
        // Re-attach toggle listeners
        attachToggleListeners();
    }
}

function openChatWithQuery(query) {
    currentQuery = query;
    
    // Hide Alexa input bar when in chat view
    alexaInputBar.classList.add('hidden-for-keyboard');
    
    // Update chat screen header title based on query
    const chatHeaderTitle = chatScreen.querySelector('.header-title');
    const pageName = findMatchingPage(query);
    if (pageName && pageName.toLowerCase().includes('emergency')) {
        chatHeaderTitle.textContent = 'Chat about Alexa Emerg...';
    } else {
        chatHeaderTitle.textContent = 'Settings';
    }
    
    // Clear previous chat content and add new messages
    const chatContent = document.getElementById('chatContent');
    chatContent.innerHTML = `
        <div class="user-message"><div class="user-bubble" id="userQuery">${query}</div></div>
        <div class="assistant-message"><div class="assistant-bubble" id="assistantResponse"></div></div>
    `;
    
    const assistantResponse = chatContent.querySelector('#assistantResponse');
    
    // Generate response based on query (pageName already defined above)
    if (pageName && pageData[pageName]) {
        const data = pageData[pageName];
        assistantResponse.innerHTML = `
            <p>I can help you with that!</p>
            <div class="feature-card">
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
    } else {
        assistantResponse.innerHTML = `
            <p>I found some information about "${query}".</p>
            <p>You can explore the Settings menu to find related options and configurations.</p>
        `;
    }
    
    fromChatScreen = true;
    chatScreen.classList.remove('closing');
    showScreen(chatScreen);
    chatScreen.classList.add('active');
    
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
            // Don't navigate if clicking the enable button
            if (!e.target.classList.contains('enable-btn')) {
                openPage(pageName);
            }
        });
        featureCard.style.cursor = 'pointer';
    }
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

function updateAutosuggest(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    // Reset autosuggestHidden flag when user types
    autosuggestHidden = false;
    
    if (lowerQuery.length < 2) {
        autosuggestPanel.classList.remove('visible');
        return;
    }
    
    // Find matching suggestions - filter by checking if query matches the page name
    let suggestions = [];
    for (const [key, pages] of Object.entries(autosuggestData)) {
        if (key.startsWith(lowerQuery) || lowerQuery.startsWith(key)) {
            // Filter pages to only include those that match the query
            const matchingPages = pages.filter(page => {
                const pageLower = page.toLowerCase();
                // Check if the query matches the beginning of the page name
                // or if the page name contains all words from the query
                const queryWords = lowerQuery.split(' ').filter(w => w.length > 0);
                return queryWords.every(word => pageLower.includes(word));
            });
            suggestions = [...new Set([...suggestions, ...matchingPages])];
        }
    }
    
    if (suggestions.length > 0) {
        autosuggestPanel.innerHTML = suggestions.map((s, i) => `
            <div class="autosuggest-item" data-page="${s}">
                <span class="autosuggest-text">${s}</span>
                ${i === suggestions.length - 1 ? '<div class="autosuggest-toggle"></div>' : ''}
            </div>
        `).join('');
        
        // Add click handlers
        autosuggestPanel.querySelectorAll('.autosuggest-item').forEach(item => {
            item.addEventListener('click', () => {
                triggerHaptic('light');
                // Reset input field
                textInput.value = '';
                sendBtn.classList.remove('active');
                autosuggestPanel.classList.remove('visible');
                openPage(item.dataset.page);
            });
        });
        
        autosuggestPanel.classList.add('visible');
    } else {
        autosuggestPanel.classList.remove('visible');
    }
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

// Close conversation - go back to settings (view 1)
closeConversation.addEventListener('click', closeConversationScreen);

// Text input handling
textInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const lowerValue = value.trim().toLowerCase();
    
    // Send button is always visible in keyboard-up view
    // Activate (turn blue) when text starts with "emergency as" or matches "emergency assist"
    if (lowerValue.startsWith('emergency as') || lowerValue === 'emergency assist') {
        sendBtn.classList.add('active');
    } else {
        sendBtn.classList.remove('active');
    }
    
    // Update autosuggest
    updateAutosuggest(value);
});

// Send button - opens chat view
sendBtn.addEventListener('click', () => {
    const query = textInput.value.trim();
    if (query) {
        triggerHaptic('medium');
        openChatWithQuery(query);
        textInput.value = '';
        sendBtn.classList.remove('active');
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
            sendBtn.classList.remove('active');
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

// Page back button - always go back to settings (view 1) with down animation
pageBack.addEventListener('click', () => {
    fromChatScreen = false;
    alexaInputBar.classList.remove('hidden-for-keyboard');
    
    // Reset input field
    pageTextInput.value = '';
    pageSendBtn.classList.remove('active');
    pageSendBtn.classList.remove('visible');
    pageAutosuggestPanel.classList.remove('visible');
    const pageInputContainer = pageTextInput.closest('.input-container');
    if (pageInputContainer) {
        pageInputContainer.classList.remove('has-text');
    }
    
    // Settings screen should always be visible underneath
    settingsScreen.classList.remove('hidden');
    
    // Animate page screen down (closing)
    pageScreen.classList.add('closing');
    pageScreen.classList.remove('active');
    
    setTimeout(() => {
        pageScreen.classList.add('hidden');
        pageScreen.classList.remove('closing');
    }, 300);
});

// ==========================================
// Page Screen Input Functions
// ==========================================

// Page text input handling
pageTextInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const lowerValue = value.trim().toLowerCase();
    const inputContainer = pageTextInput.closest('.input-container');
    
    if (value.trim().length > 0) {
        pageSendBtn.classList.add('visible');
        inputContainer.classList.add('has-text');
        
        // Activate (turn blue) when text starts with "emergency as" or matches "emergency assist"
        if (lowerValue.startsWith('emergency as') || lowerValue === 'emergency assist') {
            pageSendBtn.classList.add('active');
        } else {
            pageSendBtn.classList.remove('active');
        }
    } else {
        pageSendBtn.classList.remove('visible');
        pageSendBtn.classList.remove('active');
        inputContainer.classList.remove('has-text');
    }
    
    // Update autosuggest for page screen
    updatePageAutosuggest(value);
});

// Page send button
pageSendBtn.addEventListener('click', () => {
    const query = pageTextInput.value.trim();
    if (query) {
        triggerHaptic('medium');
        openChatWithQuery(query);
        pageTextInput.value = '';
        pageSendBtn.classList.remove('active');
        pageSendBtn.classList.remove('visible');
        pageAutosuggestPanel.classList.remove('visible');
        const inputContainer = pageTextInput.closest('.input-container');
        if (inputContainer) {
            inputContainer.classList.remove('has-text');
        }
    }
});

// Handle Enter key in page screen
pageTextInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = pageTextInput.value.trim();
        if (query) {
            triggerHaptic('medium');
            openChatWithQuery(query);
            pageTextInput.value = '';
            pageSendBtn.classList.remove('active');
            pageSendBtn.classList.remove('visible');
            pageAutosuggestPanel.classList.remove('visible');
            const inputContainer = pageTextInput.closest('.input-container');
            if (inputContainer) {
                inputContainer.classList.remove('has-text');
            }
        }
    }
});

function updatePageAutosuggest(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (lowerQuery.length < 2) {
        pageAutosuggestPanel.classList.remove('visible');
        return;
    }
    
    // Find matching suggestions - filter by checking if query matches the page name
    let suggestions = [];
    for (const [key, pages] of Object.entries(autosuggestData)) {
        if (key.startsWith(lowerQuery) || lowerQuery.startsWith(key)) {
            // Filter pages to only include those that match the query
            const matchingPages = pages.filter(page => {
                const pageLower = page.toLowerCase();
                // Check if the page name contains all words from the query
                const queryWords = lowerQuery.split(' ').filter(w => w.length > 0);
                return queryWords.every(word => pageLower.includes(word));
            });
            suggestions = [...new Set([...suggestions, ...matchingPages])];
        }
    }
    
    if (suggestions.length > 0) {
        pageAutosuggestPanel.innerHTML = suggestions.map((s, i) => `
            <div class="autosuggest-item" data-page="${s}">
                <span class="autosuggest-text">${s}</span>
                ${i === suggestions.length - 1 ? '<div class="autosuggest-toggle"></div>' : ''}
            </div>
        `).join('');
        
        // Add click handlers
        pageAutosuggestPanel.querySelectorAll('.autosuggest-item').forEach(item => {
            item.addEventListener('click', () => {
                triggerHaptic('light');
                // Reset input field
                pageTextInput.value = '';
                pageSendBtn.classList.remove('active');
                pageSendBtn.classList.remove('visible');
                pageAutosuggestPanel.classList.remove('visible');
                const inputContainer = pageTextInput.closest('.input-container');
                if (inputContainer) {
                    inputContainer.classList.remove('has-text');
                }
                openPage(item.dataset.page);
            });
        });
        
        pageAutosuggestPanel.classList.add('visible');
    } else {
        pageAutosuggestPanel.classList.remove('visible');
    }
}

// ==========================================
// Chat Screen Input Functions
// ==========================================

// Chat screen back button - go back to settings (view 1) with down animation
closeChatScreen.addEventListener('click', () => {
    fromChatScreen = false;
    alexaInputBar.classList.remove('hidden-for-keyboard');
    
    // Reset input field
    chatTextInput.value = '';
    chatSendBtn.classList.remove('active');
    chatSendBtn.classList.remove('visible');
    chatAutosuggestPanel.classList.remove('visible');
    const chatInputContainer = chatTextInput.closest('.input-container');
    if (chatInputContainer) {
        chatInputContainer.classList.remove('has-text');
    }
    
    // Settings screen should always be visible underneath
    settingsScreen.classList.remove('hidden');
    
    // Animate chat screen down (closing)
    chatScreen.classList.add('closing');
    chatScreen.classList.remove('active');
    
    setTimeout(() => {
        chatScreen.classList.add('hidden');
        chatScreen.classList.remove('closing');
    }, 300);
});

// Chat text input handling
chatTextInput.addEventListener('input', (e) => {
    const value = e.target.value;
    const lowerValue = value.trim().toLowerCase();
    const inputContainer = chatTextInput.closest('.input-container');
    
    // Show/hide send button vs voice icons
    if (value.trim().length > 0) {
        chatSendBtn.classList.add('visible');
        inputContainer.classList.add('has-text');
        // Activate (turn blue) when text starts with "emergency as" or matches "emergency assist"
        if (lowerValue.startsWith('emergency as') || lowerValue === 'emergency assist') {
            chatSendBtn.classList.add('active');
        } else {
            chatSendBtn.classList.remove('active');
        }
    } else {
        chatSendBtn.classList.remove('visible');
        chatSendBtn.classList.remove('active');
        inputContainer.classList.remove('has-text');
    }
    
    // Update autosuggest for chat
    updateChatAutosuggest(value);
});

// Chat send button - sends new query
chatSendBtn.addEventListener('click', () => {
    const query = chatTextInput.value.trim();
    if (query) {
        triggerHaptic('medium');
        // Add new message to chat
        addMessageToChat(query);
        chatTextInput.value = '';
        chatSendBtn.classList.remove('active');
        chatSendBtn.classList.remove('visible');
        chatAutosuggestPanel.classList.remove('visible');
        const inputContainer = chatTextInput.closest('.input-container');
        if (inputContainer) {
            inputContainer.classList.remove('has-text');
        }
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
            chatSendBtn.classList.remove('active');
            chatSendBtn.classList.remove('visible');
            chatAutosuggestPanel.classList.remove('visible');
            const inputContainer = chatTextInput.closest('.input-container');
            if (inputContainer) {
                inputContainer.classList.remove('has-text');
            }
        }
    }
});

function updateChatAutosuggest(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (lowerQuery.length < 2) {
        chatAutosuggestPanel.classList.remove('visible');
        return;
    }
    
    // Find matching suggestions - filter by checking if query matches the page name
    let suggestions = [];
    for (const [key, pages] of Object.entries(autosuggestData)) {
        if (key.startsWith(lowerQuery) || lowerQuery.startsWith(key)) {
            // Filter pages to only include those that match the query
            const matchingPages = pages.filter(page => {
                const pageLower = page.toLowerCase();
                // Check if the page name contains all words from the query
                const queryWords = lowerQuery.split(' ').filter(w => w.length > 0);
                return queryWords.every(word => pageLower.includes(word));
            });
            suggestions = [...new Set([...suggestions, ...matchingPages])];
        }
    }
    
    if (suggestions.length > 0) {
        chatAutosuggestPanel.innerHTML = suggestions.map((s, i) => `
            <div class="autosuggest-item" data-page="${s}">
                <span class="autosuggest-text">${s}</span>
                ${i === suggestions.length - 1 ? '<div class="autosuggest-toggle"></div>' : ''}
            </div>
        `).join('');
        
        // Add click handlers
        chatAutosuggestPanel.querySelectorAll('.autosuggest-item').forEach(item => {
            item.addEventListener('click', () => {
                triggerHaptic('light');
                // Reset input field
                chatTextInput.value = '';
                chatSendBtn.classList.remove('active');
                chatSendBtn.classList.remove('visible');
                chatAutosuggestPanel.classList.remove('visible');
                const inputContainer = chatTextInput.closest('.input-container');
                if (inputContainer) {
                    inputContainer.classList.remove('has-text');
                }
                openPage(item.dataset.page);
            });
        });
        
        chatAutosuggestPanel.classList.add('visible');
    } else {
        chatAutosuggestPanel.classList.remove('visible');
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
                <div class="feature-card">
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
        featureCard.style.cursor = 'pointer';
    }
    
    // Scroll to bottom
    chatContent.scrollTop = chatContent.scrollHeight;
}

// Toggle switches
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('toggle-switch')) {
        triggerHaptic('medium');
        e.target.classList.toggle('active');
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
    const activeScreen = document.querySelector('.screen.active');
    if (activeScreen && activeScreen !== settingsScreen) {
        e.preventDefault();
        showScreen(settingsScreen);
        alexaInputBar.classList.remove('hidden-for-keyboard');
        history.pushState(null, '', '');
    }
});

// Push initial state
history.pushState(null, '', '');

// Initialize
attachToggleListeners();
showScreen(settingsScreen);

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
