// Altabique Couture - Contact Page JavaScript

class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFAQ();
        this.setupMapPins();
    }

    setupEventListeners() {
        // Contact form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.validateContactForm()) {
                    this.submitContactForm();
                }
            });
        }

        // Start chat button
        const startChatBtn = document.getElementById('startChat');
        if (startChatBtn) {
            startChatBtn.addEventListener('click', () => {
                this.startChat();
            });
        }

        // Store location buttons
        const locationBtns = document.querySelectorAll('.location-btn');
        locationBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showStoreDirections(btn.closest('.location-card'));
            });
        });
    }

    setupFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.closest('.faq-item');
                const isActive = faqItem.classList.contains('active');

                // Close all other FAQ items
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });

                // Toggle current item
                if (!isActive) {
                    faqItem.classList.add('active');
                }
            });
        });
    }

    setupMapPins() {
        const mapPins = document.querySelectorAll('.map-pin');
        mapPins.forEach(pin => {
            pin.addEventListener('click', () => {
                const location = pin.dataset.location;

                // Update active pin
                mapPins.forEach(p => p.classList.remove('active'));
                pin.classList.add('active');

                // Update map view (simulated)
                this.updateMapView(location);
            });
        });
    }

    validateContactForm() {
        let isValid = true;

        // Required fields
        const requiredFields = ['contactName', 'contactEmail', 'contactSubject', 'contactMessage'];

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                this.clearFieldError(field);

                if (!field.value.trim()) {
                    this.showFieldError(field, 'This field is required');
                    isValid = false;
                } else if (fieldId === 'contactEmail' && !this.validateEmail(field.value)) {
                    this.showFieldError(field, 'Please enter a valid email address');
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    submitContactForm() {
        // Get form data
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value || '',
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value,
            newsletter: document.getElementById('newsletterOptIn').checked,
            timestamp: new Date().toISOString()
        };

        // Show loading state
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Show success message
                this.showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');

                // Reset form
                document.getElementById('contactForm').reset();

                // Save to localStorage (for demo purposes)
                this.saveContactMessage(formData);

            }, 2000);
        }
    }

    saveContactMessage(formData) {
        // Get existing messages or initialize array
        const messages = JSON.parse(localStorage.getItem('altabique_contact_messages') || '[]');

        // Add new message
        messages.push(formData);

        // Save back to localStorage
        localStorage.setItem('altabique_contact_messages', JSON.stringify(messages));

        console.log('Contact message saved:', formData);
    }

    startChat() {
        // In a real implementation, this would open a live chat widget
        // For now, show a simulated chat window

        const chatHTML = `
            <div class="chat-window">
                <div class="chat-header">
                    <h3>Customer Support</h3>
                    <button class="close-chat"><i class="fas fa-times"></i></button>
                </div>
                <div class="chat-messages">
                    <div class="message bot">
                        <div class="message-content">
                            Hello! I'm your Altabique assistant. How can I help you today?
                        </div>
                        <div class="message-time">Just now</div>
                    </div>
                </div>
                <div class="chat-input">
                    <input type="text" placeholder="Type your message..." id="chatInput">
                    <button id="sendChatMessage"><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
            <div class="chat-overlay"></div>
        `;

        // Add chat window to body
        document.body.insertAdjacentHTML('beforeend', chatHTML);

        // Add chat styles if not present
        this.addChatStyles();

        // Setup chat event listeners
        this.setupChatWindow();
    }

    addChatStyles() {
        if (!document.querySelector('#chat-styles')) {
            const style = document.createElement('style');
            style.id = 'chat-styles';
            style.textContent = `
                .chat-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    z-index: 9998;
                }
                
                .chat-window {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    width: 350px;
                    height: 500px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    display: flex;
                    flex-direction: column;
                    z-index: 9999;
                    animation: slideInUp 0.3s ease;
                }
                
                .chat-header {
                    padding: 15px;
                    background: var(--color-secondary);
                    color: white;
                    border-radius: 12px 12px 0 0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .chat-header h3 {
                    margin: 0;
                    font-size: 1rem;
                }
                
                .close-chat {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    font-size: 1.25rem;
                }
                
                .chat-messages {
                    flex: 1;
                    padding: 15px;
                    overflow-y: auto;
                    background: #f9f9f9;
                }
                
                .message {
                    margin-bottom: 15px;
                    max-width: 80%;
                }
                
                .message.bot {
                    margin-right: auto;
                }
                
                .message.user {
                    margin-left: auto;
                }
                
                .message-content {
                    padding: 10px 15px;
                    border-radius: 18px;
                    font-size: 0.875rem;
                    line-height: 1.4;
                }
                
                .message.bot .message-content {
                    background: white;
                    border: 1px solid #eee;
                }
                
                .message.user .message-content {
                    background: var(--color-primary);
                    color: white;
                }
                
                .message-time {
                    font-size: 0.75rem;
                    color: #999;
                    margin-top: 5px;
                    text-align: right;
                }
                
                .chat-input {
                    padding: 15px;
                    border-top: 1px solid #eee;
                    display: flex;
                    gap: 10px;
                }
                
                .chat-input input {
                    flex: 1;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 20px;
                    font-size: 0.875rem;
                }
                
                .chat-input button {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: var(--color-primary);
                    color: white;
                    border: none;
                    cursor: pointer;
                }
                
                @keyframes slideInUp {
                    from {
                        transform: translateY(100px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupChatWindow() {
        const closeChatBtn = document.querySelector('.close-chat');
        const sendBtn = document.getElementById('sendChatMessage');
        const chatInput = document.getElementById('chatInput');
        const chatMessages = document.querySelector('.chat-messages');

        // Close chat
        closeChatBtn?.addEventListener('click', () => {
            document.querySelector('.chat-window')?.remove();
            document.querySelector('.chat-overlay')?.remove();
        });

        // Send message
        sendBtn?.addEventListener('click', () => {
            this.sendChatMessage(chatInput, chatMessages);
        });

        // Send on Enter key
        chatInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendChatMessage(chatInput, chatMessages);
            }
        });
    }

    sendChatMessage(chatInput, chatMessages) {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        const userMessageHTML = `
            <div class="message user">
                <div class="message-content">${message}</div>
                <div class="message-time">Just now</div>
            </div>
        `;
        chatMessages.insertAdjacentHTML('beforeend', userMessageHTML);

        // Clear input
        chatInput.value = '';

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate bot response
        setTimeout(() => {
            const responses = [
                "Thank you for your message. Our customer support team will get back to you shortly.",
                "I understand you're asking about that. Let me check our records for you.",
                "For faster assistance, you can also call us at +91 8920806070.",
                "Is there anything specific about our products or services you'd like to know?"
            ];

            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const botMessageHTML = `
                <div class="message bot">
                    <div class="message-content">${randomResponse}</div>
                    <div class="message-time">Just now</div>
                </div>
            `;
            chatMessages.insertAdjacentHTML('beforeend', botMessageHTML);

            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }

    showStoreDirections(locationCard) {
        const storeName = locationCard.querySelector('h3').textContent;
        const address = locationCard.querySelector('.location-address').textContent;

        // In a real implementation, this would open Google Maps
        // For now, show a notification
        this.showNotification(`Opening directions to ${storeName}`, 'info');

        // Simulate opening maps
        setTimeout(() => {
            alert(`In a real implementation, this would open Google Maps with directions to:\n\n${address}`);
        }, 500);
    }

    updateMapView(location) {
        // In a real implementation, this would update the map view
        // For now, just update the placeholder text
        const mapOverlay = document.querySelector('.map-overlay h3');
        if (mapOverlay) {
            const locationNames = {
                'mumbai': 'Mumbai Flagship Store',
                'delhi': 'Delhi Boutique',
                'bangalore': 'Bangalore Studio'
            };
            mapOverlay.textContent = locationNames[location] || 'Store Location';
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentElement.querySelector('.form-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    showFieldError(field, message) {
        field.classList.add('error');

        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        field.parentElement.appendChild(errorElement);
    }

    showNotification(message, type) {
        if (window.AltabiqueApp && window.AltabiqueApp.showNotification) {
            window.AltabiqueApp.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize contact page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.contact-page')) {
        window.ContactPage = new ContactPage();
    }
});