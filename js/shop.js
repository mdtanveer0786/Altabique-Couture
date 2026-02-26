// Altabique Couture - Shop Page JavaScript

class ShopPage {
    constructor() {
        this.currentPage = 1;
        this.itemsPerPage = 12;
        this.currentSort = 'featured';
        this.currentView = 'grid';
        this.filters = {
            category: null,
            minPrice: null,
            maxPrice: null,
            sizes: [],
            discount: null
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateFilters();
        this.parseUrlParams();
        this.setupMobileFilters();
    }

    setupMobileFilters() {
        const filterBtn = document.getElementById('filterMobileBtn');
        const closeBtn = document.getElementById('closeFilters');
        const sidebar = document.getElementById('filtersSidebar');

        if (filterBtn && sidebar) {
            filterBtn.addEventListener('click', () => {
                sidebar.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeBtn && sidebar) {
            closeBtn.addEventListener('click', () => {
                sidebar.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }

    loadProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        // Show skeleton loaders
        productsGrid.innerHTML = this.createSkeletonLoaders(8);

        // Get products based on filters
        let products = DataHelper.filterProducts(this.filters);

        // Sort products
        products = DataHelper.sortProducts(products, this.currentSort);

        // Get current page products
        const totalProducts = products.length;
        const totalPages = Math.ceil(totalProducts / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageProducts = products.slice(startIndex, endIndex);

        // Update results count
        this.updateResultsCount(totalProducts);

        // Render products
        setTimeout(() => {
            if (pageProducts.length === 0) {
                productsGrid.innerHTML = `
                    <div class="no-products">
                        <i class="fas fa-search"></i>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters or search criteria</p>
                        <button class="btn btn-primary" id="clearFiltersBtn">Clear All Filters</button>
                    </div>
                `;
            } else {
                productsGrid.innerHTML = pageProducts.map(product =>
                    this.createProductCard(product)
                ).join('');

                // Initialize product card events
                if (window.AltabiqueApp) {
                    window.AltabiqueApp.initializeProductCardEvents();
                }

                // Update view
                this.updateView();
            }

            // Render pagination
            this.renderPagination(totalProducts, totalPages);

        }, 500); // Simulate loading delay
    }

    createSkeletonLoaders(count) {
        let skeletonHTML = '';
        for (let i = 0; i < count; i++) {
            skeletonHTML += `
                <div class="skeleton-loader skeleton-product">
                    <div class="skeleton-product-image"></div>
                    <div class="skeleton-product-info">
                        <div class="skeleton-line short"></div>
                        <div class="skeleton-line medium"></div>
                        <div class="skeleton-line"></div>
                        <div class="skeleton-line short"></div>
                    </div>
                </div>
            `;
        }
        return skeletonHTML;
    }

    createProductCard(product) {
        const viewClass = this.currentView === 'list' ? 'list-view' : '';

        return `
            <div class="product-card ${viewClass}" data-product-id="${product.id}">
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

    updateResultsCount(count) {
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `Showing ${count} products`;
        }
    }

    renderPagination(totalProducts, totalPages) {
        const pagination = document.getElementById('pagination');
        if (!pagination) return;

        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }

        let paginationHTML = '';

        // Previous button
        paginationHTML += `
            <button class="pagination-btn prev ${this.currentPage === 1 ? 'disabled' : ''}" 
                    ${this.currentPage === 1 ? 'disabled' : ''}>
                <i class="fas fa-chevron-left"></i>
            </button>
        `;

        // Page numbers
        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        // First page
        if (startPage > 1) {
            paginationHTML += `
                <button class="pagination-btn" data-page="1">1</button>
                ${startPage > 2 ? '<span class="pagination-dots">...</span>' : ''}
            `;
        }

        // Page numbers
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="pagination-btn ${i === this.currentPage ? 'active' : ''}" 
                        data-page="${i}">
                    ${i}
                </button>
            `;
        }

        // Last page
        if (endPage < totalPages) {
            paginationHTML += `
                ${endPage < totalPages - 1 ? '<span class="pagination-dots">...</span>' : ''}
                <button class="pagination-btn" data-page="${totalPages}">${totalPages}</button>
            `;
        }

        // Next button
        paginationHTML += `
            <button class="pagination-btn next ${this.currentPage === totalPages ? 'disabled' : ''}" 
                    ${this.currentPage === totalPages ? 'disabled' : ''}>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

        pagination.innerHTML = paginationHTML;

        // Add event listeners
        this.attachPaginationEvents();
    }

    attachPaginationEvents() {
        const paginationBtns = document.querySelectorAll('.pagination-btn:not(.disabled)');
        paginationBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('prev')) {
                    this.currentPage--;
                } else if (btn.classList.contains('next')) {
                    this.currentPage++;
                } else if (btn.dataset.page) {
                    this.currentPage = parseInt(btn.dataset.page);
                }

                this.loadProducts();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    populateFilters() {
        this.populateCategories();
        this.populateSizes();
        this.setupPriceSlider();
    }

    populateCategories() {
        const categoryFilter = document.getElementById('categoryFilter');
        if (!categoryFilter) return;

        const categories = DataHelper.getCategories();
        const categoryHTML = categories.map(category => `
            <li>
                <label>
                    <input type="checkbox" value="${category.id}" data-filter="category">
                    <span>${category.name}</span>
                    <span class="filter-count">(${category.count})</span>
                </label>
            </li>
        `).join('');

        categoryFilter.innerHTML = categoryHTML;
    }

    populateSizes() {
        const sizeFilter = document.getElementById('sizeFilter');
        if (!sizeFilter) return;

        const sizes = DataHelper.getSizes();
        const sizeHTML = sizes.map(size => `
            <li>
                <label>
                    <input type="checkbox" value="${size.code}" data-filter="size">
                    <span>${size.name}</span>
                </label>
            </li>
        `).join('');

        sizeFilter.innerHTML = sizeHTML;
    }

    setupPriceSlider() {
        const minSlider = document.getElementById('priceSliderMin');
        const maxSlider = document.getElementById('priceSliderMax');
        const minPriceInput = document.getElementById('minPrice');
        const maxPriceInput = document.getElementById('maxPrice');
        const priceMinValue = document.getElementById('priceMinValue');
        const priceMaxValue = document.getElementById('priceMaxValue');
        const track = document.querySelector('.price-slider .track');

        if (!minSlider || !maxSlider) return;

        const updatePriceSlider = () => {
            const minVal = parseInt(minSlider.value);
            const maxVal = parseInt(maxSlider.value);

            // Update track position
            const minPercent = (minVal / 100000) * 100;
            const maxPercent = (maxVal / 100000) * 100;
            track.style.left = `${minPercent}%`;
            track.style.width = `${maxPercent - minPercent}%`;

            // Update display values
            priceMinValue.textContent = minVal.toLocaleString();
            priceMaxValue.textContent = maxVal.toLocaleString();

            // Update input fields
            if (minPriceInput) minPriceInput.value = minVal;
            if (maxPriceInput) maxPriceInput.value = maxVal;

            // Update filters
            this.filters.minPrice = minVal;
            this.filters.maxPrice = maxVal;
        };

        minSlider.addEventListener('input', updatePriceSlider);
        maxSlider.addEventListener('input', updatePriceSlider);

        minPriceInput?.addEventListener('input', (e) => {
            let value = parseInt(e.target.value) || 0;
            value = Math.min(value, maxSlider.value);
            minSlider.value = value;
            updatePriceSlider();
        });

        maxPriceInput?.addEventListener('input', (e) => {
            let value = parseInt(e.target.value) || 100000;
            value = Math.max(value, minSlider.value);
            maxSlider.value = value;
            updatePriceSlider();
        });

        // Initial update
        updatePriceSlider();
    }

    setupEventListeners() {
        // Sort select
        const sortSelect = document.getElementById('sortOptions');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.currentPage = 1;
                this.loadProducts();
            });
        }

        // View options
        const viewButtons = document.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                viewButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentView = btn.dataset.view;
                this.updateView();
            });
        });

        // Apply filters button
        const applyFiltersBtn = document.getElementById('applyFilters');
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', () => {
                this.collectFilters();
                this.currentPage = 1;
                this.loadProducts();
                this.showNotification('Filters applied', 'success');
                
                // Close sidebar on mobile
                const sidebar = document.getElementById('filtersSidebar');
                if (sidebar && window.innerWidth < 992) {
                    sidebar.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }

        // Clear filters button
        const clearFiltersBtn = document.getElementById('clearFilters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                this.clearFilters();
                this.loadProducts();
                this.showNotification('Filters cleared', 'info');
                
                // Close sidebar on mobile
                const sidebar = document.getElementById('filtersSidebar');
                if (sidebar && window.innerWidth < 992) {
                    sidebar.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }

        // Filter checkboxes
        document.addEventListener('change', (e) => {
            if (e.target.matches('input[data-filter]')) {
                // Auto-apply filter for some filters
                if (e.target.dataset.filter === 'category') {
                    this.collectFilters();
                    this.currentPage = 1;
                    this.loadProducts();
                    
                    // Close sidebar on mobile
                    const sidebar = document.getElementById('filtersSidebar');
                    if (sidebar && window.innerWidth < 992) {
                        sidebar.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            }
        });

        // Clear filters button in no products state
        document.addEventListener('click', (e) => {
            if (e.target.id === 'clearFiltersBtn' || e.target.closest('#clearFiltersBtn')) {
                this.clearFilters();
                this.loadProducts();
                this.showNotification('Filters cleared', 'info');
            }
        });
    }

    collectFilters() {
        // Reset filters
        this.filters = {
            category: null,
            minPrice: null,
            maxPrice: null,
            sizes: [],
            discount: null
        };

        // Collect category filters
        const categoryCheckboxes = document.querySelectorAll('input[data-filter="category"]:checked');
        if (categoryCheckboxes.length > 0) {
            this.filters.category = Array.from(categoryCheckboxes).map(cb => cb.value);
        }

        // Collect size filters
        const sizeCheckboxes = document.querySelectorAll('input[data-filter="size"]:checked');
        this.filters.sizes = Array.from(sizeCheckboxes).map(cb => cb.value);

        // Collect discount filters
        const discountCheckboxes = document.querySelectorAll('input[data-filter="discount"]:checked');
        if (discountCheckboxes.length > 0) {
            // Get the highest discount filter
            const discounts = Array.from(discountCheckboxes).map(cb => parseInt(cb.value));
            this.filters.discount = Math.max(...discounts);
        }

        // Price filters are already set by the slider
    }

    clearFilters() {
        // Reset all checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.checked = false;
        });

        // Reset price slider
        const minSlider = document.getElementById('priceSliderMin');
        const maxSlider = document.getElementById('priceSliderMax');
        if (minSlider && maxSlider) {
            minSlider.value = 0;
            maxSlider.value = 100000;
            this.setupPriceSlider(); // Reinitialize to update display
        }

        // Reset price inputs
        const minPriceInput = document.getElementById('minPrice');
        const maxPriceInput = document.getElementById('maxPrice');
        if (minPriceInput) minPriceInput.value = '';
        if (maxPriceInput) maxPriceInput.value = '';

        // Reset filters
        this.filters = {
            category: null,
            minPrice: null,
            maxPrice: null,
            sizes: [],
            discount: null
        };

        // Reset URL params
        const url = new URL(window.location);
        url.search = '';
        window.history.replaceState({}, '', url);
    }

    updateView() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.classList.remove('grid-view', 'list-view');
        productsGrid.classList.add(this.currentView + '-view');

        // Update product cards for list view
        const productCards = productsGrid.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.classList.remove('grid-view', 'list-view');
            card.classList.add(this.currentView + '-view');
        });
    }

    parseUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);

        // Category from URL
        const category = urlParams.get('category');
        if (category) {
            this.filters.category = category;
            // Check the corresponding checkbox
            setTimeout(() => {
                const checkbox = document.querySelector(`input[data-filter="category"][value="${category}"]`);
                if (checkbox) {
                    checkbox.checked = true;
                }
            }, 100);
        }

        // Search query from URL
        const searchQuery = urlParams.get('q');
        if (searchQuery) {
            this.filters.query = searchQuery;
            document.querySelector('.page-subtitle').textContent = `Search results for: "${searchQuery}"`;
        }

        // Load products with initial filters
        this.loadProducts();
    }

    showNotification(message, type) {
        if (window.AltabiqueApp && window.AltabiqueApp.showNotification) {
            window.AltabiqueApp.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize shop page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.shop-section')) {
        window.ShopPage = new ShopPage();
    }
});