// Altabique Couture - Slider JavaScript
// Handles image sliders and carousels

class ImageSlider {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.options = {
            autoplay: options.autoplay || true,
            interval: options.interval || 5000,
            transitionSpeed: options.transitionSpeed || 500,
            loop: options.loop || true,
            ...options
        };

        this.slides = this.container.querySelectorAll('.slide');
        this.dots = this.container.querySelectorAll('.dot');
        this.prevBtn = this.container.querySelector('.prev-btn');
        this.nextBtn = this.container.querySelector('.next-btn');

        this.currentIndex = 0;
        this.slideCount = this.slides.length;
        this.autoplayInterval = null;
        this.isAnimating = false;

        this.init();
    }

    init() {
        if (this.slideCount === 0) return;

        // Set initial active slide
        this.updateSlide();

        // Set up event listeners
        this.setupEventListeners();

        // Start autoplay if enabled
        if (this.options.autoplay) {
            this.startAutoplay();
        }
    }

    setupEventListeners() {
        // Previous button
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.prev();
                this.resetAutoplay();
            });
        }

        // Next button
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.next();
                this.resetAutoplay();
            });
        }

        // Dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetAutoplay();
            });
        });

        // Pause autoplay on hover
        this.container.addEventListener('mouseenter', () => {
            this.pauseAutoplay();
        });

        this.container.addEventListener('mouseleave', () => {
            if (this.options.autoplay) {
                this.startAutoplay();
            }
        });

        // Touch/swipe support for mobile
        this.setupTouchEvents();

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prev();
                this.resetAutoplay();
            } else if (e.key === 'ArrowRight') {
                this.next();
                this.resetAutoplay();
            }
        });
    }

    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        const threshold = 50; // Minimum swipe distance

        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        this.container.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });

        this.container.addEventListener('touchend', () => {
            const diffX = startX - endX;

            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    // Swipe left
                    this.next();
                } else {
                    // Swipe right
                    this.prev();
                }
                this.resetAutoplay();
            }
        }, { passive: true });
    }

    next() {
        if (this.isAnimating) return;

        this.isAnimating = true;

        if (this.options.loop) {
            this.currentIndex = (this.currentIndex + 1) % this.slideCount;
        } else {
            this.currentIndex = Math.min(this.currentIndex + 1, this.slideCount - 1);
        }

        this.updateSlide();

        setTimeout(() => {
            this.isAnimating = false;
        }, this.options.transitionSpeed);
    }

    prev() {
        if (this.isAnimating) return;

        this.isAnimating = true;

        if (this.options.loop) {
            this.currentIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
        } else {
            this.currentIndex = Math.max(this.currentIndex - 1, 0);
        }

        this.updateSlide();

        setTimeout(() => {
            this.isAnimating = false;
        }, this.options.transitionSpeed);
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;

        this.isAnimating = true;
        this.currentIndex = Math.max(0, Math.min(index, this.slideCount - 1));

        this.updateSlide();

        setTimeout(() => {
            this.isAnimating = false;
        }, this.options.transitionSpeed);
    }

    updateSlide() {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.opacity = '0';
        });

        // Show current slide
        const currentSlide = this.slides[this.currentIndex];
        if (currentSlide) {
            currentSlide.classList.add('active');
            currentSlide.style.opacity = '1';
        }

        // Update dots
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });

        // Update ARIA attributes for accessibility
        this.updateAriaAttributes();
    }

    updateAriaAttributes() {
        this.slides.forEach((slide, index) => {
            slide.setAttribute('aria-hidden', index !== this.currentIndex);
            slide.setAttribute('aria-label', `Slide ${index + 1} of ${this.slideCount}`);
        });

        this.dots.forEach((dot, index) => {
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.setAttribute('aria-current', index === this.currentIndex);
        });
    }

    startAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
        }

        this.autoplayInterval = setInterval(() => {
            this.next();
        }, this.options.interval);
    }

    pauseAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }

    resetAutoplay() {
        this.pauseAutoplay();
        if (this.options.autoplay) {
            this.startAutoplay();
        }
    }

    destroy() {
        this.pauseAutoplay();

        // Remove event listeners
        if (this.prevBtn) {
            this.prevBtn.removeEventListener('click', this.prev);
        }
        if (this.nextBtn) {
            this.nextBtn.removeEventListener('click', this.next);
        }

        this.dots.forEach(dot => {
            dot.removeEventListener('click', this.goToSlide);
        });

        this.container.removeEventListener('mouseenter', this.pauseAutoplay);
        this.container.removeEventListener('mouseleave', this.startAutoplay);
    }
}

class ThumbnailGallery {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.mainImage = this.container.querySelector('.main-image img');
        this.thumbnails = this.container.querySelectorAll('.thumbnail');
        this.zoomBtn = this.container.querySelector('.image-zoom');

        this.currentImageIndex = 0;
        this.isZoomed = false;

        this.init();
    }

    init() {
        if (!this.mainImage || this.thumbnails.length === 0) return;

        // Set first thumbnail as active
        if (this.thumbnails.length > 0) {
            this.thumbnails[0].classList.add('active');
        }

        // Set up event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Thumbnail clicks
        this.thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => {
                this.changeMainImage(index);
            });
        });

        // Zoom button
        if (this.zoomBtn) {
            this.zoomBtn.addEventListener('click', () => {
                this.toggleZoom();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevImage();
            } else if (e.key === 'ArrowRight') {
                this.nextImage();
            } else if (e.key === 'Escape' && this.isZoomed) {
                this.toggleZoom();
            }
        });
    }

    changeMainImage(index) {
        if (index < 0 || index >= this.thumbnails.length) return;

        this.currentImageIndex = index;
        const thumbnail = this.thumbnails[index];
        const img = thumbnail.querySelector('img');

        if (img && this.mainImage) {
            // Update main image
            this.mainImage.src = img.src;
            this.mainImage.alt = img.alt;

            // Update thumbnail states
            this.thumbnails.forEach(thumb => {
                thumb.classList.remove('active');
            });
            thumbnail.classList.add('active');

            // Reset zoom if active
            if (this.isZoomed) {
                this.toggleZoom();
            }
        }
    }

    prevImage() {
        const newIndex = (this.currentImageIndex - 1 + this.thumbnails.length) % this.thumbnails.length;
        this.changeMainImage(newIndex);
    }

    nextImage() {
        const newIndex = (this.currentImageIndex + 1) % this.thumbnails.length;
        this.changeMainImage(newIndex);
    }

    toggleZoom() {
        if (!this.mainImage) return;

        const mainImageContainer = this.mainImage.parentElement;

        if (!this.isZoomed) {
            // Enter zoom mode
            mainImageContainer.style.cursor = 'zoom-out';
            this.mainImage.style.transform = 'scale(2)';
            this.mainImage.style.transition = 'transform 0.3s ease';
            this.isZoomed = true;

            if (this.zoomBtn) {
                this.zoomBtn.innerHTML = '<i class="fas fa-search-minus"></i>';
                this.zoomBtn.setAttribute('title', 'Zoom Out');
            }
        } else {
            // Exit zoom mode
            mainImageContainer.style.cursor = 'zoom-in';
            this.mainImage.style.transform = 'scale(1)';
            this.isZoomed = false;

            if (this.zoomBtn) {
                this.zoomBtn.innerHTML = '<i class="fas fa-search-plus"></i>';
                this.zoomBtn.setAttribute('title', 'Zoom In');
            }
        }
    }

    destroy() {
        // Remove event listeners
        this.thumbnails.forEach(thumbnail => {
            thumbnail.removeEventListener('click', this.changeMainImage);
        });

        if (this.zoomBtn) {
            this.zoomBtn.removeEventListener('click', this.toggleZoom);
        }
    }
}

// Initialize sliders when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Hero slider
    const heroSlider = document.querySelector('.hero-slider .slider-container');
    if (heroSlider) {
        window.heroSlider = new ImageSlider('.hero-slider .slider-container', {
            autoplay: true,
            interval: 6000,
            transitionSpeed: 800
        });
    }

    // Product gallery
    const productGallery = document.querySelector('.product-gallery');
    if (productGallery) {
        window.productGallery = new ThumbnailGallery('.product-gallery');
    }

    // Additional sliders can be initialized here
    // Example: featured products slider
    const featuredSlider = document.querySelector('.featured-slider');
    if (featuredSlider) {
        window.featuredSlider = new ImageSlider('.featured-slider', {
            autoplay: true,
            interval: 4000,
            transitionSpeed: 600
        });
    }
});