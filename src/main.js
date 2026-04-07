import { products } from './data.js';
import { Cart } from './cart.js';

// Initialize Cart
const cart = new Cart();

// DOM Elements
const productGrid = document.getElementById('product-grid');
const categoryFilters = document.getElementById('category-filters');
const cartCount = document.getElementById('cart-badge');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Modal Elements
const productModalOverlay = document.getElementById('product-modal-overlay');
const productModal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');

const checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const checkoutTotalPrice = document.getElementById('checkout-total-price');

const successModalOverlay = document.getElementById('success-modal-overlay');
const successModal = document.getElementById('success-modal');
const closeSuccessBtn = document.getElementById('close-success');

// State
let currentCategory = 'all';

// Initialize App
function initApp() {
  renderProducts();
  updateCartUI();
  setupEventListeners();
}

// Render Products
function renderProducts() {
  productGrid.innerHTML = '';
  
  const filteredProducts = currentCategory === 'all' 
    ? products 
    : products.filter(p => p.category === currentCategory);
    
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.innerHTML = `
      <div class="product-image-container">
        <div class="product-tag">${capitalize(product.category)}</div>
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" data-id="${product.id}" aria-label="Add to cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Render Cart
function updateCartUI() {
  // Update header badge
  const count = cart.getCartCount();
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
  
  // Render Sidebar Items
  cartItemsContainer.innerHTML = '';
  
  if (cart.items.length === 0) {
    cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty.</div>';
    checkoutBtn.disabled = true;
  } else {
    checkoutBtn.disabled = false;
    cart.items.forEach(item => {
      const cartItemEl = document.createElement('div');
      cartItemEl.className = 'cart-item';
      cartItemEl.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
          <span class="item-qty">${item.quantity}</span>
          <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
        </div>
        <button class="remove-item" data-id="${item.id}" aria-label="Remove item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;
      cartItemsContainer.appendChild(cartItemEl);
    });
  }
  
  // Update Total
  cartTotalPrice.textContent = `$${cart.total.toFixed(2)}`;
}

// Event Listeners
function setupEventListeners() {
  // Category Filters
  categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      // Update active class
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      
      // Filter products
      currentCategory = e.target.dataset.category;
      renderProducts();
    }
  });

  // Product Interactions
  productGrid.addEventListener('click', (e) => {
    // Add to Cart
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) {
      e.stopPropagation(); // prevent modal opening
      const id = parseInt(addBtn.dataset.id);
      const product = products.find(p => p.id === id);
      if (product) {
        cart.addItem(product);
        updateCartUI();
        
        // Brief visual feedback
        addBtn.style.transform = 'scale(0.9)';
        setTimeout(() => addBtn.style.transform = '', 150);
      }
      return;
    }

    // Open Modal
    const card = e.target.closest('.product-card');
    if (card) {
      const id = parseInt(card.dataset.id);
      openProductModal(id);
    }
  });

  // Cart Sidebar Toggle
  cartBtn.addEventListener('click', toggleCart);
  closeCartBtn.addEventListener('click', toggleCart);
  cartOverlay.addEventListener('click', toggleCart);

  // Cart Actions (Quantity & Remove)
  cartItemsContainer.addEventListener('click', (e) => {
    const minusBtn = e.target.closest('.minus-btn');
    const plusBtn = e.target.closest('.plus-btn');
    const removeBtn = e.target.closest('.remove-item');
    
    if (minusBtn) {
      const id = parseInt(minusBtn.dataset.id);
      const item = cart.items.find(i => i.id === id);
      cart.updateQuantity(id, item.quantity - 1);
      updateCartUI();
    }
    
    if (plusBtn) {
      const id = parseInt(plusBtn.dataset.id);
      const item = cart.items.find(i => i.id === id);
      cart.updateQuantity(id, item.quantity + 1);
      updateCartUI();
    }
    
    if (removeBtn) {
      const id = parseInt(removeBtn.dataset.id);
      cart.removeItem(id);
      updateCartUI();
    }
  });

  // Checkout (Mock)
  checkoutBtn.addEventListener('click', () => {
    checkoutTotalPrice.textContent = `$${cart.total.toFixed(2)}`;
    checkoutModalOverlay.classList.add('active');
    checkoutModal.classList.add('active');
    // Hide cart sidebar slightly so it doesn't overlap
    cartSidebar.classList.remove('active');
  });
  
  closeCheckoutBtn.addEventListener('click', closeCheckout);
  checkoutModalOverlay.addEventListener('click', closeCheckout);

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    closeCheckout();
    
    // Clear cart
    cart.clear();
    updateCartUI();
    
    // Hide overlay
    cartOverlay.classList.remove('active');
    
    // Show success
    successModalOverlay.classList.add('active');
    successModal.classList.add('active');
    checkoutForm.reset();
  });
  
  closeSuccessBtn.addEventListener('click', closeSuccess);
  successModalOverlay.addEventListener('click', closeSuccess);

  // Modal Actions
  closeModalBtn.addEventListener('click', closeModal);
  productModalOverlay.addEventListener('click', closeModal);
}

// Helpers
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  modalContent.innerHTML = `
    <div class="modal-layout">
      <img src="${product.image}" alt="${product.name}" class="modal-image">
      <div class="modal-info">
        <h2 class="modal-title">${product.name}</h2>
        <div class="modal-category">${product.category}</div>
        <div class="modal-price">$${product.price.toFixed(2)}</div>
        <p class="modal-desc">${product.description} <br><br>Enjoy the finest and freshest quality brought straight to your door with GreenGrocery. Hand-picked specifically for you.</p>
        <div class="modal-actions">
          <button class="btn btn-primary btn-block modal-add-to-cart" data-id="${product.id}">Add to Cart - $${product.price.toFixed(2)}</button>
        </div>
      </div>
    </div>
  `;

  productModalOverlay.classList.add('active');
  productModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  const addBtn = modalContent.querySelector('.modal-add-to-cart');
  addBtn.addEventListener('click', () => {
    cart.addItem(product);
    updateCartUI();
    closeModal();
    toggleCart(); // Option to slide out cart as feedback
  });
}

function closeModal() {
  productModalOverlay.classList.remove('active');
  productModal.classList.remove('active');
  if(!cartSidebar.classList.contains('active')){
      document.body.style.overflow = '';
  }
}

function toggleCart() {
  cartOverlay.classList.toggle('active');
  cartSidebar.classList.toggle('active');
  updateBodyScroll();
}

function closeCheckout() {
  checkoutModalOverlay.classList.remove('active');
  checkoutModal.classList.remove('active');
  updateBodyScroll();
}

function closeSuccess() {
  successModalOverlay.classList.remove('active');
  successModal.classList.remove('active');
  updateBodyScroll();
}

function updateBodyScroll() {
  if (
    cartSidebar.classList.contains('active') || 
    productModal.classList.contains('active') ||
    checkoutModal.classList.contains('active') ||
    successModal.classList.contains('active')
  ) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Boot
document.addEventListener('DOMContentLoaded', initApp);
