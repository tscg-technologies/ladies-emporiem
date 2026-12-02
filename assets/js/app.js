/* ==========================================================================
   Ladies Emporium — Boutique Product Showcase & Enquiry Logic (Vanilla ES6+)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.LE_DATA;
  const STORAGE_KEYS = {
    SAVED: "le_saved_looks_v1"
  };

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  const readStorage = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore restricted storage contexts
    }
  };

  const state = {
    saved: readStorage(STORAGE_KEYS.SAVED, [])
  };

  const getProductById = (id) => DATA.products.find((p) => p.id === id);

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ------------------------------------------------------------------------
     Saved Looks (Shortlist) Operations
     ------------------------------------------------------------------------ */
  const saveShortlist = () => {
    writeStorage(STORAGE_KEYS.SAVED, state.saved);
    updateHeaderBadges();
    syncSavedButtons();
  };

  const toggleSavedLook = (productId) => {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.saved.indexOf(productId);
    if (idx > -1) {
      state.saved.splice(idx, 1);
      showToast(`Removed "${product.name}" from Saved Looks.`);
    } else {
      state.saved.push(productId);
      showToast(`Saved "${product.name}" to your shortlist.`);
    }
    saveShortlist();
    if (document.body.dataset.page === "wishlist") renderSavedLooksPage();
  };

  /* ------------------------------------------------------------------------
     Toast Notifications
     ------------------------------------------------------------------------ */
  const showToast = (message) => {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-6px)";
      toast.style.transition = "opacity 0.22s ease, transform 0.22s ease";
      setTimeout(() => toast.remove(), 240);
    }, 2700);
  };

  /* ------------------------------------------------------------------------
     Image Placeholder Safety Fallback
     ------------------------------------------------------------------------ */
  const attachImageFallbacks = (root = document) => {
    root.querySelectorAll("img").forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", () => {
        img.classList.add("is-broken");
      });
    });
  };

  /* ------------------------------------------------------------------------
     Shared Chrome: Header, Mobile Drawer, Footer, Search/Preview/Enquiry Modals,
     and Mandatory Bottom-Right Floating WhatsApp Icon
     ------------------------------------------------------------------------ */
  const getActiveNavKey = () => {
    const page = document.body.dataset.page || "home";
    if (page === "home") return "home";
    if (page === "about") return "about";
    if (page === "contact") return "contact";
    if (page === "shop" && new URLSearchParams(window.location.search).get("tag") === "new-arrival") {
      return "new-arrivals";
    }
    if (
      [
        "shop",
        "sarees",
        "kurtis",
        "salwar-suits",
        "dress-materials",
        "western-wear",
        "lehengas",
        "accessories",
        "product",
        "faq"
      ].includes(page)
    ) {
      return "collections";
    }
    return "";
  };

  const renderSharedChrome = () => {
    const active = getActiveNavKey();

    const headerMount = document.getElementById("site-header-mount");
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="announcement-bar">
          Curated Women's Fashion Showcase &bull; <strong>Enquire on Any Piece</strong> for Pricing, Fabric Details &amp; Custom Styling
        </div>
        <header class="site-header" id="site-header">
          <div class="container navbar">
            <a href="index.html" class="brand-logo" aria-label="Ladies Emporium Home">
              <span class="brand-mark" aria-hidden="true">LE</span>
              <span>Ladies Emporium</span>
            </a>

            <nav class="nav-links" aria-label="Main Navigation">
              <div class="nav-item">
                <a href="index.html" class="nav-link ${active === "home" ? "is-active" : ""}">Home</a>
              </div>
              <div class="nav-item nav-item--dropdown" id="collections-dropdown-item">
                <button type="button" class="nav-link ${active === "collections" ? "is-active" : ""}" id="collections-dropdown-btn" aria-expanded="false" aria-haspopup="true">
                  Collections
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div class="nav-dropdown" role="menu" aria-label="Showcase Categories">
                  <a href="shop.html" role="menuitem"><strong>All Collections Showcase</strong><span>&rarr;</span></a>
                  <div class="nav-dropdown-divider"></div>
                  <a href="sarees.html" role="menuitem">Sarees</a>
                  <a href="kurtis.html" role="menuitem">Kurtis</a>
                  <a href="salwar-suits.html" role="menuitem">Salwar Suits</a>
                  <a href="dress-materials.html" role="menuitem">Dress Materials</a>
                  <a href="western-wear.html" role="menuitem">Western Wear</a>
                  <a href="lehengas.html" role="menuitem">Lehengas</a>
                  <a href="accessories.html" role="menuitem">Fashion Accessories</a>
                  <a href="shop.html?category=tops-tunics" role="menuitem">Tops &amp; Tunics</a>
                  <a href="shop.html?category=dupattas" role="menuitem">Dupattas</a>
                  <div class="nav-dropdown-divider"></div>
                  <a href="faq.html" role="menuitem">Showcase FAQ</a>
                </div>
              </div>
              <div class="nav-item">
                <a href="shop.html?tag=new-arrival" class="nav-link ${active === "new-arrivals" ? "is-active" : ""}">New Arrivals</a>
              </div>
              <div class="nav-item">
                <a href="about.html" class="nav-link ${active === "about" ? "is-active" : ""}">About</a>
              </div>
              <div class="nav-item">
                <a href="contact.html" class="nav-link ${active === "contact" ? "is-active" : ""}">Contact</a>
              </div>
            </nav>

            <div class="nav-actions">
              <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search showcase">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              </button>
              <a href="wishlist.html" class="icon-btn" aria-label="Saved Looks Shortlist">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <span class="badge-count" id="header-saved-badge" data-count="0">0</span>
              </a>
              <button type="button" class="btn btn--primary btn--sm nav-enquire-cta" id="header-enquire-btn">Enquire</button>
              <button type="button" class="hamburger-btn" id="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </header>

        <div class="mobile-backdrop" id="mobile-backdrop"></div>
        <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
          <div class="mobile-drawer-head">
            <a href="index.html" class="brand-logo">
              <span class="brand-mark" aria-hidden="true">LE</span>
              <span>Ladies Emporium</span>
            </a>
            <button type="button" class="icon-btn" id="mobile-close-btn" aria-label="Close navigation menu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div class="mobile-drawer-body">
            <div class="mobile-nav-list">
              <a href="index.html" class="mobile-nav-link">Home</a>
              <button type="button" class="mobile-accordion-btn" id="mobile-collections-toggle" aria-expanded="true">
                <span>Collections Showcase</span>
                <span>&minus;</span>
              </button>
              <div class="mobile-sublist is-open" id="mobile-collections-list">
                <a href="shop.html"><strong>All Collections</strong></a>
                <a href="sarees.html">Sarees</a>
                <a href="kurtis.html">Kurtis</a>
                <a href="salwar-suits.html">Salwar Suits</a>
                <a href="dress-materials.html">Dress Materials</a>
                <a href="western-wear.html">Western Wear</a>
                <a href="lehengas.html">Lehengas</a>
                <a href="accessories.html">Fashion Accessories</a>
                <a href="shop.html?category=tops-tunics">Tops &amp; Tunics</a>
                <a href="shop.html?category=dupattas">Dupattas</a>
              </div>
              <a href="shop.html?tag=new-arrival" class="mobile-nav-link">New Arrivals</a>
              <a href="about.html" class="mobile-nav-link">About Us</a>
              <a href="contact.html" class="mobile-nav-link">Contact Us</a>
              <a href="faq.html" class="mobile-nav-link">FAQ</a>
            </div>
            <div class="mobile-drawer-quick">
              <a href="wishlist.html" class="btn btn--soft btn--sm">Saved (<span data-saved-text>0</span>)</a>
              <button type="button" class="btn btn--primary btn--sm" id="mobile-enquire-trigger">Enquire Now</button>
            </div>
            <button type="button" class="btn btn--outline btn--sm btn--full" id="mobile-search-trigger" style="margin-top:0.75rem;">Search Showcase</button>
          </div>
        </aside>
      `;
    }

    const footerMount = document.getElementById("site-footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="index.html" class="footer-brand">Ladies Emporium</a>
                <p style="font-size:0.9rem; color:rgba(255,255,255,0.75);">
                  A contemporary Indian women's fashion showcase celebrating timeless ethnic artistry, effortless modern silhouettes, and bespoke styling enquiries.
                </p>
                <div class="social-row" aria-label="Demo Social Media Links">
                  <a href="#instagram-demo" class="social-btn" aria-label="Instagram (Demo)" onclick="event.preventDefault(); window.LEApp.toast('Instagram demo link — Ladies Emporium')">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
                  </a>
                  <a href="#facebook-demo" class="social-btn" aria-label="Facebook (Demo)" onclick="event.preventDefault(); window.LEApp.toast('Facebook demo link — Ladies Emporium')">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a href="#pinterest-demo" class="social-btn" aria-label="Pinterest (Demo)" onclick="event.preventDefault(); window.LEApp.toast('Pinterest demo link — Ladies Emporium')">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.5 1 1.7 1.5 2.8 1.2 2-.6 3-3 2.5-5-.5-2.2-2.7-3.4-5-3-2.5.4-4 2.8-3.4 5.2"/></svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 class="footer-heading">Showcase Categories</h3>
                <ul class="footer-links">
                  <li><a href="shop.html">All Collections</a></li>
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
                <h3 class="footer-heading">Boutique Guide</h3>
                <ul class="footer-links">
                  <li><a href="about.html">About Ladies Emporium</a></li>
                  <li><a href="contact.html">Contact &amp; Enquiries</a></li>
                  <li><a href="faq.html">Frequently Asked Questions</a></li>
                  <li><a href="wishlist.html">Saved Looks Shortlist</a></li>
                  <li><a href="shop.html?tag=new-arrival">New Season Arrivals</a></li>
                </ul>
              </div>

              <div>
                <h3 class="footer-heading">Demo Boutique Contact</h3>
                <ul class="footer-links">
                  <li>24, Roseate Arcade, MG Road, Bengaluru 560001 (Demo Address)</li>
                  <li>Phone: +91 90000 00000 (Demo)</li>
                  <li>Email: hello@ladiesemporium.demo</li>
                  <li>Hours: Mon – Sat, 10:00 AM – 8:00 PM</li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>&copy; 2026 Ladies Emporium. Fictional Boutique Showcase Demo.</span>
              <span>Dusty Rose &amp; Slate Blue Edition &bull; Built with HTML5, CSS3 &amp; Vanilla JS</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Overlays: Search Modal, Quick Preview Modal, Product Enquiry Modal, Floating WhatsApp Icon
    const overlayContainer = document.createElement("div");
    overlayContainer.innerHTML = `
      <!-- Search Overlay Modal -->
      <div class="modal-overlay" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
        <div class="modal-dialog">
          <button type="button" class="modal-close" id="close-search-btn" aria-label="Close search">&times;</button>
          <h2 id="search-modal-title" style="font-size:1.7rem; margin-bottom:0.85rem;">Search Ladies Emporium Showcase</h2>
          <form id="modal-search-form" style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <input type="search" id="modal-search-input" class="form-input" style="flex:1 1 240px;" placeholder="Search sarees, kurtis, lehengas, western wear..." autocomplete="off">
            <button type="submit" class="btn btn--primary">Explore Results</button>
          </form>
          <div class="search-results-grid" id="modal-search-results"></div>
        </div>
      </div>

      <!-- Quick Preview Modal -->
      <div class="modal-overlay" id="quickview-modal" role="dialog" aria-modal="true" aria-labelledby="qv-title">
        <div class="modal-dialog" id="quickview-dialog-content"></div>
      </div>

      <!-- Product Enquiry Modal -->
      <div class="modal-overlay" id="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enq-modal-title">
        <div class="modal-dialog" style="max-width:600px;" id="enquiry-dialog-content"></div>
      </div>

      <!-- Mandatory Floating WhatsApp Icon -->
      <a
        href="https://wa.me/919000000000?text=Hello%20Ladies%20Emporium%2C%20I%20would%20like%20more%20details%20about%20your%20collection%20(Demo)."
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-float"
        aria-label="Chat with us on WhatsApp (Demo)"
      >
        <span class="whatsapp-tooltip">Chat with us</span>
        <span class="whatsapp-circle">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.71A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.06 0-4.08-.56-5.85-1.62l-.42-.25-3.96 1.01 1.06-3.86-.27-.44A10.6 10.6 0 0 1 5.38 16c0-5.86 4.76-10.62 10.62-10.62S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/>
          </svg>
        </span>
      </a>
    `;
    document.body.appendChild(overlayContainer);

    bindChromeEvents();
    updateHeaderBadges();
  };

  const bindChromeEvents = () => {
    const header = document.getElementById("site-header");
    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Desktop Dropdown Keyboard/Click Toggle
    const ddItem = document.getElementById("collections-dropdown-item");
    const ddBtn = document.getElementById("collections-dropdown-btn");
    if (ddItem && ddBtn) {
      ddBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = ddItem.classList.toggle("is-open");
        ddBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", (e) => {
        if (!ddItem.contains(e.target)) {
          ddItem.classList.remove("is-open");
          ddBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Mobile Drawer
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileBackdrop = document.getElementById("mobile-backdrop");
    const mobileClose = document.getElementById("mobile-close-btn");

    const setMobileOpen = (open) => {
      if (!mobileDrawer || !mobileBackdrop || !menuBtn) return;
      mobileDrawer.classList.toggle("is-open", open);
      mobileBackdrop.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    if (menuBtn) menuBtn.addEventListener("click", () => setMobileOpen(true));
    if (mobileClose) mobileClose.addEventListener("click", () => setMobileOpen(false));
    if (mobileBackdrop) mobileBackdrop.addEventListener("click", () => setMobileOpen(false));

    const mobileCollBtn = document.getElementById("mobile-collections-toggle");
    const mobileCollList = document.getElementById("mobile-collections-list");
    if (mobileCollBtn && mobileCollList) {
      mobileCollBtn.addEventListener("click", () => {
        const isOpen = mobileCollList.classList.toggle("is-open");
        mobileCollBtn.setAttribute("aria-expanded", String(isOpen));
        mobileCollBtn.querySelector("span:last-child").textContent = isOpen ? "\u2212" : "+";
      });
    }

    // Header & Mobile Enquire CTA
    const headerEnqBtn = document.getElementById("header-enquire-btn");
    const mobileEnqBtn = document.getElementById("mobile-enquire-trigger");
    if (headerEnqBtn) headerEnqBtn.addEventListener("click", () => openEnquiryModal());
    if (mobileEnqBtn) {
      mobileEnqBtn.addEventListener("click", () => {
        setMobileOpen(false);
        openEnquiryModal();
      });
    }

    // Search Modal
    const searchModal = document.getElementById("search-modal");
    const openSearch = () => {
      setMobileOpen(false);
      searchModal.classList.add("is-open");
      const input = document.getElementById("modal-search-input");
      renderSearchResults("");
      setTimeout(() => input && input.focus(), 60);
    };
    const closeSearch = () => searchModal.classList.remove("is-open");

    const openSearchBtn = document.getElementById("open-search-btn");
    const mobileSearchBtn = document.getElementById("mobile-search-trigger");
    const closeSearchBtn = document.getElementById("close-search-btn");

    if (openSearchBtn) openSearchBtn.addEventListener("click", openSearch);
    if (mobileSearchBtn) mobileSearchBtn.addEventListener("click", openSearch);
    if (closeSearchBtn) closeSearchBtn.addEventListener("click", closeSearch);
    if (searchModal) {
      searchModal.addEventListener("click", (e) => {
        if (e.target === searchModal) closeSearch();
      });
    }

    const searchInput = document.getElementById("modal-search-input");
    const searchForm = document.getElementById("modal-search-form");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
    }
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = (searchInput.value || "").trim();
        window.location.href = `shop.html${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      });
    }

    // Quick Preview & Enquiry Modals Backdrop Close
    const qvModal = document.getElementById("quickview-modal");
    if (qvModal) {
      qvModal.addEventListener("click", (e) => {
        if (e.target === qvModal) qvModal.classList.remove("is-open");
      });
    }

    const enqModal = document.getElementById("enquiry-modal");
    if (enqModal) {
      enqModal.addEventListener("click", (e) => {
        if (e.target === enqModal) enqModal.classList.remove("is-open");
      });
    }

    // Escape closes active overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        closeSearch();
        if (qvModal) qvModal.classList.remove("is-open");
        if (enqModal) enqModal.classList.remove("is-open");
      }
    });
  };

  const renderSearchResults = (query) => {
    const grid = document.getElementById("modal-search-results");
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? DATA.products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.collection.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q)
        )
      : DATA.products.slice(0, 6);

    if (!matches.length) {
      grid.innerHTML = `<p style="grid-column:1/-1; color:var(--color-text-muted); padding:1rem 0;">No showcase pieces matched "${escapeHTML(query)}". Try Sarees, Kurtis, Lehengas, or Western Wear.</p>`;
      return;
    }

    grid.innerHTML = matches
      .slice(0, 8)
      .map(
        (p) => `
      <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-mini-card">
        <div class="img-frame">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy">
        </div>
        <div class="search-mini-card-body">
          <div style="font-size:0.72rem; color:var(--color-primary); font-weight:600;">${escapeHTML(p.categoryLabel)}</div>
          <div style="font-weight:600; margin:0.15rem 0;">${escapeHTML(p.name)}</div>
          <div style="font-size:0.76rem; color:var(--color-text-muted);">Enquire for Details &rarr;</div>
        </div>
      </a>
    `
      )
      .join("");
    attachImageFallbacks(grid);
  };

  const updateHeaderBadges = () => {
    const savedCount = state.saved.length;
    const badge = document.getElementById("header-saved-badge");
    if (badge) {
      badge.textContent = savedCount;
      badge.dataset.count = savedCount;
    }
    document.querySelectorAll("[data-saved-text]").forEach((el) => (el.textContent = savedCount));
  };

  const syncSavedButtons = () => {
    document.querySelectorAll("[data-wishlist-toggle]").forEach((btn) => {
      const id = btn.dataset.wishlistToggle;
      const active = state.saved.includes(id);
      btn.classList.toggle("is-wishlisted", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  /* ------------------------------------------------------------------------
     Product Enquiry Modal (Core Showcase Action)
     ------------------------------------------------------------------------ */
  const openEnquiryModal = (options = {}) => {
    const modal = document.getElementById("enquiry-modal");
    const box = document.getElementById("enquiry-dialog-content");
    if (!modal || !box) return;

    const product = options.productId ? getProductById(options.productId) : null;
    const selectedSize = options.size || (product ? product.sizes[0] : "");
    const selectedColour = options.colour || (product ? product.colours[0] : "");
    const customList = Array.isArray(options.shortlistNames) ? options.shortlistNames : null;

    let subjectText = "General Boutique & Collection Enquiry";
    let prefillMessage = "Hello Ladies Emporium, I would like to know more details about your featured collections.";

    if (product) {
      subjectText = `${product.name} (${product.categoryLabel})`;
      prefillMessage = `Hello Ladies Emporium, I would like more details (pricing, availability, and styling options) for "${product.name}" in Size: ${selectedSize}, Colour: ${selectedColour}.`;
    } else if (customList && customList.length) {
      subjectText = `Shortlist Enquiry (${customList.length} pieces)`;
      prefillMessage = `Hello Ladies Emporium, please share pricing and availability details for my saved pieces:\n- ${customList.join("\n- ")}`;
    }

    const waUrl = `https://wa.me/919000000000?text=${encodeURIComponent(prefillMessage + " (Demo Enquiry)")}`;

    box.innerHTML = `
      <button type="button" class="modal-close" id="enq-close-btn" aria-label="Close enquiry dialog">&times;</button>
      <span class="section-eyebrow">Boutique Product Enquiry</span>
      <h2 id="enq-modal-title" style="font-size:1.8rem; margin-bottom:0.65rem;">Request More Details</h2>

      ${
        product
          ? `
        <div class="enquiry-product-pill">
          <div class="img-frame enquiry-product-thumb">
            <img src="${product.image}" alt="${escapeHTML(product.name)}">
          </div>
          <div>
            <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--color-primary); font-weight:700;">${escapeHTML(product.categoryLabel)} &bull; ${escapeHTML(product.collection)}</div>
            <strong style="display:block; font-size:1.05rem;">${escapeHTML(product.name)}</strong>
            <span style="font-size:0.82rem; color:var(--color-text-muted);">Preferred: ${escapeHTML(selectedSize)} &bull; ${escapeHTML(selectedColour)}</span>
          </div>
        </div>
      `
          : `<p style="color:var(--color-text-muted); font-size:0.92rem; margin-bottom:1rem;">Ask our fictional styling team about pricing, fabric details, sizing, or bespoke tailoring.</p>`
      }

      <form id="modal-enquiry-form" class="form-grid" style="margin-top:0.85rem;">
        <div class="form-field">
          <label for="enq-subject">Enquiry For</label>
          <input type="text" id="enq-subject" class="form-input" value="${escapeHTML(subjectText)}" required>
        </div>
        <div class="form-grid form-grid--2">
          <div class="form-field">
            <label for="enq-name">Your Name</label>
            <input type="text" id="enq-name" class="form-input" placeholder="e.g. Ananya Rao" required>
          </div>
          <div class="form-field">
            <label for="enq-phone">Phone / WhatsApp</label>
            <input type="tel" id="enq-phone" class="form-input" placeholder="+91 90000 00000" required>
          </div>
        </div>
        <div class="form-field">
          <label for="enq-email">Email Address</label>
          <input type="email" id="enq-email" class="form-input" placeholder="ananya@example.demo" required>
        </div>
        <div class="form-field">
          <label for="enq-message">Message / Specific Questions</label>
          <textarea id="enq-message" rows="3" class="form-textarea" required>${escapeHTML(prefillMessage)}</textarea>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-top:0.25rem;">
          <button type="submit" class="btn btn--primary" style="flex:1 1 200px;">Submit Enquiry</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" style="flex:1 1 180px;">Enquire on WhatsApp</a>
        </div>
      </form>
      <div id="modal-enquiry-result" aria-live="polite"></div>
    `;

    attachImageFallbacks(box);
    modal.classList.add("is-open");

    box.querySelector("#enq-close-btn").addEventListener("click", () => modal.classList.remove("is-open"));
    const form = box.querySelector("#modal-enquiry-form");
    const result = box.querySelector("#modal-enquiry-result");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = box.querySelector("#enq-name").value.trim();
      const ref = `ENQ-${Math.floor(10000 + Math.random() * 90000)}`;
      form.style.display = "none";
      result.innerHTML = `
        <div class="panel-card" style="background-color:var(--color-bg); border-left:4px solid var(--color-success); margin-top:1rem;">
          <strong style="display:block; font-size:1.05rem; margin-bottom:0.35rem;">Enquiry Sent (${ref})</strong>
          <p style="margin-bottom:0.9rem; font-size:0.92rem; color:var(--color-text-muted);">
            Thank you, ${escapeHTML(name)}! Your demo enquiry for <strong>${escapeHTML(subjectText)}</strong> has been recorded locally. Our fictional boutique stylists would share full details with you shortly.
          </p>
          <button type="button" class="btn btn--primary btn--sm" id="enq-done-btn">Done</button>
        </div>
      `;
      result.querySelector("#enq-done-btn").addEventListener("click", () => modal.classList.remove("is-open"));
      showToast(`Enquiry submitted (${ref})!`);
    });
  };

  /* ------------------------------------------------------------------------
     Showcase Product Card Template & Quick Preview Modal
     ------------------------------------------------------------------------ */
  const createProductCardHTML = (p) => {
    const saved = state.saved.includes(p.id);
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card-media img-frame">
          <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escapeHTML(p.name)}" style="display:block; height:100%;">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy">
          </a>
          <div class="product-card-actions">
            <button type="button" class="card-action-btn ${saved ? "is-wishlisted" : ""}" data-wishlist-toggle="${p.id}" aria-label="Save ${escapeHTML(p.name)} to shortlist" aria-pressed="${saved}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button type="button" class="card-action-btn" data-quick-view="${p.id}" aria-label="Quick preview ${escapeHTML(p.name)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="product-card-body">
          <div class="product-card-tags">
            ${p.badgeText ? `<span class="badge-pill badge-pill--tag">${escapeHTML(p.badgeText)}</span>` : ""}
            ${p.isNewArrival ? `<span class="badge-pill badge-pill--discount">NEW IN</span>` : ""}
          </div>
          <div class="product-card-meta">
            <span>${escapeHTML(p.categoryLabel)}</span>
            <span class="product-card-rating">${escapeHTML(p.collection)}</span>
          </div>
          <h3 class="product-card-title">
            <a href="product.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.name)}</a>
          </h3>
          <p class="product-card-fabric">${escapeHTML(p.fabric)}</p>
          <div class="product-sizes" aria-label="Available sizes">
            ${p.sizes.map((s) => `<span class="size-chip-mini">${escapeHTML(s)}</span>`).join("")}
          </div>
          <div class="product-card-footer card-cta-row">
            <button type="button" class="btn btn--primary btn--sm" data-enquire-product="${p.id}" style="flex:1;">Enquire Now</button>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--sm">Details</a>
          </div>
        </div>
      </article>
    `;
  };

  const bindProductGridEvents = (container) => {
    if (!container) return;
    attachImageFallbacks(container);

    container.querySelectorAll("[data-enquire-product]").forEach((btn) => {
      btn.addEventListener("click", () => openEnquiryModal({ productId: btn.dataset.enquireProduct }));
    });

    container.querySelectorAll("[data-wishlist-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => toggleSavedLook(btn.dataset.wishlistToggle));
    });

    container.querySelectorAll("[data-quick-view]").forEach((btn) => {
      btn.addEventListener("click", () => openQuickPreview(btn.dataset.quickView));
    });
  };

  const openQuickPreview = (productId) => {
    const p = getProductById(productId);
    const modal = document.getElementById("quickview-modal");
    const box = document.getElementById("quickview-dialog-content");
    if (!p || !modal || !box) return;

    let selectedSize = p.sizes[0];
    let selectedColour = p.colours[0];

    box.innerHTML = `
      <button type="button" class="modal-close" id="qv-close-btn" aria-label="Close quick preview">&times;</button>
      <div class="product-detail-grid" style="gap:1.75rem;">
        <div class="img-frame" style="border-radius:var(--radius-md); aspect-ratio:3/4;">
          <img src="${p.image}" alt="${escapeHTML(p.name)}">
        </div>
        <div>
          <span class="section-eyebrow">${escapeHTML(p.categoryLabel)} &bull; ${escapeHTML(p.collection)}</span>
          <h2 id="qv-title" style="font-size:1.85rem;">${escapeHTML(p.name)}</h2>
          <p style="font-size:0.86rem; color:var(--color-primary); font-weight:600; margin-bottom:0.8rem;">${escapeHTML(p.enquiryNote)}</p>
          <p style="font-size:0.94rem; color:var(--color-text-muted);">${escapeHTML(p.description)}</p>
          <p style="font-size:0.88rem;"><strong>Fabric &amp; Craft:</strong> ${escapeHTML(p.fabric)}</p>

          <div style="margin:1rem 0;">
            <div style="font-size:0.82rem; font-weight:700; margin-bottom:0.45rem;">Colour Option: <span id="qv-colour-label">${escapeHTML(selectedColour)}</span></div>
            <div style="display:flex; gap:0.5rem;">
              ${p.colours
                .map((c, idx) => {
                  const found = DATA.colours.find((item) => item.name === c);
                  const hex = found ? found.hex : "#A65F72";
                  return `<button type="button" class="colour-swatch ${idx === 0 ? "is-active" : ""}" data-qv-colour="${escapeHTML(c)}" style="background-color:${hex};" aria-label="${escapeHTML(c)}"></button>`;
                })
                .join("")}
            </div>
          </div>

          <div style="margin:1rem 0 1.4rem;">
            <div style="font-size:0.82rem; font-weight:700; margin-bottom:0.45rem;">Available Sizes</div>
            <div class="size-filter-grid">
              ${p.sizes
                .map(
                  (s, idx) =>
                    `<button type="button" class="size-btn ${idx === 0 ? "is-active" : ""}" data-qv-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div style="display:grid; gap:0.65rem;">
            <button type="button" class="btn btn--primary btn--full" id="qv-enquire-btn">Enquire for More Details</button>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn--outline btn--full btn--sm">View Full Showcase Page</a>
          </div>
        </div>
      </div>
    `;

    attachImageFallbacks(box);
    modal.classList.add("is-open");

    box.querySelector("#qv-close-btn").addEventListener("click", () => modal.classList.remove("is-open"));
    box.querySelectorAll("[data-qv-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.qvSize;
        box.querySelectorAll("[data-qv-size]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
    box.querySelectorAll("[data-qv-colour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColour = btn.dataset.qvColour;
        box.querySelector("#qv-colour-label").textContent = selectedColour;
        box.querySelectorAll("[data-qv-colour]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
    box.querySelector("#qv-enquire-btn").addEventListener("click", () => {
      modal.classList.remove("is-open");
      openEnquiryModal({ productId: p.id, size: selectedSize, colour: selectedColour });
    });
  };

  /* ------------------------------------------------------------------------
     FAQ Accordion Helper
     ------------------------------------------------------------------------ */
  const renderFAQList = (container, items) => {
    if (!container) return;
    container.innerHTML = items
      .map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHTML(faq.question)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel">
          <p style="margin:0;">${escapeHTML(faq.answer)}</p>
        </div>
      </div>
    `
      )
      .join("");

    container.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  };

  /* ------------------------------------------------------------------------
     Page Initializers
     ------------------------------------------------------------------------ */
  const initHomePage = () => {
    const heroEnquireBtn = document.getElementById("hero-enquire-btn");
    if (heroEnquireBtn) heroEnquireBtn.addEventListener("click", () => openEnquiryModal());

    const bannerEnquireBtn = document.getElementById("banner-enquire-btn");
    if (bannerEnquireBtn) bannerEnquireBtn.addEventListener("click", () => openEnquiryModal());

    // Section 2: Browse by Category (All 9 categories)
    const catGrid = document.getElementById("home-categories-grid");
    if (catGrid) {
      catGrid.innerHTML = DATA.categories
        .map(
          (cat) => `
        <a href="${cat.url}" class="category-card">
          <div class="img-frame category-card-media">
            <img src="${cat.image}" alt="${escapeHTML(cat.name)}" loading="lazy">
          </div>
          <div class="category-card-body">
            <div>
              <h3 class="category-card-title">${escapeHTML(cat.name)}</h3>
              <span class="category-card-sub">${escapeHTML(cat.subtitle)}</span>
            </div>
            <span class="category-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </a>
      `
        )
        .join("");
      attachImageFallbacks(catGrid);
    }

    // Section 3: New Arrivals Showcase
    const newGrid = document.getElementById("home-new-arrivals");
    if (newGrid) {
      const items = DATA.products.filter((p) => p.isNewArrival).slice(0, 8);
      newGrid.innerHTML = items.map(createProductCardHTML).join("");
      bindProductGridEvents(newGrid);
    }

    // Section 5: Signature Showcase with Interactive Category Filter & Sort
    const featuredGrid = document.getElementById("home-featured-grid");
    const filterBar = document.getElementById("featured-filter-pills");
    const sortSelect = document.getElementById("featured-sort-select");
    if (featuredGrid && filterBar && sortSelect) {
      let activeCat = "all";
      const renderFeatured = () => {
        let list = DATA.products.filter((p) => p.isFeatured);
        if (activeCat !== "all") {
          list = list.filter((p) => p.category === activeCat);
        }
        const sort = sortSelect.value;
        if (sort === "newest") list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.popularity - a.popularity);
        else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
        else list.sort((a, b) => b.popularity - a.popularity);

        featuredGrid.innerHTML = list.length
          ? list.map(createProductCardHTML).join("")
          : `<p style="grid-column:1/-1; color:var(--color-text-muted);">No showcase pieces in this filter.</p>`;
        bindProductGridEvents(featuredGrid);
      };

      filterBar.querySelectorAll("[data-featured-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.featuredCat;
          filterBar.querySelectorAll("[data-featured-cat]").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          renderFeatured();
        });
      });
      sortSelect.addEventListener("change", renderFeatured);
      renderFeatured();
    }

    // Section 6: Ethnic Fashion Collection Preview
    const ethnicGrid = document.getElementById("home-ethnic-grid");
    if (ethnicGrid) {
      const ethnicCats = ["sarees", "kurtis", "salwar-suits", "lehengas", "dress-materials"];
      const items = ethnicCats
        .map((cat) => DATA.products.find((p) => p.category === cat))
        .filter(Boolean)
        .slice(0, 4);
      ethnicGrid.innerHTML = items.map(createProductCardHTML).join("");
      bindProductGridEvents(ethnicGrid);
    }

    // Section 7: Western Wear Collection Preview
    const westernGrid = document.getElementById("home-western-grid");
    if (westernGrid) {
      const items = DATA.products.filter((p) => p.category === "western-wear" || p.category === "tops-tunics").slice(0, 4);
      westernGrid.innerHTML = items.map(createProductCardHTML).join("");
      bindProductGridEvents(westernGrid);
    }

    // Section 10: Client Impressions
    const reviewsGrid = document.getElementById("home-reviews-grid");
    if (reviewsGrid) {
      reviewsGrid.innerHTML = DATA.reviews
        .map(
          (r) => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="review-quote">"${escapeHTML(r.quote)}"</p>
          <div class="review-author">
            <div>
              <strong>${escapeHTML(r.name)}</strong>
              <div style="font-size:0.78rem; color:var(--color-text-muted);">${escapeHTML(r.city)}</div>
            </div>
            <span style="font-size:0.76rem; color:var(--color-primary); font-weight:600;">${escapeHTML(r.item)}</span>
          </div>
        </article>
      `
        )
        .join("");
    }

    // Section 11: Newsletter Demo Form
    const newsForm = document.getElementById("newsletter-form");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = newsForm.querySelector("input[type='email']");
        const statusEl = document.getElementById("newsletter-status");
        if (emailInput && emailInput.value.trim()) {
          if (statusEl) {
            statusEl.textContent = `Thank you! ${emailInput.value.trim()} is subscribed to Ladies Emporium seasonal lookbook updates.`;
            statusEl.style.color = "var(--color-success)";
          }
          showToast("Subscribed to Ladies Emporium lookbook updates!");
          newsForm.reset();
        }
      });
    }

    // Section 12: FAQ Accordion
    renderFAQList(document.getElementById("home-faq-list"), DATA.faqs.slice(0, 4));
  };

  /* ------------------------------------------------------------------------
     Catalog & Category Showcase Pages (Non-E-Commerce Filtering)
     ------------------------------------------------------------------------ */
  const initCatalogPage = () => {
    const grid = document.getElementById("catalog-product-grid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const defaultCategory = document.body.dataset.defaultCategory || params.get("category") || "all";
    const defaultCollection = params.get("collection") || "all";
    const defaultNewTag = params.get("tag") === "new-arrival";
    const defaultQuery = params.get("q") || "";

    const filterState = {
      search: defaultQuery,
      categories: defaultCategory !== "all" ? [defaultCategory] : [],
      collection: defaultCollection,
      newOnly: defaultNewTag,
      sizes: [],
      colours: [],
      sort: "popularity"
    };

    const searchInput = document.getElementById("catalog-search-input");
    const sortSelect = document.getElementById("catalog-sort-select");
    const countLabel = document.getElementById("catalog-count-label");
    const catBoxesContainer = document.getElementById("filter-category-list");
    const sizeFilterContainer = document.getElementById("filter-size-list");
    const colourFilterContainer = document.getElementById("filter-colour-list");
    const collectionSelect = document.getElementById("filter-collection-select");
    const newOnlyCheckbox = document.getElementById("filter-new-only");

    if (searchInput) searchInput.value = filterState.search;
    if (collectionSelect) collectionSelect.value = filterState.collection;
    if (newOnlyCheckbox) newOnlyCheckbox.checked = filterState.newOnly;

    if (catBoxesContainer) {
      catBoxesContainer.innerHTML = DATA.categories
        .map(
          (cat) => `
        <label class="filter-checkbox">
          <input type="checkbox" value="${cat.slug}" ${filterState.categories.includes(cat.slug) ? "checked" : ""}>
          <span>${escapeHTML(cat.name)}</span>
        </label>
      `
        )
        .join("");

      catBoxesContainer.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          filterState.categories = Array.from(catBoxesContainer.querySelectorAll("input:checked")).map((i) => i.value);
          applyFilters();
        });
      });
    }

    const allSizes = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
    if (sizeFilterContainer) {
      sizeFilterContainer.innerHTML = allSizes
        .map((s) => `<button type="button" class="size-btn" data-filter-size="${s}">${s}</button>`)
        .join("");
      sizeFilterContainer.querySelectorAll("[data-filter-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.filterSize;
          const idx = filterState.sizes.indexOf(val);
          if (idx > -1) {
            filterState.sizes.splice(idx, 1);
            btn.classList.remove("is-active");
          } else {
            filterState.sizes.push(val);
            btn.classList.add("is-active");
          }
          applyFilters();
        });
      });
    }

    if (colourFilterContainer) {
      colourFilterContainer.innerHTML = DATA.colours
        .map(
          (c) => `
        <button type="button" class="colour-swatch" data-filter-colour="${escapeHTML(c.name)}" style="background-color:${c.hex};" title="${escapeHTML(c.name)}" aria-label="Filter by ${escapeHTML(c.name)}"></button>
      `
        )
        .join("");

      colourFilterContainer.querySelectorAll("[data-filter-colour]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.filterColour;
          const idx = filterState.colours.indexOf(val);
          if (idx > -1) {
            filterState.colours.splice(idx, 1);
            btn.classList.remove("is-active");
          } else {
            filterState.colours.push(val);
            btn.classList.add("is-active");
          }
          applyFilters();
        });
      });
    }

    const applyFilters = () => {
      let list = [...DATA.products];

      if (filterState.search.trim()) {
        const q = filterState.search.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.collection.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (filterState.categories.length) {
        list = list.filter((p) => filterState.categories.includes(p.category));
      }

      if (filterState.collection && filterState.collection !== "all") {
        list = list.filter((p) => p.collection.toLowerCase() === filterState.collection.toLowerCase());
      }

      if (filterState.newOnly) {
        list = list.filter((p) => p.isNewArrival);
      }

      if (filterState.sizes.length) {
        list = list.filter((p) => p.sizes.some((s) => filterState.sizes.includes(s)));
      }

      if (filterState.colours.length) {
        list = list.filter((p) => p.colours.some((c) => filterState.colours.includes(c)));
      }

      if (filterState.sort === "newest") {
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.popularity - a.popularity);
      } else if (filterState.sort === "name") {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        list.sort((a, b) => b.popularity - a.popularity);
      }

      if (countLabel) {
        countLabel.textContent = `Showcasing ${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3>No matching showcase pieces found</h3>
            <p style="color:var(--color-text-muted);">Try adjusting your selected category, size, or colour filter.</p>
            <button type="button" class="btn btn--primary btn--sm" id="inline-reset-filters">Reset All Filters</button>
          </div>
        `;
        const inlineReset = document.getElementById("inline-reset-filters");
        if (inlineReset) inlineReset.addEventListener("click", resetFilters);
        return;
      }

      grid.innerHTML = list.map(createProductCardHTML).join("");
      bindProductGridEvents(grid);
    };

    const resetFilters = () => {
      filterState.search = "";
      filterState.categories = defaultCategory !== "all" ? [defaultCategory] : [];
      filterState.collection = "all";
      filterState.newOnly = false;
      filterState.sizes = [];
      filterState.colours = [];
      filterState.sort = "popularity";

      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "popularity";
      if (collectionSelect) collectionSelect.value = "all";
      if (newOnlyCheckbox) newOnlyCheckbox.checked = false;
      if (catBoxesContainer) {
        catBoxesContainer.querySelectorAll("input").forEach((cb) => {
          cb.checked = filterState.categories.includes(cb.value);
        });
      }
      if (sizeFilterContainer) sizeFilterContainer.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      if (colourFilterContainer) colourFilterContainer.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      applyFilters();
    };

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        filterState.search = e.target.value;
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        filterState.sort = e.target.value;
        applyFilters();
      });
    }
    if (collectionSelect) {
      collectionSelect.addEventListener("change", (e) => {
        filterState.collection = e.target.value;
        applyFilters();
      });
    }
    if (newOnlyCheckbox) {
      newOnlyCheckbox.addEventListener("change", (e) => {
        filterState.newOnly = e.target.checked;
        applyFilters();
      });
    }

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    const mobileFilterBtn = document.getElementById("mobile-filter-toggle-btn");
    const filterSidebar = document.getElementById("catalog-filter-sidebar");
    if (mobileFilterBtn && filterSidebar) {
      mobileFilterBtn.addEventListener("click", () => {
        const open = filterSidebar.classList.toggle("is-open");
        mobileFilterBtn.textContent = open ? "Hide Filters" : "Show Filters";
      });
    }

    applyFilters();
  };

  /* ------------------------------------------------------------------------
     Product Showcase Details Page
     ------------------------------------------------------------------------ */
  const initProductDetailPage = () => {
    const mount = document.getElementById("product-detail-mount");
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const product = getProductById(params.get("id")) || DATA.products[0];
    document.title = `${product.name} | Ladies Emporium Showcase`;

    const crumb = document.getElementById("product-breadcrumb-name");
    if (crumb) crumb.textContent = product.name;

    let selectedSize = product.sizes[0];
    let selectedColour = product.colours[0];
    const saved = state.saved.includes(product.id);

    mount.innerHTML = `
      <div class="product-detail-grid">
        <div>
          <div class="img-frame detail-gallery-main">
            <img id="detail-main-img" src="${product.gallery[0] || product.image}" alt="${escapeHTML(product.name)}">
          </div>
          <div class="detail-thumbs">
            ${(product.gallery || [product.image])
              .map(
                (src, i) => `
              <button type="button" class="detail-thumb-btn img-frame ${i === 0 ? "is-active" : ""}" data-thumb-src="${src}" aria-label="View image ${i + 1}">
                <img src="${src}" alt="${escapeHTML(product.name)} view ${i + 1}">
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div>
          <span class="section-eyebrow">${escapeHTML(product.categoryLabel)} &bull; ${escapeHTML(product.collection)}</span>
          <h1 style="font-size:clamp(1.9rem, 3.5vw, 2.75rem);">${escapeHTML(product.name)}</h1>

          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.6rem; margin-bottom:1.1rem;">
            ${product.badgeText ? `<span class="badge-pill badge-pill--tag">${escapeHTML(product.badgeText)}</span>` : ""}
            <span style="font-size:0.9rem; color:var(--color-primary); font-weight:600;">${escapeHTML(product.enquiryNote)}</span>
          </div>

          <p style="color:var(--color-text-muted); font-size:1rem;">${escapeHTML(product.description)}</p>

          <div style="margin:1.35rem 0;">
            <div style="font-size:0.86rem; font-weight:700; margin-bottom:0.5rem;">Available Colour: <span id="detail-colour-label">${escapeHTML(selectedColour)}</span></div>
            <div class="colour-swatch-grid">
              ${product.colours
                .map((c, idx) => {
                  const found = DATA.colours.find((item) => item.name === c);
                  const hex = found ? found.hex : "#A65F72";
                  return `<button type="button" class="colour-swatch ${idx === 0 ? "is-active" : ""}" data-detail-colour="${escapeHTML(c)}" style="background-color:${hex};" aria-label="Select colour ${escapeHTML(c)}"></button>`;
                })
                .join("")}
            </div>
          </div>

          <div style="margin:1.35rem 0;">
            <div style="font-size:0.86rem; font-weight:700; margin-bottom:0.5rem;">Available Sizes</div>
            <div class="size-filter-grid">
              ${product.sizes
                .map(
                  (s, idx) =>
                    `<button type="button" class="size-btn ${idx === 0 ? "is-active" : ""}" data-detail-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.85rem; margin:1.6rem 0;">
            <button type="button" class="btn btn--primary" id="detail-enquire-btn" style="flex:1 1 220px;">Enquire for More Details</button>
            <button type="button" class="btn btn--outline ${saved ? "is-wishlisted" : ""}" id="detail-save-btn" data-wishlist-toggle="${product.id}">
              ${saved ? "Saved in Shortlist" : "Save to Shortlist"}
            </button>
          </div>

          <div class="panel-card" style="background-color:var(--color-bg); margin-top:1.5rem;">
            <div style="display:grid; gap:0.65rem; font-size:0.9rem;">
              <div><strong>Fabric &amp; Craft:</strong> ${escapeHTML(product.fabric)}</div>
              <div><strong>Care Instructions:</strong> ${escapeHTML(product.care)}</div>
              <div><strong>Boutique Note:</strong> Click <em>Enquire for More Details</em> to request pricing, fabric swatch info, or custom tailoring guidance.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    attachImageFallbacks(mount);

    const mainImg = document.getElementById("detail-main-img");
    mount.querySelectorAll("[data-thumb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mainImg.classList.remove("is-broken");
        mainImg.src = btn.dataset.thumbSrc;
        mount.querySelectorAll("[data-thumb-src]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    mount.querySelectorAll("[data-detail-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.detailSize;
        mount.querySelectorAll("[data-detail-size]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    mount.querySelectorAll("[data-detail-colour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColour = btn.dataset.detailColour;
        document.getElementById("detail-colour-label").textContent = selectedColour;
        mount.querySelectorAll("[data-detail-colour]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    document.getElementById("detail-enquire-btn").addEventListener("click", () => {
      openEnquiryModal({ productId: product.id, size: selectedSize, colour: selectedColour });
    });

    const saveBtn = document.getElementById("detail-save-btn");
    saveBtn.addEventListener("click", () => {
      toggleSavedLook(product.id);
      const isSaved = state.saved.includes(product.id);
      saveBtn.textContent = isSaved ? "Saved in Shortlist" : "Save to Shortlist";
    });

    const relatedGrid = document.getElementById("related-products-grid");
    if (relatedGrid) {
      const related = DATA.products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
      const fill = related.length ? related : DATA.products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = fill.map(createProductCardHTML).join("");
      bindProductGridEvents(relatedGrid);
    }
  };

  /* ------------------------------------------------------------------------
     Saved Looks (Shortlist) Page
     ------------------------------------------------------------------------ */
  const renderSavedLooksPage = () => {
    const grid = document.getElementById("wishlist-grid");
    const bannerBtn = document.getElementById("shortlist-enquire-all");
    if (!grid) return;

    const items = state.saved.map(getProductById).filter(Boolean);
    if (bannerBtn) {
      bannerBtn.style.display = items.length ? "inline-flex" : "none";
      bannerBtn.onclick = () => openEnquiryModal({ shortlistNames: items.map((i) => `${i.name} (${i.categoryLabel})`) });
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h2>Your Shortlist is Empty</h2>
          <p style="color:var(--color-text-muted);">Tap the heart icon on any saree, kurti, lehenga, or western silhouette to save pieces you want to enquire about.</p>
          <a href="shop.html" class="btn btn--primary">Explore Showcase</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(createProductCardHTML).join("");
    bindProductGridEvents(grid);
  };

  /* ------------------------------------------------------------------------
     Contact & FAQ Pages
     ------------------------------------------------------------------------ */
  const initContactPage = () => {
    const form = document.getElementById("contact-demo-form");
    const status = document.getElementById("contact-form-status");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      if (status) {
        status.innerHTML = `<div class="panel-card" style="border-left:4px solid var(--color-success); background:var(--color-bg); margin-top:1rem;"><strong>Demo Enquiry Sent!</strong> Thank you, ${escapeHTML(name)}. Our fictional boutique team has received your detail request.</div>`;
      }
      showToast("Demo enquiry submitted!");
      form.reset();
    });
  };

  const initFAQPage = () => {
    const listEl = document.getElementById("faq-page-list");
    const searchEl = document.getElementById("faq-search-input");
    const pillsEl = document.getElementById("faq-category-pills");
    if (!listEl) return;

    let activeCat = "All";
    const render = () => {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const filtered = DATA.faqs.filter((f) => {
        const catOk = activeCat === "All" || f.category === activeCat;
        const textOk = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
        return catOk && textOk;
      });
      if (!filtered.length) {
        listEl.innerHTML = `<div class="empty-state"><p>No matching FAQ questions found.</p></div>`;
        return;
      }
      renderFAQList(listEl, filtered);
    };

    if (searchEl) searchEl.addEventListener("input", render);
    if (pillsEl) {
      pillsEl.querySelectorAll("[data-faq-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.faqCat;
          pillsEl.querySelectorAll("[data-faq-cat]").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          render();
        });
      });
    }
    render();
  };

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderSharedChrome();
    attachImageFallbacks();

    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (
      [
        "shop",
        "sarees",
        "kurtis",
        "salwar-suits",
        "dress-materials",
        "western-wear",
        "lehengas",
        "accessories"
      ].includes(page)
    ) {
      initCatalogPage();
    }
    if (page === "product") initProductDetailPage();
    if (page === "wishlist") renderSavedLooksPage();
    if (page === "contact") initContactPage();
    if (page === "faq") initFAQPage();
  });

  window.LEApp = {
    toast: showToast,
    openEnquiryModal,
    toggleSavedLook
  };
})();
