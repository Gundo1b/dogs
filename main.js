import './style.css';
import { supabase } from './supabase.js';

let products = [];
let cart = [];
let currentCategory = 'all';

const elements = {
  productsGrid: document.getElementById('productsGrid'),
  loading: document.getElementById('loading'),
  cartBtn: document.getElementById('cartBtn'),
  cartCount: document.querySelector('.cart-count'),
  cartModal: document.getElementById('cartModal'),
  cartItems: document.getElementById('cartItems'),
  cartEmpty: document.getElementById('cartEmpty'),
  cartTotal: document.getElementById('cartTotal'),
  closeCart: document.getElementById('closeCart'),
  requestQuoteBtn: document.getElementById('requestQuoteBtn'),
  quoteModal: document.getElementById('quoteModal'),
  closeQuote: document.getElementById('closeQuote'),
  quoteForm: document.getElementById('quoteForm'),
  quoteSummary: document.getElementById('quoteSummary'),
  quoteTotal: document.getElementById('quoteTotal'),
  successModal: document.getElementById('successModal'),
  closeSuccess: document.getElementById('closeSuccess'),
  quoteRefId: document.getElementById('quoteRefId'),
};

async function loadProducts() {
  try {
    elements.loading.style.display = 'block';

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('category', { ascending: true })
      .order('name', { ascending: true });

    if (error) throw error;

    products = data;
    renderProducts();
  } catch (error) {
    console.error('Error loading products:', error);
    elements.productsGrid.innerHTML = '<p style="text-align: center; color: var(--text-light);">Failed to load products. Please try again.</p>';
  } finally {
    elements.loading.style.display = 'none';
  }
}

function renderProducts() {
  const filteredProducts = currentCategory === 'all'
    ? products
    : products.filter(p => p.category === currentCategory);

  if (filteredProducts.length === 0) {
    elements.productsGrid.innerHTML = '<p style="text-align: center; color: var(--text-light);">No products found.</p>';
    return;
  }

  elements.productsGrid.innerHTML = filteredProducts.map(product => `
    <div class="product-card">
      <img src="${product.image_url}" alt="${product.name}" class="product-image" loading="lazy">
      <div class="product-info">
        <span class="product-category">${product.category.replace('_', ' ')}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${parseFloat(product.price).toFixed(2)}</span>
          <span class="product-stock">Stock: ${product.stock}</span>
        </div>
        <button
          class="add-to-cart-btn"
          data-id="${product.id}"
          ${product.stock === 0 ? 'disabled' : ''}
        >
          <i class="fas fa-cart-plus"></i> ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.id));
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity++;
    } else {
      alert('Cannot add more items than available in stock');
      return;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image_url: product.image_url,
      quantity: 1,
      maxStock: product.stock
    });
  }

  updateCartUI();

  const btn = document.querySelector(`[data-id="${productId}"]`);
  btn.textContent = 'Added!';
  btn.style.backgroundColor = 'var(--secondary-color)';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
    btn.style.backgroundColor = '';
  }, 1000);
}

function updateCartUI() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartCount.textContent = itemCount;

  if (cart.length === 0) {
    elements.cartItems.style.display = 'none';
    elements.cartEmpty.style.display = 'block';
    elements.requestQuoteBtn.disabled = true;
  } else {
    elements.cartItems.style.display = 'block';
    elements.cartEmpty.style.display = 'none';
    elements.requestQuoteBtn.disabled = false;
    renderCartItems();
  }

  updateCartTotal();
}

function renderCartItems() {
  elements.cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image_url}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
          <span class="qty-display">${item.quantity}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
        </div>
      </div>
      <button class="remove-btn" data-id="${item.id}">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQuantity(btn.dataset.id, btn.dataset.action);
    });
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

function updateQuantity(productId, action) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  if (action === 'increase') {
    if (item.quantity < item.maxStock) {
      item.quantity++;
    } else {
      alert('Cannot exceed available stock');
      return;
    }
  } else if (action === 'decrease') {
    item.quantity--;
    if (item.quantity === 0) {
      removeFromCart(productId);
      return;
    }
  }

  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  elements.cartTotal.textContent = total.toFixed(2);
  elements.quoteTotal.textContent = total.toFixed(2);
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function renderQuoteSummary() {
  elements.quoteSummary.innerHTML = cart.map(item => `
    <div class="quote-item">
      <div>
        <div class="quote-item-name">${item.name}</div>
        <div class="quote-item-details">Qty: ${item.quantity} × $${item.price.toFixed(2)}</div>
      </div>
      <div class="quote-item-name">$${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  `).join('');
}

async function submitQuotation(e) {
  e.preventDefault();

  const customerName = document.getElementById('customerName').value;
  const customerEmail = document.getElementById('customerEmail').value;
  const customerPhone = document.getElementById('customerPhone').value;

  const quotationData = {
    customer_name: customerName,
    customer_email: customerEmail,
    customer_phone: customerPhone,
    items: cart.map(item => ({
      product_id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      subtotal: item.price * item.quantity
    })),
    total_amount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    status: 'pending'
  };

  try {
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    const { data, error } = await supabase
      .from('quotations')
      .insert([quotationData])
      .select();

    if (error) throw error;

    closeModal(elements.quoteModal);
    closeModal(elements.cartModal);

    elements.quoteRefId.textContent = data[0].id.split('-')[0].toUpperCase();
    openModal(elements.successModal);

    cart = [];
    updateCartUI();
    elements.quoteForm.reset();

    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Quotation Request';
  } catch (error) {
    console.error('Error submitting quotation:', error);
    alert('Failed to submit quotation. Please try again.');
  }
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

elements.cartBtn.addEventListener('click', () => {
  openModal(elements.cartModal);
});

elements.closeCart.addEventListener('click', () => {
  closeModal(elements.cartModal);
});

elements.requestQuoteBtn.addEventListener('click', () => {
  renderQuoteSummary();
  updateCartTotal();
  closeModal(elements.cartModal);
  openModal(elements.quoteModal);
});

elements.closeQuote.addEventListener('click', () => {
  closeModal(elements.quoteModal);
});

elements.closeSuccess.addEventListener('click', () => {
  closeModal(elements.successModal);
});

elements.quoteForm.addEventListener('submit', submitQuotation);

elements.cartModal.addEventListener('click', (e) => {
  if (e.target === elements.cartModal) {
    closeModal(elements.cartModal);
  }
});

elements.quoteModal.addEventListener('click', (e) => {
  if (e.target === elements.quoteModal) {
    closeModal(elements.quoteModal);
  }
});

elements.successModal.addEventListener('click', (e) => {
  if (e.target === elements.successModal) {
    closeModal(elements.successModal);
  }
});

loadProducts();
