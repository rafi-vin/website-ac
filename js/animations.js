// Animation utility using Intersection Observer
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optional: Unobserve after animation is triggered
                // observer.unobserve(entry.target);
            } else {
                // Optional: Remove the class when element is not in view
                // This creates a re-animation effect when scrolling back up
                if (entry.target.classList.contains('reset-on-leave')) {
                    entry.target.classList.remove('animated');
                }
            }
        });
    }, {
        threshold: 0.1, // Trigger when at least 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before the element comes into view
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
};

// Particle animation for hero section
const initParticles = () => {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    heroSection.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 5 + 1;
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        
        // Random opacity
        const opacity = Math.random() * 0.5 + 0.1;
        
        // Apply styles
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.opacity = opacity;
        particle.style.animationDuration = `${duration}s`;
        
        particleContainer.appendChild(particle);
    }
};

// Typing animation for hero heading
const initTypingAnimation = () => {
    const heroHeading = document.querySelector('.hero-content h1');
    if (!heroHeading) return;
    
    const text = heroHeading.textContent;
    heroHeading.textContent = '';
    heroHeading.classList.add('typing-animation');
    
    // Create wrapper for each line
    const lines = text.split('<br>');
    lines.forEach((line, index) => {
        const lineElement = document.createElement('span');
        lineElement.className = 'typing-line';
        
        // Add each character with a span
        for (let i = 0; i < line.length; i++) {
            const charElement = document.createElement('span');
            charElement.className = 'typing-char';
            charElement.textContent = line[i];
            charElement.style.animationDelay = `${(index * line.length * 0.1) + (i * 0.1)}s`;
            lineElement.appendChild(charElement);
        }
        
        heroHeading.appendChild(lineElement);
        
        // Add line break if not the last line
        if (index < lines.length - 1) {
            heroHeading.appendChild(document.createElement('br'));
        }
    });
};

// Counter animation for statistics
const initCounterAnimation = () => {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const step = Math.ceil(target / (duration / 16)); // 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target;
                    } else {
                        counter.textContent = current;
                        requestAnimationFrame(updateCounter);
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
};

// Parallax effect for hero section
const initParallax = () => {
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (!heroSection || !heroContent || !heroImage) return;
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        if (scrollPosition < heroSection.offsetHeight) {
            heroContent.style.transform = `translateY(${scrollPosition * 0.2}px)`;
            heroImage.style.transform = `translateY(${scrollPosition * 0.1}px)`;
        }
    });
};

// Initialize all animations
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to elements
    document.querySelectorAll('.section-title').forEach(el => el.classList.add('animate', 'fade-up'));
    document.querySelectorAll('.service-card').forEach((el, index) => {
        el.classList.add('animate', 'slide-up');
        el.style.animationDelay = `${index * 0.2}s`;
    });
    document.querySelectorAll('.product-card').forEach((el, index) => {
        el.classList.add('animate', 'fade-in');
        el.style.animationDelay = `${index * 0.1}s`;
    });
    document.querySelectorAll('.feature').forEach((el, index) => {
        el.classList.add('animate', 'zoom-in');
        el.style.animationDelay = `${index * 0.15}s`;
    });
    document.querySelectorAll('.testimonial-card').forEach((el, index) => {
        el.classList.add('animate', 'slide-up');
        el.style.animationDelay = `${index * 0.2}s`;
    });
    document.querySelectorAll('.blog-post').forEach((el, index) => {
        el.classList.add('animate', 'slide-up');
        el.style.animationDelay = `${index * 0.2}s`;
    });
    document.querySelectorAll('.faq-item').forEach((el, index) => {
        el.classList.add('animate', 'fade-in');
        el.style.animationDelay = `${index * 0.1}s`;
    });
    document.querySelectorAll('.partner-logo').forEach((el, index) => {
        el.classList.add('animate', 'fade-in');
        el.style.animationDelay = `${index * 0.1}s`;
    });
    document.querySelectorAll('.footer-col').forEach((el, index) => {
        el.classList.add('animate', 'fade-up');
        el.style.animationDelay = `${index * 0.15}s`;
    });
    
    // Hero section animations
    document.querySelector('.hero-content').classList.add('animate', 'fade-in');
    document.querySelector('.hero-image').classList.add('animate', 'slide-in-right');
    
    // CTA section animations
    document.querySelector('.cta-content').classList.add('animate', 'slide-in-left');
    document.querySelector('.cta-image').classList.add('animate', 'slide-in-right');
    
    // Initialize animations
    animateOnScroll();
    initParticles();
    initTypingAnimation();
    initCounterAnimation();
    initParallax();
    
    // Add loading animation
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader-spinner"></div>';
    document.body.appendChild(loader);
    
    // Remove loader after page is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('loaded');
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 500);
    });
    
    // Add scroll down functionality
    const scrollDown = document.querySelector('.scroll-down');
    if (scrollDown) {
        scrollDown.addEventListener('click', () => {
            const servicesSection = document.querySelector('.services');
            if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});