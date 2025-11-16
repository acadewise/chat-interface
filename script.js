document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const emojiBtn = document.getElementById('emojiBtn');
    const emojiPicker = document.getElementById('emojiPicker');
    const emojiItems = document.querySelectorAll('.emoji-item');
    const typingIndicator = document.getElementById('typingIndicator');
    const attachBtn = document.getElementById('attachBtn');
    const imageBtn = document.getElementById('imageBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    
    let isTyping = false;
    let typingTimeout;
    
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function formatTime() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    }
    
    function createMessage(text, isSent = true) {
        const message = document.createElement('div');
        message.className = isSent ? 'message sent' : 'message received';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const p = document.createElement('p');
        p.textContent = text;
        
        const timestamp = document.createElement('span');
        timestamp.className = 'timestamp';
        timestamp.innerHTML = isSent 
            ? `${formatTime()} <i class="fas fa-check-double"></i>`
            : formatTime();
        
        messageContent.appendChild(p);
        messageContent.appendChild(timestamp);
        
        if (!isSent) {
            const avatar = document.createElement('img');
            avatar.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya';
            avatar.className = 'message-avatar';
            message.appendChild(avatar);
        }
        
        message.appendChild(messageContent);
        
        chatMessages.insertBefore(message, typingIndicator);
        scrollToBottom();
        
        saveMessageToStorage(text, isSent);
        
        setTimeout(() => {
            const checkIcon = timestamp.querySelector('i');
            if (checkIcon) {
                checkIcon.classList.add('read');
            }
        }, 1000);
    }
    
    function saveMessageToStorage(text, isSent) {
        const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
        messages.push({
            text: text,
            isSent: isSent,
            timestamp: Date.now()
        });
        localStorage.setItem('chatMessages', JSON.stringify(messages));
    }
    
    function loadMessagesFromStorage() {
        const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
        messages.forEach(msg => {
            if (msg.timestamp > Date.now() - 86400000) {
                createMessage(msg.text, msg.isSent);
            }
        });
    }
    
    function sendMessage() {
        const text = messageInput.value.trim();
        if (text) {
            createMessage(text, true);
            messageInput.value = '';
            
            typingIndicator.classList.add('show');
            setTimeout(() => {
                typingIndicator.classList.remove('show');
                simulateReply();
            }, 2000);
        }
    }
    
    function simulateReply() {
        const replies = [
            "That's awesome! 🎉",
            "I totally agree! 💯",
            "Interesting point! 🤔",
            "Love it! ❤️",
            "Can you tell me more? 🤓",
            "That sounds great! ✨",
            "I'm excited about this! 🚀",
            "Good idea! 💡"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        createMessage(randomReply, false);
    }
    
    sendBtn.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    messageInput.addEventListener('input', function() {
        if (this.value.length > 0) {
            if (!isTyping) {
                isTyping = true;
            }
            
            clearTimeout(typingTimeout);
            typingTimeout = setTimeout(() => {
                isTyping = false;
            }, 1000);
        }
    });
    
    emojiBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        emojiPicker.classList.toggle('show');
        this.classList.toggle('active');
    });
    
    document.addEventListener('click', function(e) {
        if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
            emojiPicker.classList.remove('show');
            emojiBtn.classList.remove('active');
        }
    });
    
    emojiItems.forEach(item => {
        item.addEventListener('click', function() {
            messageInput.value += this.textContent;
            messageInput.focus();
        });
    });
    
    attachBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        const message = document.createElement('div');
        message.className = 'message sent';
        message.innerHTML = `
            <div class="message-content">
                <p>📎 Document.pdf (2.5 MB)</p>
                <span class="timestamp">${formatTime()} <i class="fas fa-check-double"></i></span>
            </div>
        `;
        chatMessages.insertBefore(message, typingIndicator);
        scrollToBottom();
        
        setTimeout(() => this.classList.remove('active'), 500);
    });
    
    imageBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        const message = document.createElement('div');
        message.className = 'message sent';
        message.innerHTML = `
            <div class="message-content">
                <p>🖼️ Image.jpg</p>
                <span class="timestamp">${formatTime()} <i class="fas fa-check-double"></i></span>
            </div>
        `;
        chatMessages.insertBefore(message, typingIndicator);
        scrollToBottom();
        
        setTimeout(() => this.classList.remove('active'), 500);
    });
    
    voiceBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        const message = document.createElement('div');
        message.className = 'message sent';
        message.innerHTML = `
            <div class="message-content">
                <p>🎤 Voice message (0:15)</p>
                <span class="timestamp">${formatTime()} <i class="fas fa-check-double"></i></span>
            </div>
        `;
        chatMessages.insertBefore(message, typingIndicator);
        scrollToBottom();
        
        setTimeout(() => this.classList.remove('active'), 500);
    });
    
    const reactionBtns = document.querySelectorAll('.reaction-btn');
    reactionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
        });
    });
    
    scrollToBottom();
});
