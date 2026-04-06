// Navigation functionality for Anna's Café website

// Get all navigation buttons
const navButtons = document.querySelectorAll('.nav-btn');

// Define section mappings
const sections = {
    home: 'home-section',
    about: 'about-section',
    menu: 'menu-section',
    innovation: 'innovation-section',
    contact: 'contact-section'
};

// Add click event listeners to all navigation buttons
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionKey = btn.getAttribute('data-section');
        const sectionId = sections[sectionKey];

        // Update active button styling
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Hide all sections
        Object.values(sections).forEach(id => {
            const section = document.getElementById(id);
            section.classList.remove('section-visible');
            section.classList.add('section-hidden');
        });

        // Show selected section with animation
        const selectedSection = document.getElementById(sectionId);
        selectedSection.classList.remove('section-hidden');
        selectedSection.classList.add('section-visible');

        // Smooth scroll to section
        selectedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

/**
 * Helper function to scroll to a specific section
 * Used by CTA buttons
 */
function scrollToSection(sectionKey) {
    const btn = document.querySelector(`[data-section="${sectionKey}"]`);
    if (btn) {
        btn.click();
    }
}

/**
 * Initialize website on page load
 * Set up any dynamic features or animations
 */
document.addEventListener('DOMContentLoaded', () => {
    // Add subtle animation delay to cards on page load
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeIn 0.5s ease-in ${index * 0.1}s backwards`;
    });

    // Log successful initialization (optional)
    console.log('Anna\'s Café website loaded successfully!');
});

/**
 * Smooth scroll enhancement for internal links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/**
 * Add keyboard navigation support
 * Press 'M' for Menu, 'H' for Home, 'C' for Contact
 */
document.addEventListener('keydown', (event) => {
    const keyMap = {
        'm': 'menu',
        'h': 'home',
        'c': 'contact',
        'a': 'about',
        'i': 'innovation'
    };

    const section = keyMap[event.key.toLowerCase()];
    if (section) {
        scrollToSection(section);
    }
});

/**
 * Add scroll effect to header
 * Optional: Make header background slightly more opaque on scroll
 */
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.style.boxShadow = '0 6px 16px rgba(139, 111, 71, 0.3)';
    } else {
        header.style.boxShadow = '0 4px 12px rgba(139, 111, 71, 0.2)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});


// ============================================
// SHOPPING CART LOGIC
// ============================================

// Initialize cart from localStorage or empty array
let cart = JSON.parse(localStorage.getItem('annas_cafe_cart')) || [];

// DOM Elements
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartBadge = document.getElementById('cart-badge');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

/**
 * Add an item to the cart
 * @param {string} name - Name of the item
 * @param {number} price - Price of the item in ₹
 */
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    saveCart();
    renderCart();
    showToast(`${name} added to cart!`);
    
    // Add a tiny animation to the badge
    cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

/**
 * Remove an item from the cart completely
 * @param {string} name - Name of the item
 */
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    renderCart();
}

/**
 * Update the quantity of an item
 * @param {string} name - Name of the item
 * @param {number} delta - Amount to change (1 or -1)
 */
function updateQuantity(name, delta) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            saveCart();
            renderCart();
        }
    }
}

/**
 * Save current cart state to localStorage
 */
function saveCart() {
    localStorage.setItem('annas_cafe_cart', JSON.stringify(cart));
}

/**
 * Calculate and render the cart UI
 */
function renderCart() {
    // Update badge count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Clear current items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="item-info">
                    <span class="item-name">${item.name}</span>
                    <span class="item-price">₹${item.price}</span>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="event.stopPropagation(); updateQuantity('${item.name}', -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="event.stopPropagation(); updateQuantity('${item.name}', 1)">+</button>
                </div>
                <button class="remove-item" onclick="event.stopPropagation(); removeFromCart('${item.name}')">&times;</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }
    
    // Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + tax;
    
    cartSubtotal.textContent = `₹${subtotal}`;
    cartTax.textContent = `₹${tax}`;
    cartTotal.textContent = `₹${total}`;
}

/**
 * Open/Close cart modal
 */
function toggleCartVisibility() {
    cartOverlay.classList.toggle('active');
}

/**
 * Simple toast notification
 */
function showToast(message) {
    // Check if toast container exists
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 2000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    toast.style.cssText = `
        background: #5c3d2e;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease-out forwards;
        font-size: 14px;
        font-weight: 600;
    `;
    toast.textContent = message;
    
    // Add keyframes if not present
    if (!document.getElementById('toast-animation')) {
        const style = document.createElement('style');
        style.id = 'toast-animation';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; transform: scale(1); }
                to { opacity: 0; transform: scale(0.9); }
            }
        `;
        document.head.appendChild(style);
    }
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Event Listeners
cartToggle.addEventListener('click', toggleCartVisibility);
closeCart.addEventListener('click', toggleCartVisibility);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) toggleCartVisibility();
});

checkoutBtn.addEventListener('click', () => {
    alert(`Thank you for your order! Your total is ${cartTotal.textContent}. We'll start preparing it right away.`);
    cart = [];
    saveCart();
    renderCart();
    toggleCartVisibility();
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
