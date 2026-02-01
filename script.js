// ==========================================
// DOM ELEMENTS
// ==========================================
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const successMessage = document.getElementById('success-message');
const heartsContainer = document.getElementById('hearts-container');
const buttonsContainer = document.querySelector('.buttons-container');

// ==========================================
// CONFIGURATION
// ==========================================
const CONFIG = {
    // Heart animation settings
    maxHearts: 30, // Maximum number of hearts on screen
    heartCreationInterval: 150, // ms between heart creation
    heartLifetime: 3000, // How long each heart lives (ms)
    
    // NO button evasion settings
    evasionDistance: 180, // Distance to move when evading (px)
    minDistanceFromYes: 120, // Minimum distance to keep from YES button (px)
    boundaryPadding: 50, // Padding from container edges (px)
};

// ==========================================
// STATE MANAGEMENT
// ==========================================
let heartsCount = 0;
let isCreatingHearts = false;
let heartInterval = null;

// ==========================================
// YES BUTTON - SUCCESS HANDLER
// ==========================================
yesBtn.addEventListener('click', () => {
    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Show success message
    successMessage.classList.add('show');
    
    // Start heart animation
    startHeartAnimation();
    
    // Stop hearts after 5 seconds
    setTimeout(stopHeartAnimation, 5000);
});

// ==========================================
// HEART ANIMATION SYSTEM
// ==========================================
function startHeartAnimation() {
    if (isCreatingHearts) return;
    
    isCreatingHearts = true;
    
    // Create hearts at intervals
    heartInterval = setInterval(() => {
        if (heartsCount < CONFIG.maxHearts) {
            createHeart();
        }
    }, CONFIG.heartCreationInterval);
}

function stopHeartAnimation() {
    isCreatingHearts = false;
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '💖';
    
    // Random horizontal position
    const randomX = Math.random() * window.innerWidth;
    heart.style.left = `${randomX}px`;
    heart.style.bottom = '0';
    
    // Random horizontal drift during float
    const drift = (Math.random() - 0.5) * 100; // -50px to +50px
    heart.style.setProperty('--drift', `${drift}px`);
    
    // Add to container
    heartsContainer.appendChild(heart);
    heartsCount++;
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
        heartsCount--;
    }, CONFIG.heartLifetime);
}

// ==========================================
// NO BUTTON - EVASION LOGIC
// ==========================================
// Track if button is currently being hovered
let isHovering = false;
let lastMoveTime = 0;
const MOVE_THROTTLE = 200; // Minimum ms between moves
const PROXIMITY_DISTANCE = 80; // Distance to start evading (px)

// PROXIMITY DETECTION: Button moves away when cursor gets close
// This creates a "magnetic repulsion" effect - the button escapes
// even before the cursor touches it, making it extra playful!
document.addEventListener('mousemove', (e) => {
    if (isHovering) return; // Don't check proximity if already hovering
    
    const noBtnRect = noBtn.getBoundingClientRect();
    const noBtnCenterX = noBtnRect.left + noBtnRect.width / 2;
    const noBtnCenterY = noBtnRect.top + noBtnRect.height / 2;
    
    const distance = Math.sqrt(
        Math.pow(e.clientX - noBtnCenterX, 2) +
        Math.pow(e.clientY - noBtnCenterY, 2)
    );
    
    const now = Date.now();
    if (distance < PROXIMITY_DISTANCE && now - lastMoveTime > MOVE_THROTTLE) {
        evadeNoButton();
        lastMoveTime = now;
    }
});

noBtn.addEventListener('mouseenter', () => {
    isHovering = true;
    evadeNoButton();
});

noBtn.addEventListener('mouseleave', () => {
    isHovering = false;
});

noBtn.addEventListener('mousemove', (e) => {
    const now = Date.now();
    // Throttle movements to prevent jitter
    if (now - lastMoveTime > MOVE_THROTTLE) {
        evadeNoButton();
        lastMoveTime = now;
    }
});

function evadeNoButton() {
    // Get container boundaries
    const containerRect = buttonsContainer.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();
    const yesBtnRect = yesBtn.getBoundingClientRect();
    
    // Calculate available space for movement
    const maxX = containerRect.width - noBtnRect.width - CONFIG.boundaryPadding;
    const maxY = containerRect.height - noBtnRect.height - CONFIG.boundaryPadding;
    
    // Generate random movement within bounds
    let newX, newY;
    let attempts = 0;
    const maxAttempts = 20;
    
    do {
        // Random angle for natural movement
        const angle = Math.random() * Math.PI * 2;
        const distance = CONFIG.evasionDistance;
        
        newX = Math.cos(angle) * distance;
        newY = Math.sin(angle) * distance;
        
        // Clamp to boundaries
        newX = Math.max(CONFIG.boundaryPadding, Math.min(maxX, newX));
        newY = Math.max(CONFIG.boundaryPadding, Math.min(maxY, newY));
        
        attempts++;
    } while (isTooCloseToYesButton(newX, newY, yesBtnRect, noBtnRect, containerRect) && attempts < maxAttempts);
    
    // Apply transform smoothly
    noBtn.style.transform = `translate(${newX}px, ${newY}px)`;
}

/**
 * Check if the NO button's new position would be too close to YES button
 */
function isTooCloseToYesButton(newX, newY, yesBtnRect, noBtnRect, containerRect) {
    // Calculate the center of NO button at new position
    const noButtonCenterX = containerRect.left + newX + (noBtnRect.width / 2);
    const noButtonCenterY = containerRect.top + newY + (noBtnRect.height / 2);
    
    // Calculate the center of YES button
    const yesButtonCenterX = yesBtnRect.left + (yesBtnRect.width / 2);
    const yesButtonCenterY = yesBtnRect.top + (yesBtnRect.height / 2);
    
    // Calculate distance between centers
    const distance = Math.sqrt(
        Math.pow(noButtonCenterX - yesButtonCenterX, 2) +
        Math.pow(noButtonCenterY - yesButtonCenterY, 2)
    );
    
    // Return true if too close
    return distance < CONFIG.minDistanceFromYes;
}

// ==========================================
// MOBILE TOUCH SUPPORT
// ==========================================
// On mobile, treat touch as hover
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    isHovering = true;
    evadeNoButton();
});

noBtn.addEventListener('touchend', () => {
    isHovering = false;
});

noBtn.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastMoveTime > MOVE_THROTTLE) {
        evadeNoButton();
        lastMoveTime = now;
    }
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Use requestAnimationFrame for smooth animations
let rafId = null;

function optimizedEvade() {
    if (rafId) return;
    
    rafId = requestAnimationFrame(() => {
        evadeNoButton();
        rafId = null;
    });
}

// Optional: Use optimized version for very frequent events
// noBtn.addEventListener('mouseenter', optimizedEvade);

// ==========================================
// ACCESSIBILITY
// ==========================================
// Announce success to screen readers
yesBtn.addEventListener('click', () => {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = 'Success! You accepted the Valentine proposal.';
    document.body.appendChild(announcement);
    
    setTimeout(() => announcement.remove(), 1000);
});

// ==========================================
// CONSOLE EASTER EGG
// ==========================================
console.log('%c💘 Will you be my Valentine? 💘', 'color: #ff6b9d; font-size: 24px; font-weight: bold;');
console.log('%cMade with ❤️ for someone special', 'color: #d63384; font-size: 14px;');