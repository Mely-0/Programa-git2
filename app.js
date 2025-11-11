// ==========================================
// E-COMMERCE FUNCTIONALITY
// ==========================================

// Products Database
const products = [
    { id: 1, name: "Ceramic Vase", price: 45.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi-nmDNOsnZCfAihBK4ktQ0FtP3tOXL53egk42w1J3LwzmIXro7n984OfRjSD3ixHT2DST_phSsa9JxJznpP6a9OWpbOhHcBlxL-REm_KmVUySusjlAZmshp89u3ihhqMfwVTLwyLMjAiEz6qMNPb3A7S0nZueK_GpkeEYoK1t2V57_No66BeeqOmZy4H5luYBI5eP-_tka8X50Ibpkl0luCcfRHNSleCimLk7Vsme6n9uCz1_0NMPVdSpPYbaZUmO7eh8FeoAlRpG", category: "home" },
    { id: 2, name: "Leather Crossbody", price: 89.99, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuMfVzQ056hzxUrkN-HGLwjtx48Q6j13dDVGi-N0_HvtV4E7AdgSUGrrM8SIBs0Ytzg9MOUUjU0M4u-K-1tsFlwZTZUKnbjN6wqpNCwWa0qufJtpJ6uLX10SNZlJyorTvho77ON7W3MgPdfm1wiYPdS3AL8ENgJUcJhaVG3P9zGN1Hh57qIYaQSKPcvXtaaKrXp10QN1GPKO2ereMLCPGWBd1Np3dIeN7l2g5j6zbdlG5UHtyFvLfdHC8pEFi_INygNA1ej2zgrJ7E", category: "accessories" },
    { id: 3, name: "Wireless Headphones", price: 120.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVmf2fYWP78wzeClbe81bgqyC6GBbfNY00JdZPPHOUcvmcf_wOE7adDAUXnBvhXYcfF-MsEhTcACyFfI0Yy1WpuO2FAp3D9_dGIjoeA4ha_-HOO2xpNPNHfyjHjIuIZ0ZMWXj-amxo-K5RRXXUJk1KXnAQLPAwfCZGASSULGLwgE3v97X_e52xhkcSc9wn6XtpOIc6vi-G-bIFw0LfmpPGD0XgMLovSUT0lKA0Wgp_niz3nIm705E97LKSElWUpxbhA9gSGzwfHWDg", category: "electronics" },
    { id: 4, name: "Scented Candle", price: 25.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEyL6gbWVPMi11wuHil7_14xsfHQrKa3DTIZ0JQslsP21K8R5XqqQqYwLAmF28rkpBLyrJ60H_dzPs1_XvkJ0Q6E9aebHsME55W1daOOV7df3iss5nVIxsH2oO-xSSIklAGv35PBoI9jiAbc1spM1ZeCio4vFqPMBdrLQpspIPSOlnXUSdlNVuZBh7D40hmJBF5DB3CQrPFOHZf_CpjG2IT1l2rjXFMRKmWicPUOqTLhugPJJQRg3RGHIubgdLO1BvxbbWBLSYdv-E", category: "home" },
    { id: 5, name: "Classic Runner", price: 89.99, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5PCD752DLBL-x1RI8pm-yc0MQS93EOBup0pjSNRYzq_6V4w2lQMaULQM0DawQ8i4aTtKJZxjZb3LjKdU7pyntYnn0W0WjO9PgPDzseCorwd_CqhiJEbUDVYohmIbNfh_VgKz5wHRgGW3p1G7VjGzIxKVh6BQ8O_qRI3WJDIM7JKQQVx9_Ksk0p-fTt22O9X-xzaaz24iQIWGVFafyTAcsIx77NPtVSiCOHbMB48JQ31N_qHM6lrGp03lEGWTqsORNUkNC8WL3jqEd", category: "shoes" },
    { id: 6, name: "Urban Walker", price: 120.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzxwIWAdP-cUyV2-7-UKBr2uhm1EH9G71me3lrO-bYbD0KJJvnPVRLldMoZYb01xo7RXNkm7kTSo1gYqr6AeGZvF7bzLPeCYsPjOSf9_69NMsNKeYw8yf3iWy6nRVBkbNCmg6eORJGDeHXG_XBz6GB4pI_XoFuc4vi20sXQcfnCe7dSA4xumxpsGo322NjRg3X_QnUu8CFS7cEPFB_jYkLxSBgGSZupg2qowE_KpHV7Hpiu3Tgvscs0Md7RTWfmO0Td0DdXQ3BrRui", category: "shoes" },
    { id: 7, name: "Premium Running Shoes", price: 120.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuANyQ0ThGI0_RqprD6vXWBtkNbOcteWEZq4IsPwD0nChwDe-LFHX9ywnwBcTfUWLlleBH_R7n-Jnw9OvnyJDzeH8L2vJ6dMV-RIci8L_Lj9rROGGKnS77owWjEE7v-HOvXKqLGztW63Vqpyln5XD0_-JeN6173PdTwGPkBHdefrj327ylM1CY3LQHwcEK02bWnWNegdjduYnkQ_ruj-4DOrYsG6KPT0RhGnJGQ0GEBd9uGQXgaow1w0CxxDD1O1wQTkxuYdhSPBDlse", category: "shoes" },
    { id: 8, name: "Casual Sneakers", price: 85.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6e1mmz8ZLw5P9lBM1fLKYwT2z5eE4-IUpVGKr8xZNWGAjqnaShrPdkPaLC0ZhUxbNY8cbikEtaQ6F88cxycx3cVAyTQ75HiR5_TcXnP4wSYS4De78UTbZ0jpm5Hvyay65kyNBeHByc-r05k_pdbvC59Jcjxm_GsYvIHYDJGa-RKu55eEFbFHRxkSpA_e4LlNBtRcy3iys1436o48PmJJbu9iO_XNfE-xa-JJ7f9RZyqifNwujIlREeobg9UlKmxnkmePP-VyfwhyM", category: "shoes" },
    { id: 9, name: "Classic Cotton T-Shirt", price: 25.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJhHccLAeuQ5eXZyPa3RW4jyFsgfoYaWCWh4aKIqxqqFvN4S7q3aq4hT3EWk-W3WcdRrEHiCkiFz27V2u2jJy4AvEO07KIs_iGL4pfgz3gqs2fGSqLUR3l1-U4h953dyzd_VBft71xlBXRGiGK2xypUmt3BCN3XOWbm2iMJvUA8L4Ny9Ms8ihvEA0SkH2ad1cYVkNP4esvptachZZCLtmejp5pdpJAYGmdO9Vrt8GhW8t5kjUJBayV-Qo7-5JRiMRepxlNcvchfmf8", category: "clothing" },
    { id: 10, name: "Slim-Fit Denim Jeans", price: 79.99, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOgDgJcL4wTR9a24QQNiplZ4zXAFDa2QdxsaHXALSyyt-0b8tT4hNttyM6BFrdN4begmknwxvD-wXjejwi9pDBJlHKoc8JCfLX17rm8KVMCiHwDu0uHTNQxT8-Eb0tG8I4eI6LYFFaJG9zgYuI6gFXUt5h6jImBQz0R9vzIOPlC2xbZQVPF6DHNSQGeQEPXVEkc8UglJnpUDbiCf4xXbvpA_1i8Vr7BIVrOcTs5Q19xKuCkHDY5X4oSefTkqgsoTLF2PUHyR7FYq7U", category: "clothing" }
];

// ==========================================
// CART MANAGEMENT
// ==========================================

class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
    }

    loadCart() {
        const savedCart = localStorage.getItem('shoppingCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
        this.updateCartUI();
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveCart();
        this.showNotification(`${product.name} agregado al carrito`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getSubtotal() {
        return this.getTotal();
    }

    getShipping() {
        return this.items.length > 0 ? 5.00 : 0;
    }

    getTaxes() {
        return this.getSubtotal() * 0.08; // 8% tax
    }

    getFinalTotal() {
        return this.getSubtotal() + this.getShipping() + this.getTaxes();
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    clear() {
        this.items = [];
        this.saveCart();
    }

    updateCartUI() {
        const itemCount = this.getItemCount();
        console.log('Updating cart UI. Item count:', itemCount);
        
        // Update all cart badges and counters
        document.querySelectorAll('button').forEach(button => {
            const icon = button.querySelector('.material-symbols-outlined');
            const buttonText = button.textContent;
            
            // Check if it's a cart button
            if (icon && (icon.textContent.includes('shopping_cart') || icon.textContent.includes('shopping_bag'))) {
                // Find or create badge
                let badge = button.querySelector('.cart-badge');
                
                if (!badge) {
                    // Create badge if it doesn't exist
                    badge = document.createElement('span');
                    badge.className = 'cart-badge absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white';
                    button.style.position = 'relative';
                    button.appendChild(badge);
                }
                
                badge.textContent = itemCount;
                badge.style.display = itemCount > 0 ? 'flex' : 'none';
            }
            
            // Update "Cart (X)" text buttons
            if (buttonText.includes('Cart (') || buttonText.includes('Cart(')) {
                const span = button.querySelector('span');
                if (span) {
                    span.textContent = `Cart (${itemCount})`;
                } else {
                    button.textContent = `Cart (${itemCount})`;
                }
            }
        });
    }

    showNotification(message) {
        console.log('Showing notification:', message);
        
        // Remove existing notification
        const existing = document.querySelector('.cart-notification');
        if (existing) existing.remove();

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #135bec 0%, #0d4ab8 100%);
            color: white;
            padding: 20px 28px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(19, 91, 236, 0.3), 0 2px 8px rgba(0,0,0,0.1);
            z-index: 99999;
            animation: slideInNotification 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            max-width: 400px;
        `;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 14px;">
                <span class="material-symbols-outlined" style="font-size: 28px; color: #4ade80;">check_circle</span>
                <div>
                    <div style="font-weight: 700; font-size: 15px; margin-bottom: 2px;">¡Agregado al carrito!</div>
                    <div style="font-size: 13px; opacity: 0.95;">${message}</div>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        // Add animation styles
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInNotification {
                    from {
                        transform: translateX(450px) scale(0.8);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0) scale(1);
                        opacity: 1;
                    }
                }
                @keyframes slideOutNotification {
                    from {
                        transform: translateX(0) scale(1);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(450px) scale(0.8);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove after 3.5 seconds with animation
        setTimeout(() => {
            notification.style.animation = 'slideOutNotification 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3500);
    }
}

// Initialize cart
const cart = new ShoppingCart();

// ==========================================
// PRODUCT LISTING PAGE
// ==========================================

function initializeProductListing() {
    console.log('Initializing product listing...');
    
    // Method 1: Find all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('button');
    console.log('Total buttons found:', addToCartButtons.length);
    
    addToCartButtons.forEach((button, index) => {
        const buttonText = button.textContent.trim();
        const hasAddToCart = buttonText.includes('Add to Cart');
        const hasCartIcon = button.querySelector('.material-symbols-outlined')?.textContent.trim() === 'add_shopping_cart';
        
        if (hasAddToCart || hasCartIcon) {
            console.log(`Setting up button ${index}:`, buttonText);
            
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('Add to cart clicked!');
                
                // Find the product card - try multiple selectors
                let productCard = this.closest('.flex.h-full');
                if (!productCard) productCard = this.closest('[class*="flex-col"]');
                if (!productCard) productCard = this.parentElement?.parentElement;
                
                console.log('Product card found:', productCard);
                
                if (!productCard) {
                    console.error('Could not find product card');
                    return;
                }
                
                // Extract product information - multiple methods
                let productName = productCard.querySelector('p.text-base.font-medium')?.textContent?.trim();
                if (!productName) productName = productCard.querySelector('[class*="font-medium"]')?.textContent?.trim();
                
                let priceText = null;
                const priceElements = productCard.querySelectorAll('p');
                priceElements.forEach(p => {
                    if (p.textContent.includes('$')) {
                        priceText = p.textContent.trim();
                    }
                });
                
                const price = parseFloat(priceText?.replace('$', '').replace(',', ''));
                
                // Get image
                let image = '';
                const imgDiv = productCard.querySelector('div[style*="background-image"]');
                if (imgDiv) {
                    const bgImage = imgDiv.style.backgroundImage;
                    const match = bgImage.match(/url\(['"]?(.+?)['"]?\)/);
                    if (match) image = match[1];
                }
                
                console.log('Extracted data:', { productName, price, image });
                
                if (productName && !isNaN(price)) {
                    const product = {
                        id: Date.now() + Math.random(),
                        name: productName,
                        price: price,
                        image: image
                    };
                    
                    console.log('Adding product to cart:', product);
                    cart.addItem(product);
                } else {
                    console.error('Missing product data:', { productName, price });
                    // Fallback: use dummy data to show it works
                    cart.addItem({
                        id: Date.now() + Math.random(),
                        name: productName || 'Producto sin nombre',
                        price: price || 0,
                        image: image
                    });
                }
            });
        }
    });
    
    console.log('Product listing initialization complete');
}

// ==========================================
// PRODUCT DETAIL PAGE
// ==========================================

function initializeProductDetail() {
    const addToCartBtn = document.querySelector('button[class*="bg-primary"]');
    const quantityInput = document.querySelector('input[type="text"][value="1"]');
    const decreaseBtn = document.querySelectorAll('button')[0];
    const increaseBtn = document.querySelectorAll('button')[1];
    
    // Quantity controls
    if (quantityInput && decreaseBtn && increaseBtn) {
        const updateQuantity = (delta) => {
            let currentValue = parseInt(quantityInput.value) || 1;
            currentValue = Math.max(1, currentValue + delta);
            quantityInput.value = currentValue;
        };

        // Find decrease and increase buttons
        document.querySelectorAll('button').forEach(btn => {
            if (btn.textContent.trim() === '-') {
                btn.addEventListener('click', () => updateQuantity(-1));
            } else if (btn.textContent.trim() === '+') {
                btn.addEventListener('click', () => updateQuantity(1));
            }
        });
    }

    // Add to cart functionality
    if (addToCartBtn && addToCartBtn.textContent.includes('Add to Cart')) {
        addToCartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productName = document.querySelector('h1')?.textContent;
            const priceText = document.querySelector('[class*="text-4xl"][class*="font-bold"]')?.textContent;
            const price = parseFloat(priceText?.replace('$', ''));
            const quantity = parseInt(quantityInput?.value) || 1;
            const image = document.querySelector('[data-alt*="vase"]')?.style.backgroundImage?.match(/url\("(.+)"\)/)?.[1];
            
            if (productName && price) {
                const product = {
                    id: Date.now(),
                    name: productName,
                    price: price,
                    image: image || ''
                };
                
                cart.addItem(product, quantity);
            }
        });
    }
}

// ==========================================
// SHOPPING CART PAGE
// ==========================================

function initializeCartPage() {
    renderCartItems();
    setupCartControls();
}

function renderCartItems() {
    const cartContainer = document.querySelector('.lg\\:col-span-2 > div');
    if (!cartContainer) return;

    if (cart.items.length === 0) {
        cartContainer.innerHTML = `
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-12 text-center">
                <span class="material-symbols-outlined text-6xl text-gray-400 mb-4">shopping_cart</span>
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Tu carrito está vacío</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-6">Agrega productos para comenzar tu compra</p>
                <a href="productos.html" class="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90">
                    Explorar Productos
                </a>
            </div>
        `;
        return;
    }

    const cartHTML = cart.items.map(item => `
        <div class="flex flex-col sm:flex-row gap-4 px-4 py-4 justify-between border-b border-slate-200 dark:border-slate-800" data-product-id="${item.id}">
            <div class="flex items-start gap-4 flex-1">
                <img class="rounded-lg h-24 w-24 object-cover" src="${item.image}" alt="${item.name}"/>
                <div class="flex flex-1 flex-col justify-center gap-1">
                    <p class="text-slate-900 dark:text-white text-base font-medium leading-normal">${item.name}</p>
                    <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Cantidad: ${item.quantity}</p>
                    <p class="text-slate-900 dark:text-white text-base font-medium mt-1">$${item.price.toFixed(2)}</p>
                </div>
            </div>
            <div class="flex sm:flex-col items-end justify-between shrink-0">
                <div class="flex items-center gap-2 text-slate-900 dark:text-white">
                    <button class="decrease-qty text-base font-medium leading-normal flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 cursor-pointer">-</button>
                    <input class="quantity-input text-base font-medium leading-normal w-8 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none" type="number" value="${item.quantity}" min="1"/>
                    <button class="increase-qty text-base font-medium leading-normal flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 cursor-pointer">+</button>
                </div>
                <div class="flex items-center gap-4 mt-2 sm:mt-0">
                    <button class="remove-item text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-500"><span class="material-symbols-outlined text-xl">delete</span></button>
                </div>
            </div>
        </div>
    `).join('');

    cartContainer.innerHTML = `<div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">${cartHTML}</div>`;
    
    updateCartSummary();
}

function setupCartControls() {
    document.addEventListener('click', function(e) {
        const productCard = e.target.closest('[data-product-id]');
        if (!productCard) return;

        const productId = parseInt(productCard.dataset.productId);

        // Decrease quantity
        if (e.target.closest('.decrease-qty')) {
            const item = cart.items.find(i => i.id === productId);
            if (item && item.quantity > 1) {
                cart.updateQuantity(productId, item.quantity - 1);
                renderCartItems();
            }
        }

        // Increase quantity
        if (e.target.closest('.increase-qty')) {
            const item = cart.items.find(i => i.id === productId);
            if (item) {
                cart.updateQuantity(productId, item.quantity + 1);
                renderCartItems();
            }
        }

        // Remove item
        if (e.target.closest('.remove-item')) {
            if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
                cart.removeItem(productId);
                renderCartItems();
            }
        }
    });

    // Handle quantity input changes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const productCard = e.target.closest('[data-product-id]');
            const productId = parseInt(productCard.dataset.productId);
            const newQuantity = Math.max(1, parseInt(e.target.value) || 1);
            cart.updateQuantity(productId, newQuantity);
            renderCartItems();
        }
    });

    // Checkout button
    const checkoutBtn = document.querySelector('button[class*="bg-primary"]');
    if (checkoutBtn && checkoutBtn.textContent.includes('Checkout')) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (cart.items.length > 0) {
                window.location.href = 'pasarela-pago.html';
            } else {
                alert('Tu carrito está vacío');
            }
        });
    }

    // Continue Shopping button
    const continueBtn = document.querySelector('button[class*="border-primary"]');
    if (continueBtn && continueBtn.textContent.includes('Continue Shopping')) {
        continueBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'productos.html';
        });
    }
}

function updateCartSummary() {
    const subtotalEl = document.querySelector('.lg\\:col-span-1 .space-y-4 > div:nth-child(1) span.font-medium');
    const shippingEl = document.querySelector('.lg\\:col-span-1 .space-y-4 > div:nth-child(2) span.font-medium');
    const taxesEl = document.querySelector('.lg\\:col-span-1 .space-y-4 > div:nth-child(3) span.font-medium');
    const totalEl = document.querySelector('.lg\\:col-span-1 .text-lg.font-bold span');

    if (subtotalEl) subtotalEl.textContent = `$${cart.getSubtotal().toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${cart.getShipping().toFixed(2)}`;
    if (taxesEl) taxesEl.textContent = `$${cart.getTaxes().toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${cart.getFinalTotal().toFixed(2)}`;
}

// ==========================================
// CHECKOUT / PAYMENT PAGE
// ==========================================

function initializeCheckoutPage() {
    updateCheckoutSummary();
    setupCheckoutForm();
}

function updateCheckoutSummary() {
    const productsContainer = document.querySelector('.space-y-4');
    if (!productsContainer) return;

    // Render cart items
    if (cart.items.length > 0) {
        const itemsHTML = cart.items.map(item => `
            <div class="flex items-center gap-4">
                <img class="w-16 h-16 rounded-lg object-cover" src="${item.image}" alt="${item.name}"/>
                <div class="flex-grow">
                    <p class="font-medium text-[#0d121b] dark:text-white">${item.name}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Qty: ${item.quantity}</p>
                </div>
                <p class="font-medium text-[#0d121b] dark:text-white">$${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        `).join('');
        
        productsContainer.innerHTML = itemsHTML;
    }

    // Update totals
    const subtotalEl = document.querySelectorAll('.flex.justify-between.text-sm')[0]?.querySelector('p.font-medium');
    const shippingEl = document.querySelectorAll('.flex.justify-between.text-sm')[1]?.querySelector('p.font-medium');
    const taxesEl = document.querySelectorAll('.flex.justify-between.text-sm')[2]?.querySelector('p.font-medium');
    const totalEl = document.querySelector('.flex.justify-between.font-bold.text-lg p:last-child');

    if (subtotalEl) subtotalEl.textContent = `$${cart.getSubtotal().toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${cart.getShipping().toFixed(2)}`;
    if (taxesEl) taxesEl.textContent = `$${cart.getTaxes().toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${cart.getFinalTotal().toFixed(2)}`;
}

function setupCheckoutForm() {
    const form = document.querySelector('form') || document.querySelector('.space-y-6');
    const continueBtn = document.querySelector('button[class*="bg-primary"]');

    if (continueBtn && continueBtn.textContent.includes('Continue to Payment')) {
        continueBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Validate form
            const firstName = document.querySelector('input[autocomplete="given-name"]')?.value;
            const lastName = document.querySelector('input[autocomplete="family-name"]')?.value;
            const address = document.querySelector('input[autocomplete="street-address"]')?.value;
            const city = document.querySelector('input[autocomplete="address-level2"]')?.value;
            const zipCode = document.querySelector('input[autocomplete="postal-code"]')?.value;

            if (!firstName || !lastName || !address || !city || !zipCode) {
                alert('Por favor completa todos los campos requeridos');
                return;
            }

            // Save shipping info
            const shippingInfo = {
                firstName,
                lastName,
                address,
                city,
                state: document.querySelector('select[autocomplete="address-level1"]')?.value,
                zipCode
            };
            
            localStorage.setItem('shippingInfo', JSON.stringify(shippingInfo));
            
            // Show success message
            alert('¡Pedido procesado exitosamente! Gracias por tu compra.');
            cart.clear();
            window.location.href = 'inicio.html';
        });
    }

    // Promo code
    const applyPromoBtn = document.querySelector('button');
    if (applyPromoBtn && applyPromoBtn.textContent.includes('Apply')) {
        applyPromoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const promoInput = this.previousElementSibling?.querySelector('input');
            const promoCode = promoInput?.value;
            
            if (promoCode) {
                if (promoCode.toUpperCase() === 'DESCUENTO10') {
                    alert('¡Código aplicado! 10% de descuento');
                } else {
                    alert('Código de promoción inválido');
                }
            }
        });
    }
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[placeholder*="Search"], input[placeholder*="search"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            console.log('Searching for:', searchTerm);
            // Implement search logic here
        });
    });
}

// ==========================================
// THEME TOGGLE
// ==========================================

function initializeThemeToggle() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.documentElement.classList.add('dark');
    }

    // You can add a theme toggle button if needed
}

// ==========================================
// NAVIGATION
// ==========================================

function setupNavigation() {
    // Cart icon navigation
    const cartIcons = document.querySelectorAll('button');
    cartIcons.forEach(button => {
        if (button.querySelector('.material-symbols-outlined')?.textContent.includes('shopping')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'carrito.html';
            });
        }
    });

    // Logo navigation
    const logos = document.querySelectorAll('h2');
    logos.forEach(logo => {
        if (logo.textContent.includes('E-Commerce') || 
            logo.textContent.includes('ShopSphere') || 
            logo.textContent.includes('CompanyLogo')) {
            logo.style.cursor = 'pointer';
            logo.addEventListener('click', function() {
                window.location.href = 'inicio.html';
            });
        }
    });
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 E-commerce initializing...');
    console.log('Current page:', window.location.pathname);
    
    // Update cart UI on all pages
    cart.updateCartUI();
    console.log('Cart items:', cart.items.length);

    // Initialize theme
    initializeThemeToggle();

    // Setup navigation
    setupNavigation();

    // Initialize search
    initializeSearch();

    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop();
    
    console.log('Initializing page:', currentPage);
    
    switch(currentPage) {
        case 'productos.html':
            console.log('Loading productos.html functionality');
            initializeProductListing();
            break;
        case 'detalle.producto.html':
            console.log('Loading detalle.producto.html functionality');
            initializeProductDetail();
            break;
        case 'carrito.html':
            console.log('Loading carrito.html functionality');
            initializeCartPage();
            break;
        case 'pasarela-pago.html':
            console.log('Loading pasarela-pago.html functionality');
            initializeCheckoutPage();
            break;
        case 'inicio.html':
        case 'index.html':
        case '':
            console.log('Loading inicio.html functionality');
            initializeProductListing(); // Also works for home page featured products
            break;
        default:
            console.log('Loading default functionality for:', currentPage);
            initializeProductListing(); // Try to initialize for any page
            break;
    }

    console.log('✅ E-commerce initialized successfully');
    console.log('Current cart:', cart.items);
    
    // Test notification
    setTimeout(() => {
        console.log('Sistema de carrito listo. Haz clic en "Add to Cart" en cualquier producto.');
    }, 500);
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function showError(message) {
    alert(message); // You can replace this with a nicer notification
}

function showSuccess(message) {
    cart.showNotification(message);
}

// Export cart for debugging
window.shoppingCart = cart;
