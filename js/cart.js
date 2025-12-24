// Altabique Couture - Enhanced Cart Page JavaScript

class EnhancedCartPage {
    constructor() {
        this.cartItems = [];
        this.init();
    }

    init() {
        this.loadCart();
        this.setupEventListeners();
        this.loadRecentlyViewed();
    }

    loadCart() {
        this.cartItems = CartManager.getCartItemsWithDetails();
        this.renderCart();
        this.updateSummary();
    }

    renderCart() {
        const cartItemsContainer = document.getElementById('cartItemsContainer');
        const emptyCartElement = document.getElementById('emptyCart');
        const cartItemCountElement = document.getElementById('cartItemCount');

        if (!cartItemsContainer || !emptyCartElement) return;

        if (this.cartItems.length === 0) {
            // Show empty cart state
            cartItemsContainer.style.display = 'none';
            emptyCartElement.style.display = 'block';
            if (cartItemCountElement) {
                cartItemCountElement.textContent = '0';
            }
            return;
        }

        // Show cart items
        cartItemsContainer.style.display = 'block';
        emptyCartElement.style.display = 'none';

        // Update item count
        const totalItems = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
        if (cartItemCountElement) {
            cartItemCountElement.textContent = totalItems;
        }

        // Render cart items
        cartItemsContainer.innerHTML = this.cartItems.map(item => this.createCartItemHTML(item)).join('');

        // Attach event listeners to cart items
        this.attachCartItemEventListeners();
    }

    createCartItemHTML(item) {
        const product = item.product;
        const subtotal = product.price * item.quantity;

        return `
            <div class="cart-item" data-product-id="${product.id}" data-size="${item.size}">
                <div class="cart-item-image">
                    <img src="${product.images[0]}" alt="${product.name}">
                    ${item.quantity > 1 ? `<span class="quantity-badge">${item.quantity}</span>` : ''}
                </div>
                
                <div class="cart-item-details">
                    <h3 class="cart-item-title">
                        <a href="product.html?id=${product.id}">${product.name}</a>
                    </h3>
                    <p class="cart-item-category">${DataHelper.getCategoryById(product.category)?.name || product.category}</p>
                    
                    <div class="cart-item-attributes">
                        <span class="attribute size">Size: ${item.size}</span>
                        <span class="attribute color">Color: ${product.color || 'Standard'}</span>
                    </div>
                    
                    <div class="cart-item-actions">
                        <button class="action-btn move-to-wishlist" title="Move to Wishlist">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="action-btn remove-item" title="Remove Item">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="qty-btn minus" ${item.quantity <= 1 ? 'disabled' : ''}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="qty-input" value="${item.quantity}" min="1" max="${product.stock}">
                        <button class="qty-btn plus" ${item.quantity >= product.stock ? 'disabled' : ''}>
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    
                    <div class="stock-info">
                        ${product.stock < 10 ?
                `<span class="low-stock">Only ${product.stock} left</span>` :
                `<span class="in-stock">In stock</span>`
            }
                    </div>
                </div>
                
                <div class="cart-item-pricing">
                    <div class="price-display">
                        <span class="current-price">${DataHelper.formatPrice(subtotal)}</span>
                        ${product.originalPrice ?
                `<span class="original-price">${DataHelper.formatPrice(product.originalPrice * item.quantity)}</span>` :
                ''
            }
                    </div>
                    
                    ${product.discount ?
                `<div class="savings">You save ${DataHelper.formatPrice((product.originalPrice - product.price) * item.quantity)}</div>` :
                ''
            }
                </div>
            </div>
        `;
    }

    attachCartItemEventListeners() {
        // Quantity controls
        const minusButtons = document.querySelectorAll('.qty-btn.minus');
        const plusButtons = document.querySelectorAll('.qty-btn.plus');
        const qtyInputs = document.querySelectorAll('.qty-input');
        const removeButtons = document.querySelectorAll('.remove-item');
        const wishlistButtons = document.querySelectorAll('.move-to-wishlist');

        minusButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const cartItem = e.target.closest('.cart-item');
                this.updateQuantity(cartItem, -1);
            });
        });

        plusButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const cartItem = e.target.closest('.cart-item');
                this.updateQuantity(cartItem, 1);
            });
        });

        qtyInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const cartItem = e.target.closest('.cart-item');
                const newQuantity = parseInt(e.target.value);

                if (isNaN(newQuantity) || newQuantity < 1) {
                    e.target.value = 1;
                    this.updateQuantity(cartItem, 0, 1);
                } else {
                    this.updateQuantity(cartItem, 0, newQuantity);
                }
            });
        });

        removeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const cartItem = e.target.closest('.cart-item');
                this.removeItem(cartItem);
            });
        });

        wishlistButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const cartItem = e.target.closest('.cart-item');
                this.moveToWishlist(cartItem);
            });
        });
    }

    updateQuantity(cartItemElement, change, newQuantity = null) {
        const productId = cartItemElement.dataset.productId;
        const size = cartItemElement.dataset.size;

        const cartItem = this.cartItems.find(item =>
            item.productId === productId && item.size === size
        );

        if (!cartItem) return;

        let quantity = newQuantity !== null ? newQuantity : cartItem.quantity + change;
        quantity = Math.max(1, Math.min(quantity, cartItem.product.stock));

        if (quantity !== cartItem.quantity) {
            CartManager.updateQuantity(productId, size, quantity);
            this.loadCart();
            this.showNotification('Cart updated', 'success');
        }
    }

    removeItem(cartItemElement) {
        const productId = cartItemElement.dataset.productId;
        const size = cartItemElement.dataset.size;

        CartManager.removeFromCart(productId, size);
        this.loadCart();
        this.showNotification('Item removed from cart', 'info');
    }

    moveToWishlist(cartItemElement) {
        const productId = cartItemElement.dataset.productId;
        const size = cartItemElement.dataset.size;

        // Add to wishlist
        WishlistManager.addToWishlist(productId);

        // Remove from cart
        CartManager.removeFromCart(productId, size);

        this.loadCart();
        this.showNotification('Moved to wishlist', 'success');
    }

    updateSummary() {
        const subtotal = this.cartItems.reduce((sum, item) =>
            sum + (item.product.price * item.quantity), 0
        );

        const shipping = subtotal > 4999 ? 0 : 199;
        const tax = subtotal * 0.18; // 18% GST
        const total = subtotal + shipping + tax;

        // Update summary elements
        const subtotalElement = document.getElementById('subtotal');
        const shippingElement = document.getElementById('shipping');
        const taxElement = document.getElementById('tax');
        const totalElement = document.getElementById('total');
        const checkoutBtn = document.getElementById('checkoutBtn');

        if (subtotalElement) subtotalElement.textContent = DataHelper.formatPrice(subtotal);
        if (shippingElement) shippingElement.textContent = shipping === 0 ? 'FREE' : DataHelper.formatPrice(shipping);
        if (taxElement) taxElement.textContent = DataHelper.formatPrice(tax);
        if (totalElement) totalElement.textContent = DataHelper.formatPrice(total);

        // Update checkout button state
        if (checkoutBtn) {
            if (this.cartItems.length === 0) {
                checkoutBtn.disabled = true;
                checkoutBtn.classList.add('disabled');
                checkoutBtn.textContent = 'Cart is Empty';
            } else {
                checkoutBtn.disabled = false;
                checkoutBtn.classList.remove('disabled');
                checkoutBtn.textContent = `Proceed to Checkout - ${DataHelper.formatPrice(total)}`;
            }
        }
    }

    setupEventListeners() {
        // Clear cart button
        const clearCartBtn = document.getElementById('clearCartBtn');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => {
                if (this.cartItems.length === 0) {
                    this.showNotification('Your cart is already empty', 'info');
                    return;
                }

                if (confirm('Are you sure you want to clear your cart?')) {
                    CartManager.clearCart();
                    this.loadCart();
                    this.showNotification('Cart cleared', 'info');
                }
            });
        }

        // Continue shopping button
        const continueShoppingBtn = document.querySelector('.continue-shopping');
        if (continueShoppingBtn) {
            continueShoppingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.history.back();
            });
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', (e) => {
                if (this.cartItems.length === 0) {
                    e.preventDefault();
                    this.showNotification('Please add items to your cart before checkout', 'error');
                }
            });
        }
    }

    loadRecentlyViewed() {
        const recentlyViewedContainer = document.getElementById('recentlyViewed');
        if (!recentlyViewedContainer) return;

        // Get recently viewed from localStorage
        const recentlyViewed = JSON.parse(localStorage.getItem('altabique_recently_viewed') || '[]');

        if (recentlyViewed.length === 0) {
            // Show some featured products instead
            const featuredProducts = DataHelper.getFeaturedProducts().slice(0, 4);
            this.renderProductGrid(recentlyViewedContainer, featuredProducts);
            return;
        }

        // Get products from recently viewed IDs
        const products = recentlyViewed
            .map(id => DataHelper.getProductById(id))
            .filter(Boolean)
            .slice(0, 4);

        this.renderProductGrid(recentlyViewedContainer, products);
    }

    renderProductGrid(container, products) {
        if (products.length === 0) {
            container.innerHTML = '<p class="no-products">No recently viewed items.</p>';
            return;
        }

        container.innerHTML = products.map(product => `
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

        // Initialize product card events
        if (window.AltabiqueApp) {
            window.AltabiqueApp.initializeProductCardEvents();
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

// Initialize enhanced cart page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.cart-section')) {
        window.EnhancedCartPage = new EnhancedCartPage();
    }
});