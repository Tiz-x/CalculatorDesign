class ProductCarousel {
    constructor() {
        this.currentIndex = 0;
        this.totalItems = 0;
        this.isPlaying = true;
        this.autoPlaySpeed = 3000;
        this.autoPlayInterval = null;
        this.isTransitioning = false;
        this.transitionType = 'rotate'; // rotate, scale, skew, flip
        this.pauseOnHover = true;
        
        this.init();
    }

    init() {
        this.carousel = document.getElementById('carousel');
        this.items = document.querySelectorAll('.carousel-item');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.speedRange = document.getElementById('speedRange');
        this.speedValue = document.getElementById('speedValue');
        this.currentProduct = document.getElementById('currentProduct');
        this.currentDescription = document.getElementById('currentDescription');
        this.currentPrice = document.getElementById('currentPrice');
        this.playPauseText = document.getElementById('playPauseText');
        this.playIcon = document.querySelector('.play-icon');
        this.pauseIcon = document.querySelector('.pause-icon');

        this.totalItems = this.items.length;
        this.setupEventListeners();
        this.updateCarousel();
        this.startAutoPlay();
        this.preloadImages();
    }

    setupEventListeners() {
        // Navigation controls
        this.prevBtn.addEventListener('click', () => this.goToPrevious());
        this.nextBtn.addEventListener('click', () => this.goToNext());

        // Indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Auto-play controls
        this.playPauseBtn.addEventListener('click', () => this.toggleAutoPlay());
        this.speedRange.addEventListener('input', (e) => this.updateSpeed(e.target.value));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // Pause on hover
        this.carousel.addEventListener('mouseenter', () => {
            if (this.pauseOnHover) this.pauseAutoPlay();
        });

        this.carousel.addEventListener('mouseleave', () => {
            if (this.pauseOnHover && this.isPlaying) this.resumeAutoPlay();
        });

        // Touch/swipe support for mobile
        this.setupTouchEvents();

        // Resize handler
        window.addEventListener('resize', () => this.handleResize());
    }

    setupTouchEvents() {
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;

        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        this.carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            this.handleSwipe(startX, startY, endX, endY);
        }, { passive: true });
    }

    handleSwipe(startX, startY, endX, endY) {
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;

        // Check if horizontal swipe is greater than vertical swipe
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                this.goToPrevious();
            } else {
                this.goToNext();
            }
        }
    }

    handleKeyPress(e) {
        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.goToPrevious();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.goToNext();
                break;
            case ' ':
                e.preventDefault();
                this.toggleAutoPlay();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalItems - 1);
                break;
        }
    }

    handleResize() {
        // Recalculate carousel positioning on resize
        this.updateCarousel();
    }

    goToNext() {
        if (this.isTransitioning) return;
        
        const nextIndex = (this.currentIndex + 1) % this.totalItems;
        this.goToSlide(nextIndex, 'next');
    }

    goToPrevious() {
        if (this.isTransitioning) return;
        
        const prevIndex = this.currentIndex === 0 ? this.totalItems - 1 : this.currentIndex - 1;
        this.goToSlide(prevIndex, 'prev');
    }

    goToSlide(index, direction = null) {
        if (this.isTransitioning || index === this.currentIndex) return;
        
        this.isTransitioning = true;
        this.currentIndex = index;
        
        // Apply different transition effects
        this.applyTransition(direction);
        
        // Update UI after transition
        setTimeout(() => {
            this.updateCarousel();
            this.updateInfoPanel();
            this.isTransitioning = false;
        }, 800); // Match CSS transition duration
    }

    applyTransition(direction) {
        const activeItem = document.querySelector('.carousel-item.active');
        const targetItem = this.items[this.currentIndex];

        // Remove all transition classes
        this.items.forEach(item => {
            item.className = 'carousel-item';
        });

        if (direction === 'next') {
            activeItem.classList.add('rotate-out');
            targetItem.classList.add('rotate-in');
        } else if (direction === 'prev') {
            activeItem.classList.add('rotate-in');
            targetItem.classList.add('rotate-out');
        } else {
            // Random transition effect for direct navigation
            const effects = ['scale-out', 'skew-out'];
            const randomEffect = effects[Math.floor(Math.random() * effects.length)];
            activeItem.classList.add(randomEffect);
            targetItem.classList.add(randomEffect.replace('-out', '-in'));
        }

        // Add active class to target
        setTimeout(() => {
            targetItem.classList.add('active');
        }, 100);
    }

    updateCarousel() {
        const itemWidth = 100; // percentage
        const offset = -this.currentIndex * itemWidth;

        // Update item positions
        this.items.forEach((item, index) => {
            const offsetIndex = (index - this.currentIndex + this.totalItems) % this.totalItems;
            
            if (index === this.currentIndex) {
                item.className = 'carousel-item active';
                item.style.transform = 'translateZ(0px) rotateY(0deg)';
                item.style.opacity = '1';
            } else if (offsetIndex === 1 || (offsetIndex === 0 && this.currentIndex === this.totalItems - 1)) {
                item.className = 'carousel-item next';
                item.style.transform = 'translateZ(-100px) rotateY(45deg) scale(0.8)';
                item.style.opacity = '0.7';
            } else if (offsetIndex === this.totalItems - 1 || (offsetIndex === 0 && this.currentIndex === 0)) {
                item.className = 'carousel-item prev';
                item.style.transform = 'translateZ(-100px) rotateY(-45deg) scale(0.8)';
                item.style.opacity = '0.7';
            } else {
                item.className = 'carousel-item';
                item.style.transform = 'translateZ(-200px) rotateY(180deg)';
                item.style.opacity = '0';
            }
        });

        // Update indicators
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentIndex);
        });
    }

    updateInfoPanel() {
        const currentItem = this.items[this.currentIndex];
        const productName = currentItem.querySelector('h3').textContent;
        const productDescription = currentItem.querySelector('p').textContent;
        const productPrice = currentItem.querySelector('.price').textContent;

        // Add fade effect before updating
        this.currentProduct.style.opacity = '0';
        this.currentDescription.style.opacity = '0';
        this.currentPrice.style.opacity = '0';

        setTimeout(() => {
            this.currentProduct.textContent = productName;
            this.currentDescription.textContent = productDescription;
            this.currentPrice.textContent = productPrice;

            // Fade in new content
            this.currentProduct.style.opacity = '1';
            this.currentDescription.style.opacity = '1';
            this.currentPrice.style.opacity = '1';
        }, 400);
    }

    startAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }

        this.autoPlayInterval = setInterval(() => {
            if (this.isPlaying && !this.isTransitioning) {
                this.goToNext();
            }
        }, this.autoPlaySpeed);

        this.isPlaying = true;
        this.updatePlayPauseButton();
    }

    pauseAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    resumeAutoPlay() {
        if (this.isPlaying && !this.autoPlayInterval) {
            this.startAutoPlay();
        }
    }

    stopAutoPlay() {
        this.pauseAutoPlay();
        this.isPlaying = false;
        this.updatePlayPauseButton();
    }

    toggleAutoPlay() {
        if (this.isPlaying) {
            this.stopAutoPlay();
        } else {
            this.isPlaying = true;
            this.startAutoPlay();
        }
    }

    updatePlayPauseButton() {
        if (this.isPlaying) {
            this.playIcon.style.display = 'none';
            this.pauseIcon.style.display = 'block';
            this.playPauseText.textContent = 'Pause';
        } else {
            this.playIcon.style.display = 'block';
            this.pauseIcon.style.display = 'none';
            this.playPauseText.textContent = 'Play';
        }
    }

    updateSpeed(value) {
        this.autoPlaySpeed = parseInt(value);
        this.speedValue.textContent = `${value / 1000}s`;
        
        if (this.isPlaying) {
            this.startAutoPlay(); // Restart with new speed
        }
    }

    preloadImages() {
        // Preload next few images for smooth transitions
        const imageUrls = Array.from(this.items).map(item => {
            const img = item.querySelector('img');
            return img.src;
        });

        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    // Public methods for external control
    play() {
        this.isPlaying = true;
        this.startAutoPlay();
    }

    pause() {
        this.isPlaying = false;
        this.pauseAutoPlay();
    }

    next() {
        this.goToNext();
    }

    previous() {
        this.goToPrevious();
    }

    goTo(index) {
        if (index >= 0 && index < this.totalItems) {
            this.goToSlide(index);
        }
    }

    getCurrentIndex() {
        return this.currentIndex;
    }

    getTotalItems() {
        return this.totalItems;
    }

    isPlayingState() {
        return this.isPlaying;
    }
}

// Utility functions
const Utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if device supports touch
    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },

    // Smooth scroll to element
    scrollToElement(element, duration = 1000) {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }
};

// Initialize the carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const carousel = new ProductCarousel();

    // Add some global controls for testing (can be removed in production)
    window.carousel = carousel;

    // Add loading animation
    document.body.classList.add('loaded');

    // Show instructions for first-time users
    setTimeout(() => {
        if (!localStorage.getItem('carouselInstructionsShown')) {
            showInstructions();
            localStorage.setItem('carouselInstructionsShown', 'true');
        }
    }, 2000);
});

function showInstructions() {
    const instruction = document.createElement('div');
    instruction.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(37, 99, 235, 0.9);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        max-width: 300px;
        font-size: 0.9rem;
        backdrop-filter: blur(10px);
        transform: translateX(400px);
        transition: transform 0.5s ease;
    `;
    
    instruction.innerHTML = `
        <strong>🎮 Controls:</strong><br>
        • Use arrow keys or click buttons to navigate<br>
        • Spacebar to play/pause<br>
        • Auto-play enabled (pause on hover)<br>
        • Adjust speed with the slider
        <button onclick="this.parentElement.remove()" style="
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            float: right;
            margin-left: 10px;
            cursor: pointer;
            padding: 0 8px;
            border-radius: 4px;
        ">×</button>
    `;
    
    document.body.appendChild(instruction);
    
    setTimeout(() => {
        instruction.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        if (instruction.parentElement) {
            instruction.style.transform = 'translateX(400px)';
            setTimeout(() => instruction.remove(), 500);
        }
    }, 8000);
}