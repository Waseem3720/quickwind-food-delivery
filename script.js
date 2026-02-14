// ===== QUICKWIND - CONSOLIDATED JAVASCRIPT =====
// All functionality in one file: Authentication, Menu, Cart, Checkout

// ===== PAGE NAVIGATION =====
// ===== PAGE NAVIGATION =====
// ===== PAGE NAVIGATION =====
function showPage(pageName) {
    const currentUser = localStorage.getItem('currentUser');

    // Hide all main page containers
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });

    // Reset visibility of all sections within landing and home
    resetSectionVisibility();

    // Handling for shared sections (view as independent pages)
    if (pageName === 'about' || pageName === 'contact' || pageName === 'menu') {
        const containerId = currentUser ? 'homePage' : 'landingPage';
        const container = document.getElementById(containerId);
        if (container) {
            container.style.display = 'block';

            // Ensure selection view is shown first when going to menu
            if (pageName === 'menu') {
                showMenuCategories();
            }

            // Hide main content of the container to show "only its own content"
            if (currentUser) {
                // Logged in: Hide Hero, About, Contact
                const heroHome = document.querySelector('.hero-home');
                const menuSec = document.querySelector('.menu-section');
                const hAbout = document.getElementById('homeAboutSection');
                const hContact = document.getElementById('homeContactSection');

                if (heroHome) heroHome.style.display = 'none';
                if (menuSec) menuSec.style.display = 'none';
                if (hAbout) hAbout.style.display = 'none';
                if (hContact) hContact.style.display = 'none';

                if (pageName === 'menu') {
                    if (menuSec) menuSec.style.display = 'block';
                } else {
                    const targetId = pageName === 'about' ? 'homeAboutSection' : 'homeContactSection';
                    const target = document.getElementById(targetId);
                    if (target) target.style.display = 'block';
                }
            } else {
                // Not logged in: Hide Hero + other sections
                const heroLanding = document.querySelector('.hero-landing');
                const lAbout = document.getElementById('landingAboutSection');
                const lContact = document.getElementById('landingContactSection');

                if (heroLanding) heroLanding.style.display = 'none';
                if (lAbout) lAbout.style.display = 'none';
                if (lContact) lContact.style.display = 'none';

                const targetId = pageName === 'about' ? 'landingAboutSection' : 'landingContactSection';
                const target = document.getElementById(targetId);
                if (target) target.style.display = 'block';
            }
            window.scrollTo(0, 0);
        }
    } else {
        // Regular pages show/hide
        const pageId = pageName + 'Page';
        const selectedPage = document.getElementById(pageId);
        if (selectedPage) {
            selectedPage.style.display = 'block';

            // Ensure full sections show for Home/Landing
            if (pageName === 'home' || pageName === 'landing') {
                resetSectionVisibility();
            }

            // Initialize page content
            if (pageName === 'home') {
                checkAuth();
                displayWelcomeMessage();
                loadMenu();
                updateCartBadge();
            } else if (pageName === 'cart') {
                checkAuth();
                loadCart();
            } else if (pageName === 'checkout') {
                checkAuth();
                displayCheckoutItems();
            }
        }
        window.scrollTo(0, 0);
    }

    // Update navbar visibility and active state
    updateNavbarVisibility();
}

function resetSectionVisibility() {
    // Landing: Only hero is "Home" content
    const heroLanding = document.querySelector('.hero-landing');
    if (heroLanding) heroLanding.style.display = 'flex';
    const lAbout = document.getElementById('landingAboutSection');
    if (lAbout) lAbout.style.display = 'none';
    const lContact = document.getElementById('landingContactSection');
    if (lContact) lContact.style.display = 'none';

    // Home: Only Hero is "Home" content (Menu is separate)
    const heroHome = document.querySelector('.hero-home');
    if (heroHome) heroHome.style.display = 'block';
    const menuSec = document.querySelector('.menu-section');
    if (menuSec) menuSec.style.display = 'none';
    const hAbout = document.getElementById('homeAboutSection');
    if (hAbout) hAbout.style.display = 'none';
    const hContact = document.getElementById('homeContactSection');
    if (hContact) hContact.style.display = 'none';
}

// ===== NAVBAR MANAGEMENT =====
function updateNavbarVisibility() {
    const currentUser = localStorage.getItem('currentUser');
    const navLogin = document.getElementById('navLogin');
    const navSignup = document.getElementById('navSignup');
    const navCart = document.getElementById('navCart');
    const navLogout = document.getElementById('navLogout');
    const navMenu = document.getElementById('navMenu');
    const navAbout = document.getElementById('navAbout');
    const navContact = document.getElementById('navContact');

    const liFooterRegister = document.getElementById('liFooterRegister');
    const liFooterLogout = document.getElementById('liFooterLogout');

    if (currentUser) {
        // AFTER LOGIN NAVBAR: Home, Menu, Cart, About, Contact, Logout
        if (navLogin) navLogin.style.display = 'none';
        if (navSignup) navSignup.style.display = 'none';

        if (navMenu) navMenu.style.display = 'block';
        if (navCart) navCart.style.display = 'flex';
        if (navAbout) navAbout.style.display = 'block';
        if (navContact) navContact.style.display = 'block';
        if (navLogout) navLogout.style.display = 'block';

        // Footer: Home and Logout
        if (liFooterRegister) liFooterRegister.style.display = 'none';
        if (liFooterLogout) liFooterLogout.style.display = 'block';
    } else {
        // BEFORE LOGIN NAVBAR: Home, About, Contact, Login, Sign Up
        if (navLogin) navLogin.style.display = 'block';
        if (navSignup) navSignup.style.display = 'block';
        if (navAbout) navAbout.style.display = 'block';
        if (navContact) navContact.style.display = 'block';

        if (navMenu) navMenu.style.display = 'none';
        if (navCart) navCart.style.display = 'none';
        if (navLogout) navLogout.style.display = 'none';

        // Footer: Home and Register
        if (liFooterRegister) liFooterRegister.style.display = 'block';
        if (liFooterLogout) liFooterLogout.style.display = 'none';
    }
}

function handleHomeClick() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showPage('home');
    } else {
        showPage('landing');
    }
}

// ===== AUTHENTICATION =====
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    const pageId = window.location.hash || 'landing';

    if (!currentUser && (pageId === 'home' || pageId === 'cart' || pageId === 'checkout')) {
        showPage('login');
        return false;
    }
    return true;
}

function displayWelcomeMessage() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const users = JSON.parse(localStorage.getItem('quickwindUsers') || '[]');
        const user = users.find(u => u.email === currentUser);
        if (user) {
            const welcomeMsg = document.getElementById('welcomeMsg');
            if (welcomeMsg) {
                welcomeMsg.textContent = `Hello ${user.name.split(' ')[0]}, Ready for something delicious today?`;
            }
        }
    }
}

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const messageDiv = document.getElementById('signupMessage');

    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
        showMessage(messageDiv, 'All fields are required', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage(messageDiv, 'Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage(messageDiv, 'Password must be at least 6 characters', 'error');
        return;
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('quickwindUsers') || '[]');
    if (users.some(u => u.email === email)) {
        showMessage(messageDiv, 'Email already registered. Please login.', 'error');
        return;
    }

    // Save new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password
    };

    users.push(newUser);
    localStorage.setItem('quickwindUsers', JSON.stringify(users));

    // Show success message
    showMessage(messageDiv, 'Account created successfully! Redirecting to login...', 'success');

    // Clear form
    document.getElementById('signupForm').reset();

    // Redirect to login
    setTimeout(() => {
        showPage('login');
    }, 1500);
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const messageDiv = document.getElementById('loginMessage');

    // Validation
    if (!email || !password) {
        showMessage(messageDiv, 'Email and password are required', 'error');
        return;
    }

    // Check credentials
    const users = JSON.parse(localStorage.getItem('quickwindUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        showMessage(messageDiv, 'Invalid email or password', 'error');
        return;
    }

    // Save current user session
    localStorage.setItem('currentUser', email);

    // Show success message
    showMessage(messageDiv, 'Login successful! Redirecting...', 'success');

    // Clear form
    document.getElementById('loginForm').reset();

    // Redirect to home page
    setTimeout(() => {
        updateNavbarVisibility();
        showPage('home');
    }, 1500);
}

function logout() {
    localStorage.removeItem('currentUser');
    updateNavbarVisibility();
    showPage('landing');
}

function showMessage(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.className = `message ${type}`;
}

// ===== MENU SYSTEM =====
const menuData = [
    // Fast Food Items
    { id: 1, name: 'Cheese Burger', category: 'fast-food', price: 250, image: 'images/burger.png' },
    { id: 2, name: 'French Fries', category: 'fast-food', price: 120, image: 'images/fries.png' },
    { id: 3, name: 'Chicken Sandwich', category: 'fast-food', price: 200, image: 'images/sandwich.png' },
    { id: 4, name: 'Pizza', category: 'fast-food', price: 950, image: 'images/pizza.png' },
    { id: 5, name: 'Fried Chicken', category: 'fast-food', price: 350, image: 'images/chicken.png' },
    { id: 6, name: 'Crispy Taco', category: 'fast-food', price: 150, image: 'images/taco.png' },

    // Desi Food Items
    { id: 7, name: 'Chicken Biryani', category: 'desi-food', price: 320, image: 'images/biryani.png' },
    { id: 8, name: 'Beef Karahi', category: 'desi-food', price: 400, image: 'images/karahi.png' },
    { id: 9, name: 'Chicken Karahi', category: 'desi-food', price: 280, image: 'images/Chicken Karahi.jpg' },
    { id: 10, name: 'Tandoori Kebab', category: 'desi-food', price: 290, image: 'images/kebab.png' },
    { id: 11, name: 'Haleem', category: 'desi-food', price: 250, image: 'images/haleem.png' },
    { id: 12, name: 'Dal Makhni', category: 'desi-food', price: 200, image: 'images/dal.png' }
];

let currentFilter = 'all';

function loadMenu() {
    const menuContainer = document.getElementById('menuContainer');
    if (!menuContainer) return;

    let items = menuData;

    if (currentFilter !== 'all') {
        items = menuData.filter(item => item.category === currentFilter);
    }

    menuContainer.innerHTML = '';

    items.forEach(item => {
        const itemHTML = `
            <div class="menu-item">
                <img src="${item.image}" alt="${item.name}" class="menu-item-image">
                <div class="menu-item-content">
                    <div class="menu-item-category">${item.category === 'fast-food' ? 'Fast Food' : 'Desi Food'}</div>
                    <div class="menu-item-name">${item.name}</div>
                    <div class="menu-item-price">Rs.${item.price}</div>
                    <button class="btn-add-cart" onclick="addToCart(${item.id})">
                        <i class="fa fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        menuContainer.innerHTML += itemHTML;
    });
}

function filterMenu(category) {
    currentFilter = category;

    const selectionView = document.getElementById('menuSelectionView');
    const listView = document.getElementById('menuListView');
    const heading = document.getElementById('menuListHeading');

    if (selectionView && listView) {
        selectionView.style.display = 'none';
        listView.style.display = 'block';

        if (heading) {
            heading.textContent = category === 'desi-food' ? 'Desi Food Items' : 'Fast Food Items';
        }
    }

    loadMenu();
}

function showMenuCategories() {
    const selectionView = document.getElementById('menuSelectionView');
    const listView = document.getElementById('menuListView');

    if (selectionView && listView) {
        selectionView.style.display = 'block';
        listView.style.display = 'none';
    }
}

// ===== SHOPPING CART =====
function getCart() {
    return JSON.parse(localStorage.getItem('quickwindCart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('quickwindCart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(itemId) {
    const item = menuData.find(m => m.id === itemId);
    if (!item) return;

    const cart = getCart();
    const existingItem = cart.find(c => c.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }

    saveCart(cart);
    showNotification('Item added to cart!');
}

function removeFromCart(itemId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== itemId);
    saveCart(cart);
    loadCart();
}

function updateQuantity(itemId, quantity) {
    if (quantity < 1) {
        removeFromCart(itemId);
        return;
    }

    const cart = getCart();
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
        loadCart();
    }
}

function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItems;
    }
}

function loadCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyMsg = document.getElementById('emptyCartMsg');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!cartItemsContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        cartItemsContainer.style.display = 'flex';
        if (emptyMsg) emptyMsg.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;

        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemHTML = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">Rs.${item.price}</div>
                        <div class="quantity-control">
                            <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsContainer.innerHTML += itemHTML;
        });
    }

    updateCartSummary();
}

function updateCartSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal > 1000 ? 0 : 'Free';
    const total = subtotal + tax + (typeof deliveryFee === 'number' ? deliveryFee : 0);

    document.getElementById('subtotal').textContent = 'Rs.' + subtotal;
    document.getElementById('tax').textContent = 'Rs.' + tax;
    document.getElementById('deliveryFee').textContent = typeof deliveryFee === 'number' ? 'Rs.' + deliveryFee : 'Free';
    document.getElementById('totalPrice').textContent = 'Rs.' + total;

    const orderData = {
        items: cart,
        subtotal: subtotal,
        tax: tax,
        deliveryFee: typeof deliveryFee === 'number' ? deliveryFee : 0,
        total: total
    };
    localStorage.setItem('quickwindOrder', JSON.stringify(orderData));
}

// ===== CHECKOUT =====

function placeOrder() {
    const house = document.getElementById('house').value.trim();
    const area = document.getElementById('area').value.trim();
    const city = document.getElementById('city').value.trim();
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (!house || !area || !city) {
        alert('Please fill in all address fields');
        return;
    }

    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    const orderData = JSON.parse(localStorage.getItem('quickwindOrder') || '{}');

    const order = {
        orderId: 'QW' + Date.now(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        items: cart,
        address: {
            house: house,
            area: area,
            city: city
        },
        paymentMethod: paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1),
        total: orderData.total || 0,
        status: 'Confirmed'
    };

    const orders = JSON.parse(localStorage.getItem('quickwindOrders') || '[]');
    orders.push(order);
    localStorage.setItem('quickwindOrders', JSON.stringify(orders));

    localStorage.removeItem('quickwindCart');
    localStorage.removeItem('quickwindOrder');

    showOrderSuccess(order);
}

function showOrderSuccess(order) {
    const checkoutForm = document.getElementById('checkoutForm');
    const successMsg = document.getElementById('successMessage');
    const confirmation = document.getElementById('orderConfirmation');

    if (!checkoutForm || !successMsg || !confirmation) return;

    checkoutForm.style.display = 'none';
    successMsg.style.display = 'block';

    let itemsList = '<strong>Items:</strong><br>';
    order.items.forEach(item => {
        itemsList += `${item.name} x${item.quantity} - Rs.${item.price * item.quantity}<br>`;
    });

    confirmation.innerHTML = `
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p>${itemsList}</p>
        <p><strong>Total:</strong> Rs.${order.total}</p>
        <p><strong>Delivery Address:</strong><br>${order.address.house}<br>${order.address.area}, ${order.address.city}</p>
        <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
        <p style="margin-top: 20px; color: #155724; font-weight: 600;">Your order has been confirmed! Expected delivery in 30-45 minutes.</p>
    `;

    updateCartBadge();
}

function displayCheckoutItems() {
    const checkoutItemsContainer = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (!checkoutItemsContainer) return;

    const cart = getCart();
    const orderData = JSON.parse(localStorage.getItem('quickwindOrder') || '{}');

    if (cart.length === 0) {
        showPage('cart');
        return;
    }

    checkoutItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const itemHTML = `
            <div class="summary-item">
                <span>${item.name} x${item.quantity}</span>
                <span>Rs.${item.price * item.quantity}</span>
            </div>
        `;
        checkoutItemsContainer.innerHTML += itemHTML;
    });

    const summaryHTML = `
        <div class="summary-item">
            <span>Subtotal:</span>
            <span>Rs.${orderData.subtotal || 0}</span>
        </div>
        <div class="summary-item">
            <span>Tax (5%):</span>
            <span>Rs.${orderData.tax || 0}</span>
        </div>
        <div class="summary-item">
            <span>Delivery:</span>
            <span>${orderData.deliveryFee === 0 ? 'Free' : 'Rs.' + orderData.deliveryFee}</span>
        </div>
    `;
    checkoutItemsContainer.innerHTML += summaryHTML;

    checkoutTotal.textContent = 'Rs.' + (orderData.total || 0);
}

// ===== UTILITIES =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #7ed321;
        color: white;
        padding: 15px 25px;
        border-radius: 6px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function scrollToMenu() {
    showPage('menu');
}

function scrollToAbout() {
    showPage('about');
}

function scrollToContact() {
    showPage('contact');
}

function showOrders() {
    showNotification("Order tracking is coming soon!");
}

// Clean Vanilla Implementation - Dependency Free

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function () {
    updateNavbarVisibility();
    showPage('landing');

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.navbar-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a, button').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});
