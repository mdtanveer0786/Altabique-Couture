// Altabique Couture - Product Page JavaScript

class ProductPage {
    constructor() {
        this.productId = null;
        this.product = null;
        this.selectedSize = null;
        this.quantity = 1;
        this.init();
    }

    init() {
        this.getProductIdFromUrl();
        this.loadProduct();
        this.setupEventListeners();
        this.addToRecentlyViewed();
    }

    addToRecentlyViewed() {
        if (!this.productId) return;

        let recentlyViewed = JSON.parse(localStorage.getItem('altabique_recently_viewed') || '[]');

        // Remove current product if it already exists to avoid duplicates
        recentlyViewed = recentlyViewed.filter(id => id !== this.productId);

        // Add to front of the array
        recentlyViewed.unshift(this.productId);

        // Keep only top 10
        if (recentlyViewed.length > 10) {
            recentlyViewed = recentlyViewed.slice(0, 10);
        }

        localStorage.setItem('altabique_recently_viewed', JSON.stringify(recentlyViewed));
    }

    getProductIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        this.productId = urlParams.get('id') || 'PRD001'; // Default to first product
    }

    loadProduct() {
        this.product = DataHelper.getProductById(this.productId);

        if (!this.product) {
            this.showProductNotFound();
            return;
        }

        this.renderProduct();
        this.loadRelatedProducts();
        this.updateBreadcrumbs();
    }

    renderProduct() {
        this.renderGallery();
        this.renderProductInfo();
        this.renderSizeGuide();
        this.updateTabContent();
    }

    renderGallery() {
        const mainImage = document.getElementById('mainProductImage');
        const thumbnailContainer = document.getElementById('thumbnailImages');

        if (!mainImage || !thumbnailContainer) return;

        // Set main image
        mainImage.src = this.product.images[0];
        mainImage.alt = this.product.name;

        // Create thumbnails
        thumbnailContainer.innerHTML = this.product.images.map((image, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
                <img src="${image}" alt="${this.product.name} - View ${index + 1}">
            </div>
        `).join('');

        // Add thumbnail click events
        const thumbnails = thumbnailContainer.querySelectorAll('.thumbnail');
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                const index = parseInt(thumbnail.dataset.index);
                this.changeMainImage(index);
            });
        });
    }

    changeMainImage(index) {
        const mainImage = document.getElementById('mainProductImage');
        const thumbnails = document.querySelectorAll('.thumbnail');

        if (!mainImage || index >= this.product.images.length) return;

        // Update main image
        mainImage.src = this.product.images[index];

        // Update active thumbnail
        thumbnails.forEach(thumb => {
            thumb.classList.remove('active');
        });
        thumbnails[index].classList.add('active');
    }

    renderProductInfo() {
        const productInfoSection = document.getElementById('productInfoSection');
        if (!productInfoSection) return;

        const category = DataHelper.getCategoryById(this.product.category);

        productInfoSection.innerHTML = `
            <h1 class="product-title">${this.product.name}</h1>
            <p class="product-category">${category?.name || this.product.category}</p>
            
            <div class="product-rating-large">
                <div class="rating-stars">
                    ${DataHelper.generateStars(this.product.rating)}
                </div>
                <span class="rating-text">${this.product.rating} (${this.product.reviewCount} reviews)</span>
            </div>
            
            <div class="product-price-large">
                <span class="current-price-large">${DataHelper.formatPrice(this.product.price)}</span>
                ${this.product.originalPrice ?
                `<span class="original-price-large">${DataHelper.formatPrice(this.product.originalPrice)}</span>` :
                ''
            }
                ${this.product.discount ?
                `<span class="discount-large">${this.product.discount}% OFF</span>` :
                ''
            }
            </div>
            
            <p class="product-description" id="dynamicDescription">${this.product.description}</p>
            
            <div class="product-options">
                <div class="option-title">Select Size</div>
                <div class="size-options" id="sizeOptions">
                    ${this.product.sizes.map(size => `
                        <button class="size-option" data-size="${size}">${size}</button>
                    `).join('')}
                </div>
                <a href="#size-guide" class="size-guide-link">View Size Guide</a>
            </div>
            
            <div class="quantity-selector">
                <div class="option-title">Quantity</div>
                <button class="quantity-btn minus">-</button>
                <input type="number" class="quantity-input" value="${this.quantity}" min="1" max="${this.product.stock}">
                <button class="quantity-btn plus">+</button>
                <span class="stock-info">${this.product.stock} items in stock</span>
            </div>
            
            <div class="product-actions-large">
                <button class="btn btn-primary btn-lg add-to-cart-large">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
                <button class="wishlist-btn-large" title="Add to Wishlist">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            
            <div class="product-meta">
                <div class="meta-item">
                    <i class="fas fa-shipping-fast"></i>
                    <span>Free shipping on orders above ₹4999</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-undo"></i>
                    <span>Easy 15-day returns</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-shield-alt"></i>
                    <span>Authenticity guaranteed</span>
                </div>
            </div>
        `;

        // Update dynamic content
        document.getElementById('productFabric').textContent = this.product.fabric || 'Premium Fabric';
        document.getElementById('productColor').textContent = this.product.color || 'Various';
        document.getElementById('dynamicDescription').textContent = this.product.description;

        // Initialize size selection
        this.initializeSizeSelection();
        this.initializeQuantitySelector();
        this.initializeProductActions();
    }

    initializeSizeSelection() {
        const sizeOptions = document.querySelectorAll('.size-option');
        sizeOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove selected class from all options
                sizeOptions.forEach(opt => opt.classList.remove('selected'));

                // Add selected class to clicked option
                option.classList.add('selected');
                this.selectedSize = option.dataset.size;
            });
        });

        // Select first size by default if available
        if (sizeOptions.length > 0 && !this.selectedSize) {
            sizeOptions[0].click();
        }
    }

    initializeQuantitySelector() {
        const minusBtn = document.querySelector('.quantity-btn.minus');
        const plusBtn = document.querySelector('.quantity-btn.plus');
        const quantityInput = document.querySelector('.quantity-input');

        if (!minusBtn || !plusBtn || !quantityInput) return;

        minusBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            if (value > 1) {
                value--;
                quantityInput.value = value;
                this.quantity = value;
            }
        });

        plusBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            if (value < this.product.stock) {
                value++;
                quantityInput.value = value;
                this.quantity = value;
            } else {
                this.showNotification(`Only ${this.product.stock} items available in stock`, 'error');
            }
        });

        quantityInput.addEventListener('change', (e) => {
            let value = parseInt(e.target.value) || 1;

            if (value < 1) {
                value = 1;
                e.target.value = 1;
            } else if (value > this.product.stock) {
                value = this.product.stock;
                e.target.value = this.product.stock;
                this.showNotification(`Only ${this.product.stock} items available in stock`, 'error');
            }

            this.quantity = value;
        });
    }

    initializeProductActions() {
        // Add to cart button
        const addToCartBtn = document.querySelector('.add-to-cart-large');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                if (!this.selectedSize) {
                    this.showNotification('Please select a size', 'error');
                    return;
                }

                CartManager.addToCart(this.productId, this.selectedSize, this.quantity);
                this.showNotification('Product added to cart!', 'success');

                // Update button text temporarily
                const originalText = addToCartBtn.innerHTML;
                addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Added to Cart!';
                addToCartBtn.classList.add('added');

                setTimeout(() => {
                    addToCartBtn.innerHTML = originalText;
                    addToCartBtn.classList.remove('added');
                }, 2000);
            });
        }

        // Wishlist button
        const wishlistBtn = document.querySelector('.wishlist-btn-large');
        if (wishlistBtn) {
            // Check if product is in wishlist
            if (WishlistManager.isInWishlist(this.productId)) {
                const icon = wishlistBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-heart';
                }
                wishlistBtn.classList.add('active');
            }

            // Add click handler
            wishlistBtn.addEventListener('click', () => {
                const icon = wishlistBtn.querySelector('i');

                if (WishlistManager.isInWishlist(this.productId)) {
                    WishlistManager.removeFromWishlist(this.productId);
                    if (icon) {
                        icon.className = 'far fa-heart';
                    }
                    wishlistBtn.classList.remove('active');
                    this.showNotification('Removed from wishlist', 'info');
                } else {
                    WishlistManager.addToWishlist(this.productId);
                    if (icon) {
                        icon.className = 'fas fa-heart';
                    }
                    wishlistBtn.classList.add('active');
                    this.showNotification('Added to wishlist!', 'success');
                }
            });
        }
    }

    renderSizeGuide() {
        const sizeGuideTable = document.getElementById('sizeGuideTable');
        if (!sizeGuideTable) return;

        const sizes = DataHelper.getSizes();
        const sizeGuideHTML = sizes.map(size => `
            <tr>
                <td>${size.name} (${size.code})</td>
                <td>${size.chest}</td>
                <td>${size.waist}</td>
                <td>17-18</td>
                <td>52-54</td>
            </tr>
        `).join('');

        sizeGuideTable.innerHTML = sizeGuideHTML;
    }

    updateTabContent() {
        // Update product name in breadcrumbs
        const breadcrumbProduct = document.getElementById('breadcrumbProductName');
        if (breadcrumbProduct) {
            breadcrumbProduct.textContent = this.product.name;
        }

        // Update category link
        const categoryLink = document.getElementById('productCategoryLink');
        if (categoryLink) {
            categoryLink.textContent = DataHelper.getCategoryById(this.product.category)?.name || this.product.category;
            categoryLink.href = `shop.html?category=${this.product.category}`;
        }
    }

    loadRelatedProducts() {
        const relatedProductsContainer = document.getElementById('relatedProducts');
        if (!relatedProductsContainer) return;

        // Get products from same category (excluding current product)
        const relatedProducts = DataHelper.getProductsByCategory(this.product.category)
            .filter(product => product.id !== this.productId)
            .slice(0, 4); // Show maximum 4 related products

        if (relatedProducts.length === 0) {
            relatedProductsContainer.innerHTML = '<p class="no-related">No related products found.</p>';
            return;
        }

        relatedProductsContainer.innerHTML = relatedProducts.map(product => `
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
                    <button class="btn btn-primary add-to-cart-btn">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');

        // Initialize product card events for related products
        if (window.AltabiqueApp) {
            window.AltabiqueApp.initializeProductCardEvents();
        }
    }

    updateBreadcrumbs() {
        const breadcrumbProduct = document.getElementById('breadcrumbProductName');
        if (breadcrumbProduct) {
            breadcrumbProduct.textContent = this.product.name;
        }
    }

    setupEventListeners() {
        // Tab switching
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.dataset.tab;

                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update active content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabId}Tab`) {
                        content.classList.add('active');
                    }
                });

                // Scroll to tab content
                if (window.innerWidth <= 768) {
                    const tabContent = document.getElementById(`${tabId}Tab`);
                    if (tabContent) {
                        tabContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });

        // View all reviews button
        const viewAllReviewsBtn = document.querySelector('.view-all-reviews');
        if (viewAllReviewsBtn) {
            viewAllReviewsBtn.addEventListener('click', () => {
                const reviewsTab = document.querySelector('[data-tab="reviews"]');
                if (reviewsTab) {
                    reviewsTab.click();
                }
            });
        }
    }

    showProductNotFound() {
        const productContainer = document.querySelector('.product-container');
        if (productContainer) {
            productContainer.innerHTML = `
                <div class="product-not-found">
                    <i class="fas fa-exclamation-circle"></i>
                    <h2>Product Not Found</h2>
                    <p>The product you're looking for doesn't exist or has been removed.</p>
                    <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
        }
    }

    showNotification(message, type) {
        if (window.AltabiqueApp && window.AltabiqueApp.showNotification) {
            window.AltabiqueApp.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize product page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.product-details')) {
        window.ProductPage = new ProductPage();
    }
});