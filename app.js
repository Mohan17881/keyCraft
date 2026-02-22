/* ============================================================
   KEYCRAFT — App Logic
   ============================================================ */

// ── Product Data ────────────────────────────────────────────
const PRODUCTS = [
    {
        id: 1,
        name: 'Rose Gold Monogram',
        category: 'metal',
        categoryLabel: 'Metal',
        price: 28.99,
        oldPrice: null,
        image: 'images/monogram.png',
        badge: 'Best Seller',
        badgeType: '',
        stars: '⭐⭐⭐⭐⭐ (142)',
        rating: 5
    },
    {
        id: 2,
        name: 'Space Enamel Art',
        category: 'enamel',
        categoryLabel: 'Enamel',
        price: 19.99,
        oldPrice: 24.99,
        image: 'images/enamel.png',
        badge: 'Sale',
        badgeType: 'sale',
        stars: '⭐⭐⭐⭐⭐ (89)',
        rating: 5
    },
    {
        id: 3,
        name: 'Handcrafted Leather Tassel',
        category: 'leather',
        categoryLabel: 'Leather',
        price: 34.99,
        oldPrice: null,
        image: 'images/leather.png',
        badge: 'New',
        badgeType: 'new',
        stars: '⭐⭐⭐⭐⭐ (67)',
        rating: 5
    },
    {
        id: 4,
        name: 'Crystal Heart Prism',
        category: 'crystal',
        categoryLabel: 'Crystal',
        price: 24.99,
        oldPrice: null,
        image: 'images/crystal.png',
        badge: 'New',
        badgeType: 'new',
        stars: '⭐⭐⭐⭐½ (54)',
        rating: 4.5
    },
    {
        id: 5,
        name: 'Hexagon Matte Black',
        category: 'metal',
        categoryLabel: 'Metal',
        price: 22.00,
        oldPrice: null,
        image: 'images/geometric.png',
        badge: null,
        badgeType: '',
        stars: '⭐⭐⭐⭐⭐ (38)',
        rating: 5
    },
    {
        id: 6,
        name: 'Pearl Letter Initial',
        category: 'metal',
        categoryLabel: 'Metal',
        price: 26.50,
        oldPrice: 30.00,
        image: 'images/monogram.png',
        badge: 'Sale',
        badgeType: 'sale',
        stars: '⭐⭐⭐⭐⭐ (201)',
        rating: 5
    },
    {
        id: 7,
        name: 'Vintage Enamel Crest',
        category: 'enamel',
        categoryLabel: 'Enamel',
        price: 18.99,
        oldPrice: null,
        image: 'images/enamel.png',
        badge: null,
        badgeType: '',
        stars: '⭐⭐⭐⭐⭐ (73)',
        rating: 5
    },
    {
        id: 8,
        name: 'Double Leather Wrap',
        category: 'leather',
        categoryLabel: 'Leather',
        price: 39.99,
        oldPrice: null,
        image: 'images/leather.png',
        badge: 'Best Seller',
        badgeType: '',
        stars: '⭐⭐⭐⭐⭐ (118)',
        rating: 5
    }
];

// ── State ────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('kc_cart') || '[]');
let filteredCategory = 'all';
let wishlist = new Set(JSON.parse(localStorage.getItem('kc_wishlist') || '[]'));

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initNav();
    initHero();
    renderProducts(PRODUCTS);
    initScrollReveal();
    initScrollStory();
    initParticles();
    initParallax();
    animateCounters();
    updateCartUI();
});

// ── Custom Cursor ─────────────────────────────────────────────
function initCursor() {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
    });

    function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(animRing);
    }
    animRing();

    const hoverEls = document.querySelectorAll('a, button, .product-card, .cat-card, .filter-chip, .pillar');
    hoverEls.forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });

    // Also attach via delegation
    document.addEventListener('mouseenter', e => {
        if (e.target.closest('a,button,.product-card,.cat-card,.filter-chip,.pillar')) {
            ring.classList.add('hovered');
        }
    }, true);
    document.addEventListener('mouseleave', e => {
        if (e.target.closest('a,button,.product-card,.cat-card,.filter-chip,.pillar')) {
            ring.classList.remove('hovered');
        }
    }, true);
}

// ── Nav ──────────────────────────────────────────────────────
function initNav() {
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Smooth close on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // Search
    document.getElementById('searchBtn').addEventListener('click', openSearch);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeSearch(); closeCart(); }
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
    });

    // Cart btn
    document.getElementById('cartBtn').addEventListener('click', openCart);
}

// ── Hero ─────────────────────────────────────────────────────
function initHero() {
    // Reveal hero content
    setTimeout(() => {
        document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
            el.classList.add('revealed');
        });
    }, 200);
}

function animateCounters() {
    const counters = [
        { id: 'counterProducts', target: 60, suffix: '+' },
        { id: 'counterOrders', target: 12800, suffix: '+' },
        { id: 'counterRating', target: 4.9, suffix: '', decimals: 1 }
    ];

    counters.forEach(({ id, target, suffix, decimals }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const duration = 2000, steps = 60;
        const increment = target / steps;
        let current = 0;
        const interval = setInterval(() => {
            current = Math.min(current + increment, target);
            el.textContent = decimals
                ? current.toFixed(decimals) + suffix
                : Math.floor(current).toLocaleString() + suffix;
            if (current >= target) clearInterval(interval);
        }, duration / steps);
    });
}

// ── Products ─────────────────────────────────────────────────
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    products.forEach((p, i) => {
        const isWished = wishlist.has(p.id);
        const priceHTML = p.oldPrice
            ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span> $${p.price.toFixed(2)}`
            : `$${p.price.toFixed(2)}`;

        const card = document.createElement('div');
        card.className = `product-card${filteredCategory !== 'all' && p.category !== filteredCategory ? ' hidden' : ''}`;
        card.dataset.category = p.category;
        card.style.animationDelay = `${i * 0.07}s`;
        card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="product-badge ${p.badgeType}">${p.badge}</span>` : ''}
        <button class="product-wishlist ${isWished ? 'liked' : ''}" onclick="toggleWishlist(${p.id}, this)" aria-label="Wishlist">
          ${isWished ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-info">
        <div class="product-stars">${p.stars}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-category">${p.categoryLabel}</div>
        <div class="product-bottom">
          <div class="product-price">${priceHTML}</div>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id})" id="atc-${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.56l1.65-7.44H7"/></svg>
            Add
          </button>
        </div>
      </div>
    `;
        grid.appendChild(card);
    });
}

function filterProducts(category, btn) {
    filteredCategory = category;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        if (match) {
            card.classList.remove('hidden');
            card.style.animation = 'none';
            requestAnimationFrame(() => {
                card.style.animation = 'cardIn 0.4s ease both';
            });
        } else {
            card.classList.add('hidden');
        }
    });
}

function toggleWishlist(id, btn) {
    if (wishlist.has(id)) {
        wishlist.delete(id);
        btn.innerHTML = '🤍';
        btn.classList.remove('liked');
        showToast('Removed from wishlist');
    } else {
        wishlist.add(id);
        btn.innerHTML = '❤️';
        btn.classList.add('liked');
        showToast('✦ Added to wishlist!');
    }
    localStorage.setItem('kc_wishlist', JSON.stringify([...wishlist]));
}

// ── Cart ─────────────────────────────────────────────────────
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    updateCartUI();
    renderCartItems();

    // Button animation
    const btn = document.getElementById(`atc-${id}`);
    if (btn) {
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Added!`;
        btn.style.background = 'rgba(48,217,130,0.15)';
        btn.style.borderColor = 'rgba(48,217,130,0.4)';
        btn.style.color = '#30d982';
        setTimeout(() => {
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.56l1.65-7.44H7"/></svg> Add`;
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.style.color = '';
        }, 1500);
    }

    showToast(`✦ "${product.name}" added to cart!`);
    openCart();
}

function removeFromCart(id) {
    const idx = cart.findIndex(item => item.id === id);
    if (idx > -1) {
        cart.splice(idx, 1);
        saveCart();
        updateCartUI();
        renderCartItems();
    }
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function saveCart() {
    localStorage.setItem('kc_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const countEl = document.getElementById('cartCount');
    countEl.textContent = count;
    if (count > 0) countEl.classList.add('visible');
    else countEl.classList.remove('visible');
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const empty = document.getElementById('cartEmpty');
    const footer = document.getElementById('cartFooter');

    if (cart.length === 0) {
        container.innerHTML = '';
        empty.classList.add('visible');
        footer.style.display = 'none';
        return;
    }

    empty.classList.remove('visible');
    footer.style.display = 'block';

    container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove">✕</button>
    </div>
  `).join('');

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = subtotal >= 35 ? 0 : 4.99;

    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartShipping').textContent = shipping === 0 ? '🎉 FREE!' : `$${shipping.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${(subtotal + shipping).toFixed(2)}`;
}

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function handleCheckout() {
    if (cart.length === 0) { showToast('Your cart is empty!'); return; }
    showToast('🎉 Proceeding to checkout…');
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartUI();
        renderCartItems();
        closeCart();
        showToast('✦ Order placed! Thank you! 🙌');
    }, 2000);
}

// ── Search ────────────────────────────────────────────────────
function openSearch() {
    document.getElementById('searchModal').classList.add('open');
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
}

function closeSearch() {
    document.getElementById('searchModal').classList.remove('open');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function handleSearch(query) {
    const container = document.getElementById('searchResults');
    if (!query.trim()) { container.innerHTML = ''; return; }

    const results = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length === 0) {
        container.innerHTML = `<p style="color:var(--text2);font-size:0.9rem;grid-column:span 2">No results for "${query}"</p>`;
        return;
    }

    container.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="addToCart(${p.id}); closeSearch()">
      <img src="${p.image}" alt="${p.name}" />
      <div>
        <strong>${p.name}</strong>
        <br/><span>$${p.price.toFixed(2)}</span>
      </div>
    </div>
  `).join('');
}

// ── Toast ─────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Newsletter ────────────────────────────────────────────────
function handleNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    showToast(`🎉 Welcome! 15% off code sent to ${email}`);
    document.getElementById('newsletterForm').reset();
    return false;
}

// ── Scroll Reveal ─────────────────────────────────────────────
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

// ── Scroll Storytelling ───────────────────────────────────────
const SS_ICONS = ['🔎', '✏️', '🔨', '📦'];
const SS_COLORS = [
    'rgba(124,110,230,0.2)',
    'rgba(246,201,14,0.2)',
    'rgba(48,217,130,0.2)',
    'rgba(255,95,114,0.15)'
];

function initScrollStory() {
    const spacers = document.querySelectorAll('.ss-spacer');
    const steps = document.querySelectorAll('.ss-step');
    const dots = document.querySelectorAll('.dot');
    const orb = document.getElementById('ssOrb');
    const orbIcon = document.getElementById('ssOrbIcon');

    if (!spacers.length) return;

    let activeStep = 0;

    function setStep(idx) {
        if (idx === activeStep) return;
        activeStep = idx;

        steps.forEach(s => s.classList.remove('active'));
        steps[idx]?.classList.add('active');

        dots.forEach(d => d.classList.remove('active'));
        dots[idx]?.classList.add('active');

        if (orb) orb.style.background = `radial-gradient(circle, ${SS_COLORS[idx]}, rgba(124,110,230,0.05), transparent)`;
        if (orbIcon) orbIcon.textContent = SS_ICONS[idx];
    }

    setStep(0);

    const stickyEl = document.querySelector('.scroll-story-sticky');
    if (!stickyEl) return;

    window.addEventListener('scroll', () => {
        const stickyTop = stickyEl.getBoundingClientRect().top;
        const vh = window.innerHeight;

        spacers.forEach((spacer, i) => {
            const rect = spacer.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            if (center <= vh * 0.6 && center >= vh * 0) {
                setStep(i);
            }
        });
    }, { passive: true });
}

// ── Parallax ─────────────────────────────────────────────────
function initParallax() {
    const heroBg = document.getElementById('heroBg');
    const heroImgWrapper = document.getElementById('heroImgWrapper');
    const storyParallax = document.getElementById('storyParallax');

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;

        if (heroBg) heroBg.style.transform = `translateY(${sy * 0.3}px)`;
        if (heroImgWrapper) heroImgWrapper.style.transform = `translateY(${sy * 0.12}px)`;
        if (storyParallax) {
            const rect = storyParallax.parentElement.getBoundingClientRect();
            const progress = -rect.top / window.innerHeight;
            storyParallax.style.transform = `translateY(${progress * 80}px)`;
        }
    }, { passive: true });

    // Mouse parallax on hero
    document.getElementById('hero')?.addEventListener('mousemove', e => {
        const { innerWidth: w, innerHeight: h } = window;
        const dx = (e.clientX - w / 2) / w;
        const dy = (e.clientY - h / 2) / h;
        if (heroImgWrapper) {
            heroImgWrapper.style.transform += ` perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 3}deg)`;
        }
    });
}

// ── Particles ────────────────────────────────────────────────
function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        const colors = ['rgba(246,201,14,0.6)', 'rgba(124,110,230,0.6)', 'rgba(48,217,130,0.5)', 'rgba(255,255,255,0.4)'];
        p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
    `;
        container.appendChild(p);
    }
}
