// ========================================
// Gallery Data - Finding Warmth: A Visual Journey
// ========================================
const artworks = [
    {
        id: 1,
        title: "Introduction",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The statue.jpg"
    },
    {
        id: 2,
        title: "The Tree",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  tree.jpg"
    },
    {
        id: 3,
        title: "The Window",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The window.jpg"
    },
    {
        id: 4,
        title: "Anemonia",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/anemonia.jpg"
    },
    {
        id: 5,
        title: "The Tree of Wisdom",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/Tree of wisdom.jpg"
    },
    {
        id: 6,
        title: "The Fountain",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  fountain.jpg"
    },
    {
        id: 7,
        title: "The Fire Place",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The fire  place.jpg"
    },
    {
        id: 8,
        title: "The Ducks",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  ducks.jpg"
    },
    {
        id: 9,
        title: "The Mentor",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The mentor.jpg"
    },
    {
        id: 10,
        title: "The Sunset",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  sunset.jpg"
    }
];

// ========================================
// Global Variables
// ========================================
let currentLightboxIndex = 0;
let filteredArtworks = [...artworks];

// ========================================
// Loading Screen
// ========================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1000);
});

// ========================================
// Navigation
// ========================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navigation on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Theme Toggle (Dark/Light Mode)
// ========================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ========================================
// Animated Statistics Counter
// ========================================
const statNumbers = document.querySelectorAll('.stat-number');
let hasAnimated = false;

function animateCounters() {
    if (hasAnimated) return;
    
    const statsSection = document.querySelector('.stats');
    const rect = statsSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
        hasAnimated = true;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 16);
        });
    }
}

window.addEventListener('scroll', animateCounters);

// ========================================
// Gallery Rendering
// ========================================
const galleryGrid = document.getElementById('galleryGrid');

function renderGallery(items = artworks) {
    galleryGrid.innerHTML = '';
    
    items.forEach((artwork, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-index', index);
        
        galleryItem.innerHTML = `
            <img src="${artwork.image}" alt="${artwork.title}" loading="lazy">
            <div class="gallery-item-overlay">
                <h3 class="gallery-item-title">${artwork.title}</h3>
                <p class="gallery-item-artist">${artwork.artist}</p>
                <p class="gallery-item-details">${artwork.medium} • ${artwork.year}</p>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(index, items));
        galleryGrid.appendChild(galleryItem);
    });
}

// Search functionality removed - showing all photos

// ========================================
// Lightbox Modal
// ========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxArtist = document.getElementById('lightboxArtist');
const lightboxDetails = document.getElementById('lightboxDetails');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

function openLightbox(index, items = filteredArtworks) {
    currentLightboxIndex = index;
    const artwork = items[index];
    
    lightboxImg.src = artwork.image;
    lightboxImg.alt = artwork.title;
    lightboxTitle.textContent = artwork.title;
    lightboxArtist.textContent = `By ${artwork.artist}`;
    lightboxDetails.textContent = `${artwork.medium} • ${artwork.year}`;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = filteredArtworks.length - 1;
    if (currentLightboxIndex >= filteredArtworks.length) currentLightboxIndex = 0;
    openLightbox(currentLightboxIndex, filteredArtworks);
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
lightboxNext.addEventListener('click', () => navigateLightbox(1));

// Close lightbox on outside click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});

// Shop section removed - gallery is for viewing only

// Shopping cart removed - this is a viewing gallery only

// ========================================
// Notification System
// ========================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background-color: var(--gold);
        color: var(--primary-black);
        padding: 1rem 2rem;
        border-radius: 2px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Back to Top Button
// ========================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Form Handling
// ========================================
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        console.log('Newsletter subscription:', email);
        showNotification('Successfully subscribed to newsletter!');
        newsletterForm.reset();
    });
}

// ========================================
// Lazy Loading Images
// ========================================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute('data-src') || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

function observeImages() {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Scroll Animations
// ========================================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.gallery-item, .exhibition-card, .testimonial-card, .shop-item');
    
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        
        if (isVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize scroll animations
document.querySelectorAll('.gallery-item, .exhibition-card, .testimonial-card, .shop-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', animateOnScroll);

// ========================================
// Social Share Functionality
// ========================================
document.querySelectorAll('.lightbox-share').forEach(button => {
    button.addEventListener('click', () => {
        const artwork = filteredArtworks[currentLightboxIndex];
        const shareData = {
            title: artwork.title,
            text: `Check out "${artwork.title}" by ${artwork.artist}`,
            url: window.location.href
        };
        
        if (navigator.share) {
            navigator.share(shareData).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            showNotification('Link copied to clipboard!');
        }
    });
});

// ========================================
// Initialize Everything
// ========================================
function init() {
    renderGallery();
    observeImages();
    animateOnScroll();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// Performance Optimization
// ========================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
window.addEventListener('scroll', debounce(() => {
    animateOnScroll();
    animateCounters();
}, 100));

// ========================================
// Accessibility Enhancements
// ========================================
// Trap focus in modal when open
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    });
}

// Apply focus trap to modals
lightbox.addEventListener('transitionend', () => {
    if (lightbox.classList.contains('active')) {
        trapFocus(lightbox);
        lightboxClose.focus();
    }
});

cartModal.addEventListener('transitionend', () => {
    if (cartModal.classList.contains('active')) {
        trapFocus(cartModal);
        cartClose.focus();
    }
});

console.log('🎨 Visual Arts Gallery initialized successfully!');