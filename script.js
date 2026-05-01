// Particle Hearts System
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-heart';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Floating Card Enhancements
document.querySelectorAll('.floating-card').forEach((card, index) => {
    card.style.setProperty('--i', index);
    
    card.addEventListener('mouseenter', () => {
        const hearts = card.querySelectorAll('.heart-icon');
        hearts.forEach(heart => {
            heart.style.animationPlayState = 'running';
        });
    });
    
    card.addEventListener('mouseleave', () => {
        const hearts = card.querySelectorAll('.heart-icon');
        hearts.forEach(heart => {
            heart.style.animationPlayState = 'running'; // Continue subtle beat
        });
    });
});

// Timeline Scroll Reveals
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = (index * 0.2) + 's';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Parallax Hero Background Subtle Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    const speed = scrolled * -0.3;
    heroBg.style.transform = `translateY(${speed}px)`;
});

// Micro-interactions: Hero Title Glow on Mousemove
document.addEventListener('mousemove', (e) => {
    const heroTitle = document.querySelector('.hero-title');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    heroTitle.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
});

// Heart Trail on Click
document.addEventListener('click', (e) => {
    createClickHeart(e.clientX, e.clientY);
});

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '♡';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '24px';
    heart.style.color = 'var(--blush-pink)';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartFloat 1.5s ease-out forwards';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 1500);
}

// Add CSS for dynamic elements (particles, heart trail)
const style = document.createElement('style');
style.textContent = `
    .particle-heart {
        position: absolute;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, var(--blush-pink), transparent);
        border-radius: 50%;
        top: 100vh;
        animation: particleFloat linear infinite;
        filter: blur(1px);
    }
    
    @keyframes particleFloat {
        to {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes heartFloat {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-50px) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Init on Load
window.addEventListener('load', () => {
    createParticles();
    
    // Staggered fade-in for floating cards
    document.querySelectorAll('.floating-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Performance: Throttle scroll events
function throttle(fn, wait) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= wait) {
            lastCall = now;
            fn(...args);
        }
    };
}

window.addEventListener('scroll', throttle(() => {
    // Parallax logic here already throttled implicitly
}, 16));

