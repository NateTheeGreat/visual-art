// ========================================
// Presentation Mode - Gallery Data
// ======================================== 
const slides = [
    {
        id: 1,
        title: "Introduction",
        location: "",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The statue.jpg",
        caption: "Introduction",
        captionText: "The statue looks cold and there is snow all around but the lights illuminate it and it feels warm especially because of the yellow lights",
        description: "The statue looks cold and there is snow all around but the lights illuminate it and it feels warm especially because of the yellow lights"
    },
    {
        id: 2,
        title: "The Tree",
        location: "",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  tree.jpg",
        caption: "The Tree",
        captionText: "The tree symbolizes the christmas season which is a season of giving and we get warmth in our hearts in return",
        description: "The tree symbolizes the christmas season which is a season of giving and we get warmth in our hearts in return"
    },
    {
        id: 3,
        title: "The Window",
        location: "Main Hall",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The window.jpg",
        caption: "The Window",
        captionText: "A picture of the window in main hall it symbolizes religion which humans get warmth from",
        description: "A picture of the window in main hall it symbolizes religion which humans get warmth from"
    },
    {
        id: 4,
        title: "Anemonia",
        location: "Main Hall",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/anemonia.jpg",
        caption: "Anemonia",
        captionText: "A borrowed warmth from another time",
        description: "A borrowed warmth from another time"
    },
    {
        id: 5,
        title: "The Tree of Wisdom",
        location: "Between Loyola the Science Building and Clarke Hall",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/Tree of wisdom.jpg",
        caption: "The Tree of Wisdom",
        captionText: "The tree of wisdom channels the warmth of the sun into the heart of the campus",
        description: "The tree of wisdom channels the warmth of the sun into the heart of the campus"
    },
    {
        id: 6,
        title: "The Fountain",
        location: "Outside Main Hall",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  fountain.jpg",
        caption: "The Fountain",
        captionText: "Just like everything else water needs warmth to flow",
        description: "Just like everything else water needs warmth to flow"
    },
    {
        id: 7,
        title: "The Fire Place",
        location: "Little India / Student Center",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The fire  place.jpg",
        caption: "The Fire Place",
        captionText: "Fire provides warmth and keeps us alive",
        description: "Fire provides warmth and keeps us alive"
    },
    {
        id: 8,
        title: "The Ducks",
        location: "Washington Park",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  ducks.jpg",
        caption: "The Ducks",
        captionText: "The internal body temperature of ducks is warm and that is how they keep blood flowing",
        description: "The internal body temperature of ducks is warm and that is how they keep blood flowing"
    },
    {
        id: 9,
        title: "The Mentor",
        location: "Outside Main Hall - O'Sullivan Art Gallery",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The mentor.jpg",
        caption: "The Mentor",
        captionText: "Finding warmth is the art of guidance",
        description: "Finding warmth is the art of guidance"
    },
    {
        id: 10,
        title: "The Sunset",
        location: "",
        artist: "Visual Arts Gallery",
        year: 2025,
        medium: "Photography",
        image: "assets/The  sunset.jpg",
        caption: "The Sunset",
        captionText: "The journey concludes with fire, light, and warmth",
        description: "The journey concludes with fire, light, and warmth"
    }
];

// ========================================
// State Management
// ========================================
let currentSlideIndex = 0;
const totalSlides = slides.length;

// ========================================
// DOM Elements
// ========================================
const slidesContainer = document.getElementById('slidesContainer');
const currentSlideEl = document.getElementById('currentSlide');
const totalSlidesEl = document.getElementById('totalSlides');
const progressFill = document.getElementById('progressFill');
const slideIndicators = document.getElementById('slideIndicators');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// ========================================
// Initialize Presentation
// ========================================
function init() {
    // Set total slides
    totalSlidesEl.textContent = totalSlides;
    
    // Generate slides
    generateSlides();
    
    // Generate indicators
    generateIndicators();
    
    // Show first slide
    showSlide(0);
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
    
    // Add touch support for mobile
    addTouchSupport();
    
    // Preload images
    preloadImages();
}

// ========================================
// Generate Slides
// ========================================
function generateSlides() {
    slides.forEach((slide, index) => {
        const slideEl = document.createElement('div');
        slideEl.className = 'slide';
        slideEl.setAttribute('data-index', index);
        
        slideEl.innerHTML = `
            <div class="slide-content">
                <div class="slide-image-wrapper">
                    <div class="slide-image-container">
                        <div class="corner top-left"></div>
                        <div class="corner top-right"></div>
                        <div class="corner bottom-left"></div>
                        <div class="corner bottom-right"></div>
                        <div class="frame-pattern"></div>
                        <div class="image-wrapper">
                            <img src="${slide.image}" alt="${slide.title}" class="slide-image" loading="${index === 0 ? 'eager' : 'lazy'}">
                            ${slide.caption ? `
                            <div class="image-caption">
                                <div class="image-caption-title">${slide.caption}</div>
                                <div class="image-caption-text">${slide.captionText}</div>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
                <div class="slide-caption">
                    <div class="slide-number">${String(slide.id).padStart(2, '0')}</div>
                    <h1 class="slide-title">${slide.title}</h1>
                    ${slide.location ? `<p class="slide-location">Location: ${slide.location}</p>` : ''}
                    <p class="slide-artist">${slide.artist}</p>
                    <div class="decorative-line"></div>
                    <p class="slide-details">${slide.medium} • ${slide.year}</p>
                    <p class="slide-description">${slide.description}</p>
                </div>
            </div>
        `;
        
        slidesContainer.appendChild(slideEl);
    });
}

// ========================================
// Generate Indicators
// ========================================
function generateIndicators() {
    slides.forEach((slide, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        indicator.setAttribute('data-index', index);
        indicator.addEventListener('click', () => goToSlide(index));
        slideIndicators.appendChild(indicator);
    });
}

// ========================================
// Show Slide
// ========================================
function showSlide(index) {
    // Ensure index is within bounds
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    
    currentSlideIndex = index;
    
    // Update slides
    const allSlides = document.querySelectorAll('.slide');
    allSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
    
    // Move container
    const offset = -index * 100;
    slidesContainer.style.transform = `translateX(${offset}vw)`;
    
    // Update counter
    currentSlideEl.textContent = index + 1;
    
    // Update progress bar
    const progress = ((index + 1) / totalSlides) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Update indicators
    const allIndicators = document.querySelectorAll('.indicator');
    allIndicators.forEach((indicator, i) => {
        indicator.classList.remove('active');
        if (i === index) {
            indicator.classList.add('active');
        }
    });
    
    // Update navigation buttons
    updateNavButtons();
}

// ========================================
// Navigation
// ========================================
function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
        showSlide(currentSlideIndex + 1);
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        showSlide(currentSlideIndex - 1);
    }
}

function goToSlide(index) {
    showSlide(index);
}

function updateNavButtons() {
    // Disable prev button on first slide
    if (currentSlideIndex === 0) {
        prevBtn.classList.add('disabled');
    } else {
        prevBtn.classList.remove('disabled');
    }
    
    // Disable next button on last slide
    if (currentSlideIndex === totalSlides - 1) {
        nextBtn.classList.add('disabled');
    } else {
        nextBtn.classList.remove('disabled');
    }
}

// ========================================
// Event Listeners
// ========================================
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// ========================================
// Keyboard Navigation
// ========================================
function handleKeyboard(e) {
    switch(e.key) {
        case 'ArrowRight':
        case ' ':
            e.preventDefault();
            nextSlide();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            prevSlide();
            break;
        case 'Home':
            e.preventDefault();
            goToSlide(0);
            break;
        case 'End':
            e.preventDefault();
            goToSlide(totalSlides - 1);
            break;
        case 'Escape':
            window.location.href = 'index.html';
            break;
    }
}

// ========================================
// Touch Support for Mobile
// ========================================
function addTouchSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    slidesContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    slidesContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - go to next
                nextSlide();
            } else {
                // Swiped right - go to previous
                prevSlide();
            }
        }
    }
}

// ========================================
// Preload Images
// ========================================
function preloadImages() {
    slides.forEach((slide, index) => {
        if (index > 0 && index <= 3) { // Preload next 3 images
            const img = new Image();
            img.src = slide.image;
        }
    });
}

// ========================================
// Auto-advance (optional - commented out)
// ========================================
/*
let autoAdvanceInterval;

function startAutoAdvance(intervalMs = 5000) {
    stopAutoAdvance();
    autoAdvanceInterval = setInterval(() => {
        if (currentSlideIndex < totalSlides - 1) {
            nextSlide();
        } else {
            goToSlide(0); // Loop back to start
        }
    }, intervalMs);
}

function stopAutoAdvance() {
    if (autoAdvanceInterval) {
        clearInterval(autoAdvanceInterval);
    }
}

// Pause auto-advance on user interaction
document.addEventListener('click', stopAutoAdvance);
document.addEventListener('keydown', stopAutoAdvance);

// Uncomment to enable auto-advance
// startAutoAdvance();
*/

// ========================================
// Initialize on DOM Ready
// ========================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// Add keyboard hint
// ========================================
const keyboardHint = document.createElement('div');
keyboardHint.className = 'keyboard-hint';
keyboardHint.textContent = 'Use arrow keys or swipe to navigate';
document.body.appendChild(keyboardHint);

// Hide hint after 5 seconds
setTimeout(() => {
    keyboardHint.style.animation = 'none';
    keyboardHint.style.opacity = '0';
    setTimeout(() => keyboardHint.remove(), 500);
}, 5000);

console.log('🎨 Presentation Mode initialized - Finding Warmth');