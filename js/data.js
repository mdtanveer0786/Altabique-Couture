// Altabique Couture - Product Data
// This file contains all product data and helper functions

const PRODUCTS_DATA = {
    categories: [
        { id: 'wedding-sherwanis', name: 'Wedding Sherwanis', count: 42 },
        { id: 'wedding-Blazers', name: 'Wedding Blazers', count: 28 },
        { id: 'festive-kurtas', name: 'Festive Kurtas', count: 68 },
        { id: 'festive-Blazers', name: 'Festive Blazers', count: 35 },
        { id: 'casual-kurtas', name: 'Casual Kurtas', count: 45 },
        { id: 'couture', name: 'Couture Line', count: 24 },
        { id: 'accessories', name: 'Accessories', count: 32 }
    ],

    products: [
        {
            id: 'PRD001',
            name: 'Royal Embroidered Sherwani',
            category: 'wedding-sherwanis',
            price: 24999,
            originalPrice: 34999,
            discount: 29,
            rating: 4.8,
            reviewCount: 128,
            images: [
                'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1594938374105-bd33d9f8e1a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Exquisite hand-embroidered sherwani with intricate zari work and premium silk fabric. Perfect for the royal groom.',
            fabric: 'Pure Silk with Zari Embroidery',
            color: 'Ivory & Gold',
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            featured: true,
            bestSeller: true,
            stock: 15,
            tags: ['wedding', 'premium', 'embroidery', 'silk']
        },
        {
            id: 'PRD002',
            name: 'Designer Festive Kurta Set',
            category: 'festive-kurtas',
            price: 8999,
            originalPrice: 12999,
            discount: 31,
            rating: 4.6,
            reviewCount: 89,
            images: [
                'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Contemporary kurta set with modern prints and comfortable cotton fabric. Ideal for festive occasions.',
            fabric: 'Premium Cotton',
            color: 'Navy Blue',
            sizes: ['M', 'L', 'XL'],
            featured: true,
            bestSeller: true,
            stock: 28,
            tags: ['festive', 'cotton', 'printed', 'modern']
        },
        {
            id: 'PRD003',
            name: 'Indo-Western Jacket',
            category: 'wedding-Blazers',
            price: 15999,
            originalPrice: 19999,
            discount: 20,
            rating: 4.7,
            reviewCount: 64,
            images: [
                'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Fusion jacket blending traditional embroidery with contemporary silhouettes.',
            fabric: 'Brocade with Velvet',
            color: 'Burgundy',
            sizes: ['S', 'M', 'L', 'XL'],
            featured: true,
            bestSeller: true,
            stock: 12,
            tags: ['fusion', 'jacket', 'embroidered', 'premium']
        },
        {
            id: 'PRD004',
            name: 'Casual Linen Kurta',
            category: 'casual-kurtas',
            price: 4999,
            originalPrice: 6999,
            discount: 29,
            rating: 4.4,
            reviewCount: 156,
            images: [
                'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Comfortable linen kurta perfect for daily wear and casual occasions.',
            fabric: 'Pure Linen',
            color: 'Beige',
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            featured: false,
            bestSeller: true,
            stock: 42,
            tags: ['casual', 'linen', 'comfort', 'daily-wear']
        },
        {
            id: 'PRD005',
            name: 'Couture Silk Sherwani',
            category: 'couture',
            price: 45999,
            originalPrice: 59999,
            discount: 23,
            rating: 4.9,
            reviewCount: 42,
            images: [
                'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Limited edition couture sherwani with handcrafted embroidery and Swarovski crystals.',
            fabric: 'Italian Silk with Crystal Work',
            color: 'Midnight Blue',
            sizes: ['M', 'L', 'XL'],
            featured: true,
            bestSeller: false,
            stock: 8,
            tags: ['couture', 'luxury', 'crystal', 'limited-edition']
        },
        {
            id: 'PRD006',
            name: 'Printed Festive Kurta',
            category: 'festive-kurtas',
            price: 7499,
            originalPrice: 9999,
            discount: 25,
            rating: 4.5,
            reviewCount: 93,
            images: [
                'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Vibrant printed kurta with traditional motifs for festive celebrations.',
            fabric: 'Chanderi Cotton',
            color: 'Maroon & Gold',
            sizes: ['S', 'M', 'L', 'XL'],
            featured: false,
            bestSeller: true,
            stock: 35,
            tags: ['festive', 'printed', 'traditional', 'vibrant']
        },
        {
            id: 'PRD007',
            name: 'Velvet Nehru Jacket',
            category: 'wedding-Blazers',
            price: 12999,
            originalPrice: 16999,
            discount: 24,
            rating: 4.6,
            reviewCount: 71,
            images: [
                'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1594938374105-bd33d9f8e1a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Elegant velvet Nehru jacket with minimal embroidery for sophisticated occasions.',
            fabric: 'Pure Velvet',
            color: 'Emerald Green',
            sizes: ['S', 'M', 'L'],
            featured: false,
            bestSeller: true,
            stock: 18,
            tags: ['jacket', 'velvet', 'nehru', 'elegant']
        },
        {
            id: 'PRD008',
            name: 'Cotton Silk Kurta Set',
            category: 'casual-kurtas',
            price: 6499,
            originalPrice: 8999,
            discount: 28,
            rating: 4.3,
            reviewCount: 124,
            images: [
                'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Comfortable cotton silk blend kurta set perfect for semi-formal occasions.',
            fabric: 'Cotton Silk Blend',
            color: 'Charcoal Grey',
            sizes: ['M', 'L', 'XL', 'XXL'],
            featured: true,
            bestSeller: false,
            stock: 27,
            tags: ['casual', 'cotton-silk', 'semi-formal', 'comfort']
        }
    ],

    sizes: [
        { code: 'S', name: 'Small', chest: '36-38', waist: '30-32' },
        { code: 'M', name: 'Medium', chest: '38-40', waist: '32-34' },
        { code: 'L', name: 'Large', chest: '40-42', waist: '34-36' },
        { code: 'XL', name: 'Extra Large', chest: '42-44', waist: '36-38' },
        { code: 'XXL', name: 'Double Extra Large', chest: '44-46', waist: '38-40' }
    ]
};

// Helper Functions
class DataHelper {
    static getAllProducts() {
        return PRODUCTS_DATA.products;
    }

    static getProductById(id) {
        return PRODUCTS_DATA.products.find(product => product.id === id);
    }

    static getProductsByCategory(category) {
        return PRODUCTS_DATA.products.filter(product => product.category === category);
    }

    static getFeaturedProducts() {
        return PRODUCTS_DATA.products.filter(product => product.featured);
    }

    static getBestSellers() {
        return PRODUCTS_DATA.products.filter(product => product.bestSeller);
    }

    static getCategories() {
        return PRODUCTS_DATA.categories;
    }

    static getCategoryById(id) {
        return PRODUCTS_DATA.categories.find(category => category.id === id);
    }

    static getSizes() {
        return PRODUCTS_DATA.sizes;
    }

    static searchProducts(query) {
        const searchTerm = query.toLowerCase();
        return PRODUCTS_DATA.products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    static filterProducts(filters) {
        let filtered = [...PRODUCTS_DATA.products];

        if (filters.query) {
            const query = filters.query.toLowerCase();
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.tags.some(tag => tag.toLowerCase().includes(query)) ||
                product.description.toLowerCase().includes(query)
            );
        }

        if (filters.category && filters.category !== 'all') {
            if (Array.isArray(filters.category)) {
                if (filters.category.length > 0) {
                    filtered = filtered.filter(product => filters.category.includes(product.category));
                }
            } else {
                filtered = filtered.filter(product => product.category === filters.category);
            }
        }

        if (filters.minPrice || filters.maxPrice) {
            const minPrice = filters.minPrice || 0;
            const maxPrice = filters.maxPrice || Infinity;
            filtered = filtered.filter(product =>
                product.price >= minPrice && product.price <= maxPrice
            );
        }

        if (filters.sizes && filters.sizes.length > 0) {
            filtered = filtered.filter(product =>
                filters.sizes.some(size => product.sizes.includes(size))
            );
        }

        if (filters.discount) {
            filtered = filtered.filter(product => product.discount >= filters.discount);
        }

        return filtered;
    }

    static sortProducts(products, sortBy) {
        const sorted = [...products];

        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'newest':
                return sorted.sort((a, b) => b.id.localeCompare(a.id));
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'discount':
                return sorted.sort((a, b) => b.discount - a.discount);
            default:
                return sorted;
        }
    }

    static formatPrice(price) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    }

    static generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }

        return stars;
    }
}

// Cart Management
class CartManager {
    static KEY = 'altabique_cart';

    static getCart() {
        const cart = localStorage.getItem(this.KEY);
        return cart ? JSON.parse(cart) : [];
    }

    static addToCart(productId, size, quantity = 1) {
        const cart = this.getCart();
        const product = DataHelper.getProductById(productId);

        if (!product) {
            throw new Error('Product not found');
        }

        const existingItem = cart.find(item =>
            item.productId === productId && item.size === size
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                productId,
                size,
                quantity,
                addedAt: new Date().toISOString()
            });
        }

        localStorage.setItem(this.KEY, JSON.stringify(cart));
        this.updateCartCount();
        return cart;
    }

    static removeFromCart(productId, size) {
        const cart = this.getCart();
        const updatedCart = cart.filter(item =>
            !(item.productId === productId && item.size === size)
        );

        localStorage.setItem(this.KEY, JSON.stringify(updatedCart));
        this.updateCartCount();
        return updatedCart;
    }

    static updateQuantity(productId, size, quantity) {
        const cart = this.getCart();
        const item = cart.find(item =>
            item.productId === productId && item.size === size
        );

        if (item) {
            if (quantity <= 0) {
                return this.removeFromCart(productId, size);
            }
            item.quantity = quantity;
        }

        localStorage.setItem(this.KEY, JSON.stringify(cart));
        this.updateCartCount();
        return cart;
    }

    static clearCart() {
        localStorage.removeItem(this.KEY);
        this.updateCartCount();
        return [];
    }

    static getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    }

    static getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => {
            const product = DataHelper.getProductById(item.productId);
            return total + (product.price * item.quantity);
        }, 0);
    }

    static getCartItemsWithDetails() {
        const cart = this.getCart();
        return cart.map(item => {
            const product = DataHelper.getProductById(item.productId);
            return {
                ...item,
                product: product,
                subtotal: product.price * item.quantity
            };
        });
    }

    static updateCartCount() {
        const count = this.getCartCount();
        const cartElements = document.querySelectorAll('.cart-count');
        cartElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }
}

// Wishlist Management
class WishlistManager {
    static KEY = 'altabique_wishlist';

    static getWishlist() {
        const wishlist = localStorage.getItem(this.KEY);
        return wishlist ? JSON.parse(wishlist) : [];
    }

    static addToWishlist(productId) {
        const wishlist = this.getWishlist();

        if (!wishlist.includes(productId)) {
            wishlist.push(productId);
            localStorage.setItem(this.KEY, JSON.stringify(wishlist));
        }

        this.updateWishlistCount();
        return wishlist;
    }

    static removeFromWishlist(productId) {
        const wishlist = this.getWishlist();
        const updatedWishlist = wishlist.filter(id => id !== productId);

        localStorage.setItem(this.KEY, JSON.stringify(updatedWishlist));
        this.updateWishlistCount();
        return updatedWishlist;
    }

    static isInWishlist(productId) {
        const wishlist = this.getWishlist();
        return wishlist.includes(productId);
    }

    static getWishlistCount() {
        return this.getWishlist().length;
    }

    static getWishlistProducts() {
        const wishlist = this.getWishlist();
        return wishlist.map(id => DataHelper.getProductById(id)).filter(Boolean);
    }

    static updateWishlistCount() {
        const count = this.getWishlistCount();
        const wishlistElements = document.querySelectorAll('.wishlist-count');
        wishlistElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    CartManager.updateCartCount();
    WishlistManager.updateWishlistCount();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PRODUCTS_DATA,
        DataHelper,
        CartManager,
        WishlistManager
    };
}