/* ==========================================================================
   Ladies Emporium — LocalStorage State Store (Cart, Wishlist, Promo, Toasts)
   ========================================================================== */
(function (global) {
  'use strict';

  const KEYS = {
    CART: 'le_demo_cart_v1',
    WISHLIST: 'le_demo_wishlist_v1',
    PROMO: 'le_demo_promo_v1',
    ORDERS: 'le_demo_orders_v1'
  };

  function readJSON(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function notifyChange() {
    global.dispatchEvent(new CustomEvent('le:state-change'));
  }

  function formatINR(num) {
    const val = Math.round(Number(num) || 0);
    return '₹' + val.toLocaleString('en-IN');
  }

  function getProductById(id) {
    const list = (global.LE_DATA && global.LE_DATA.products) || [];
    return list.find(function (p) { return p.id === id; }) || null;
  }

  function getCart() {
    const raw = readJSON(KEYS.CART, []);
    return Array.isArray(raw) ? raw : [];
  }

  function addToCart(productId, size, qty, colour) {
    const product = getProductById(productId);
    if (!product) return false;
    const chosenSize = size || (product.sizes && product.sizes[0]) || 'Free Size';
    const chosenColour = colour || (product.colours && product.colours[0]) || 'Signature';
    const addQty = Math.max(1, Number(qty) || 1);

    const cart = getCart();
    const existing = cart.find(function (item) {
      return item.id === productId && item.size === chosenSize && item.colour === chosenColour;
    });

    if (existing) {
      existing.qty += addQty;
    } else {
      cart.push({
        id: productId,
        size: chosenSize,
        colour: chosenColour,
        qty: addQty
      });
    }

    writeJSON(KEYS.CART, cart);
    notifyChange();
    showToast('Added "' + product.name + '" (' + chosenSize + ') to bag');
    return true;
  }

  function updateQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    writeJSON(KEYS.CART, cart);
    notifyChange();
  }

  function removeFromCart(index) {
    const cart = getCart();
    if (!cart[index]) return;
    const removed = getProductById(cart[index].id);
    cart.splice(index, 1);
    writeJSON(KEYS.CART, cart);
    notifyChange();
    if (removed) {
      showToast('Removed "' + removed.name + '" from bag');
    }
  }

  function clearCart() {
    writeJSON(KEYS.CART, []);
    writeJSON(KEYS.PROMO, '');
    notifyChange();
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
  }

  function getWishlist() {
    const raw = readJSON(KEYS.WISHLIST, []);
    return Array.isArray(raw) ? raw : [];
  }

  function isWishlisted(productId) {
    return getWishlist().indexOf(productId) !== -1;
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return false;
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
      showToast('Saved "' + product.name + '" to Wishlist');
    } else {
      list.splice(idx, 1);
      showToast('Removed "' + product.name + '" from Wishlist');
    }
    writeJSON(KEYS.WISHLIST, list);
    notifyChange();
    return added;
  }

  function getPromo() {
    const code = readJSON(KEYS.PROMO, '');
    return typeof code === 'string' ? code.toUpperCase() : '';
  }

  function applyPromo(codeInput) {
    const code = String(codeInput || '').trim().toUpperCase();
    const subtotal = getSubtotal();
    if (!code) {
      writeJSON(KEYS.PROMO, '');
      notifyChange();
      return { ok: false, message: 'Please enter a demo promo code.' };
    }
    if (code === 'EMPORIUM10') {
      writeJSON(KEYS.PROMO, code);
      notifyChange();
      return { ok: true, message: 'EMPORIUM10 applied — 10% demo discount!' };
    }
    if (code === 'FESTIVE15') {
      if (subtotal < 2999) {
        return { ok: false, message: 'FESTIVE15 requires a minimum subtotal of ₹2,999.' };
      }
      writeJSON(KEYS.PROMO, code);
      notifyChange();
      return { ok: true, message: 'FESTIVE15 applied — 15% festive discount!' };
    }
    return { ok: false, message: 'Invalid code. Try EMPORIUM10 or FESTIVE15.' };
  }

  function removePromo() {
    writeJSON(KEYS.PROMO, '');
    notifyChange();
  }

  function getSubtotal() {
    return getCart().reduce(function (sum, item) {
      const product = getProductById(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function getTotals() {
    const subtotal = getSubtotal();
    const promo = getPromo();
    let discount = 0;

    if (promo === 'EMPORIUM10') {
      discount = Math.round(subtotal * 0.10);
    } else if (promo === 'FESTIVE15' && subtotal >= 2999) {
      discount = Math.round(subtotal * 0.15);
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = afterDiscount === 0 || afterDiscount >= 1999 ? 0 : 99;
    const total = afterDiscount + shipping;

    return {
      subtotal: subtotal,
      discount: discount,
      shipping: shipping,
      total: total,
      promoCode: discount > 0 ? promo : ''
    };
  }

  function saveDemoOrder(order) {
    const orders = readJSON(KEYS.ORDERS, []);
    orders.unshift(order);
    writeJSON(KEYS.ORDERS, orders.slice(0, 10));
  }

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 2600);
  }

  global.LE_STORE = {
    formatINR: formatINR,
    getProductById: getProductById,
    getCart: getCart,
    addToCart: addToCart,
    updateQty: updateQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getWishlist: getWishlist,
    isWishlisted: isWishlisted,
    toggleWishlist: toggleWishlist,
    getPromo: getPromo,
    applyPromo: applyPromo,
    removePromo: removePromo,
    getTotals: getTotals,
    saveDemoOrder: saveDemoOrder,
    showToast: showToast
  };
})(window);
