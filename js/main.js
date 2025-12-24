// Altabique Couture - Main JavaScript
// Handles common functionality across all pages

class AltabiqueApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeComponents();
        this.handlePageSpecificLogic();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const closeMobileMenuBtn = document.querySelector('.close-mobile-menu');
        const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
        const mobileMenu = document.querySelector('.mobile-menu');

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.add('active');
                mobileMenuOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeMobileMenuBtn) {
            closeMobileMenuBtn.addEventListener('click', this.closeMobileMenu.bind(this));
        }

        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', this.closeMobileMenu.bind(this));
        }

        // Mobile submenu toggle
        const mobileSubmenus = document.querySelectorAll('.mobile-nav .has-submenu > a');
        mobileSubmenus.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const submenu = link.nextElementSibling;
                submenu.classList.toggle('active');
                link.querySelector('i').classList.toggle('fa-chevron-down');
                link.querySelector('i').classList.toggle('fa-chevron-up');
            });
        });

        // Search functionality
        const searchBtn = document.querySelector('.search-btn');
        const closeSearchBtn = document.querySelector('.close-search');
        const searchOverlay = document.querySelector('.search-overlay');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                searchOverlay.classList.add('active');
                document.querySelector('.search-input')?.focus();
            });
        }

        if (closeSearchBtn) {
            closeSearchBtn.addEventListener('click', () => {
                searchOverlay.classList.remove('active');
            });
        }

        if (searchOverlay) {
            searchOverlay.addEventListener('click', (e) => {
                if (e.target === searchOverlay) {
                    searchOverlay.classList.remove('active');
                }
            });
        }

        // Search form submission
        const searchForm = document.querySelector('.search-form');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const searchInput = searchForm.querySelector('.search-input');
                const query = searchInput.value.trim();

                if (query) {
                    window.location.href = `shop.html?q=${encodeURIComponent(query)}`;
                }
            });
        }

        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                const email = emailInput.value.trim();

                if (this.validateEmail(email)) {
                    this.showNotification('Successfully subscribed to newsletter!', 'success');
                    emailInput.value = '';

                    // In a real app, you would send this to your backend
                    console.log('Newsletter subscription:', email);
                } else {
                    this.showNotification('Please enter a valid email address', 'error');
                }
            });
        }

        // Mega menu hover
        const megaMenuTriggers = document.querySelectorAll('.has-mega-menu');
        megaMenuTriggers.forEach(trigger => {
            trigger.addEventListener('mouseenter', () => {
                trigger.querySelector('.mega-menu').style.opacity = '1';
                trigger.querySelector('.mega-menu').style.visibility = 'visible';
                trigger.querySelector('.mega-menu').style.transform = 'translateY(0)';
            });

            trigger.addEventListener('mouseleave', () => {
                trigger.querySelector('.mega-menu').style.opacity = '0';
                trigger.querySelector('.mega-menu').style.visibility = 'hidden';
                trigger.querySelector('.mega-menu').style.transform = 'translateY(10px)';
            });
        });

        // Sticky header on scroll
        window.addEventListener('scroll', this.handleScroll.bind(this));

        // Filter section toggle (mobile)
        const filterTitles = document.querySelectorAll('.filter-title');
        filterTitles.forEach(title => {
            title.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    const content = title.nextElementSibling;
                    content.style.display = content.style.display === 'none' ? 'block' : 'none';
                    title.querySelector('i').classList.toggle('fa-chevron-down');
                    title.querySelector('i').classList.toggle('fa-chevron-up');
                }
            });
        });
    }

    closeMobileMenu() {
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';

        // Close all submenus
        const submenus = document.querySelectorAll('.submenu');
        submenus.forEach(submenu => {
            submenu.classList.remove('active');
            const icon = submenu.previousElementSibling.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        });
    }

    handleScroll() {
        const header = document.querySelector('.main-header');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    initializeComponents() {
        // Initialize tooltips
        this.initializeTooltips();

        // Initialize lazy loading for images
        this.initializeLazyLoading();

        // Initialize intersection observer for animations
        this.initializeAnimations();
    }

    initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');

        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                const tooltipText = element.getAttribute('data-tooltip');
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = tooltipText;
                document.body.appendChild(tooltip);

                const rect = element.getBoundingClientRect();
                tooltip.style.position = 'fixed';
                tooltip.style.left = `${rect.left + rect.width / 2}px`;
                tooltip.style.top = `${rect.top - 10}px`;
                tooltip.style.transform = 'translateX(-50%) translateY(-100%)';
                tooltip.style.zIndex = '10000';
            });

            element.addEventListener('mouseleave', () => {
                const tooltip = document.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });
    }

    initializeLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[data-src]');

            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    initializeAnimations() {
        if ('IntersectionObserver' in window) {
            const animatedElements = document.querySelectorAll('.animate-on-scroll');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, {
                threshold: 0.1
            });

            animatedElements.forEach(el => observer.observe(el));
        }
    }

    handlePageSpecificLogic() {
        const currentPage = this.getCurrentPage();

        switch (currentPage) {
            case 'home':
                this.loadBestSellers();
                break;
            case 'shop':
                this.initializeShopPage();
                break;
            case 'product':
                this.initializeProductPage();
                break;
            case 'cart':
                this.initializeCartPage();
                break;
            case 'checkout':
                this.initializeCheckoutPage();
                break;
            case 'about':
                this.initializeAboutPage();
                break;
            case 'contact':
                this.initializeContactPage();
                break;
        }
    }

    getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop().replace('.html', '');

        if (page === 'index' || page === '') return 'home';
        return page;
    }

    loadBestSellers() {
        const bestSellersGrid = document.getElementById('bestSellersGrid');
        if (!bestSellersGrid) return;

        const bestSellers = DataHelper.getBestSellers();

        if (bestSellers.length === 0) {
            bestSellersGrid.innerHTML = '<p class="no-products">No best sellers found.</p>';
            return;
        }

        bestSellersGrid.innerHTML = bestSellers.map(product => this.createProductCard(product)).join('');

        // Add event listeners to product cards
        this.initializeProductCardEvents();
    }

    createProductCard(product) {
        return `
            <div class="product-card" data-product-id="${product.id}">
                ${product.discount ? `<span class="product-badge">${product.discount}% OFF</span>` : ''}
                <div class="product-image">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                    <div class="product-actions">
                        <button class="action-btn wishlist-btn" title="Add to Wishlist">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="action-btn quick-view-btn" title="Quick View">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-category">${DataHelper.getCategoryById(product.category)?.name || product.category}</p>
                    <div class="product-price">
                        <span class="current-price">${DataHelper.formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">${DataHelper.formatPrice(product.originalPrice)}</span>` : ''}
                        ${product.discount ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                    </div>
                    <div class="product-rating">
                        <div class="stars">
                            ${DataHelper.generateStars(product.rating)}
                        </div>
                        <span class="rating-count">(${product.reviewCount})</span>
                    </div>
                    <button class="btn btn-primary add-to-cart-btn">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }

    initializeProductCardEvents() {
        // Add to cart buttons
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = btn.closest('.product-card');
                const productId = productCard.dataset.productId;

                // In a real implementation, you would show a size selector
                // For now, add the first available size
                const product = DataHelper.getProductById(productId);
                if (product && product.sizes.length > 0) {
                    CartManager.addToCart(productId, product.sizes[0]);
                    this.showNotification('Product added to cart!', 'success');

                    // Update button text temporarily
                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
                    btn.classList.add('added');

                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.classList.remove('added');
                    }, 2000);
                }
            });
        });

        // Wishlist buttons
        const wishlistBtns = document.querySelectorAll('.wishlist-btn');
        wishlistBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = btn.closest('.product-card');
                const productId = productCard.dataset.productId;

                if (WishlistManager.isInWishlist(productId)) {
                    WishlistManager.removeFromWishlist(productId);
                    btn.innerHTML = '<i class="far fa-heart"></i>';
                    btn.classList.remove('active');
                    this.showNotification('Removed from wishlist', 'info');
                } else {
                    WishlistManager.addToWishlist(productId);
                    btn.innerHTML = '<i class="fas fa-heart"></i>';
                    btn.classList.add('active');
                    this.showNotification('Added to wishlist!', 'success');
                }
            });
        });

        // Quick view buttons
        const quickViewBtns = document.querySelectorAll('.quick-view-btn');
        quickViewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = btn.closest('.product-card');
                const productId = productCard.dataset.productId;

                // In a real implementation, you would show a quick view modal
                // For now, navigate to the product page
                window.location.href = `product.html?id=${productId}`;
            });
        });

        // Product card click (navigate to product page)
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.product-actions') && !e.target.closest('.add-to-cart-btn')) {
                    const productId = card.dataset.productId;
                    window.location.href = `product.html?id=${productId}`;
                }
            });
        });
    }

    initializeShopPage() {
        // This will be implemented in shop-specific JS
        console.log('Shop page initialized');
    }

    initializeProductPage() {
        // This will be implemented in product-specific JS
        console.log('Product page initialized');
    }

    initializeCartPage() {
        // This will be implemented in cart-specific JS
        console.log('Cart page initialized');
    }

    initializeCheckoutPage() {
        // This will be implemented in checkout-specific JS
        console.log('Checkout page initialized');
    }

    initializeAboutPage() {
        // Add any about page specific logic here
        console.log('About page initialized');
    }

    initializeContactPage() {
        // Initialize contact form validation
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                if (this.validateContactForm(contactForm)) {
                    // In a real app, you would submit the form to a server
                    this.showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                    contactForm.reset();
                }
            });
        }
    }

    validateContactForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            field.classList.remove('error');
            const errorElement = field.parentElement.querySelector('.form-error');
            if (errorElement) errorElement.remove();

            if (!field.value.trim()) {
                this.showFieldError(field, 'This field is required');
                isValid = false;
            } else if (field.type === 'email' && !this.validateEmail(field.value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            } else if (field.type === 'tel' && !this.validatePhone(field.value)) {
                this.showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
        });

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');

        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        field.parentElement.appendChild(errorElement);
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validatePhone(phone) {
        const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return re.test(phone);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;

        document.body.appendChild(notification);

        // Add styles if not already present
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    z-index: 10000;
                    animation: slideIn 0.3s ease;
                    max-width: 400px;
                }
                
                .notification-success {
                    border-left: 4px solid #28a745;
                }
                
                .notification-error {
                    border-left: 4px solid #dc3545;
                }
                
                .notification-info {
                    border-left: 4px solid #17a2b8;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #666;
                }
                
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => notification.remove());

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.AltabiqueApp = new AltabiqueApp();
});