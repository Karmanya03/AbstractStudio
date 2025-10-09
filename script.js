// ===== BOOT SEQUENCE =====
let bootProgress = 0;
const bootScreen = document.getElementById('boot-screen');
const loadingProgress = document.querySelector('.loading-progress');
const loadingLabel = document.querySelector('.loading-label');
let bootStatusSwitched = false;

function bootSequence() {
    const interval = setInterval(() => {
        bootProgress += Math.random() * 2.5 + 2;

        // When almost done, show "SYSTEM ONLINE" for 1s before exiting
        if (!bootStatusSwitched && bootProgress >= 96) {
            bootStatusSwitched = true;
            bootProgress = 100;
            if (loadingProgress) loadingProgress.style.width = '100%';
            if (loadingLabel) loadingLabel.textContent = 'SYSTEM ONLINE';
            clearInterval(interval);
            setTimeout(() => {
                bootScreen.classList.add('hide');
                setTimeout(() => {
                    bootScreen.style.display = 'none';
                }, 500);
            }, 1000); // hold for 1s before hiding
            return;
        }

        if (bootProgress >= 100) {
            bootProgress = 100;
            clearInterval(interval);
            setTimeout(() => {
                bootScreen.classList.add('hide');
                setTimeout(() => {
                    bootScreen.style.display = 'none';
                }, 500);
            }, 600);
        }
        if (loadingProgress) loadingProgress.style.width = bootProgress + '%';
    }, 150);
}

// Start boot sequence on load
window.addEventListener('load', bootSequence);

// ===== PARTICLES BACKGROUND =====
const particlesCanvas = document.getElementById('particles');
const particlesCtx = particlesCanvas.getContext('2d');
particlesCanvas.width = window.innerWidth;
particlesCanvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * particlesCanvas.width;
        this.y = Math.random() * particlesCanvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > particlesCanvas.width) this.x = 0;
        if (this.x < 0) this.x = particlesCanvas.width;
        if (this.y > particlesCanvas.height) this.y = 0;
        if (this.y < 0) this.y = particlesCanvas.height;
    }

    draw() {
        particlesCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        particlesCtx.beginPath();
        particlesCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        particlesCtx.fill();
    }
}

const particlesArray = [];
const particleCount = 100;

for (let i = 0; i < particleCount; i++) {
    particlesArray.push(new Particle());
}

function animateParticles() {
    particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        // Connect particles
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                particlesCtx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`;
                particlesCtx.lineWidth = 0.5;
                particlesCtx.beginPath();
                particlesCtx.moveTo(particlesArray[i].x, particlesArray[i].y);
                particlesCtx.lineTo(particlesArray[j].x, particlesArray[j].y);
                particlesCtx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}

animateParticles();

// ===== CUSTOM CURSOR (Diamond Shape with Coordinates) =====
const customCursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const cursorCoordinates = document.querySelector('.cursor-coordinates');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let followerX = window.innerWidth / 2;
let followerY = window.innerHeight / 2;

let mouseIdleTimer;
let isCursorVisible = false;

// Update mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Show cursor when mouse moves
    showCursor();
    
    // Update coordinates display
    cursorCoordinates.textContent = `${Math.round(mouseX)}/${Math.round(mouseY)}`;
    
    // Reset idle timer
    clearTimeout(mouseIdleTimer);
    mouseIdleTimer = setTimeout(hideCursor, 2000); // Hide after 2 seconds of no movement
});

function showCursor() {
    if (!isCursorVisible) {
        customCursor.classList.add('visible');
        cursorFollower.classList.add('visible');
        cursorCoordinates.classList.add('visible');
        isCursorVisible = true;
    }
}

function hideCursor() {
    customCursor.classList.remove('visible');
    cursorFollower.classList.remove('visible');
    cursorCoordinates.classList.remove('visible');
    isCursorVisible = false;
}

// Optimized cursor animation using transform
function animateCursor() {
    // Main cursor - faster response with higher easing for accuracy
    cursorX += (mouseX - cursorX) * 0.4;
    cursorY += (mouseY - cursorY) * 0.4;
    
    // Follower - slower for trailing effect
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    // Use translate3d for hardware acceleration and proper positioning
    customCursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    cursorFollower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
    // Position coordinates at bottom of diamond (15px down from center) and centered
    cursorCoordinates.style.transform = `translate3d(${cursorX}px, ${cursorY + 25}px, 0)`;
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .nav-link, .cta-btn, .glowing-box-button, .service-card, .game-card, input, textarea, .cube');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        customCursor.classList.add('cursor-hover');
        cursorFollower.classList.add('follower-hover');
    });
    
    element.addEventListener('mouseleave', () => {
        customCursor.classList.remove('cursor-hover');
        cursorFollower.classList.remove('follower-hover');
    });
});

// Click effect
document.addEventListener('mousedown', () => {
    customCursor.classList.add('cursor-click');
});

document.addEventListener('mouseup', () => {
    customCursor.classList.remove('cursor-click');
});

// Hide default cursor on links
document.body.style.cursor = 'none';

// Show cursor on page load
document.addEventListener('DOMContentLoaded', () => {
    showCursor();
    // Auto-hide after initial display
    mouseIdleTimer = setTimeout(hideCursor, 3000);
});

// ===== CURSOR TRAIL (DISABLED) =====
// Cursor trail effect disabled per user request
/*
const cursorCanvas = document.getElementById('cursor-trail');
const cursorCtx = cursorCanvas.getContext('2d');
cursorCanvas.width = window.innerWidth;
cursorCanvas.height = window.innerHeight;

const cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({
        x: e.clientX,
        y: e.clientY,
        life: 1
    });

    if (cursorTrail.length > maxTrailLength) {
        cursorTrail.shift();
    }
});

function animateCursorTrail() {
    cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);

    for (let i = 0; i < cursorTrail.length; i++) {
        const point = cursorTrail[i];
        const size = (i / cursorTrail.length) * 5;
        
        cursorCtx.fillStyle = `rgba(255, 255, 255, ${point.life * (i / cursorTrail.length)})`;
        cursorCtx.beginPath();
        cursorCtx.arc(point.x, point.y, size, 0, Math.PI * 2);
        cursorCtx.fill();

        point.life -= 0.05;
    }

    // Remove dead points
    for (let i = cursorTrail.length - 1; i >= 0; i--) {
        if (cursorTrail[i].life <= 0) {
            cursorTrail.splice(i, 1);
        }
    }

    requestAnimationFrame(animateCursorTrail);
}

animateCursorTrail();
*/

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

// ===== HAMBURGER MENU (Mobile) =====
const hamburgerToggle = document.getElementById('hamburger-toggle');
const navLinksContainer = document.querySelector('.nav-links');
const navLinksList = document.querySelectorAll('.nav-link');
const hamburgerLabel = document.querySelector('label.hamburger');

// Robust toggle: drive menu state via a class on <body> and sync the checkbox
if (hamburgerLabel && hamburgerToggle) {
    hamburgerLabel.addEventListener('click', (e) => {
        e.preventDefault();
        const willOpen = !document.body.classList.contains('nav-open');
        document.body.classList.toggle('nav-open', willOpen);
        hamburgerToggle.checked = willOpen;
        document.body.style.overflow = willOpen ? 'hidden' : '';
    });
}

// Close menu when clicking on a nav link
navLinksList.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburgerToggle && hamburgerToggle.checked) {
            hamburgerToggle.checked = false;
            document.body.classList.remove('nav-open');
            document.body.style.overflow = '';
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (hamburgerToggle && hamburgerToggle.checked) {
        const hamburgerMenu = document.querySelector('.hamburger');
        if (!hamburgerMenu.contains(e.target) && !navLinksContainer.contains(e.target)) {
            hamburgerToggle.checked = false;
            document.body.classList.remove('nav-open');
            document.body.style.overflow = '';
        }
    }
});

// Prevent body scroll when mobile menu is open
if (hamburgerToggle) {
    hamburgerToggle.addEventListener('change', () => {
        const isOpen = !!hamburgerToggle.checked;
        document.body.classList.toggle('nav-open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===== ANIMATED COUNTERS =====
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target.querySelector('.stat-number[data-target]');
            if (counter && !counter.classList.contains('animated')) {
                counter.classList.add('animated');
                animateCounter(counter);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statObserver.observe(card);
});

// ===== SERVICE CARDS TILT EFFECT =====
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ===== GAME CARDS PARALLAX =====
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (x - centerX) / 20;
        const moveY = (y - centerY) / 20;

        const image = card.querySelector('.game-placeholder');
        if (image) {
            image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
        }
    });

    card.addEventListener('mouseleave', () => {
        const image = card.querySelector('.game-placeholder');
        if (image) {
            image.style.transform = 'translate(0, 0) scale(1)';
        }
    });
});

// ===== TESTIMONIALS SLIDER =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        if (i === index) {
            card.style.transform = 'scale(1)';
            card.style.opacity = '1';
        }
    });
}

// Auto-rotate testimonials (optional)
// setInterval(() => {
//     currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
//     showTestimonial(currentTestimonial);
// }, 5000);

// ===== FORM SUBMISSION =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success message
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'MESSAGE SENT!';
    submitBtn.style.background = '#00ff41';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        contactForm.reset();
    }, 3000);
});

// ===== SOUND TOGGLE =====
const soundToggle = document.getElementById('sound-toggle');
let soundEnabled = false;

// Create audio context for sound effects
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioContext;

soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    
    if (soundEnabled) {
        soundToggle.querySelector('.sound-icon').textContent = '🔊';
        if (!audioContext) {
            audioContext = new AudioContext();
        }
        playAmbientSound();
    } else {
        soundToggle.querySelector('.sound-icon').textContent = '🔇';
        if (audioContext) {
            audioContext.suspend();
        }
    }
});

function playAmbientSound() {
    if (!soundEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 220;
    gainNode.gain.value = 0.01;

    oscillator.start();
    
    setTimeout(() => {
        oscillator.stop();
    }, 100);
}

// Add click sound to buttons
document.querySelectorAll('button, .nav-link').forEach(element => {
    element.addEventListener('click', () => {
        if (soundEnabled) {
            playClickSound();
        }
    });
});

function playClickSound() {
    if (!soundEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    gainNode.gain.value = 0.05;

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.1);
    
    setTimeout(() => {
        oscillator.stop();
    }, 100);
}

// ===== RESIZE HANDLERS =====
window.addEventListener('resize', () => {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
    // Cursor trail is disabled; guard against undefined variable in some browsers
    if (typeof cursorCanvas !== 'undefined' && cursorCanvas) {
        cursorCanvas.width = window.innerWidth;
        cursorCanvas.height = window.innerHeight;
    }
});

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('').includes(konamiPattern.join(''))) {
        activateMatrixMode();
        konamiCode = [];
    }
});

function activateMatrixMode() {
    document.body.style.filter = 'hue-rotate(180deg)';
    
    // Create matrix rain effect
    const matrixCanvas = document.createElement('canvas');
    matrixCanvas.style.position = 'fixed';
    matrixCanvas.style.top = '0';
    matrixCanvas.style.left = '0';
    matrixCanvas.style.width = '100%';
    matrixCanvas.style.height = '100%';
    matrixCanvas.style.zIndex = '10000';
    matrixCanvas.style.pointerEvents = 'none';
    document.body.appendChild(matrixCanvas);

    const ctx = matrixCanvas.getContext('2d');
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;

    const columns = Math.floor(matrixCanvas.width / 20);
    const drops = Array(columns).fill(1);

    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        ctx.fillStyle = '#fff';
        ctx.font = '15px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = String.fromCharCode(Math.random() * 128);
            ctx.fillText(text, i * 20, drops[i] * 20);

            if (drops[i] * 20 > matrixCanvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    const matrixInterval = setInterval(drawMatrix, 33);

    setTimeout(() => {
        clearInterval(matrixInterval);
        document.body.style.filter = '';
        matrixCanvas.remove();
    }, 5000);
}

// ===== GLITCH EFFECT ON HOVER =====
document.querySelectorAll('.glitch, .glitch-text').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = '';
        }, 10);
    });
});

// ===== PERFORMANCE MONITORING =====
let fps = 0;
let lastTime = performance.now();
let frames = 0;

function calculateFPS() {
    frames++;
    const currentTime = performance.now();
    
    if (currentTime >= lastTime + 1000) {
        fps = Math.round((frames * 1000) / (currentTime - lastTime));
        frames = 0;
        lastTime = currentTime;
        
        // Adjust particle count based on FPS
        if (fps < 30 && particlesArray.length > 50) {
            particlesArray.length = 50;
        }
    }
    
    requestAnimationFrame(calculateFPS);
}

calculateFPS();

// ===== LOADING IMAGES =====
// Preload images with lazy loading
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===== TYPING EFFECT FOR HERO =====
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    setTimeout(typeWriter, 2000);
}

// ===== PARALLAX SCROLLING =====
// Removed parallax effect for Rubik's cube to keep it fixed on home page
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    // Cube stays fixed in hero section, no parallax needed
});

// ===== SCROLL DOWN INDICATOR =====
const scrollDownBtn = document.querySelector('.scrolldown');
if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===== CONSOLE EASTER EGG =====
console.log('%c👾 WELCOME TO ABSTRACT STUDIO 👾', 'font-size: 20px; color: #00ff41; font-weight: bold;');
console.log('%cLooking for secrets? Try the Konami Code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 14px; color: #ff00ff;');
console.log('%cJoin our team: info@abstractstudio.in', 'font-size: 12px; color: #00ffff;');

// Initialize
console.log('%c✅ Abstract Studio OS Initialized', 'color: #00ff41; font-weight: bold;');

// ===== BACKGROUND AUDIO CONTROL =====
const bgAudio = document.getElementById('bg-audio');
const soundToggleBtn = document.getElementById('sound-toggle');
const soundIcon = soundToggleBtn ? soundToggleBtn.querySelector('.sound-icon') : null;
let audioUnlocked = false;

async function ensureAudioUnlocked() {
    if (!bgAudio) return;
    try {
        // Some browsers require a user gesture to start/resume audio
        if (bgAudio.context && bgAudio.context.state === 'suspended') {
            await bgAudio.context.resume();
        }
        if (bgAudio.paused) {
            await bgAudio.play();
            await bgAudio.pause();
        }
        audioUnlocked = true;
    } catch (e) {
        // Ignore; will retry on next gesture
    }
}

function setSoundUI(playing) {
    if (!soundToggleBtn || !soundIcon) return;
    soundToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    soundIcon.textContent = playing ? '🔊' : '🔇';
}

if (soundToggleBtn && bgAudio) {
    // Try to unlock on first interaction
    ['click','touchstart','keydown'].forEach(evt => {
        window.addEventListener(evt, () => { if (!audioUnlocked) ensureAudioUnlocked(); }, { once: true, passive: true });
    });

    // Default to muted until user toggles
    bgAudio.muted = true;
    setSoundUI(false);

    // Smooth fade helpers
    let fadeInterval = null;
    function fadeTo(target, durationMs = 600) {
        return new Promise(resolve => {
            if (!bgAudio) return resolve();
            const start = bgAudio.volume;
            const delta = target - start;
            const startTs = performance.now();
            if (fadeInterval) cancelAnimationFrame(fadeInterval);
            const step = (ts) => {
                const t = Math.min(1, (ts - startTs) / durationMs);
                bgAudio.volume = Math.max(0, Math.min(1, start + delta * t));
                if (t < 1) {
                    fadeInterval = requestAnimationFrame(step);
                } else {
                    resolve();
                }
            };
            fadeInterval = requestAnimationFrame(step);
        });
    }

    // Loop boundary fade to reduce audible seams
    bgAudio.addEventListener('timeupdate', () => {
        try {
            if (!bgAudio.duration || bgAudio.muted) return;
            const remaining = bgAudio.duration - bgAudio.currentTime;
            if (remaining < 0.3 && bgAudio.volume > 0.1) {
                // brief fade out near loop end
                fadeTo(0.05, 250);
            } else if (remaining > bgAudio.duration - 0.6 && bgAudio.volume < 0.9 && !bgAudio.paused) {
                // fade back in after loop restart
                fadeTo(0.9, 400);
            }
        } catch {}
    });

    // Initialize volume and mute
    bgAudio.volume = 0.9;
    soundToggleBtn.addEventListener('click', async () => {
        try {
            if (!audioUnlocked) {
                await ensureAudioUnlocked();
            }
            if (bgAudio.muted || bgAudio.paused) {
                bgAudio.muted = false;
                await bgAudio.play();
                await fadeTo(0.9, 600);
                setSoundUI(true);
            } else {
                await fadeTo(0.0, 500);
                // Pause and mute to save resources
                bgAudio.pause();
                bgAudio.muted = true;
                setSoundUI(false);
            }
        } catch (err) {
            console.warn('Audio toggle failed:', err);
        }
    });
}

// ===== SIMPLE IMAGE BACKGROUND REMOVAL (DARK BG) =====
(function removeDarkBgFromIcons() {
  const imgs = document.querySelectorAll('img[data-remove-bg="dark"]');
  if (!imgs.length) return;

  imgs.forEach(img => {
    if (img.complete) {
      process(img);
    } else {
      img.addEventListener('load', () => process(img), { once: true });
    }
  });

  function process(img) {
    try {
      const threshold = parseInt(img.getAttribute('data-threshold') || '60', 10);
      const w = img.naturalWidth || 64;
      const h = img.naturalHeight || 64;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // Compute luminance (perceived brightness)
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (lum < threshold) {
          // Make dark pixels transparent
          data[i + 3] = 0;
        }
      }
      ctx.putImageData(imageData, 0, 0);
      img.src = canvas.toDataURL('image/png');
      img.style.mixBlendMode = 'normal';
    } catch (e) {
      // Fallback: keep blend mode if canvas processing fails
      img.style.mixBlendMode = 'screen';
    }
  }
})();

// ===== HERO BACKGROUND VIDEO AUTOPLAY (MOBILE-SAFE) =====
(function ensureHeroVideoAutoplay() {
    const video = document.querySelector('.hero-bg-video');
    if (!video) return;
    // Attributes for iOS inline playback are already in markup, but force them just in case
    video.setAttribute('muted', '');
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const tryPlay = async () => {
        try {
            await video.play();
        } catch (e) {
            // Autoplay failed (likely due to browser policy). Keep poster and retry on first interaction.
            const onUserGesture = async () => {
                try {
                    await video.play();
                    window.removeEventListener('touchstart', onUserGesture);
                    window.removeEventListener('click', onUserGesture);
                } catch {}
            };
            window.addEventListener('touchstart', onUserGesture, { once: true, passive: true });
            window.addEventListener('click', onUserGesture, { once: true });
        }
    };

    // Try immediately and again after load (helps Safari when metadata isn’t ready yet)
    tryPlay();
    window.addEventListener('load', tryPlay, { once: true });

    // Pause when not visible to save battery; resume on show
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            try { video.pause(); } catch {}
        } else {
            tryPlay();
        }
    });
})();
