
// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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


// Course Slider
let currentSlide = 0;
const slider = document.getElementById('courseSlider');
const cards = document.querySelectorAll('.course-card');
const totalSlides = cards.length;

// Dynamically calculate card width (including margin)
function getCardWidth() {
    if (cards[0]) {
        const style = window.getComputedStyle(cards[0]);
        return cards[0].offsetWidth + parseInt(style.marginLeft) + parseInt(style.marginRight);
    }
    return 320;
}


function updateSlider() {
    const cardWidth = getCardWidth();
    const visibleCards = Math.floor(slider.parentElement.offsetWidth / cardWidth) || 1;
    const maxSlide = Math.max(0, totalSlides - visibleCards);
    currentSlide = Math.min(currentSlide, maxSlide);
    slider.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

    // Disable/enable nav buttons
    document.querySelector('.slider-btn.prev').disabled = currentSlide === 0;
    document.querySelector('.slider-btn.next').disabled = currentSlide === maxSlide;
}

function nextSlide() {
    const cardWidth = getCardWidth();
    const visibleCards = Math.floor(slider.parentElement.offsetWidth / cardWidth) || 1;
    const maxSlide = Math.max(0, totalSlides - visibleCards);
    if (currentSlide < maxSlide) {
        currentSlide++;
        updateSlider();
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
    }
}

// slider control buttons
document.querySelector('.slider-btn.prev').addEventListener('click', previousSlide);
document.querySelector('.slider-btn.next').addEventListener('click', nextSlide);

// Update slider on window resize
window.addEventListener('resize', updateSlider);

// Touch/Swipe Support for Course Slider
let startX = 0;
let isDragging = false;

slider.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        isDragging = true;
    }
});

slider.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
}, { passive: false });

slider.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;
    const threshold = 50;

    if (diff > threshold) {
        previousSlide();
    } else if (diff < -threshold) {
        nextSlide();
    }
    isDragging = false;
});


// Initialize
updateSlider();


// Form submission
document.getElementById('applicationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Simple validation
    if (!data.fullName || !data.email || !data.studyMode || !data.course) {
        alert('Please fill in all required fields.');
        return;
    }

    // Simulate form submission/save to local storage
    localStorage.setItem('eduvosApplication', JSON.stringify(data));
    alert('Thank you for your application! We will contact you soon.');
    this.reset();
});


// Add fade-in animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .course-card, .form-container').forEach(el => {
    observer.observe(el);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#ffffff';
        header.style.backdropFilter = 'none';
    }
});
