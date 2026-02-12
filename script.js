// DOM Elements
const screens = {
    welcome: document.getElementById('welcome-screen'),
    valentine: document.getElementById('valentine-screen'),
    sure: document.getElementById('sure-screen'),
    finalYes: document.getElementById('final-yes-screen'),
    gift: document.getElementById('gift-screen'),
    gift1: document.getElementById('gift1-screen'),
    gift2: document.getElementById('gift2-screen'),
    surprise: document.getElementById('surprise-screen')
};

// Initialize
function init() {
    showScreen('welcome');
    createFloatingHearts();
    setupEventListeners();
    setupMusic();
    
    // Add scroll lock prevention
    preventScrollLock();
}

// Show specific screen
function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.remove('active');
            screen.classList.add('hidden');
        }
    });
    
    // Show requested screen
    if (screens[screenName]) {
        screens[screenName].classList.remove('hidden');
        // Scroll to top when changing screens
        screens[screenName].scrollTop = 0;
        setTimeout(() => {
            screens[screenName].classList.add('active');
        }, 10);
    }
    
    // Add floating hearts on certain screens
    if (['valentine', 'gift', 'gift1', 'gift2', 'surprise'].includes(screenName)) {
        createFloatingHearts();
    }
    
    // Add extra hearts on surprise screen
    if (screenName === 'surprise') {
        setTimeout(createConfetti, 500);
        setTimeout(createConfetti, 1000);
    }
}

// Event Listeners
function setupEventListeners() {
    // Welcome screen
    document.getElementById('enter-heart').addEventListener('click', () => {
        showScreen('valentine');
    });
    
    // Valentine screen
    document.getElementById('yes-btn').addEventListener('click', () => {
        showScreen('gift');
        createConfetti();
    });
    
    document.getElementById('no-btn').addEventListener('click', () => {
        showScreen('sure');
    });
    
    // Sure screen
    document.getElementById('sure-yes-btn').addEventListener('click', () => {
        showScreen('gift');
        createConfetti();
    });
    
    document.getElementById('still-no-btn').addEventListener('click', () => {
        showScreen('finalYes');
    });
    
    // Final yes screen
    document.getElementById('final-yes-btn').addEventListener('click', () => {
        showScreen('gift');
        createConfetti();
    });
    
    // Gift selection
    document.getElementById('gift1').addEventListener('click', () => {
        showScreen('gift1');
    });
    
    document.getElementById('gift2').addEventListener('click', () => {
        showScreen('gift2');
    });
    
    // Back buttons
    document.getElementById('back-to-gifts').addEventListener('click', () => {
        showScreen('gift');
    });
    
    document.getElementById('back-to-gifts2').addEventListener('click', () => {
        showScreen('gift');
    });
    
    // Add "Start Over" button functionality for surprise screen
    const backToStartBtn = document.getElementById('back-to-start');
    if (backToStartBtn) {
        backToStartBtn.addEventListener('click', () => {
            showScreen('welcome');
        });
    }
    
    // Add click listeners to coupons to show surprise screen
    let couponClickCount = 0;
    document.querySelectorAll('.coupon').forEach(coupon => {
        coupon.addEventListener('click', () => {
            couponClickCount++;
            if (couponClickCount >= 3) {
                // After 3 clicks on any coupon, show surprise
                setTimeout(() => {
                    showScreen('surprise');
                }, 1500);
                couponClickCount = 0; // Reset counter
            }
        });
    });
    
    // Prevent default touch behavior that might interfere with scrolling
    document.addEventListener('touchmove', function(e) {
        // Allow scrolling
    }, { passive: true });
}

// Music setup
function setupMusic() {
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    if (musicToggle && backgroundMusic) {
        // Set initial volume
        backgroundMusic.volume = 0.7;
        
        musicToggle.addEventListener('click', () => {
            if (backgroundMusic.paused) {
                backgroundMusic.play()
                    .then(() => {
                        musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                        musicToggle.style.background = 'linear-gradient(45deg, #4CAF50, #8BC34A)';
                    })
                    .catch(e => {
                        console.log("Audio play failed:", e);
                        // Show message that user needs to interact first
                        musicToggle.innerHTML = '<i class="fas fa-play"></i>';
                    });
            } else {
                backgroundMusic.pause();
                musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                musicToggle.style.background = 'linear-gradient(45deg, #ff4d8d, #ff85a2)';
            }
        });
        
        // Auto-play on first interaction
        const playMusicOnInteraction = () => {
            if (backgroundMusic.paused) {
                backgroundMusic.play().catch(e => {
                    console.log("Autoplay prevented, waiting for user interaction");
                });
            }
            // Remove event listeners after first interaction
            document.body.removeEventListener('click', playMusicOnInteraction);
            document.body.removeEventListener('touchstart', playMusicOnInteraction);
        };
        
        document.body.addEventListener('click', playMusicOnInteraction);
        document.body.addEventListener('touchstart', playMusicOnInteraction);
    }
}

// Create floating hearts
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    
    // Keep existing hearts, just add more
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-float';
            heart.innerHTML = ['❤️', '💝', '💕', '💖', '💘'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.opacity = Math.random() * 0.5 + 0.3;
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode === container) {
                    heart.remove();
                }
            }, 5000);
        }, i * 300);
    }
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'heart-float';
            confetti.innerHTML = ['❤️', '💝', '💕', '💖', '💘', '🎉', '✨', '🎊'][Math.floor(Math.random() * 8)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.fontSize = (Math.random() * 25 + 20) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 1) + 's';
            container.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode === container) {
                    confetti.remove();
                }
            }, 3000);
        }, i * 30);
    }
}

// Prevent scroll lock
function preventScrollLock() {
    // Ensure body can scroll
    document.body.style.overflow = 'visible';
    
    // Fix for iOS Safari
    document.addEventListener('touchmove', function(e) {
        // Allow all touch moves
    }, { passive: true });
    
    // Fix for Chrome on Android
    document.addEventListener('wheel', function(e) {
        // Allow all wheel events
    }, { passive: true });
}

// Handle resize events
window.addEventListener('resize', function() {
    // Refresh floating hearts on resize
    createFloatingHearts();
});

// Handle orientation change on mobile
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        // Refresh view on orientation change
        createFloatingHearts();
    }, 300);
});

// Initialize the app
document.addEventListener('DOMContentLoaded', init);

// Also initialize when page is fully loaded
window.addEventListener('load', function() {
    // Add a small delay to ensure everything is ready
    setTimeout(() => {
        // Scroll to top on load
        window.scrollTo(0, 0);
    }, 100);
});
// ===============================
// ===== ADDED UPGRADE CODE =====
// ===============================

// Replace emoji visually with cute GIF stickers
function upgradeStickers() {
    const stickerContainers = document.querySelectorAll('.sticker');

    const stickerImages = [
        "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
        "https://media.giphy.com/media/ROF8OQvDmxytW/giphy.gif",
        "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
        "https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif"
    ];

    stickerContainers.forEach(sticker => {
        sticker.style.fontSize = "0px";

        const img = document.createElement('img');
        img.src = stickerImages[Math.floor(Math.random() * stickerImages.length)];
        img.className = "sticker-img";

        sticker.appendChild(img);
    });
}


// Full screen floating GIF explosion
function createGifExplosion() {
    const container = document.getElementById('hearts-container');
    if (!container) return;

    const gifs = [
        "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
        "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
        "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
    ];

    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const gif = document.createElement('img');
            gif.src = gifs[Math.floor(Math.random() * gifs.length)];
            gif.className = 'gif-float';

            gif.style.left = Math.random() * 100 + 'vw';
            gif.style.top = Math.random() * 100 + 'vh';
            gif.style.width = (Math.random() * 40 + 60) + 'px';

            container.appendChild(gif);

            setTimeout(() => {
                gif.remove();
            }, 5000);
        }, i * 100);
    }
}


// Trigger GIF explosion when YES buttons clicked
document.addEventListener('click', function(e) {
    if (
        e.target.id === "yes-btn" ||
        e.target.id === "sure-yes-btn" ||
        e.target.id === "final-yes-btn"
    ) {
        createGifExplosion();
    }
});


// Run sticker upgrade after page loads
window.addEventListener('load', function() {
    upgradeStickers();
});
