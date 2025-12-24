// Altabique Couture - Checkout Page JavaScript

class CheckoutPage {
    constructor() {
        this.cartItems = [];
        this.shippingCost = 0;
        this.init();
    }

    init() {
        this.loadCartItems();
        this.setupEventListeners();
        this.updateOrderSummary();
        this.setupFormValidation();
    }

    loadCartItems() {
        this.cartItems = CartManager.getCartItemsWithDetails();

        if (this.cartItems.length === 0) {
            // Redirect to cart if empty
            setTimeout(() => {
                window.location.href = 'cart.html';
            }, 1000);
            return;
        }

        this.renderOrderItems();
    }

    renderOrderItems() {
        const orderItemsContainer = document.getElementById('checkoutOrderItems');
        if (!orderItemsContainer) return;

        if (this.cartItems.length === 0) {
            orderItemsContainer.innerHTML = '<p class="no-items">No items in cart</p>';
            return;
        }

        orderItemsContainer.innerHTML = this.cartItems.map(item => this.createOrderItemHTML(item)).join('');
    }

    createOrderItemHTML(item) {
        const product = item.product;
        const subtotal = product.price * item.quantity;

        return `
            <div class="order-item">
                <div class="order-item-image">
                    <img src="${product.images[0]}" alt="${product.name}">
                </div>
                <div class="order-item-details">
                    <div class="order-item-name">${product.name}</div>
                    <div class="order-item-meta">
                        Size: ${item.size} | Qty: ${item.quantity}
                    </div>
                </div>
                <div class="order-item-price">
                    ${DataHelper.formatPrice(subtotal)}
                </div>
            </div>
        `;
    }

    updateOrderSummary() {
        const subtotal = this.cartItems.reduce((sum, item) =>
            sum + (item.product.price * item.quantity), 0
        );

        // Calculate shipping (free over ₹4999)
        this.shippingCost = subtotal > 4999 ? 0 : 199;

        // Calculate tax (18% GST)
        const tax = subtotal * 0.18;

        // Calculate total
        const total = subtotal + this.shippingCost + tax;

        // Update DOM elements
        const subtotalElement = document.getElementById('checkoutSubtotal');
        const shippingElement = document.getElementById('checkoutShipping');
        const taxElement = document.getElementById('checkoutTax');
        const totalElement = document.getElementById('checkoutTotal');

        if (subtotalElement) subtotalElement.textContent = DataHelper.formatPrice(subtotal);
        if (shippingElement) shippingElement.textContent = this.shippingCost === 0 ? 'Free' : DataHelper.formatPrice(this.shippingCost);
        if (taxElement) taxElement.textContent = DataHelper.formatPrice(tax);
        if (totalElement) totalElement.textContent = DataHelper.formatPrice(total);
    }

    setupEventListeners() {
        // Shipping option selection
        const shippingOptions = document.querySelectorAll('.shipping-option');
        shippingOptions.forEach(option => {
            const radio = option.querySelector('input[type="radio"]');
            if (radio) {
                radio.addEventListener('change', (e) => {
                    // Update selected class
                    shippingOptions.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');

                    // Update shipping cost
                    const shippingValue = e.target.value;
                    this.updateShippingCost(shippingValue);
                });
            }
        });

        // Continue to shipping button
        const continueBtn = document.getElementById('continueShipping');
        if (continueBtn) {
            continueBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.validateForm()) {
                    this.proceedToShipping();
                }
            });
        }

        // Form input validation
        const formInputs = document.querySelectorAll('.form-input[required]');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });

        // PIN code validation
        const pincodeInput = document.getElementById('pincode');
        if (pincodeInput) {
            pincodeInput.addEventListener('input', (e) => {
                const value = e.target.value.replace(/\D/g, '').substring(0, 6);
                e.target.value = value;
            });
        }
    }

    updateShippingCost(shippingMethod) {
        switch (shippingMethod) {
            case 'standard':
                this.shippingCost = this.cartItems.reduce((sum, item) =>
                    sum + (item.product.price * item.quantity), 0
                ) > 4999 ? 0 : 199;
                break;
            case 'express':
                this.shippingCost = 299;
                break;
            case 'next-day':
                this.shippingCost = 599;
                break;
        }

        this.updateOrderSummary();
    }

    setupFormValidation() {
        const form = document.getElementById('checkoutForm');
        if (!form) return;

        // Add validation for PIN code
        const pincodeInput = document.getElementById('pincode');
        if (pincodeInput) {
            pincodeInput.addEventListener('input', (e) => {
                const value = e.target.value;
                if (value.length === 6) {
                    this.validatePincode(value);
                }
            });
        }
    }

    validateField(field) {
        this.clearFieldError(field);

        let isValid = true;
        let errorMessage = '';

        // Check required fields
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && field.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation
        if (field.type === 'tel' && field.value.trim()) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // PIN code validation
        if (field.id === 'pincode' && field.value.trim()) {
            if (field.value.length !== 6) {
                isValid = false;
                errorMessage = 'PIN code must be 6 digits';
            } else if (!/^\d{6}$/.test(field.value)) {
                isValid = false;
                errorMessage = 'PIN code must contain only numbers';
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentElement.querySelector('.form-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    showFieldError(field, message) {
        field.classList.add('error');

        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        field.parentElement.appendChild(errorElement);
    }

    validateForm() {
        let isValid = true;

        // Validate all required fields
        const requiredFields = document.querySelectorAll('.form-input[required]');
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        // Validate shipping option is selected
        const shippingSelected = document.querySelector('.shipping-option.selected');
        if (!shippingSelected) {
            isValid = false;
            this.showNotification('Please select a shipping method', 'error');
        }

        return isValid;
    }

    async validatePincode(pincode) {
        // In a real implementation, you would make an API call to validate PIN code
        // For now, we'll simulate with a timeout

        const pincodeInput = document.getElementById('pincode');
        if (!pincodeInput) return;

        // Show loading state
        pincodeInput.classList.add('loading');

        // Simulate API call
        setTimeout(() => {
            pincodeInput.classList.remove('loading');

            // Mock validation - assume all 6-digit codes are valid
            if (pincode.length === 6 && /^\d{6}$/.test(pincode)) {
                pincodeInput.classList.remove('error');
                pincodeInput.classList.add('valid');

                // Clear any existing error
                this.clearFieldError(pincodeInput);
            } else {
                pincodeInput.classList.remove('valid');
                this.showFieldError(pincodeInput, 'Invalid PIN code');
            }
        }, 1000);
    }

    proceedToShipping() {
        // Collect form data
        const formData = {
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value,
            country: document.getElementById('country').value,
            shipping: document.querySelector('input[name="shipping"]:checked').value,
            saveAddress: document.getElementById('saveAddress').checked
        };

        // Save to localStorage for next steps
        localStorage.setItem('altabique_checkout_info', JSON.stringify(formData));

        // Show success message
        this.showNotification('Information saved! Proceeding to shipping...', 'success');

        // In a real implementation, you would proceed to the next checkout step
        // For now, simulate a redirect
        setTimeout(() => {
            // Update progress step
            const currentStep = document.querySelector('.step[data-step="2"]');
            if (currentStep) {
                currentStep.classList.add('completed');
                currentStep.nextElementSibling?.classList.add('active');
            }

            // Show shipping step (simulated)
            this.showShippingStep();
        }, 1500);
    }

    showShippingStep() {
        // In a complete implementation, this would show the shipping step
        // For now, we'll just show a message
        this.showNotification('Shipping step would be displayed here', 'info');

        // You would typically update the UI to show shipping options
        // and then proceed to payment
    }

    showNotification(message, type) {
        if (window.AltabiqueApp && window.AltabiqueApp.showNotification) {
            window.AltabiqueApp.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize checkout page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.checkout-page')) {
        window.CheckoutPage = new CheckoutPage();
    }
});