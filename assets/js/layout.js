/* ==========================================================================
   Ladies Emporium — Shared Layout (Sticky Navbar, Drawers, Modals, Footer, WhatsApp)
   ========================================================================== */
(function (global) {
  'use strict';

  const ICONS = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.8-9.3-9.2C1.4 8.1 3.4 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.6 0 5.6 3.6 4.3 6.8-1.8 4.4-9.3 9.2-9.3 9.2Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    chevronDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.83 3 3 8.83 3 16c0 2.31.61 4.56 1.76 6.55L3 29l6.63-1.74A12.93 12.93 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.62c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-3.93 1.03 1.05-3.83-.27-.44A10.58 10.58 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62Zm5.81-7.93c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z"/></svg>'
  };

  function currentPageName() {
    const path = global.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  function isCollectionsPage(page) {
    return [
      'shop.html', 'sarees.html', 'kurtis.html', 'salwar-suits.html',
      'dress-materials.html', 'western-wear.html', 'lehengas.html',
      'accessories.html', 'product.html'
    ].indexOf(page) !== -1;
  }

  function renderHeader() {
    const page = currentPageName();
    const isNewArrivalsUrl = page === 'shop.html' && global.location.search.indexOf('filter=new') !== -1;

    const announcement = document.createElement('div');
    announcement.className = 'announcement-bar';
    announcement.innerHTML = 'Demo Boutique Offer: Use code <strong>EMPORIUM10</strong> for 10% off • Complimentary demo shipping over ₹1,999';

    let header = document.getElementById('site-header');
    if (!header) {
      header = document.createElement('header');
      header.id = 'site-header';
      header.className = 'site-header';
      document.body.insertBefore(header, document.body.firstChild);
    } else {
      header.className = 'site-header';
    }
    header.parentNode.insertBefore(announcement, header);

    header.innerHTML = `
      <div class="container navbar">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <button type="button" class="hamburger-btn" id="le-hamburger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="le-mobile-drawer">
            <span></span><span></span><span></span>
          </button>
          <a href="index.html" class="brand-logo" aria-label="Ladies Emporium Home">
            <span class="brand-mark" aria-hidden="true">LE</span>
            <span>Ladies Emporium</span>
          </a>
        </div>

        <nav class="nav-links" aria-label="Main Navigation">
          <div class="nav-item">
            <a href="index.html" class="nav-link ${page === 'index.html' ? 'is-active' : ''}">Home</a>
          </div>
          <div class="nav-item nav-item--dropdown" id="le-collections-dropdown">
            <a href="shop.html" class="nav-link ${isCollectionsPage(page) && !isNewArrivalsUrl ? 'is-active' : ''}" aria-haspopup="true" aria-expanded="false">
              Collections ${ICONS.chevronDown}
            </a>
            <div class="dropdown-menu-wrap nav-dropdown" role="menu" aria-label="Collections submenu">
              <a href="shop.html"><strong>Shop All Collections</strong><span>→</span></a>
              <div class="nav-dropdown-divider"></div>
              <a href="sarees.html">Sarees</a>
              <a href="kurtis.html">Kurtis</a>
              <a href="salwar-suits.html">Salwar Suits</a>
              <a href="dress-materials.html">Dress Materials</a>
              <a href="western-wear.html">Western Wear</a>
              <a href="lehengas.html">Lehengas</a>
              <a href="shop.html?category=tops-tunics">Tops &amp; Tunics</a>
              <a href="shop.html?category=dupattas">Dupattas</a>
              <a href="accessories.html">Fashion Accessories</a>
            </div>
          </div>
          <div class="nav-item">
            <a href="shop.html?filter=new" class="nav-link ${isNewArrivalsUrl ? 'is-active' : ''}">New Arrivals</a>
          </div>
          <div class="nav-item">
            <a href="about.html" class="nav-link ${page === 'about.html' ? 'is-active' : ''}">About</a>
          </div>
          <div class="nav-item">
            <a href="contact.html" class="nav-link ${page === 'contact.html' ? 'is-active' : ''}">Contact</a>
          </div>
        </nav>

        <div class="nav-actions">
          <button type="button" class="icon-btn" id="le-search-trigger" aria-label="Search products">
            ${ICONS.search}
          </button>
          <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">
            ${ICONS.heart}
            <span class="badge-count" id="le-wishlist-badge" data-count="0">0</span>
          </a>
          <button type="button" class="icon-btn" id="le-cart-trigger" aria-label="Open shopping cart">
            ${ICONS.bag}
            <span class="badge-count" id="le-cart-badge" data-count="0">0</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderDrawersAndModals() {
    const html = `
      <div class="mobile-backdrop" id="le-backdrop"></div>

      <aside class="mobile-drawer" id="le-mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer-head">
          <a href="index.html" class="brand-logo">
            <span class="brand-mark" aria-hidden="true">LE</span>
            <span>Ladies Emporium</span>
          </a>
          <button type="button" class="icon-btn" id="le-mobile-close" aria-label="Close navigation menu">✕</button>
        </div>
        <div class="mobile-drawer-body">
          <nav class="mobile-nav-list" aria-label="Mobile Menu">
            <a href="index.html" class="mobile-nav-link">Home</a>
            <div>
              <button type="button" class="mobile-accordion-btn" id="le-mobile-cat-toggle" aria-expanded="true">
                <span>Collections &amp; Categories</span>
                <span>▾</span>
              </button>
              <div class="mobile-sublist is-open" id="le-mobile-cat-list">
                <a href="shop.html">Shop All</a>
                <a href="sarees.html">Sarees</a>
                <a href="kurtis.html">Kurtis</a>
                <a href="salwar-suits.html">Salwar Suits</a>
                <a href="dress-materials.html">Dress Materials</a>
                <a href="western-wear.html">Western Wear</a>
                <a href="lehengas.html">Lehengas</a>
                <a href="shop.html?category=tops-tunics">Tops &amp; Tunics</a>
                <a href="shop.html?category=dupattas">Dupattas</a>
                <a href="accessories.html">Fashion Accessories</a>
              </div>
            </div>
            <a href="shop.html?filter=new" class="mobile-nav-link">New Arrivals</a>
            <a href="about.html" class="mobile-nav-link">About Us</a>
            <a href="faq.html" class="mobile-nav-link">FAQ</a>
            <a href="contact.html" class="mobile-nav-link">Contact Us</a>
          </nav>
          <div class="mobile-drawer-quick">
            <a href="wishlist.html" class="btn btn--soft btn--sm">Wishlist (<span data-wishlist-inline>0</span>)</a>
            <a href="cart.html" class="btn btn--primary btn--sm">Bag (<span data-cart-inline>0</span>)</a>
          </div>
        </div>
      </aside>

      <aside class="cart-drawer" id="le-cart-drawer" aria-label="Shopping Bag Drawer" aria-hidden="true">
        <div class="cart-drawer-head" style="display:flex;align-items:center;justify-content:space-between;">
          <div>
            <h3 style="margin:0;font-size:1.4rem;">Your Shopping Bag</h3>
            <small style="color:var(--color-text-muted);" id="le-drawer-count-label">0 items</small>
          </div>
          <button type="button" class="icon-btn" id="le-cart-close" aria-label="Close shopping bag">✕</button>
        </div>
        <div class="cart-drawer-body" id="le-cart-drawer-items"></div>
        <div class="cart-drawer-foot" id="le-cart-drawer-footer"></div>
      </aside>

      <div class="modal-overlay" id="le-search-modal" role="dialog" aria-modal="true" aria-labelledby="le-search-title">
        <div class="modal-dialog" style="max-width:720px;">
          <button type="button" class="modal-close" id="le-search-close" aria-label="Close search">✕</button>
          <h3 id="le-search-title" style="font-size:1.65rem;margin-bottom:0.85rem;">Search Ladies Emporium</h3>
          <form id="le-search-form" style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <label for="le-search-input" class="sr-only">Search fashion products</label>
            <input type="search" id="le-search-input" class="form-input" style="flex:1 1 220px;" placeholder="Search sarees, kurtis, lehengas, dusty rose..." autocomplete="off">
            <button type="submit" class="btn btn--primary">Search</button>
          </form>
          <div id="le-search-results" class="search-results-grid"></div>
        </div>
      </div>

      <div class="modal-overlay" id="le-quickview-modal" role="dialog" aria-modal="true" aria-labelledby="le-qv-title">
        <div class="modal-dialog" id="le-quickview-content"></div>
      </div>

      <a href="https://wa.me/919820000123?text=Hello%20Ladies%20Emporium!%20I%20would%20like%20help%20with%20an%20outfit."
         class="whatsapp-float"
         id="le-whatsapp-fab"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="Chat with us on WhatsApp (Demo)">
        <span class="whatsapp-tooltip">Chat with us</span>
        <span class="whatsapp-circle">${ICONS.whatsapp}</span>
      </a>
    `;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    while (wrapper.firstChild) {
      document.body.appendChild(wrapper.firstChild);
    }
  }

  function renderFooter() {
    let footer = document.getElementById('site-footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.id = 'site-footer';
      footer.className = 'site-footer';
      document.body.appendChild(footer);
    } else {
      footer.className = 'site-footer';
    }

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="footer-brand">Ladies Emporium</a>
            <p style="font-size:0.9rem;color:rgba(255,255,255,0.74);max-width:32ch;">
              A fictional Indian women's fashion showcase celebrating timeless ethnic artistry and modern contemporary wear.
            </p>
            <div class="social-row" aria-label="Social Media Links (Demo)">
              <a href="#instagram-demo" class="social-pill social-btn" aria-label="Instagram Demo" onclick="LE_STORE.showToast('Demo Instagram profile (@ladiesemporium.demo)');return false;">IG</a>
              <a href="#pinterest-demo" class="social-pill social-btn" aria-label="Pinterest Demo" onclick="LE_STORE.showToast('Demo Pinterest lookbook');return false;">PI</a>
              <a href="#facebook-demo" class="social-pill social-btn" aria-label="Facebook Demo" onclick="LE_STORE.showToast('Demo Facebook boutique page');return false;">FB</a>
              <a href="#youtube-demo" class="social-pill social-btn" aria-label="YouTube Demo" onclick="LE_STORE.showToast('Demo YouTube styling channel');return false;">YT</a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">Shop Categories</h4>
            <ul class="footer-links">
              <li><a href="shop.html">Shop All</a></li>
              <li><a href="sarees.html">Sarees</a></li>
              <li><a href="kurtis.html">Kurtis</a></li>
              <li><a href="salwar-suits.html">Salwar Suits</a></li>
              <li><a href="dress-materials.html">Dress Materials</a></li>
              <li><a href="western-wear.html">Western Wear</a></li>
              <li><a href="lehengas.html">Lehengas</a></li>
              <li><a href="accessories.html">Fashion Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">Boutique Info</h4>
            <ul class="footer-links">
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact Us</a></li>
              <li><a href="faq.html">FAQ &amp; Sizing Guide</a></li>
              <li><a href="wishlist.html">My Wishlist</a></li>
              <li><a href="cart.html">Shopping Bag</a></li>
              <li><a href="checkout.html">Checkout Demo</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">Demo Contact Details</h4>
            <ul class="footer-links" style="color:rgba(255,255,255,0.78);">
              <li>14 Rosewater Arcade, Bandra West<br>Mumbai 400050 (Fictional Address)</li>
              <li>Phone: +91 98200 00123 (Demo)</li>
              <li>Email: concierge@ladiesemporium.demo</li>
              <li>Hours: Mon – Sat, 10:30 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Ladies Emporium — Fictional Women's Fashion E-Commerce Demo.</span>
          <span>Built with pure HTML5, CSS3 &amp; Vanilla JS • No real payments or orders processed.</span>
        </div>
      </div>
    `;
  }

  function updateBadges() {
    if (!global.LE_STORE) return;
    const cartCount = global.LE_STORE.getCartCount();
    const wishCount = global.LE_STORE.getWishlist().length;

    const cartBadge = document.getElementById('le-cart-badge');
    const wishBadge = document.getElementById('le-wishlist-badge');
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.setAttribute('data-count', String(cartCount));
    }
    if (wishBadge) {
      wishBadge.textContent = String(wishCount);
      wishBadge.setAttribute('data-count', String(wishCount));
    }
    document.querySelectorAll('[data-cart-inline]').forEach(function (el) {
      el.textContent = String(cartCount);
    });
    document.querySelectorAll('[data-wishlist-inline]').forEach(function (el) {
      el.textContent = String(wishCount);
    });
  }

  function renderCartDrawer() {
    if (!global.LE_STORE) return;
    const body = document.getElementById('le-cart-drawer-items');
    const foot = document.getElementById('le-cart-drawer-footer');
    const label = document.getElementById('le-drawer-count-label');
    if (!body || !foot) return;

    const cart = global.LE_STORE.getCart();
    const count = global.LE_STORE.getCartCount();
    if (label) label.textContent = count + (count === 1 ? ' item' : ' items');

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="margin-top:1.5rem;">
          <p style="font-weight:600;margin-bottom:0.4rem;">Your shopping bag is empty</p>
          <p style="font-size:0.88rem;color:var(--color-text-muted);margin-bottom:1rem;">Explore sarees, kurtis, western dresses, and festive ensembles.</p>
          <a href="shop.html" class="btn btn--primary btn--sm">Start Shopping</a>
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = cart.map(function (item, idx) {
      const p = global.LE_STORE.getProductById(item.id);
      if (!p) return '';
      return `
        <div class="cart-item-row" style="grid-template-columns:70px 1fr;padding:0.85rem 0;">
          <div class="img-frame" style="width:70px;height:88px;border-radius:var(--radius-sm);">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div style="display:flex;flex-direction:column;gap:0.35rem;">
            <div style="display:flex;justify-content:space-between;gap:0.5rem;">
              <a href="product.html?id=${p.id}" style="font-weight:600;font-size:0.9rem;line-height:1.25;">${p.name}</a>
              <button type="button" class="btn-remove-drawer" data-idx="${idx}" aria-label="Remove item" style="background:none;border:none;color:var(--color-text-muted);font-size:0.85rem;">✕</button>
            </div>
            <small style="color:var(--color-text-muted);">Size: ${item.size} • ${item.colour}</small>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.25rem;">
              <div class="qty-stepper" style="transform:scale(0.9);transform-origin:left;">
                <button type="button" class="drawer-qty-dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" class="drawer-qty-inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <strong style="font-size:0.94rem;">${global.LE_STORE.formatINR(p.price * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const totals = global.LE_STORE.getTotals();
    foot.innerHTML = `
      <div class="summary-row" style="padding:0.2rem 0;">
        <span>Subtotal</span>
        <strong>${global.LE_STORE.formatINR(totals.subtotal)}</strong>
      </div>
      <p style="font-size:0.78rem;color:var(--color-text-muted);margin:0.25rem 0 0.85rem;">
        ${totals.shipping === 0 ? 'Complimentary demo shipping unlocked!' : 'Add ' + global.LE_STORE.formatINR(1999 - totals.subtotal) + ' more for free demo shipping.'}
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
        <a href="cart.html" class="btn btn--outline btn--sm">View Bag</a>
        <a href="checkout.html" class="btn btn--primary btn--sm">Checkout Demo</a>
      </div>
    `;

    body.querySelectorAll('.drawer-qty-dec').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.LE_STORE.updateQty(Number(btn.dataset.idx), -1);
      });
    });
    body.querySelectorAll('.drawer-qty-inc').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.LE_STORE.updateQty(Number(btn.dataset.idx), 1);
      });
    });
    body.querySelectorAll('.btn-remove-drawer').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.LE_STORE.removeFromCart(Number(btn.dataset.idx));
      });
    });
    attachImageFallbacks(body);
  }

  function closeAllOverlays() {
    const backdrop = document.getElementById('le-backdrop');
    const mobileDrawer = document.getElementById('le-mobile-drawer');
    const cartDrawer = document.getElementById('le-cart-drawer');
    const hamburger = document.getElementById('le-hamburger');
    const searchModal = document.getElementById('le-search-modal');
    const qvModal = document.getElementById('le-quickview-modal');

    if (backdrop) backdrop.classList.remove('is-open');
    if (mobileDrawer) {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }
    if (cartDrawer) {
      cartDrawer.classList.remove('is-open');
      cartDrawer.setAttribute('aria-hidden', 'true');
    }
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    if (searchModal) searchModal.classList.remove('is-open');
    if (qvModal) qvModal.classList.remove('is-open');
  }

  function openMobileDrawer() {
    closeAllOverlays();
    const backdrop = document.getElementById('le-backdrop');
    const mobileDrawer = document.getElementById('le-mobile-drawer');
    const hamburger = document.getElementById('le-hamburger');
    if (backdrop) backdrop.classList.add('is-open');
    if (mobileDrawer) {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
    }
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    const backdrop = document.getElementById('le-backdrop');
    const cartDrawer = document.getElementById('le-cart-drawer');
    if (backdrop) backdrop.classList.add('is-open');
    if (cartDrawer) {
      cartDrawer.classList.add('is-open');
      cartDrawer.setAttribute('aria-hidden', 'false');
    }
  }

  function renderSearchResults(query) {
    const container = document.getElementById('le-search-results');
    if (!container || !global.LE_DATA) return;
    const q = String(query || '').trim().toLowerCase();
    const products = global.LE_DATA.products;
    const matches = q
      ? products.filter(function (p) {
          return (
            p.name.toLowerCase().indexOf(q) !== -1 ||
            p.categoryLabel.toLowerCase().indexOf(q) !== -1 ||
            p.collection.toLowerCase().indexOf(q) !== -1 ||
            p.colours.join(' ').toLowerCase().indexOf(q) !== -1 ||
            p.description.toLowerCase().indexOf(q) !== -1
          );
        })
      : products.slice(0, 6);

    if (matches.length === 0) {
      container.innerHTML = '<p style="grid-column:1/-1;color:var(--color-text-muted);padding:1rem 0;">No demo pieces matched "' + q.replace(/</g, '&lt;') + '". Try "Saree", "Kurti", or "Dusty Rose".</p>';
      return;
    }

    container.innerHTML = matches.slice(0, 6).map(function (p) {
      return `
        <a href="product.html?id=${p.id}" class="search-mini-card">
          <div class="img-frame">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="search-mini-card-body">
            <div style="font-size:0.7rem;color:var(--color-secondary);text-transform:uppercase;">${p.categoryLabel}</div>
            <div style="font-weight:600;margin:0.15rem 0;">${p.name}</div>
            <div style="font-weight:700;color:var(--color-primary);">${global.LE_STORE.formatINR(p.price)}</div>
          </div>
        </a>
      `;
    }).join('');
    attachImageFallbacks(container);
  }

  function openSearchModal() {
    closeAllOverlays();
    const modal = document.getElementById('le-search-modal');
    const input = document.getElementById('le-search-input');
    if (modal) modal.classList.add('is-open');
    renderSearchResults(input ? input.value : '');
    if (input) setTimeout(function () { input.focus(); }, 60);
  }

  function openQuickView(productId) {
    const product = global.LE_STORE && global.LE_STORE.getProductById(productId);
    const modal = document.getElementById('le-quickview-modal');
    const content = document.getElementById('le-quickview-content');
    if (!product || !modal || !content) return;

    closeAllOverlays();
    let selectedSize = product.sizes[0] || 'Free Size';
    let selectedColour = product.colours[0] || 'Signature';
    let qty = 1;
    const wishlisted = global.LE_STORE.isWishlisted(product.id);

    content.innerHTML = `
      <button type="button" class="modal-close" id="le-qv-close" aria-label="Close quick view">✕</button>
      <div class="product-detail-grid" style="gap:1.75rem;">
        <div class="img-frame detail-gallery-main">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <span class="section-eyebrow" style="margin:0;">${product.categoryLabel} • ${product.collection}</span>
          <h3 id="le-qv-title" style="font-size:1.85rem;margin:0;">${product.name}</h3>
          <div class="product-price-row">
            <span class="price-current" style="font-size:1.35rem;">${global.LE_STORE.formatINR(product.price)}</span>
            <span class="price-original">${global.LE_STORE.formatINR(product.originalPrice)}</span>
            <span class="badge-pill badge-pill--discount">${product.discountLabel}</span>
          </div>
          <p style="font-size:0.94rem;color:var(--color-text-muted);margin:0;">${product.description}</p>
          <div style="font-size:0.86rem;"><strong>Fabric:</strong> ${product.fabric}</div>

          <div>
            <div style="font-size:0.84rem;font-weight:600;margin-bottom:0.4rem;">Colour: <span id="le-qv-colour-name">${selectedColour}</span></div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              ${product.colours.map(function (c, i) {
                return '<button type="button" class="size-btn qv-colour-btn ' + (i === 0 ? 'is-active' : '') + '" data-colour="' + c + '">' + c + '</button>';
              }).join('')}
            </div>
          </div>

          <div>
            <div style="font-size:0.84rem;font-weight:600;margin-bottom:0.4rem;">Select Size:</div>
            <div class="size-filter-grid">
              ${product.sizes.map(function (s, i) {
                return '<button type="button" class="size-btn qv-size-btn ' + (i === 0 ? 'is-active' : '') + '" data-size="' + s + '">' + s + '</button>';
              }).join('')}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;margin-top:0.4rem;">
            <div class="qty-stepper">
              <button type="button" id="le-qv-dec" aria-label="Decrease quantity">−</button>
              <span id="le-qv-qty">1</span>
              <button type="button" id="le-qv-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary" id="le-qv-add" style="flex:1 1 160px;">Add to Bag</button>
            <button type="button" class="btn btn--soft btn--sm" id="le-qv-wish">${wishlisted ? '♥ Saved' : '♡ Save'}</button>
          </div>

          <a href="product.html?id=${product.id}" style="font-size:0.88rem;font-weight:600;color:var(--color-secondary);margin-top:0.25rem;">
            View Full Product Details →
          </a>
        </div>
      </div>
    `;

    modal.classList.add('is-open');
    attachImageFallbacks(content);

    content.querySelector('#le-qv-close').addEventListener('click', closeAllOverlays);
    content.querySelectorAll('.qv-size-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        content.querySelectorAll('.qv-size-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedSize = btn.dataset.size;
      });
    });
    content.querySelectorAll('.qv-colour-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        content.querySelectorAll('.qv-colour-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedColour = btn.dataset.colour;
        content.querySelector('#le-qv-colour-name').textContent = selectedColour;
      });
    });
    content.querySelector('#le-qv-dec').addEventListener('click', function () {
      qty = Math.max(1, qty - 1);
      content.querySelector('#le-qv-qty').textContent = String(qty);
    });
    content.querySelector('#le-qv-inc').addEventListener('click', function () {
      qty = Math.min(10, qty + 1);
      content.querySelector('#le-qv-qty').textContent = String(qty);
    });
    content.querySelector('#le-qv-add').addEventListener('click', function () {
      global.LE_STORE.addToCart(product.id, selectedSize, qty, selectedColour);
      closeAllOverlays();
      openCartDrawer();
    });
    content.querySelector('#le-qv-wish').addEventListener('click', function (e) {
      const saved = global.LE_STORE.toggleWishlist(product.id);
      e.currentTarget.textContent = saved ? '♥ Saved' : '♡ Save';
    });
  }

  function attachImageFallbacks(root) {
    const scope = root || document;
    scope.querySelectorAll('img').forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function () {
        img.classList.add('is-broken');
      });
      if (img.complete && img.naturalWidth === 0) {
        img.classList.add('is-broken');
      }
    });
  }

  function bindGlobalEvents() {
    const header = document.getElementById('site-header');
    function onScroll() {
      if (!header) return;
      if (global.scrollY > 10) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }
    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const hamburger = document.getElementById('le-hamburger');
    const mobileClose = document.getElementById('le-mobile-close');
    const backdrop = document.getElementById('le-backdrop');
    const cartTrigger = document.getElementById('le-cart-trigger');
    const cartClose = document.getElementById('le-cart-close');
    const searchTrigger = document.getElementById('le-search-trigger');
    const searchClose = document.getElementById('le-search-close');
    const searchInput = document.getElementById('le-search-input');
    const searchForm = document.getElementById('le-search-form');
    const catToggle = document.getElementById('le-mobile-cat-toggle');
    const catList = document.getElementById('le-mobile-cat-list');
    const waFab = document.getElementById('le-whatsapp-fab');

    if (hamburger) hamburger.addEventListener('click', openMobileDrawer);
    if (mobileClose) mobileClose.addEventListener('click', closeAllOverlays);
    if (backdrop) backdrop.addEventListener('click', closeAllOverlays);
    if (cartTrigger) cartTrigger.addEventListener('click', openCartDrawer);
    if (cartClose) cartClose.addEventListener('click', closeAllOverlays);
    if (searchTrigger) searchTrigger.addEventListener('click', openSearchModal);
    if (searchClose) searchClose.addEventListener('click', closeAllOverlays);

    if (catToggle && catList) {
      catToggle.addEventListener('click', function () {
        const open = catList.classList.toggle('is-open');
        catToggle.setAttribute('aria-expanded', String(open));
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearchResults(searchInput.value);
      });
    }
    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = searchInput ? searchInput.value.trim() : '';
        global.location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    }

    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeAllOverlays();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllOverlays();
    });

    if (waFab && global.LE_STORE) {
      waFab.addEventListener('click', function () {
        global.LE_STORE.showToast('Opening demo WhatsApp chat (+91 98200 00123)');
      });
    }

    global.addEventListener('le:state-change', function () {
      updateBadges();
      renderCartDrawer();
    });
  }

  function initLayout() {
    renderHeader();
    renderFooter();
    renderDrawersAndModals();
    bindGlobalEvents();
    updateBadges();
    attachImageFallbacks(document);
  }

  global.LE_LAYOUT = {
    initLayout: initLayout,
    openCartDrawer: openCartDrawer,
    openQuickView: openQuickView,
    openSearchModal: openSearchModal,
    attachImageFallbacks: attachImageFallbacks,
    updateBadges: updateBadges
  };
})(window);
