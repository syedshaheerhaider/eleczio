/* ===== Global JavaScript - ElecZio ===== */
/* Ye file sab pages pe kaam karta hai */

// ===== Cart Data - LocalStorage mein save hota hai =====
const CART_KEY = 'eleczio_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showToast('✓ Added to cart!');
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  updateCartCount();
  renderCartItems();
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
      return;
    }
  }
  saveCart(cart);
  updateCartCount();
  renderCartItems();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// ===== Cart Count Update =====
function updateCartCount() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ===== Cart Sidebar Render =====
function renderCartItems() {
  const cart = getCart();
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const totalEl = document.getElementById('cart-total-price');
  const checkoutBtn = document.getElementById('checkout-btn');

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'flex';
    if (totalEl) totalEl.textContent = 'Rs. 0';
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (checkoutBtn) checkoutBtn.disabled = false;

  itemsEl.innerHTML = cart.map(item => {
    /* Agar product ki real image hai to show karo, warna emoji fallback */
    const imgHTML = item.img
      ? `<img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;display:block;" />`
      : (item.emoji || '📱');
    return `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img" style="${item.img ? 'padding:0;overflow:hidden;cursor:pointer;' : 'cursor:pointer;'}"
           onclick="closeCartFn(); window.location.href='product.html?id=${item.id}'">
        ${imgHTML}
      </div>
      <div class="cart-item-info" style="cursor:pointer;"
           onclick="closeCartFn(); window.location.href='product.html?id=${item.id}'">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">Rs. ${(item.price * item.qty).toLocaleString()}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
      </div>
    </div>
  `;
  }).join('');

  if (totalEl) totalEl.textContent = `Rs. ${getCartTotal().toLocaleString()}`;
}

// ===== Cart Open/Close =====
function openCart() {
  renderCartItems();
  document.getElementById('cart-overlay')?.classList.add('open');
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartFn() {
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ===== Toast Notification =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Loading Screen =====
function hideLoader() {
  const loader = document.getElementById('loading-screen');
  if (loader) {
    setTimeout(() => loader.classList.add('hide'), 1800);
  }
}

// ===== Hamburger Menu =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== Active Nav Link =====
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===== 3D Tilt Effect =====
function initTilt() {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -8;
      const rotY = ((x - cx) / cx) * 8;
      el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

// ===== Init on DOM Load =====
document.addEventListener('DOMContentLoaded', () => {
  hideLoader();
  initHamburger();
  initScrollReveal();
  setActiveNav();
  initTilt();
  updateCartCount();

  // Cart icon click
  document.querySelectorAll('.cart-icon-btn').forEach(btn => {
    btn.addEventListener('click', openCart);
  });

  // Close cart
  document.getElementById('cart-overlay')?.addEventListener('click', closeCartFn);
  document.getElementById('close-cart')?.addEventListener('click', closeCartFn);

  // Checkout button in cart
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    closeCartFn();
    window.location.href = 'checkout.html';
  });
});
