/* ==========================================================================
   Ladies Emporium — Product Card Renderer & Interactive Catalog Filter Engine
   ========================================================================== */
(function (global) {
  'use strict';

  const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.8-9.3-9.2C1.4 8.1 3.4 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.6 0 5.6 3.6 4.3 6.8-1.8 4.4-9.3 9.2-9.3 9.2Z"/></svg>';
  const EYE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';

  function renderProductCard(product) {
    const wishlisted = global.LE_STORE && global.LE_STORE.isWishlisted(product.id);
    const sizesHtml = (product.sizes || []).slice(0, 5).map(function (s) {
      return '<span class="size-chip-mini">' + s + '</span>';
    }).join('');

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-media">
          <div class="product-badges">
            ${product.discountLabel ? '<span class="badge-pill badge-pill--discount">' + product.discountLabel + '</span>' : ''}
            ${product.isNewArrival ? '<span class="badge-pill badge-pill--tag">New</span>' : ''}
          </div>
          <div class="product-card-actions">
            <button type="button"
                    class="card-action-btn js-wishlist-btn ${wishlisted ? 'is-wishlisted' : ''}"
                    data-id="${product.id}"
                    aria-label="Toggle wishlist for ${product.name}"
                    aria-pressed="${wishlisted ? 'true' : 'false'}">
              ${HEART_SVG}
            </button>
            <button type="button"
                    class="card-action-btn js-quickview-btn"
                    data-id="${product.id}"
                    aria-label="Quick view ${product.name}">
              ${EYE_SVG}
            </button>
          </div>
          <a href="product.html?id=${product.id}" class="img-frame" style="display:block;height:100%;">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </a>
        </div>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span>${product.categoryLabel}</span>
            <span class="product-card-rating">★ ${product.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-card-title">
            <a href="product.html?id=${product.id}">${product.name}</a>
          </h3>
          <div class="product-price-row">
            <span class="price-current">${global.LE_STORE.formatINR(product.price)}</span>
            <span class="price-original">${global.LE_STORE.formatINR(product.originalPrice)}</span>
          </div>
          <div class="product-sizes" aria-label="Available sizes">${sizesHtml}</div>
          <div class="product-card-footer">
            <button type="button" class="btn btn--primary btn--sm btn--full js-add-cart-btn" data-id="${product.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container) {
    if (!container || container.dataset.gridBound) return;
    container.dataset.gridBound = '1';

    container.addEventListener('click', function (e) {
      const wishBtn = e.target.closest('.js-wishlist-btn');
      if (wishBtn) {
        const id = wishBtn.dataset.id;
        global.LE_STORE.toggleWishlist(id);
        return;
      }

      const qvBtn = e.target.closest('.js-quickview-btn');
      if (qvBtn) {
        global.LE_LAYOUT.openQuickView(qvBtn.dataset.id);
        return;
      }

      const addBtn = e.target.closest('.js-add-cart-btn');
      if (addBtn) {
        const product = global.LE_STORE.getProductById(addBtn.dataset.id);
        if (product) {
          const defaultSize = (product.sizes && product.sizes[0]) || 'Free Size';
          const defaultColour = (product.colours && product.colours[0]) || 'Signature';
          global.LE_STORE.addToCart(product.id, defaultSize, 1, defaultColour);
        }
      }
    });

    global.addEventListener('le:state-change', function () {
      container.querySelectorAll('.js-wishlist-btn').forEach(function (btn) {
        const active = global.LE_STORE.isWishlisted(btn.dataset.id);
        btn.classList.toggle('is-wishlisted', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  }

  function initCatalogPage(config) {
    const mount = document.getElementById('catalog-mount');
    if (!mount || !global.LE_DATA) return;

    const params = new URLSearchParams(global.location.search);
    const fixedCategory = (config && config.category) || '';
    const initialCategory = fixedCategory || params.get('category') || '';
    const initialCollection = params.get('collection') || '';
    const initialQuery = params.get('q') || '';
    const initialFilter = params.get('filter') || '';

    const state = {
      query: initialQuery,
      categories: initialCategory ? [initialCategory] : [],
      collection: initialCollection,
      onlyNew: initialFilter === 'new',
      maxPrice: 20000,
      size: '',
      colour: '',
      sort: 'popularity'
    };

    const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

    mount.innerHTML = `
      <div class="toolbar-inline" style="margin-bottom:1.25rem;">
        <button type="button" class="btn btn--outline btn--sm mobile-filter-toggle" id="le-filter-toggle">
          Filter &amp; Refine
        </button>
        <div style="font-size:0.92rem;color:var(--color-text-muted);" id="le-catalog-count">Showing products</div>
        <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;margin-left:auto;">
          <label for="le-catalog-sort" class="sr-only">Sort products</label>
          <select id="le-catalog-sort" class="select-control">
            <option value="popularity">Sort: Popularity</option>
            <option value="newest">Sort: New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div class="shop-layout">
        <aside class="filter-sidebar" id="le-filter-sidebar" aria-label="Product Filters">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <strong style="font-family:var(--font-display);font-size:1.35rem;">Refine Selection</strong>
            <button type="button" id="le-clear-filters" style="background:none;border:none;color:var(--color-primary);font-size:0.82rem;font-weight:600;">Reset</button>
          </div>

          <div class="filter-group">
            <div class="filter-group-title">Search</div>
            <label for="le-cat-search" class="sr-only">Search within collection</label>
            <input type="search" id="le-cat-search" class="form-input" placeholder="Search styles, fabric..." value="${state.query.replace(/"/g, '&quot;')}">
          </div>

          ${!fixedCategory ? `
            <div class="filter-group">
              <div class="filter-group-title">Category</div>
              <div class="filter-options-list">
                ${global.LE_DATA.categories.map(function (c) {
                  const checked = state.categories.indexOf(c.slug) !== -1 ? 'checked' : '';
                  return '<label class="filter-checkbox"><input type="checkbox" class="js-filter-cat" value="' + c.slug + '" ' + checked + '><span>' + c.name + '</span></label>';
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="filter-group">
            <div class="filter-group-title">Max Price: <span id="le-price-label">₹20,000</span></div>
            <input type="range" id="le-price-range" min="1000" max="20000" step="250" value="20000" style="width:100%;accent-color:var(--color-primary);">
            <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--color-text-muted);margin-top:0.25rem;">
              <span>₹1,000</span><span>₹20,000</span>
            </div>
          </div>

          <div class="filter-group">
            <div class="filter-group-title">Size</div>
            <div class="size-filter-grid">
              ${allSizes.map(function (s) {
                return '<button type="button" class="size-btn js-filter-size" data-size="' + s + '">' + s + '</button>';
              }).join('')}
            </div>
          </div>

          <div class="filter-group">
            <div class="filter-group-title">Colour Palette</div>
            <div class="colour-swatch-list colour-swatch-grid">
              ${global.LE_DATA.colours.map(function (col) {
                return '<button type="button" class="colour-swatch js-filter-colour" data-colour="' + col.name + '" title="' + col.name + '" aria-label="Filter by ' + col.name + '" style="background-color:' + col.hex + ';"></button>';
              }).join('')}
            </div>
          </div>
        </aside>

        <div>
          <div class="product-grid" id="le-catalog-grid"></div>
        </div>
      </div>
    `;

    const grid = document.getElementById('le-catalog-grid');
    const countEl = document.getElementById('le-catalog-count');
    const sidebar = document.getElementById('le-filter-sidebar');
    const toggleBtn = document.getElementById('le-filter-toggle');
    const searchInput = document.getElementById('le-cat-search');
    const priceRange = document.getElementById('le-price-range');
    const priceLabel = document.getElementById('le-price-label');
    const sortSelect = document.getElementById('le-catalog-sort');
    const clearBtn = document.getElementById('le-clear-filters');

    bindProductGridEvents(grid);

    function applyAndRender() {
      let list = global.LE_DATA.products.slice();

      if (state.categories.length > 0) {
        list = list.filter(function (p) {
          return state.categories.indexOf(p.category) !== -1;
        });
      }
      if (state.collection) {
        const target = state.collection.toLowerCase();
        list = list.filter(function (p) {
          return p.collection.toLowerCase().replace(/\s+/g, '-') === target ||
                 p.collection.toLowerCase().indexOf(target) !== -1;
        });
      }
      if (state.onlyNew) {
        list = list.filter(function (p) { return p.isNewArrival; });
      }
      if (state.query) {
        const q = state.query.toLowerCase();
        list = list.filter(function (p) {
          return p.name.toLowerCase().indexOf(q) !== -1 ||
                 p.categoryLabel.toLowerCase().indexOf(q) !== -1 ||
                 p.fabric.toLowerCase().indexOf(q) !== -1 ||
                 p.colours.join(' ').toLowerCase().indexOf(q) !== -1 ||
                 p.description.toLowerCase().indexOf(q) !== -1;
        });
      }
      list = list.filter(function (p) { return p.price <= state.maxPrice; });
      if (state.size) {
        list = list.filter(function (p) { return p.sizes.indexOf(state.size) !== -1; });
      }
      if (state.colour) {
        list = list.filter(function (p) { return p.colours.indexOf(state.colour) !== -1; });
      }

      if (state.sort === 'price-asc') {
        list.sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        list.sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'newest') {
        list.sort(function (a, b) { return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0); });
      } else {
        list.sort(function (a, b) { return b.popularity - a.popularity; });
      }

      countEl.textContent = 'Showing ' + list.length + (list.length === 1 ? ' piece' : ' pieces');

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3 style="margin-bottom:0.4rem;">No matching styles found</h3>
            <p style="color:var(--color-text-muted);margin-bottom:1rem;">Try widening your price range, clearing size/colour filters, or searching another term.</p>
            <button type="button" class="btn btn--primary btn--sm" id="le-empty-reset">Reset All Filters</button>
          </div>
        `;
        const emptyReset = document.getElementById('le-empty-reset');
        if (emptyReset) emptyReset.addEventListener('click', resetFilters);
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join('');
      global.LE_LAYOUT.attachImageFallbacks(grid);
    }

    function resetFilters() {
      state.query = '';
      state.categories = fixedCategory ? [fixedCategory] : [];
      state.collection = '';
      state.onlyNew = false;
      state.maxPrice = 20000;
      state.size = '';
      state.colour = '';
      state.sort = 'popularity';

      if (searchInput) searchInput.value = '';
      if (priceRange) priceRange.value = '20000';
      if (priceLabel) priceLabel.textContent = '₹20,000';
      if (sortSelect) sortSelect.value = 'popularity';
      mount.querySelectorAll('.js-filter-cat').forEach(function (cb) { cb.checked = false; });
      mount.querySelectorAll('.js-filter-size').forEach(function (b) { b.classList.remove('is-active'); });
      mount.querySelectorAll('.js-filter-colour').forEach(function (b) { b.classList.remove('is-active'); });
      applyAndRender();
    }

    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', function () {
        sidebar.classList.toggle('is-open');
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value.trim();
        applyAndRender();
      });
    }
    mount.querySelectorAll('.js-filter-cat').forEach(function (cb) {
      cb.addEventListener('change', function () {
        state.categories = Array.from(mount.querySelectorAll('.js-filter-cat:checked')).map(function (el) {
          return el.value;
        });
        applyAndRender();
      });
    });
    if (priceRange) {
      priceRange.addEventListener('input', function () {
        state.maxPrice = Number(priceRange.value);
        if (priceLabel) priceLabel.textContent = global.LE_STORE.formatINR(state.maxPrice);
        applyAndRender();
      });
    }
    mount.querySelectorAll('.js-filter-size').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const s = btn.dataset.size;
        if (state.size === s) {
          state.size = '';
          btn.classList.remove('is-active');
        } else {
          mount.querySelectorAll('.js-filter-size').forEach(function (b) { b.classList.remove('is-active'); });
          state.size = s;
          btn.classList.add('is-active');
        }
        applyAndRender();
      });
    });
    mount.querySelectorAll('.js-filter-colour').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const col = btn.dataset.colour;
        if (state.colour === col) {
          state.colour = '';
          btn.classList.remove('is-active');
        } else {
          mount.querySelectorAll('.js-filter-colour').forEach(function (b) { b.classList.remove('is-active'); });
          state.colour = col;
          btn.classList.add('is-active');
        }
        applyAndRender();
      });
    });
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        applyAndRender();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', resetFilters);
    }

    applyAndRender();
  }

  global.LE_CATALOG = {
    renderProductCard: renderProductCard,
    bindProductGridEvents: bindProductGridEvents,
    initCatalogPage: initCatalogPage
  };
})(window);
