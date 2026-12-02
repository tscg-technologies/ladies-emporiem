/* ==========================================================================
   Ladies Emporium — Page Controllers & Interactive Initializers
   ========================================================================== */
(function (global) {
  'use strict';

  function bindAccordions(root) {
    const scope = root || document;
    scope.querySelectorAll('.faq-trigger').forEach(function (btn) {
      if (btn.dataset.faqBound) return;
      btn.dataset.faqBound = '1';
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  function initHomePage() {
    const data = global.LE_DATA;
    if (!data) return;

    // Section 2: Shop by Category (all 9 categories)
    const catMount = document.getElementById('home-categories-grid');
    if (catMount) {
      catMount.innerHTML = data.categories.map(function (c) {
        return `
          <a href="${c.url}" class="category-card">
            <div class="img-frame category-card-media">
              <img src="${c.image}" alt="${c.name} collection" loading="lazy">
            </div>
            <div class="category-card-body">
              <div>
                <h3 class="category-card-title">${c.name}</h3>
                <span class="category-card-sub">${c.subtitle}</span>
              </div>
              <span class="category-arrow" aria-hidden="true">→</span>
            </div>
          </a>
        `;
      }).join('');
    }

    // Section 3: New Arrivals
    const newMount = document.getElementById('home-new-arrivals');
    if (newMount) {
      const arrivals = data.products.filter(function (p) { return p.isNewArrival; }).slice(0, 8);
      newMount.innerHTML = arrivals.map(global.LE_CATALOG.renderProductCard).join('');
      global.LE_CATALOG.bindProductGridEvents(newMount);
    }

    // Section 5: Bestselling Products with filtering & sorting
    const bestMount = document.getElementById('home-bestsellers-grid');
    const filterBar = document.getElementById('bestsellers-filter-bar');
    const sortSelect = document.getElementById('bestsellers-sort');
    if (bestMount && filterBar) {
      let activeCat = 'all';
      let sortBy = 'popularity';

      function renderBestsellers() {
        let list = data.products.filter(function (p) { return p.isBestseller || p.popularity >= 85; });
        if (activeCat !== 'all') {
          list = list.filter(function (p) { return p.category === activeCat; });
        }
        if (sortBy === 'price-asc') {
          list.sort(function (a, b) { return a.price - b.price; });
        } else if (sortBy === 'price-desc') {
          list.sort(function (a, b) { return b.price - a.price; });
        } else {
          list.sort(function (a, b) { return b.popularity - a.popularity; });
        }

        const shown = list.slice(0, 8);
        bestMount.innerHTML = shown.length
          ? shown.map(global.LE_CATALOG.renderProductCard).join('')
          : '<div class="empty-state" style="grid-column:1/-1;"><p>No bestselling items in this filter.</p></div>';
        global.LE_LAYOUT.attachImageFallbacks(bestMount);
      }

      global.LE_CATALOG.bindProductGridEvents(bestMount);
      filterBar.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill-btn');
        if (!btn) return;
        filterBar.querySelectorAll('.filter-pill-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activeCat = btn.dataset.cat;
        renderBestsellers();
      });
      if (sortSelect) {
        sortSelect.addEventListener('change', function () {
          sortBy = sortSelect.value;
          renderBestsellers();
        });
      }
      renderBestsellers();
    }

    // Section 10: Customer Reviews
    const revMount = document.getElementById('home-reviews-grid');
    if (revMount) {
      revMount.innerHTML = data.reviews.map(function (r) {
        return `
          <article class="review-card">
            <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p class="review-quote">“${r.quote}”</p>
            <div class="review-author">
              <div>
                <strong>${r.author}</strong>
                <div style="font-size:0.78rem;color:var(--color-text-muted);">${r.city}</div>
              </div>
              <span style="font-size:0.75rem;color:var(--color-primary);font-weight:600;">${r.item}</span>
            </div>
          </article>
        `;
      }).join('');
    }

    // Section 11: Newsletter Subscription
    const newsForm = document.getElementById('home-newsletter-form');
    const newsMsg = document.getElementById('home-newsletter-msg');
    if (newsForm) {
      newsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput ? emailInput.value.trim() : '';
        if (!email || email.indexOf('@') === -1) {
          if (newsMsg) newsMsg.textContent = 'Please enter a valid demo email address.';
          return;
        }
        if (newsMsg) {
          newsMsg.innerHTML = 'Thank you! <strong>' + email.replace(/</g, '&lt;') + '</strong> is subscribed to Ladies Emporium Demo Lookbooks.';
          newsMsg.style.color = 'var(--color-success)';
        }
        newsForm.reset();
        global.LE_STORE.showToast('Subscribed to Ladies Emporium demo newsletter');
      });
    }

    // Section 12: FAQ
    const faqMount = document.getElementById('home-faq-list');
    if (faqMount) {
      faqMount.innerHTML = data.faqs.slice(0, 5).map(function (f, i) {
        return `
          <div class="faq-item ${i === 0 ? 'is-open' : ''}">
            <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
              <span>${f.question}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">${f.answer}</div>
          </div>
        `;
      }).join('');
      bindAccordions(faqMount);
    }

    global.LE_LAYOUT.attachImageFallbacks(document);
  }

  function initProductDetailPage() {
    const mount = document.getElementById('product-detail-mount');
    const relatedMount = document.getElementById('related-products-grid');
    if (!mount || !global.LE_DATA) return;

    const params = new URLSearchParams(global.location.search);
    const id = params.get('id');
    const product = global.LE_STORE.getProductById(id) || global.LE_DATA.products[0];
    if (!product) return;

    document.title = product.name + ' | Ladies Emporium';

    const breadcrumbName = document.getElementById('breadcrumb-product-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    let selectedSize = product.sizes[0] || 'Free Size';
    let selectedColour = product.colours[0] || 'Signature';
    let qty = 1;
    const wishlisted = global.LE_STORE.isWishlisted(product.id);
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

    mount.innerHTML = `
      <div class="product-detail-grid">
        <div>
          <div class="img-frame detail-gallery-main">
            <img id="pd-main-img" src="${gallery[0]}" alt="${product.name}">
          </div>
          <div class="detail-thumbs">
            ${gallery.map(function (imgSrc, idx) {
              return '<button type="button" class="detail-thumb-btn ' + (idx === 0 ? 'is-active' : '') + '" data-src="' + imgSrc + '" aria-label="View angle ' + (idx + 1) + '"><img src="' + imgSrc + '" alt="' + product.name + ' view ' + (idx + 1) + '"></button>';
            }).join('')}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1rem;">
          <span class="section-eyebrow" style="margin:0;">${product.categoryLabel} • ${product.collection}</span>
          <h1 style="font-size:clamp(1.9rem,3.6vw,2.65rem);margin:0;">${product.name}</h1>
          <div style="display:flex;align-items:center;gap:0.75rem;font-size:0.9rem;color:var(--color-text-muted);">
            <span style="color:var(--color-primary);font-weight:700;">★ ${product.rating.toFixed(1)}</span>
            <span>• Demo Boutique Edition</span>
          </div>

          <div class="product-price-row">
            <span class="price-current" style="font-size:1.55rem;">${global.LE_STORE.formatINR(product.price)}</span>
            <span class="price-original" style="font-size:1rem;">${global.LE_STORE.formatINR(product.originalPrice)}</span>
            <span class="badge-pill badge-pill--discount">${product.discountLabel}</span>
          </div>

          <p style="color:var(--color-text-muted);margin:0;">${product.description}</p>

          <div>
            <div style="font-size:0.86rem;font-weight:600;margin-bottom:0.45rem;">Colour: <span id="pd-colour-label">${selectedColour}</span></div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              ${product.colours.map(function (c, i) {
                return '<button type="button" class="size-btn pd-colour-btn ' + (i === 0 ? 'is-active' : '') + '" data-colour="' + c + '">' + c + '</button>';
              }).join('')}
            </div>
          </div>

          <div>
            <div style="font-size:0.86rem;font-weight:600;margin-bottom:0.45rem;">Available Sizes:</div>
            <div class="size-filter-grid">
              ${product.sizes.map(function (s, i) {
                return '<button type="button" class="size-btn pd-size-btn ' + (i === 0 ? 'is-active' : '') + '" data-size="' + s + '">' + s + '</button>';
              }).join('')}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;padding-top:0.5rem;">
            <div class="qty-stepper">
              <button type="button" id="pd-qty-dec" aria-label="Decrease quantity">−</button>
              <span id="pd-qty-val">1</span>
              <button type="button" id="pd-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary" id="pd-add-btn" style="flex:1 1 200px;">Add to Shopping Bag</button>
            <button type="button" class="btn btn--soft" id="pd-wish-btn">${wishlisted ? '♥ Saved in Wishlist' : '♡ Add to Wishlist'}</button>
          </div>

          <div class="panel-card" style="margin-top:0.65rem;padding:1.15rem;display:grid;gap:0.65rem;font-size:0.9rem;">
            <div><strong>Fabric &amp; Craft:</strong> ${product.fabric}</div>
            <div><strong>Wash &amp; Care:</strong> ${product.care}</div>
            <div><strong>Demo Delivery:</strong> Complimentary shipping on demo orders over ₹1,999.</div>
          </div>
        </div>
      </div>
    `;

    global.LE_LAYOUT.attachImageFallbacks(mount);

    const mainImg = document.getElementById('pd-main-img');
    mount.querySelectorAll('.detail-thumb-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mount.querySelectorAll('.detail-thumb-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if (mainImg) {
          mainImg.classList.remove('is-broken');
          mainImg.src = btn.dataset.src;
        }
      });
    });

    mount.querySelectorAll('.pd-colour-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mount.querySelectorAll('.pd-colour-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedColour = btn.dataset.colour;
        document.getElementById('pd-colour-label').textContent = selectedColour;
      });
    });

    mount.querySelectorAll('.pd-size-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mount.querySelectorAll('.pd-size-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedSize = btn.dataset.size;
      });
    });

    document.getElementById('pd-qty-dec').addEventListener('click', function () {
      qty = Math.max(1, qty - 1);
      document.getElementById('pd-qty-val').textContent = String(qty);
    });
    document.getElementById('pd-qty-inc').addEventListener('click', function () {
      qty = Math.min(10, qty + 1);
      document.getElementById('pd-qty-val').textContent = String(qty);
    });
    document.getElementById('pd-add-btn').addEventListener('click', function () {
      global.LE_STORE.addToCart(product.id, selectedSize, qty, selectedColour);
    });
    document.getElementById('pd-wish-btn').addEventListener('click', function (e) {
      const saved = global.LE_STORE.toggleWishlist(product.id);
      e.currentTarget.textContent = saved ? '♥ Saved in Wishlist' : '♡ Add to Wishlist';
    });

    if (relatedMount) {
      let related = global.LE_DATA.products.filter(function (p) {
        return p.category === product.category && p.id !== product.id;
      });
      if (related.length < 4) {
        related = related.concat(global.LE_DATA.products.filter(function (p) {
          return p.id !== product.id && related.indexOf(p) === -1;
        }));
      }
      relatedMount.innerHTML = related.slice(0, 4).map(global.LE_CATALOG.renderProductCard).join('');
      global.LE_CATALOG.bindProductGridEvents(relatedMount);
      global.LE_LAYOUT.attachImageFallbacks(relatedMount);
    }
  }

  function initWishlistPage() {
    const mount = document.getElementById('wishlist-mount');
    if (!mount) return;

    function render() {
      const ids = global.LE_STORE.getWishlist();
      const items = ids.map(global.LE_STORE.getProductById).filter(Boolean);

      if (items.length === 0) {
        mount.innerHTML = `
          <div class="empty-state">
            <h2>Your Wishlist is Empty</h2>
            <p style="color:var(--color-text-muted);max-width:46ch;margin:0 auto 1.35rem;">
              Tap the heart icon on any saree, kurti, lehenga, or western dress to curate your personal lookbook.
            </p>
            <a href="shop.html" class="btn btn--primary">Explore Collections</a>
          </div>
        `;
        return;
      }

      mount.innerHTML = '<div class="product-grid">' + items.map(global.LE_CATALOG.renderProductCard).join('') + '</div>';
      global.LE_CATALOG.bindProductGridEvents(mount.querySelector('.product-grid'));
      global.LE_LAYOUT.attachImageFallbacks(mount);
    }

    render();
    global.addEventListener('le:state-change', render);
  }

  function initCartPage() {
    const mount = document.getElementById('cart-mount');
    if (!mount) return;

    function render() {
      const cart = global.LE_STORE.getCart();
      if (cart.length === 0) {
        mount.innerHTML = `
          <div class="empty-state">
            <h2>Your Shopping Bag is Empty</h2>
            <p style="color:var(--color-text-muted);max-width:46ch;margin:0 auto 1.35rem;">
              Discover handcrafted ethnic wear and contemporary silhouettes curated just for you.
            </p>
            <a href="shop.html" class="btn btn--primary">Browse Boutique</a>
          </div>
        `;
        return;
      }

      const totals = global.LE_STORE.getTotals();
      const itemsHtml = cart.map(function (item, idx) {
        const p = global.LE_STORE.getProductById(item.id);
        if (!p) return '';
        return `
          <div class="cart-item-row">
            <a href="product.html?id=${p.id}" class="img-frame cart-item-thumb">
              <img src="${p.image}" alt="${p.name}">
            </a>
            <div style="display:flex;flex-direction:column;gap:0.4rem;">
              <div style="display:flex;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
                <div>
                  <span style="font-size:0.74rem;text-transform:uppercase;color:var(--color-secondary);font-weight:600;">${p.categoryLabel}</span>
                  <h3 style="margin:0.1rem 0 0;font-size:1.25rem;"><a href="product.html?id=${p.id}">${p.name}</a></h3>
                </div>
                <strong style="font-size:1.08rem;">${global.LE_STORE.formatINR(p.price * item.qty)}</strong>
              </div>
              <div style="font-size:0.86rem;color:var(--color-text-muted);">Size: ${item.size} • Colour: ${item.colour}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;margin-top:0.35rem;">
                <div class="qty-stepper">
                  <button type="button" class="js-cart-dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" class="js-cart-inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="js-cart-remove" data-idx="${idx}" style="background:none;border:none;color:var(--color-primary);font-size:0.86rem;font-weight:600;">Remove</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      mount.innerHTML = `
        <div class="cart-layout page-bottom-safe">
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
              <h2 style="margin:0;font-size:1.6rem;">Shopping Bag (${global.LE_STORE.getCartCount()} items)</h2>
              <button type="button" id="le-clear-cart" style="background:none;border:none;color:var(--color-text-muted);font-size:0.84rem;text-decoration:underline;">Clear Bag</button>
            </div>
            <div>${itemsHtml}</div>
          </div>

          <aside class="panel-card" style="position:sticky;top:calc(var(--header-height) + 20px);">
            <h3 style="font-size:1.5rem;margin-bottom:0.85rem;">Order Summary</h3>

            <form id="le-promo-form" style="display:flex;gap:0.5rem;margin-bottom:0.5rem;">
              <label for="le-promo-input" class="sr-only">Promo Code</label>
              <input type="text" id="le-promo-input" class="form-input" placeholder="Demo code: EMPORIUM10" value="${totals.promoCode}">
              <button type="submit" class="btn btn--secondary btn--sm">Apply</button>
            </form>
            <div id="le-promo-msg" style="font-size:0.8rem;margin-bottom:0.85rem;color:var(--color-text-muted);">
              ${totals.promoCode ? 'Active code: <strong>' + totals.promoCode + '</strong> (<button type="button" id="le-remove-promo" style="background:none;border:none;color:var(--color-primary);padding:0;text-decoration:underline;">Remove</button>)' : 'Try <strong>EMPORIUM10</strong> (10% off) or <strong>FESTIVE15</strong> (15% off ₹2,999+)'}
            </div>

            <div class="summary-row"><span>Subtotal</span><span>${global.LE_STORE.formatINR(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? '<div class="summary-row" style="color:var(--color-success);"><span>Demo Discount</span><span>− ' + global.LE_STORE.formatINR(totals.discount) + '</span></div>' : ''}
            <div class="summary-row"><span>Demo Shipping</span><span>${totals.shipping === 0 ? 'Free' : global.LE_STORE.formatINR(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Estimated Total</span><span>${global.LE_STORE.formatINR(totals.total)}</span></div>

            <a href="checkout.html" class="btn btn--primary btn--full" style="margin-top:1.15rem;">Proceed to Checkout Demo</a>
            <a href="shop.html" class="btn btn--outline btn--full btn--sm" style="margin-top:0.6rem;">Continue Shopping</a>
          </aside>
        </div>
      `;

      global.LE_LAYOUT.attachImageFallbacks(mount);

      mount.querySelectorAll('.js-cart-dec').forEach(function (b) {
        b.addEventListener('click', function () { global.LE_STORE.updateQty(Number(b.dataset.idx), -1); });
      });
      mount.querySelectorAll('.js-cart-inc').forEach(function (b) {
        b.addEventListener('click', function () { global.LE_STORE.updateQty(Number(b.dataset.idx), 1); });
      });
      mount.querySelectorAll('.js-cart-remove').forEach(function (b) {
        b.addEventListener('click', function () { global.LE_STORE.removeFromCart(Number(b.dataset.idx)); });
      });
      const clearBtn = document.getElementById('le-clear-cart');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          global.LE_STORE.clearCart();
          global.LE_STORE.showToast('Shopping bag cleared');
        });
      }
      const promoForm = document.getElementById('le-promo-form');
      if (promoForm) {
        promoForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const code = document.getElementById('le-promo-input').value;
          const res = global.LE_STORE.applyPromo(code);
          global.LE_STORE.showToast(res.message);
        });
      }
      const remPromo = document.getElementById('le-remove-promo');
      if (remPromo) {
        remPromo.addEventListener('click', function () {
          global.LE_STORE.removePromo();
        });
      }
    }

    render();
    global.addEventListener('le:state-change', render);
  }

  function initCheckoutPage() {
    const mount = document.getElementById('checkout-mount');
    if (!mount) return;

    const cart = global.LE_STORE.getCart();
    if (cart.length === 0) {
      mount.innerHTML = `
        <div class="empty-state">
          <h2>Your Bag is Empty</h2>
          <p style="color:var(--color-text-muted);margin:0 auto 1.25rem;max-width:44ch;">
            Add at least one outfit or accessory to test the Checkout Demo flow.
          </p>
          <a href="shop.html" class="btn btn--primary">Explore Collections</a>
        </div>
      `;
      return;
    }

    const totals = global.LE_STORE.getTotals();
    const summaryItems = cart.map(function (item) {
      const p = global.LE_STORE.getProductById(item.id);
      if (!p) return '';
      return `
        <div class="summary-row" style="align-items:flex-start;gap:0.75rem;">
          <span>${p.name} × ${item.qty} <small style="display:block;color:var(--color-text-muted);">${item.size} • ${item.colour}</small></span>
          <strong>${global.LE_STORE.formatINR(p.price * item.qty)}</strong>
        </div>
      `;
    }).join('');

    mount.innerHTML = `
      <div class="checkout-layout page-bottom-safe">
        <form class="panel-card" id="le-checkout-form">
          <div style="background-color:var(--color-surface-alt);padding:0.9rem 1.1rem;border-radius:var(--radius-sm);border-left:4px solid var(--color-secondary);margin-bottom:1.35rem;font-size:0.88rem;">
            <strong>Front-End Demo Mode:</strong> No real payment is charged and no personal data leaves your browser.
          </div>

          <h2 style="font-size:1.55rem;margin-bottom:1rem;">1. Demo Delivery Details</h2>
          <div class="form-grid form-grid--2">
            <div class="form-field">
              <label for="co-name">Full Name *</label>
              <input type="text" id="co-name" class="form-input" required placeholder="e.g. Priya Sharma">
            </div>
            <div class="form-field">
              <label for="co-phone">Mobile Number (Demo) *</label>
              <input type="tel" id="co-phone" class="form-input" required placeholder="+91 98200 00123">
            </div>
            <div class="form-field">
              <label for="co-email">Email Address *</label>
              <input type="email" id="co-email" class="form-input" required placeholder="priya@example.demo">
            </div>
            <div class="form-field">
              <label for="co-pin">PIN Code *</label>
              <input type="text" id="co-pin" class="form-input" required placeholder="400050">
            </div>
          </div>

          <div class="form-field" style="margin-top:1rem;">
            <label for="co-address">Street Address *</label>
            <input type="text" id="co-address" class="form-input" required placeholder="Flat / House No., Street, Landmark">
          </div>

          <div class="form-grid form-grid--2" style="margin-top:1rem;">
            <div class="form-field">
              <label for="co-city">City *</label>
              <input type="text" id="co-city" class="form-input" required placeholder="Mumbai">
            </div>
            <div class="form-field">
              <label for="co-state">State *</label>
              <input type="text" id="co-state" class="form-input" required placeholder="Maharashtra">
            </div>
          </div>

          <h2 style="font-size:1.55rem;margin:1.75rem 0 0.85rem;">2. Demo Payment Method</h2>
          <div style="display:grid;gap:0.65rem;">
            <label class="filter-checkbox" style="padding:0.75rem;border:1px solid var(--color-border);border-radius:var(--radius-sm);">
              <input type="radio" name="co-payment" value="Demo UPI / QR" checked>
              <span>Demo UPI / Instant Wallet Simulation</span>
            </label>
            <label class="filter-checkbox" style="padding:0.75rem;border:1px solid var(--color-border);border-radius:var(--radius-sm);">
              <input type="radio" name="co-payment" value="Demo Cash on Delivery">
              <span>Demo Cash on Delivery (Simulation)</span>
            </label>
            <label class="filter-checkbox" style="padding:0.75rem;border:1px solid var(--color-border);border-radius:var(--radius-sm);">
              <input type="radio" name="co-payment" value="Demo Card">
              <span>Demo Credit / Debit Card (No Card Input Needed)</span>
            </label>
          </div>

          <button type="submit" class="btn btn--primary btn--full" style="margin-top:1.5rem;">
            Place Demo Order (${global.LE_STORE.formatINR(totals.total)})
          </button>
        </form>

        <aside class="panel-card">
          <h3 style="font-size:1.5rem;margin-bottom:0.85rem;">Order Summary</h3>
          <div style="border-bottom:1px solid var(--color-border);padding-bottom:0.75rem;margin-bottom:0.65rem;">
            ${summaryItems}
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${global.LE_STORE.formatINR(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? '<div class="summary-row" style="color:var(--color-success);"><span>Discount (' + totals.promoCode + ')</span><span>− ' + global.LE_STORE.formatINR(totals.discount) + '</span></div>' : ''}
          <div class="summary-row"><span>Demo Shipping</span><span>${totals.shipping === 0 ? 'Free' : global.LE_STORE.formatINR(totals.shipping)}</span></div>
          <div class="summary-row summary-row--total"><span>Total Payable (Demo)</span><span>${global.LE_STORE.formatINR(totals.total)}</span></div>
        </aside>
      </div>
    `;

    const form = document.getElementById('le-checkout-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('co-name').value.trim();
      const city = document.getElementById('co-city').value.trim();
      const payment = (form.querySelector('input[name="co-payment"]:checked') || {}).value || 'Demo';
      const orderId = 'LE-DEMO-' + Math.floor(100000 + Math.random() * 900000);

      global.LE_STORE.saveDemoOrder({
        id: orderId,
        customer: name,
        city: city,
        payment: payment,
        total: totals.total,
        createdAt: new Date().toISOString()
      });
      global.LE_STORE.clearCart();
      global.LE_STORE.showToast('Demo order ' + orderId + ' placed!');

      mount.innerHTML = `
        <div class="empty-state" style="max-width:660px;margin-inline:auto;">
          <span class="badge-pill badge-pill--tag" style="margin-bottom:0.85rem;">Demo Confirmation</span>
          <h2 style="font-size:2.1rem;">Thank You, ${name.replace(/</g, '&lt;')}!</h2>
          <p style="color:var(--color-text-muted);max-width:48ch;margin:0 auto 1rem;">
            Your fictional demo order <strong>#${orderId}</strong> for <strong>${global.LE_STORE.formatINR(totals.total)}</strong> via <strong>${payment}</strong> has been simulated successfully.
          </p>
          <p style="font-size:0.85rem;color:var(--color-text-muted);margin-bottom:1.5rem;">
            Delivery preview: ${city.replace(/</g, '&lt;')} • No real payment or shipment occurred.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
            <a href="index.html" class="btn btn--primary">Return Home</a>
            <a href="shop.html" class="btn btn--outline">Continue Browsing</a>
          </div>
        </div>
      `;
    });
  }

  function initContactPage() {
    const form = document.getElementById('le-contact-form');
    const feedback = document.getElementById('le-contact-feedback');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      if (feedback) {
        feedback.innerHTML = '<div style="padding:1rem;border-radius:var(--radius-sm);background-color:var(--color-surface-alt);border-left:4px solid var(--color-success);">Thank you, <strong>' + name.replace(/</g, '&lt;') + '</strong>! Your demo enquiry has been recorded locally for preview purposes.</div>';
      }
      form.reset();
      global.LE_STORE.showToast('Demo enquiry submitted');
    });
  }

  function initFaqPage() {
    const mount = document.getElementById('faq-page-list');
    const search = document.getElementById('faq-search-input');
    if (!mount || !global.LE_DATA) return;

    function render(query) {
      const q = String(query || '').trim().toLowerCase();
      const list = q
        ? global.LE_DATA.faqs.filter(function (f) {
            return f.question.toLowerCase().indexOf(q) !== -1 ||
                   f.answer.toLowerCase().indexOf(q) !== -1 ||
                   f.category.toLowerCase().indexOf(q) !== -1;
          })
        : global.LE_DATA.faqs;

      if (list.length === 0) {
        mount.innerHTML = '<div class="empty-state"><p>No FAQ matched your search.</p></div>';
        return;
      }

      mount.innerHTML = list.map(function (f, i) {
        return `
          <div class="faq-item ${i === 0 ? 'is-open' : ''}">
            <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
              <span><small style="display:block;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--color-primary);">${f.category}</small>${f.question}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">${f.answer}</div>
          </div>
        `;
      }).join('');
      bindAccordions(mount);
    }

    render('');
    if (search) {
      search.addEventListener('input', function () { render(search.value); });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    global.LE_LAYOUT.initLayout();

    const page = document.body.dataset.page || '';
    const categoryPages = {
      'shop': '',
      'sarees': 'sarees',
      'kurtis': 'kurtis',
      'salwar-suits': 'salwar-suits',
      'dress-materials': 'dress-materials',
      'western-wear': 'western-wear',
      'lehengas': 'lehengas',
      'accessories': 'accessories'
    };

    if (page === 'home') {
      initHomePage();
    } else if (Object.prototype.hasOwnProperty.call(categoryPages, page)) {
      global.LE_CATALOG.initCatalogPage({ category: categoryPages[page] });
    } else if (page === 'product') {
      initProductDetailPage();
    } else if (page === 'wishlist') {
      initWishlistPage();
    } else if (page === 'cart') {
      initCartPage();
    } else if (page === 'checkout') {
      initCheckoutPage();
    } else if (page === 'contact') {
      initContactPage();
    } else if (page === 'faq') {
      initFaqPage();
    }
  });
})(window);
