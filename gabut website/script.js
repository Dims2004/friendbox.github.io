// FriendBox - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const mediaButtons = document.querySelectorAll('.media-btn');
    const formTypes = document.querySelectorAll('.form-type');
    const sendButton = document.getElementById('send-btn');
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    // Initialize data storage
    initializeStorage();
    
    // Media type selector functionality
    mediaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            
            // Update active button
            mediaButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            formTypes.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${type}-form`) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    // Send message functionality
    sendButton.addEventListener('click', function() {
        const activeMediaBtn = document.querySelector('.media-btn.active');
        const type = activeMediaBtn.getAttribute('data-type');
        
        let messageData = {
            id: Date.now(),
            type: type,
            timestamp: new Date().toISOString(),
            password: document.getElementById('password').value || null
        };
        
        // Validate and collect data based on type
        if (type === 'text') {
            const senderName = document.getElementById('sender-name').value.trim();
            const messageText = document.getElementById('message-text').value.trim();
            
            if (!messageText) {
                showNotification('Silakan tulis pesan rahasia terlebih dahulu!', 'error');
                return;
            }
            
            messageData.sender = senderName || 'Anonim';
            messageData.content = messageText;
            
        } else if (type === 'image') {
            const imageUrl = document.getElementById('image-url').value.trim();
            const imageCaption = document.getElementById('image-caption').value.trim();
            
            if (!imageUrl) {
                showNotification('Silakan masukkan URL gambar!', 'error');
                return;
            }
            
            if (!isValidURL(imageUrl)) {
                showNotification('URL gambar tidak valid!', 'error');
                return;
            }
            
            messageData.url = imageUrl;
            messageData.caption = imageCaption || null;
            messageData.sender = 'Pengirim Gambar';
            
        } else if (type === 'video') {
            const videoUrl = document.getElementById('video-url').value.trim();
            const videoCaption = document.getElementById('video-caption').value.trim();
            
            if (!videoUrl) {
                showNotification('Silakan masukkan URL video!', 'error');
                return;
            }
            
            if (!isValidURL(videoUrl)) {
                showNotification('URL video tidak valid!', 'error');
                return;
            }
            
            messageData.url = videoUrl;
            messageData.caption = videoCaption || null;
            messageData.sender = 'Pengirim Video';
        }
        
        // Save message to storage
        saveMessage(messageData);
        
        // Clear form
        clearForm();
        
        // Show success notification
        showNotification('Pesan rahasia berhasil dikirim! Hanya Anda yang bisa melihatnya.', 'success');
    });
    
    // Function to save message to localStorage
    function saveMessage(messageData) {
        let messages = JSON.parse(localStorage.getItem('friendbox_messages')) || [];
        messages.push(messageData);
        localStorage.setItem('friendbox_messages', JSON.stringify(messages));
        
        // Also update the JSON file (simulated here, in real scenario would use backend)
        updateMessagesFile(messages);
    }
    
    // Function to initialize storage
    function initializeStorage() {
        if (!localStorage.getItem('friendbox_messages')) {
            localStorage.setItem('friendbox_messages', JSON.stringify([]));
        }
    }
    
    // Function to update messages file (simulated)
    function updateMessagesFile(messages) {
        // In a real implementation, you would send this to a server
        // For this demo, we'll just log it
        console.log('Messages updated:', messages);
        
        // Create a downloadable JSON file for the admin
        const dataStr = JSON.stringify(messages, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        // For demo purposes, we'll store it in localStorage as well
        localStorage.setItem('friendbox_messages_backup', dataStr);
    }
    
    // Function to clear form after submission
    function clearForm() {
        document.getElementById('sender-name').value = '';
        document.getElementById('message-text').value = '';
        document.getElementById('image-url').value = '';
        document.getElementById('image-caption').value = '';
        document.getElementById('video-url').value = '';
        document.getElementById('video-caption').value = '';
        document.getElementById('password').value = '';
    }
    
    // Function to show notification
    function showNotification(message, type = 'success') {
        notificationText.textContent = message;
        
        // Change color based on type
        if (type === 'error') {
            notification.style.background = 'linear-gradient(to right, #ff416c, #ff4b2b)';
        } else {
            notification.style.background = 'linear-gradient(to right, #00b09b, #96c93d)';
        }
        
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }
    
    // Function to validate URL
    function isValidURL(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }
    
    // Easter egg: Konami code for fun
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            showNotification('🎉 Anda menemukan easter egg! FriendBox adalah yang terbaik!', 'success');
            document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)';
            setTimeout(() => {
                document.body.style.background = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
            }, 3000);
            konamiCode = [];
        }
    });
});