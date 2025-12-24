// Altabique Couture - Wishlist JavaScript
// Handles wishlist functionality

class WishlistManagerExtended {
    constructor() {
        this.init();
    }

    init() {
        this.setupWishlistButtons();
        this.setupWishlistPage();
    }

    setupWishlistButtons() {
        // Update wishlist button states based on current wishlist
        const wishlistButtons = document.querySelectorAll('.wishlist-btn, .wishlist-btn-large');

        wishlistButtons.forEach(button => {
            const productCard = button.closest('.product-card, .product-info-section');
            if (productCard) {
                const productId = productCard.dataset.productId;
                if (productId && WishlistManager.isInWishlist(productId)) {
                    const icon = button.querySelector('i');
                    if (icon) {
                        icon.className = 'fas fa-heart';
                    }
                    button.classList.add('active');
                }
            }
        });

        // Add click handlers to wishlist buttons
        document.addEventListener('click', (e) => {
            const wishlistBtn = e.target.closest('.wishlist-btn, .wishlist-btn-large');
            if (wishlistBtn) {
                e.preventDefault();
                e.stopPropagation();

                const productCard = wishlistBtn.closest('.product-card, .product-info-section');
                if (productCard) {
                    const productId = productCard.dataset.productId;
                    this.toggleWishlist(productId, wishlistBtn);
                }
            }
        });
    }

    toggleWishlist(productId, button) {
        if (!productId) return;

        const icon = button.querySelector('i');
        const isInWishlist = WishlistManager.isInWishlist(productId);

        if (isInWishlist) {
            WishlistManager.removeFromWishlist(productId);
            if (icon) {
                icon.className = button.classList.contains('wishlist-btn-large') ? 'far fa-heart' : 'far fa-heart';
            }
            button.classList.remove('active');
            this.showNotification('Removed from wishlist', 'info');
        } else {
            WishlistManager.addToWishlist(productId);
            if (icon) {
                icon.className = 'fas fa-heart';
            }
            button.classList.add('active');
            this.showNotification('Added to wishlist!', 'success');
        }
    }

    setupWishlistPage() {
        const wishlistPage = document.querySelector('.wishlist-page');
        if (!wishlistPage) return;

        this.loadWishlistProducts();
    }

    loadWishlistProducts() {
        const wishlistGrid = document.getElementById('wishlistGrid');
        if (!wishlistGrid) return;

        const wishlistProducts = WishlistManager.getWishlistProducts();

        if (wishlistProducts.length === 0) {
            wishlistGrid.innerHTML = `
                <div class="empty-wishlist">
                    <i class="far fa-heart empty-wishlist-icon"></i>
                    <h3>Your wishlist is empty</h3>
                    <p>Save your favorite items here for later</p>
                    <a href="shop.html" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            return;
        }

        wishlistGrid.innerHTML = wishlistProducts.map(product => this.createWishlistProductCard(product)).join('');
        this.attachWishlistPageEventListeners();
    }

    createWishlistProductCard(product) {
        return `
            <div class="product-card" data-product-id="${product.id}">
                ${product.discount ? `<span class="product-badge">${product.discount}% OFF</span>` : ''}
                <div class="product-image">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                    <div class="product-actions">
                        <button class="action-btn remove-wishlist-btn" title="Remove from Wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="action-btn quick-view-btn" title="Quick View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn add-to-cart-wishlist" title="Add to Cart">
                            <i class="fas fa-shopping-bag"></i>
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

    attachWishlistPageEventListeners() {
        // Remove from wishlist buttons
        const removeButtons = document.querySelectorAll('.remove-wishlist-btn');
        removeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = button.closest('.product-card');
                const productId = productCard.dataset.productId;

                WishlistManager.removeFromWishlist(productId);
                this.loadWishlistProducts();
                this.showNotification('Removed from wishlist', 'info');
            });
        });

        // Add to cart buttons
        const addToCartButtons = document.querySelectorAll('.add-to-cart-btn, .add-to-cart-wishlist');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = button.closest('.product-card');
                const productId = productCard.dataset.productId;

                // In a real implementation, you would show a size selector
                // For now, add the first available size
                const product = DataHelper.getProductById(productId);
                if (product && product.sizes.length > 0) {
                    CartManager.addToCart(productId, product.sizes[0]);
                    this.showNotification('Product added to cart!', 'success');

                    // Update button text temporarily
                    if (button.classList.contains('add-to-cart-btn')) {
                        const originalText = button.innerHTML;
                        button.innerHTML = '<i class="fas fa-check"></i> Added!';
                        button.classList.add('added');

                        setTimeout(() => {
                            button.innerHTML = originalText;
                            button.classList.remove('added');
                        }, 2000);
                    }
                }
            });
        });

        // Quick view buttons
        const quickViewButtons = document.querySelectorAll('.quick-view-btn');
        quickViewButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const productCard = button.closest('.product-card');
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

    showNotification(message, type) {
        // Use the notification system from main.js if available
        if (window.AltabiqueApp && window.AltabiqueApp.showNotification) {
            window.AltabiqueApp.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize wishlist functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.WishlistManagerExtended = new WishlistManagerExtended();
});