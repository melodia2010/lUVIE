// ===== VARIABLES GLOBALES =====
let currentUser = null;
let cart = [];
let favorites = [];
let currentProduct = null;
let selectedSize = null;
let selectedColor = null;
let quantity = 1;
let reviewsData = [];

// ===== DATOS DE PRODUCTOS =====
const productsData = [{
        id: 1,
        name: "Vestido de Noche Elegante",
        price: 189.99,
        originalPrice: 249.99,
        description: "Vestido largo de seda natural con detalles bordados a mano. Perfecto para eventos de gala.",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&h=500&fit=crop"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Negro", "Rojo vino", "Azul marino"],
        stock: 15
    },
    {
        id: 2,
        name: "Abrigo de Lana Premium",
        price: 299.99,
        originalPrice: 399.99,
        description: "Abrigo de lana merino de alta calidad con corte clásico y forro de seda.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1548123370-91f61de39a6f?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop"
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Beige", "Gris oscuro", "Camel"],
        stock: 8
    },
    {
        id: 3,
        name: "Blusa de Seda Italiana",
        price: 129.99,
        originalPrice: 179.99,
        description: "Blusa de seda natural con corte elegante y detalles en encaje.",
        image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=500&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500&h=500&fit=crop"
        ],
        sizes: ["XS", "S", "M", "L"],
        colors: ["Blanco", "Negro", "Azul cielo"],
        stock: 22
    },
    {
        id: 4,
        name: "Falda Midi de Seda",
        price: 149.99,
        originalPrice: 199.99,
        description: "Falda midi de seda natural con corte A-line y cintura alta.",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1506529905607-e48b0e67d879?w=500&h=500&fit=crop"
        ],
        sizes: ["XS", "S", "M", "L"],
        colors: ["Negro", "Beige", "Azul marino"],
        stock: 12
    }
];

const examplesData = [{
        id: 1,
        name: "Vestido de Noche Personalizado",
        description: "Ejemplo de vestido de noche creado para una cliente especial.",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Abrigo de Invierno a Medida",
        description: "Abrigo creado especialmente para condiciones climáticas extremas.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Conjunto de Seda para Evento",
        description: "Conjunto completo de seda natural diseñado para un evento de gala.",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Falda con Bordados Artesanales",
        description: "Falda con bordados hechos a mano que demuestran nuestra atención al detalle.",
        image: "https://images.unsplash.com/photo-1506629905607-e48b0e67d879?w=500&h=500&fit=crop"
    }
];

// ===== INICIALIZAR =====
document.addEventListener('DOMContentLoaded', function() {
    loadExamples();
    loadProducts();
    setupEventListeners();
    checkLoggedInUser();
    updateCartUI();
});

// ===== CARGAR EJEMPLOS =====
function loadExamples() {
    const examplesGrid = document.getElementById('examples-grid');
    if (!examplesGrid) return;

    examplesGrid.innerHTML = '';
    examplesData.forEach(example => {
        const card = document.createElement('div');
        card.className = 'example-card fade-in';
        card.innerHTML = `
            <div class="example-img">
                <img src="${example.image}" alt="${example.name}" loading="lazy">
            </div>
            <div class="example-info">
                <h3>${example.name}</h3>
                <p class="example-description">${example.description}</p>
            </div>
        `;
        examplesGrid.appendChild(card);
    });
}

// ===== CARGAR PRODUCTOS =====
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    productsData.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';

        const discount = Math.round((1 - product.price / product.originalPrice) * 100);

        card.innerHTML = `
            <div class="product-img" style="cursor: pointer;" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge">-${discount}%</div>
            </div>
            <div class="product-info">
                <h3 style="cursor: pointer;" onclick="openProductModal(${product.id})">${product.name}</h3>
                <div class="product-price">
                    <span style="color: var(--primary); font-weight: bold;">$${product.price.toFixed(2)}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                </div>
                <div class="product-actions-bottom">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Añadir
                    </button>
                    <button class="like-btn" onclick="toggleFavorite(${product.id})" data-id="${product.id}">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// ===== MODAL DE PRODUCTO (Estilo Amazon/Temu) =====
function openProductModal(productId) {
    currentProduct = productsData.find(p => p.id === productId);
    if (!currentProduct) return;

    selectedSize = null;
    selectedColor = null;
    quantity = 1;

    const overlay = document.getElementById('product-overlay');
    if (!overlay) return;

    const discount = Math.round((1 - currentProduct.price / currentProduct.originalPrice) * 100);

    // Generar HTML de imágenes
    let imagesHTML = currentProduct.images.map((img, i) => `
        <img src="${img}" alt="Imagen ${i+1}" class="thumbnail ${i === 0 ? 'active' : ''}" 
             onclick="changeMainImage(this)" 
             style="cursor: pointer; width: 60px; height: 60px; border-radius: 6px; border: 2px solid ${i === 0 ? 'var(--primary)' : '#555'}; margin: 5px;">
    `).join('');

    // Generar opciones de talla
    let sizeHTML = currentProduct.sizes.map(size => `
        <button class="option-btn size-btn" type="button" onclick="selectSize('${size}', this)">${size}</button>
    `).join('');

    // Generar opciones de color
    let colorHTML = currentProduct.colors.map(color => `
        <button class="option-btn color-btn" type="button" onclick="selectColor('${color}', this)" title="${color}">${color}</button>
    `).join('');

    overlay.innerHTML = `
        <div class="modal product-modal" style="width: 95%; max-width: 1000px;">
            <div class="modal-header" style="padding: 20px; border-bottom: 1px solid #ddd;">
                <h3 style="margin: 0;">${currentProduct.name}</h3>
                <button class="close-modal" type="button" onclick="closeProductModal()" style="position: absolute; right: 20px; top: 20px;">×</button>
            </div>
            <div class="modal-body" style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 30px; max-height: 80vh; overflow-y: auto;">
                
                <!-- IZQUIERDA: GALERÍA DE IMÁGENES -->
                <div style="display: flex; flex-direction: column;">
                    <div style="flex: 1; display: flex; align-items: center; justify-content: center; background: #f5f5f5; border-radius: 12px; margin-bottom: 20px; min-height: 400px;">
                        <img id="main-product-image" src="${currentProduct.image}" alt="${currentProduct.name}" 
                             style="max-width: 100%; max-height: 100%; object-fit: contain; padding: 20px;">
                    </div>
                    <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; overflow-y: auto; max-height: 120px;">
                        ${imagesHTML}
                    </div>
                </div>

                <!-- DERECHA: INFORMACIÓN DEL PRODUCTO -->
                <div style="display: flex; flex-direction: column;">
                    
                    <!-- Nombre y Calificación -->
                    <h2 style="font-size: 24px; margin: 0 0 10px 0; color: #333;">${currentProduct.name}</h2>
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                        <span style="color: #f59e0b;">★★★★★</span>
                        <span style="color: #666; font-size: 14px;">(245 valoraciones)</span>
                    </div>

                    <!-- Precio -->
                    <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #ffc107;">
                        <div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 5px;">
                            <span style="font-size: 32px; font-weight: bold; color: var(--primary);">$${currentProduct.price.toFixed(2)}</span>
                            <span style="font-size: 18px; color: #999; text-decoration: line-through;">$${currentProduct.originalPrice.toFixed(2)}</span>
                            <span style="background: var(--primary); color: white; padding: 4px 12px; border-radius: 4px; font-weight: bold; font-size: 14px;">-${discount}%</span>
                        </div>
                        <span style="color: #d97706; font-weight: bold;">¡Ahorra $${(currentProduct.originalPrice - currentProduct.price).toFixed(2)}!</span>
                    </div>

                    <!-- Descripción -->
                    <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">${currentProduct.description}</p>

                    <!-- Stock -->
                    <div style="background: #e8f5e9; padding: 12px; border-radius: 8px; margin-bottom: 20px; color: #2e7d32; font-weight: bold; border-left: 4px solid #4caf50;">
                        ✓ ${currentProduct.stock} en stock - Entrega rápida
                    </div>

                    <!-- Talla -->
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; font-weight: 700; color: #333; margin-bottom: 10px;">Talla:</label>
                        <div id="size-container" style="display: flex; gap: 8px; flex-wrap: wrap;">
                            ${sizeHTML}
                        </div>
                    </div>

                    <!-- Color -->
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; font-weight: 700; color: #333; margin-bottom: 10px;">Color:</label>
                        <div id="color-container" style="display: flex; gap: 8px; flex-wrap: wrap;">
                            ${colorHTML}
                        </div>
                    </div>

                    <!-- Cantidad -->
                    <div style="margin-bottom: 25px;">
                        <label style="display: block; font-weight: 700; color: #333; margin-bottom: 10px;">Cantidad:</label>
                        <div style="display: flex; align-items: center; gap: 10px; background: #f0f0f0; width: fit-content; border-radius: 8px; padding: 0;">
                            <button onclick="decreaseQty()" style="width: 44px; height: 44px; background: #f0f0f0; border: none; border-radius: 8px 0 0 8px; cursor: pointer; font-size: 20px; font-weight: bold; color: #666; transition: all 0.2s;">−</button>
                            <span id="qty-display" style="font-size: 18px; font-weight: bold; min-width: 40px; text-align: center; color: #333;">1</span>
                            <button onclick="increaseQty()" style="width: 44px; height: 44px; background: #f0f0f0; border: none; border-radius: 0 8px 8px 0; cursor: pointer; font-size: 20px; font-weight: bold; color: #666; transition: all 0.2s;">+</button>
                        </div>
                    </div>

                    <!-- Botones de Acción -->
                    <div style="display: flex; gap: 12px;">
                        <button onclick="addToCartFromModal()" style="flex: 1; padding: 15px; font-size: 16px; font-weight: 700; background: var(--primary); color: white; border: none; border-radius: 8px; cursor: pointer; transition: all 0.3s;">
                            <i class="fas fa-shopping-cart"></i> Añadir al Carrito
                        </button>
                        <button onclick="toggleFavoriteModal()" style="flex: 1; padding: 15px; font-size: 16px; font-weight: 700; background: transparent; border: 2px solid var(--primary); color: var(--primary); border-radius: 8px; cursor: pointer; transition: all 0.3s;">
                            <i class="far fa-heart"></i> Favorito
                        </button>
                    </div>

                    <!-- Información Adicional -->
                    <div style="margin-top: 25px; padding-top: 20px; border-top: 1px solid #ddd;">
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                            <i class="fas fa-truck" style="color: var(--primary); font-size: 18px;"></i>
                            <span style="color: #333;">Envío gratis en compras mayores a $50</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                            <i class="fas fa-shield-alt" style="color: var(--primary); font-size: 18px;"></i>
                            <span style="color: #333;">Compra protegida y 100% segura</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-undo" style="color: var(--primary); font-size: 18px;"></i>
                            <span style="color: #333;">Devolución gratuita en 30 días</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    overlay.classList.remove('hidden');
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function changeMainImage(img) {
    const mainImg = document.getElementById('main-product-image');
    if (mainImg) {
        mainImg.src = img.src;
        // Actualizar bordes de miniaturas
        const thumbnails = document.querySelectorAll('.thumbnail');
        thumbnails.forEach(thumb => {
            thumb.style.border = '2px solid #555';
        });
        img.style.border = '2px solid var(--primary)';
    }
}

function selectSize(size, btn) {
    selectedSize = size;
    document.querySelectorAll('#size-container .option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function selectColor(color, btn) {
    selectedColor = color;
    document.querySelectorAll('#color-container .option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function decreaseQty() {
    if (quantity > 1) quantity--;
    document.getElementById('qty-display').textContent = quantity;
}

function increaseQty() {
    quantity++;
    document.getElementById('qty-display').textContent = quantity;
}

function closeProductModal() {
    const overlay = document.getElementById('product-overlay');
    if (overlay) {
        overlay.classList.add('hidden');
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function addToCartFromModal() {
    if (!selectedSize || !selectedColor) {
        alert('Por favor selecciona talla y color');
        return;
    }

    const item = {
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
        image: currentProduct.image
    };

    const existing = cart.find(c => c.id === item.id && c.size === item.size && c.color === item.color);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push(item);
    }

    updateCartUI();
    showNotification('¡Producto añadido al carrito!', 'success');
    closeProductModal();
}

function toggleFavoriteModal() {
    toggleFavorite(currentProduct.id);
}

function addToCart(productId) {
    openProductModal(productId);
}

// ===== CARRITO =====
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartTaxes = document.getElementById('cart-taxes');

    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    if (cartItems) {
        cartItems.innerHTML = '';
        let subtotal = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        } else {
            cart.forEach((item, index) => {
                subtotal += item.price * item.quantity;
                cartItems.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-options">Talla: ${item.size} | Color: ${item.color}</div>
                            <div class="cart-item-quantity">
                                <button onclick="updateQty(${index}, -1)" class="cart-quantity-btn">−</button>
                                <span class="cart-quantity">${item.quantity}</span>
                                <button onclick="updateQty(${index}, 1)" class="cart-quantity-btn">+</button>
                            </div>
                        </div>
                        <button onclick="removeFromCart(${index})" class="remove-item">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
            });
        }

        const taxes = subtotal * 0.21;
        const total = subtotal + taxes;

        if (cartTaxes) cartTaxes.textContent = taxes.toFixed(2);
        if (cartTotal) cartTotal.textContent = total.toFixed(2);
    }
}

function updateQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function openCart() {
    const cartOverlay = document.getElementById('cart-overlay');
    const cartModal = document.getElementById('cart-modal');
    if (cartOverlay && cartModal) {
        cartOverlay.classList.remove('hidden');
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCart() {
    const cartOverlay = document.getElementById('cart-overlay');
    const cartModal = document.getElementById('cart-modal');
    if (cartOverlay && cartModal) {
        cartOverlay.classList.add('hidden');
        cartModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== FAVORITOS =====
function toggleFavorite(productId) {
    const index = favorites.indexOf(productId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(productId);
    }
    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        const dataId = btn.getAttribute('data-id');
        if (dataId && favorites.includes(parseInt(dataId))) {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.style.color = 'var(--primary)';
        } else {
            btn.innerHTML = '<i class="far fa-heart"></i>';
            btn.style.color = '#ccc';
        }
    });
}

// ===== LOGIN =====
function openLoginModal() {
    document.getElementById('login-overlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('login-overlay').classList.add('hidden');
    document.body.style.overflow = '';
}

function checkLoggedInUser() {
    const userJSON = localStorage.getItem('luvieCurrentUser');
    if (userJSON) {
        currentUser = JSON.parse(userJSON);
        updateUserUI();
    }
}

function updateUserUI() {
    const userButtons = document.getElementById('user-buttons');
    const userInfo = document.getElementById('user-info');
    const userNameEl = document.getElementById('user-name');

    if (currentUser) {
        if (userButtons) userButtons.classList.add('hidden');
        if (userInfo) userInfo.classList.remove('hidden');
        if (userNameEl) userNameEl.textContent = currentUser.name;
    } else {
        if (userButtons) userButtons.classList.remove('hidden');
        if (userInfo) userInfo.classList.add('hidden');
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert('Por favor completa los campos');
        return;
    }

    const users = JSON.parse(localStorage.getItem('luvieUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('luvieCurrentUser', JSON.stringify(user));
        updateUserUI();
        closeLoginModal();
        showNotification('¡Bienvenido ' + user.name + '!', 'success');
        document.getElementById('login-form').reset();
    } else {
        alert('Email o contraseña incorrectos');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    if (!name || !email || !password || !confirm) {
        alert('Completa todos los campos');
        return;
    }

    if (password !== confirm) {
        alert('Las contraseñas no coinciden');
        return;
    }

    const users = JSON.parse(localStorage.getItem('luvieUsers') || '[]');
    if (users.some(u => u.email === email)) {
        alert('El email ya está registrado');
        return;
    }

    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem('luvieUsers', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('luvieCurrentUser', JSON.stringify(newUser));
    updateUserUI();
    closeLoginModal();
    showNotification('¡Cuenta creada!', 'success');
    document.getElementById('register-form').reset();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('luvieCurrentUser');
    updateUserUI();
    showNotification('Sesión cerrada', 'info');
}

// ===== NOTIFICACIONES =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Carrito
    const cartIcon = document.getElementById('cart-icon');
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (cartIcon) cartIcon.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (checkoutBtn) checkoutBtn.addEventListener('click', openPaymentModal);

    // Login
    const loginBtn = document.getElementById('login-btn');
    const closeLoginBtn = document.getElementById('close-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const switchToRegisterLink = document.getElementById('switch-to-register');
    const switchToLoginLink = document.getElementById('switch-to-login');
    const logoutBtn = document.getElementById('dropdown-logout');

    if (loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if (closeLoginBtn) closeLoginBtn.addEventListener('click', closeLoginModal);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    if (switchToRegisterLink) switchToRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();
        closeLoginModal();
        document.getElementById('register-overlay').classList.remove('hidden');
    });
    if (switchToLoginLink) switchToLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('register-overlay').classList.add('hidden');
        openLoginModal();
    });
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    // Cerrar modal de producto al hacer click fuera
    const productOverlay = document.getElementById('product-overlay');
    if (productOverlay) {
        productOverlay.addEventListener('click', function(e) {
            if (e.target === productOverlay) {
                closeProductModal();
            }
        });
    }

    // Mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Pago
    const closePaymentBtn = document.getElementById('close-payment');
    const paymentOverlay = document.getElementById('payment-overlay');
    const paymentMethods = document.querySelectorAll('.payment-method');
    const paypalSubmit = document.getElementById('paypal-submit');
    const cardPaymentForm = document.getElementById('card-payment-form');

    if (closePaymentBtn) closePaymentBtn.addEventListener('click', closePaymentModal);
    if (paymentOverlay) paymentOverlay.addEventListener('click', function(e) {
        if (e.target === paymentOverlay) closePaymentModal();
    });

    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            selectPaymentMethod(this.getAttribute('data-method'));
        });
    });

    if (paypalSubmit) paypalSubmit.addEventListener('click', function() {
        if (validatePaymentForms()) {
            processPaymentPayPal();
        }
    });

    if (cardPaymentForm) cardPaymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validatePaymentForms()) {
            processPaymentCard();
        }
    });
}

// ===== FUNCIONES DE PAGO =====
function openPaymentModal() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }

    if (!currentUser) {
        showNotification('Por favor inicia sesión para continuar', 'warning');
        openLoginModal();
        return;
    }

    const paymentOverlay = document.getElementById('payment-overlay');
    if (!paymentOverlay) return;

    // Llenar el resumen de la orden
    updatePaymentSummary();

    // Pre-llenar datos personales si ya está registrado
    if (currentUser) {
        document.getElementById('checkout-name').value = currentUser.name || '';
        document.getElementById('checkout-email').value = currentUser.email || '';
    }

    // Seleccionar el primer método de pago por defecto
    const firstPaymentMethod = document.querySelector('.payment-method');
    if (firstPaymentMethod) {
        selectPaymentMethod(firstPaymentMethod.getAttribute('data-method'));
    }

    paymentOverlay.classList.remove('hidden');
    paymentOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    closeCart();
}

function closePaymentModal() {
    const paymentOverlay = document.getElementById('payment-overlay');
    if (paymentOverlay) {
        paymentOverlay.classList.add('hidden');
        paymentOverlay.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function updatePaymentSummary() {
    const summaryItems = document.getElementById('summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTaxes = document.getElementById('summary-taxes');
    const summaryTotal = document.getElementById('summary-total');

    let subtotal = 0;

    if (summaryItems) {
        summaryItems.innerHTML = '';
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            const itemElement = document.createElement('div');
            itemElement.className = 'summary-item';
            itemElement.innerHTML = `
                <div class="summary-item-info">
                    <span>${item.name}</span>
                    <span class="summary-item-qty">x${item.quantity}</span>
                </div>
                <span class="summary-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            `;
            summaryItems.appendChild(itemElement);
        });
    }

    const taxes = subtotal * 0.21;
    const total = subtotal + taxes;

    if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (summaryTaxes) summaryTaxes.textContent = `$${taxes.toFixed(2)}`;
    if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`;
}

function selectPaymentMethod(method) {
    document.querySelectorAll('.payment-method').forEach(m => {
        m.classList.remove('selected');
    });
    document.querySelector(`[data-method="${method}"]`).classList.add('selected');

    const paypalForm = document.getElementById('paypal-form');
    const cardForm = document.getElementById('card-form');

    if (method === 'paypal') {
        if (paypalForm) paypalForm.style.display = 'block';
        if (cardForm) cardForm.style.display = 'none';
    } else {
        if (paypalForm) paypalForm.style.display = 'none';
        if (cardForm) cardForm.style.display = 'block';
    }
}

function validatePaymentForms() {
    // Validar información personal
    const name = document.getElementById('checkout-name').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();

    if (!name || !email || !phone) {
        showNotification('Por favor completa la información personal', 'error');
        return false;
    }

    // Validar dirección
    const address = document.getElementById('checkout-address').value.trim();
    const city = document.getElementById('checkout-city').value.trim();
    const state = document.getElementById('checkout-state').value.trim();
    const zip = document.getElementById('checkout-zip').value.trim();
    const country = document.getElementById('checkout-country').value.trim();

    if (!address || !city || !state || !zip || !country) {
        showNotification('Por favor completa la dirección de envío', 'error');
        return false;
    }

    // Validar que el email sea válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Por favor ingresa un email válido', 'error');
        return false;
    }

    return true;
}

function processPaymentPayPal() {
    const name = document.getElementById('checkout-name').value;
    const email = document.getElementById('checkout-email').value;
    const phone = document.getElementById('checkout-phone').value;
    const address = document.getElementById('checkout-address').value;
    const city = document.getElementById('checkout-city').value;
    const state = document.getElementById('checkout-state').value;
    const zip = document.getElementById('checkout-zip').value;
    const country = document.getElementById('checkout-country').value;
    const apartment = document.getElementById('checkout-apartment').value;

    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        customer: { name, email, phone },
        shipping: { address, city, state, zip, country, apartment },
        items: [...cart],
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        taxes: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.21,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.21,
        paymentMethod: 'PayPal',
        status: 'pending'
    };

    // Guardar orden
    let orders = JSON.parse(localStorage.getItem('luvieOrders') || '[]');
    orders.push(order);
    localStorage.setItem('luvieOrders', JSON.stringify(orders));

    // Simular redirección a PayPal
    showNotification('Redirigiendo a PayPal...', 'info');
    setTimeout(() => {
        completePayment(order);
    }, 1500);
}

function processPaymentCard() {
    const cardNumber = document.getElementById('card-number').value.trim();
    const cardExpiry = document.getElementById('card-expiry').value.trim();
    const cardCvc = document.getElementById('card-cvc').value.trim();
    const cardName = document.getElementById('card-name').value.trim();

    // Validaciones básicas
    if (!cardNumber || cardNumber.replace(/\s/g, '').length < 13) {
        showNotification('Por favor ingresa un número de tarjeta válido', 'error');
        return;
    }

    if (!cardExpiry || !cardExpiry.includes('/')) {
        showNotification('Por favor ingresa la fecha de expiración en formato MM/AA', 'error');
        return;
    }

    if (!cardCvc || cardCvc.length < 3) {
        showNotification('Por favor ingresa un CVC válido', 'error');
        return;
    }

    if (!cardName) {
        showNotification('Por favor ingresa el nombre en la tarjeta', 'error');
        return;
    }

    const name = document.getElementById('checkout-name').value;
    const email = document.getElementById('checkout-email').value;
    const phone = document.getElementById('checkout-phone').value;
    const address = document.getElementById('checkout-address').value;
    const city = document.getElementById('checkout-city').value;
    const state = document.getElementById('checkout-state').value;
    const zip = document.getElementById('checkout-zip').value;
    const country = document.getElementById('checkout-country').value;
    const apartment = document.getElementById('checkout-apartment').value;

    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        customer: { name, email, phone },
        shipping: { address, city, state, zip, country, apartment },
        items: [...cart],
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        taxes: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.21,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.21,
        paymentMethod: 'Credit Card',
        cardLast4: cardNumber.slice(-4),
        status: 'completed'
    };

    // Guardar orden
    let orders = JSON.parse(localStorage.getItem('luvieOrders') || '[]');
    orders.push(order);
    localStorage.setItem('luvieOrders', JSON.stringify(orders));

    completePayment(order);
}

function completePayment(order) {
    showNotification('¡Pago completado exitosamente!', 'success');

    setTimeout(() => {
        // Limpiar carrito
        cart = [];
        updateCartUI();

        // Cerrar modal
        closePaymentModal();

        // Mostrar resumen de orden
        showOrderConfirmation(order);
    }, 800);
}

function showOrderConfirmation(order) {
    const message = `
        ¡Gracias por tu compra!

        Número de Orden: #${order.id}
        Total: $${order.total.toFixed(2)}

        Envío a:
        ${order.shipping.address}
        ${order.shipping.city}, ${order.shipping.state} ${order.shipping.zip}
        ${order.shipping.country}

        Se ha enviado un email de confirmación a ${order.customer.email}
    `;

    alert(message);
}