(() => {
  "use strict";
  const CONFIG = window.STORE_CONFIG;
  const STORAGE_KEY = "choricarnes-cart-v1";

  const contornos = [
    { name: "Papa amarilla", price: 6000 },
    { name: "Papa francesa", price: 6000 },
    { name: "Ensalada rallada", price: 6000 },
    { name: "Queso asado", price: 6000 },
    { name: "Morcilla", price: 6000 },
    { name: "Chorizo", price: 6000 }
  ];

  const categories = [
    { id: "all", label: "Todo" },
    { id: "promos", label: "Promos" },
    { id: "contornos", label: "Contornos" },
    { id: "cortes", label: "Cortes al grill" },
    { id: "choripanes", label: "Choripanes" },
    { id: "pepitos", label: "Pepitos" },
    { id: "choripapas", label: "Choripapas" },
    { id: "hamburguesas", label: "Hamburguesas" },
    { id: "bowls", label: "Bowl parrillero" },
    { id: "picadas", label: "Picadas" },
    { id: "bebidas", label: "Bebidas" }
  ];

  const products = [
    { id: "promo-jueves-pepito", category: "promos", type: "promo", name: "Jueves de Pepitos", description: "Promoción referencial vista en historia: pepito de lomo de cerdo o solomo al grill.", image: "assets/pepito.webp", badge: "Promo", price: 22000, displayPrice: "5.50 USD / promo", options: [{ type: "radio", name: "promoProtein", label: "Elige tu proteína", choices: ["Lomo de cerdo", "Solomo al grill"] }] },

    ...contornos.map((item, index) => ({ id: `contorno-${index+1}`, category: "contornos", type: "simple", name: item.name, description: "Contorno individual.", image: "assets/fries.webp", badge: "Contorno", price: item.price })),

    { id: "corte-churrasco", category: "cortes", type: "grill", name: "Churrasco de solomo 250g", description: "Corte al grill acompañado de 2 contornos a elegir.", image: "assets/parrillero.webp", badge: "Grill", price: 28000 },
    { id: "corte-cerdo", category: "cortes", type: "grill", name: "Lomo de cerdo 200g", description: "Corte al grill acompañado de 2 contornos a elegir.", image: "assets/parrillero.webp", badge: "Grill", price: 28000 },
    { id: "corte-pechuga", category: "cortes", type: "grill", name: "Pechuga 250g", description: "Corte al grill acompañado de 2 contornos a elegir.", image: "assets/parrillero.webp", badge: "Grill", price: 28000 },

    { id: "chorijamon", category: "choripanes", type: "choripan", name: "Chorijamón", description: "Choripán servido con chimichurri o salsa de la casa.", image: "assets/choripan.webp", badge: "Choripán", price: 10000 },
    { id: "siciliano", category: "choripanes", type: "choripan", name: "Siciliano", description: "Choripán servido con chimichurri o salsa de la casa.", image: "assets/choripan.webp", badge: "Choripán", price: 10000 },

    { id: "pepito-cerdo", category: "pepitos", type: "pepito", name: "Pepito de lomo de cerdo ahumado", description: "Pepito con papas y sabor ahumado de la casa.", image: "assets/pepito.webp", badge: "Pepito", price: 24000 },
    { id: "pepito-carne", category: "pepitos", type: "pepito", name: "Pepito de carne al grill", description: "Pepito potente con carne al grill y papas.", image: "assets/pepito.webp", badge: "Pepito", price: 24000 },
    { id: "pepito-pollo", category: "pepitos", type: "pepito", name: "Pepito de pollo", description: "Pepito de pollo a la parrilla con papas.", image: "assets/pepito.webp", badge: "Pepito", price: 24000 },

    { id: "choripapa-kids", category: "choripapas", type: "simple", name: "Chori papa kids", description: "Versión infantil de choripapa.", image: "assets/fries.webp", badge: "Kids", price: 15000 },
    { id: "choripapa-mixta", category: "choripapas", type: "simple", name: "Chori papa mixta", description: "Choripapa mixta ideal para compartir o darte un gusto extra.", image: "assets/fries.webp", badge: "Mixta", price: 25000 },

    { id: "burger-cerdo", category: "hamburguesas", type: "burger", name: "Hamburguesa de lomo de cerdo ahumado", description: "Incluye queso cheddar, cebolla, tomate, lechuga, tocineta y pepinillos.", image: "assets/burger.webp", badge: "Burger", price: 24000 },
    { id: "burger-pollo", category: "hamburguesas", type: "burger", name: "Hamburguesa de pechuga de pollo al grill", description: "Incluye queso cheddar, cebolla, tomate, lechuga, tocineta y pepinillos.", image: "assets/burger.webp", badge: "Burger", price: 24000 },
    { id: "burger-croqueta", category: "hamburguesas", type: "burger", name: "Hamburguesa de croqueta de carne al grill", description: "Incluye queso cheddar, cebolla, tomate, lechuga, tocineta y pepinillos.", image: "assets/burger.webp", badge: "Burger", price: 16000 },

    { id: "bowl-res", category: "bowls", type: "bowl", name: "Bowl parrillero de carne de res", description: "Bowl parrillero con papas y complementos.", image: "assets/parrillero.webp", badge: "Bowl", price: 18000 },
    { id: "bowl-pollo", category: "bowls", type: "bowl", name: "Bowl parrillero de pechuga de pollo", description: "Bowl parrillero con papas y complementos.", image: "assets/parrillero.webp", badge: "Bowl", price: 20000 },
    { id: "bowl-cerdo", category: "bowls", type: "bowl", name: "Bowl parrillero de lomo de cerdo ahumado", description: "Bowl parrillero con papas y complementos.", image: "assets/parrillero.webp", badge: "Bowl", price: 20000 },
    { id: "super-bowl", category: "bowls", type: "bowl", name: "Super bowl parrillero", description: "La versión más completa del bowl parrillero.", image: "assets/parrillero.webp", badge: "Top", price: 36000 },

    { id: "picada-2", category: "picadas", type: "picada", name: "Picada para 2", description: "Incluye queso asado, 2 proteínas, papas y ensalada.", image: "assets/parrillero.webp", badge: "Compartir", price: 50000 },
    { id: "picada-3", category: "picadas", type: "picada", name: "Picada para 3", description: "Incluye queso asado, 3 proteínas, papas y ensalada.", image: "assets/parrillero.webp", badge: "Compartir", price: 60000 },

    { id: "refresco-1l", category: "bebidas", type: "simple", name: "Refresco 1L", description: "Bebida para acompañar tu pedido.", image: "assets/fries.webp", badge: "Bebida", price: 7000 },
    { id: "refresco-2l", category: "bebidas", type: "simple", name: "Refresco 2L", description: "Bebida para compartir.", image: "assets/fries.webp", badge: "Bebida", price: 10000 },
    { id: "refresco-indi", category: "bebidas", type: "simple", name: "Refresco Indi", description: "Presentación individual.", image: "assets/fries.webp", badge: "Bebida", price: 4000 },
    { id: "agua", category: "bebidas", type: "simple", name: "Agua", description: "Agua embotellada.", image: "assets/fries.webp", badge: "Bebida", price: 4000 },
    { id: "power", category: "bebidas", type: "simple", name: "Power", description: "Bebida energizante o hidratante según disponibilidad.", image: "assets/fries.webp", badge: "Bebida", price: 6000 }
  ];

  const categoryLabel = Object.fromEntries(categories.map(c => [c.id, c.label]));
  const state = { activeCategory: "all", service: "delivery", cart: loadCart(), currentProduct: null, orderId: null };

  const els = {
    tabs: document.getElementById("categoryTabs"),
    menuGrid: document.getElementById("menuGrid"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartItems: document.getElementById("cartItems"),
    cartUpsell: document.getElementById("cartUpsell"),
    cartCount: document.getElementById("cartCount"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    deliveryLine: document.getElementById("deliveryLine"),
    mobileCartBar: document.getElementById("mobileCartBar"),
    mobileCartCount: document.getElementById("mobileCartCount"),
    mobileCartTotal: document.getElementById("mobileCartTotal"),
    overlay: document.getElementById("overlay"),
    productModal: document.getElementById("productModal"),
    checkoutModal: document.getElementById("checkoutModal"),
    productImage: document.getElementById("productModalImage"),
    productBadge: document.getElementById("productModalBadge"),
    productCategory: document.getElementById("productModalCategory"),
    productTitle: document.getElementById("productModalTitle"),
    productDescription: document.getElementById("productModalDescription"),
    productOptions: document.getElementById("productOptions"),
    productForm: document.getElementById("productForm"),
    productNote: document.getElementById("productNote"),
    productPrice: document.getElementById("productModalPrice"),
    checkoutForm: document.getElementById("checkoutForm"),
    deliveryFields: document.getElementById("deliveryFields"),
    customerAddress: document.getElementById("customerAddress"),
    checkoutReview: document.getElementById("checkoutReview"),
    toast: document.getElementById("toast"),
    statusText: document.getElementById("statusText")
  };

  function loadCart() {
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(saved) ? saved : []; }
    catch { return []; }
  }
  function saveCart() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart)); } catch {} }
  function money(value) {
    return new Intl.NumberFormat(CONFIG.locale, { style: "currency", currency: CONFIG.currency, maximumFractionDigits: 0 }).format(value || 0);
  }

  function renderTabs() {
    els.tabs.innerHTML = categories.map(category => `<button class="category-pill ${state.activeCategory===category.id?"is-active":""}" data-category="${category.id}" type="button">${category.label}</button>`).join("");
  }
  function renderMenu() {
    const visible = state.activeCategory === "all" ? products : products.filter(p => p.category === state.activeCategory);
    els.menuGrid.innerHTML = visible.map(product => `
      <article class="product-card reveal">
        <div class="product-card__image"><img src="${product.image}" alt="${product.name}" loading="lazy" /><span class="product-card__badge">${product.badge || "Top"}</span></div>
        <div class="product-card__body"><span class="product-card__category">${categoryLabel[product.category]}</span><h3>${product.name}</h3><p>${product.description}</p>
        <div class="product-card__footer"><span class="product-card__price"><small>${product.displayPrice ? "Promo" : "Precio"}</small><strong>${product.displayPrice || money(product.price)}</strong></span>
        <button class="add-button" type="button" data-product-id="${product.id}" aria-label="Agregar ${product.name}">+</button></div></div>
      </article>`).join("");
    observeReveals();
  }
  function slug(value) { return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function radioChoice(name, value, label, priceText = "", checked = false) { const id = `${name}-${slug(value)}`; return `<div class="option-choice"><input type="radio" id="${id}" name="${name}" value="${value}" ${checked ? "checked" : ""} required /><label for="${id}"><span>${label}</span><small>${priceText}</small></label></div>`; }
  function checkChoice(name, value, label, priceText = "") { const id = `${name}-${slug(value)}`; return `<div class="option-choice option-choice--check"><input type="checkbox" id="${id}" name="${name}" value="${value}" /><label for="${id}"><span>${label}</span><small>${priceText}</small></label></div>`; }
  function optionGroup(title, hint, content) { return `<div class="option-group"><div class="option-group__title"><span>${title}</span><small>${hint || ""}</small></div><div class="option-list option-list--two">${content}</div></div>`; }

  function buildOptions(product) {
    if (product.type === "grill") {
      const sideChoices1 = contornos.map((side, i) => radioChoice("side1", side.name, side.name, "Incluido", i===0)).join("");
      const sideChoices2 = contornos.map((side, i) => radioChoice("side2", side.name, side.name, "Incluido", i===1)).join("");
      return `<div class="quote-note">Este corte incluye 2 contornos.</div>` + optionGroup("Primer contorno", "Elige uno", sideChoices1) + optionGroup("Segundo contorno", "Elige uno", sideChoices2);
    }
    if (product.type === "choripan") {
      const sauces = [
        radioChoice("sauce", "Chimichurri", "Chimichurri", "Incluido", true),
        radioChoice("sauce", "Salsa de la casa", "Salsa de la casa", "Incluido")
      ].join("");
      return optionGroup("Salsa", "Elige una", sauces);
    }
    if (product.type === "picada") {
      const proteinChoices = [
        checkChoice("picadaExtra", "Queso asado extra", "Queso asado extra", money(6000)),
        checkChoice("picadaExtra", "Chorizo extra", "Chorizo extra", money(6000)),
        checkChoice("picadaExtra", "Morcilla extra", "Morcilla extra", money(6000))
      ].join("");
      return optionGroup("Complementos extra", "Opcional", proteinChoices);
    }
    if (product.type === "pepito" || product.type === "burger" || product.type === "bowl") {
      const extras = [
        checkChoice("extra", "Queso asado", "Queso asado", money(6000)),
        checkChoice("extra", "Chorizo", "Chorizo", money(6000)),
        checkChoice("extra", "Papa francesa adicional", "Papa francesa adicional", money(6000))
      ].join("");
      return optionGroup("Hazlo más grande", "Opcional", extras);
    }
    if (product.type === "promo") {
      const options = product.options?.[0]?.choices?.map((choice, index) => radioChoice(product.options[0].name, choice, choice, "Promo", index===0)).join("") || "";
      return optionGroup(product.options[0].label, "Promo del día", options);
    }
    return "";
  }

  function openProduct(productId) {
    const product = products.find(p => p.id === productId); if (!product) return;
    state.currentProduct = product;
    els.productImage.src = product.image;
    els.productImage.alt = product.name;
    els.productBadge.textContent = product.badge || "Choricarnes";
    els.productCategory.textContent = categoryLabel[product.category];
    els.productTitle.textContent = product.name;
    els.productDescription.textContent = product.description;
    els.productOptions.innerHTML = buildOptions(product);
    els.productNote.value = "";
    updateModalPrice();
    openModal(els.productModal);
  }

  function selectedProductConfiguration() {
    const product = state.currentProduct;
    const form = new FormData(els.productForm);
    const selections = [];
    let price = product.price || 0;

    if (product.type === "grill") {
      const side1 = form.get("side1"); const side2 = form.get("side2");
      if (side1) selections.push(`Contorno 1: ${side1}`);
      if (side2) selections.push(`Contorno 2: ${side2}`);
    }
    if (product.type === "choripan") {
      const sauce = form.get("sauce"); if (sauce) selections.push(`Salsa: ${sauce}`);
    }
    if (product.type === "promo") {
      const protein = form.get("promoProtein"); if (protein) selections.push(`Proteína promo: ${protein}`);
    }
    if (["picada","pepito","burger","bowl"].includes(product.type)) {
      const fieldName = product.type === "picada" ? "picadaExtra" : "extra";
      form.getAll(fieldName).forEach(extra => {
        selections.push(`Extra: ${extra}`);
        price += 6000;
      });
    }

    const note = els.productNote.value.trim();
    if (note) selections.push(`Nota: ${note}`);
    return { product, selections, price };
  }

  function updateModalPrice() {
    if (!state.currentProduct) return;
    const configured = selectedProductConfiguration();
    els.productPrice.textContent = state.currentProduct.displayPrice || money(configured.price);
  }

  function addCurrentProduct(event) {
    event.preventDefault();
    const configured = selectedProductConfiguration();
    const product = configured.product;
    const signature = `${product.id}|${configured.selections.join("|")}`;
    const existing = state.cart.find(item => item.signature === signature);
    if (existing) existing.quantity += 1;
    else state.cart.push({ signature, productId: product.id, name: product.name, image: product.image, unitPrice: configured.price, displayPrice: product.displayPrice || null, selections: configured.selections, quantity: 1 });
    saveCart(); renderCart(); closeModal(els.productModal); showToast(`${product.name} agregado al carrito`); animateCartButton();
  }

  function cartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    return { subtotal, count };
  }

  function renderCart() {
    const { subtotal, count } = cartTotals();
    els.cartCount.textContent = count;
    els.mobileCartCount.textContent = `${count} ${count===1?"producto":"productos"}`;
    els.mobileCartTotal.textContent = money(subtotal);
    els.mobileCartBar.classList.toggle("is-visible", count > 0);
    if (!state.cart.length) {
      els.cartItems.innerHTML = `<div class="empty-cart"><div class="empty-cart__icon">🌭</div><h3>Tu carrito está esperando.</h3><p>Agrega un choripán, una hamburguesa o una picada para comenzar.</p></div>`;
      els.cartUpsell.innerHTML = "";
    } else {
      els.cartItems.innerHTML = state.cart.map((item, index) => `
        <article class="cart-item"><img src="${item.image}" alt="" /><div><h4>${item.name}</h4><p>${item.selections.join("<br>") || "Sin modificaciones"}</p><div class="qty-control"><button type="button" data-cart-action="decrease" data-index="${index}" aria-label="Reducir cantidad">−</button><span>${item.quantity}</span><button type="button" data-cart-action="increase" data-index="${index}" aria-label="Aumentar cantidad">+</button></div><button class="remove-item" type="button" data-cart-action="remove" data-index="${index}">Eliminar</button></div><div class="cart-item__price">${money(item.unitPrice * item.quantity)}</div></article>
      `).join("");
      renderUpsells();
    }
    els.cartSubtotal.textContent = money(subtotal);
    els.deliveryLine.textContent = state.service === "delivery" ? "Por confirmar" : money(0);
    updateServiceUI(); renderCheckoutReview();
  }

  function renderUpsells() {
    const idsInCart = new Set(state.cart.map(item => item.productId));
    const suggestions = ["refresco-indi", "agua", "contorno-4", "choripapa-kids", "picada-2"].filter(id => !idsInCart.has(id)).map(id => products.find(p => p.id === id)).filter(Boolean).slice(0,4);
    if (!suggestions.length) { els.cartUpsell.innerHTML = ""; return; }
    els.cartUpsell.innerHTML = `<h3>Completa tu pedido</h3><div class="upsell-row">${suggestions.map(product => `<article class="upsell-card"><img src="${product.image}" alt="" /><span><strong>${product.name}</strong><small>${product.displayPrice || money(product.price)}</small></span><button type="button" data-product-id="${product.id}" aria-label="Agregar ${product.name}">+</button></article>`).join("")}</div>`;
  }

  function changeCartItem(index, action) {
    const item = state.cart[index]; if (!item) return;
    if (action === "increase") item.quantity += 1;
    if (action === "decrease") item.quantity -= 1;
    if (action === "remove" || item.quantity <= 0) state.cart.splice(index, 1);
    saveCart(); renderCart();
  }

  function setService(service) { if (!["delivery","takeout"].includes(service)) return; state.service = service; updateServiceUI(); renderCart(); }
  function updateServiceUI() {
    document.querySelectorAll("[data-service]").forEach(button => { button.classList.toggle("is-active", button.dataset.service === state.service); });
    const isDelivery = state.service === "delivery"; els.deliveryFields.hidden = !isDelivery; els.customerAddress.required = isDelivery; els.deliveryLine.textContent = isDelivery ? "Por confirmar" : money(0);
  }
  function openCart() { els.overlay.hidden = false; requestAnimationFrame(() => els.cartDrawer.classList.add("is-open")); els.cartDrawer.setAttribute("aria-hidden", "false"); document.body.classList.add("is-locked"); }
  function closeCart() { els.cartDrawer.classList.remove("is-open"); els.cartDrawer.setAttribute("aria-hidden", "true"); setTimeout(() => { if (!document.querySelector(".modal.is-open")) { els.overlay.hidden = true; document.body.classList.remove("is-locked"); } }, 280); }
  function openModal(modal) { closeCart(); modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("is-locked"); }
  function closeModal(modal) { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); if (!els.cartDrawer.classList.contains("is-open")) document.body.classList.remove("is-locked"); }
  function openCheckout() { if (!state.cart.length) { showToast("Agrega al menos un producto antes de continuar"); return; } state.orderId = `${CONFIG.orderPrefix}-${String(Date.now()).slice(-6)}`; renderCheckoutReview(); openModal(els.checkoutModal); }

  function renderCheckoutReview() {
    const { subtotal, count } = cartTotals();
    els.checkoutReview.innerHTML = `<div><span>${count} ${count===1?"producto":"productos"}</span><strong>${money(subtotal)}</strong></div><div><span>${state.service === "delivery" ? "Delivery" : "Retiro en local"}</span><span>${state.service === "delivery" ? "Tarifa por confirmar" : "Sin cargo"}</span></div>`;
  }

  function buildWhatsAppMessage() {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const reference = document.getElementById("customerReference").value.trim();
    const payment = document.getElementById("paymentMethod").value;
    const requestedTime = document.getElementById("requestedTime").value;
    const generalNote = document.getElementById("checkoutNote").value.trim();
    const { subtotal } = cartTotals();
    const lines = [];
    lines.push(`🔥 *NUEVA ORDEN — ${CONFIG.businessName.toUpperCase()}*`);
    lines.push(`*Orden:* #${state.orderId}`); lines.push("");
    lines.push("*TIPO DE PEDIDO*"); lines.push(state.service === "delivery" ? "🚚 DELIVERY" : "🛍 RETIRO EN EL LOCAL"); lines.push("");
    lines.push("*CLIENTE*"); lines.push(`Nombre: ${name}`); lines.push(`Teléfono: ${phone}`);
    if (state.service === "delivery") { lines.push(""); lines.push("*DIRECCIÓN*"); lines.push(address); if (reference) lines.push(`Referencia: ${reference}`); }
    lines.push(""); lines.push("*PEDIDO*");
    state.cart.forEach((item, index) => { lines.push(`${index + 1}. *${item.quantity} × ${item.name}* — ${money(item.unitPrice * item.quantity)}`); item.selections.forEach(selection => lines.push(`   • ${selection}`)); });
    lines.push(""); lines.push("*RESUMEN*"); lines.push(`Subtotal: ${money(subtotal)}`); lines.push(`Delivery: ${state.service === "delivery" ? "Por confirmar según zona" : money(0)}`); lines.push(`*TOTAL REFERENCIAL: ${money(subtotal)}*`); lines.push(""); lines.push(`Método de pago: ${payment}`); lines.push(`Hora solicitada: ${requestedTime}`); if (generalNote) lines.push(`Comentario: ${generalNote}`);
    lines.push(""); lines.push("_Por favor confirmar disponibilidad y tarifa de delivery antes de preparar la orden._");
    return lines.join("\n");
  }
  function submitCheckout(event) { event.preventDefault(); updateServiceUI(); if (!els.checkoutForm.reportValidity()) return; const message = buildWhatsAppMessage(); const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`; window.open(url, "_blank", "noopener,noreferrer"); }
  function showToast(message) { els.toast.textContent = message; els.toast.classList.add("is-visible"); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => els.toast.classList.remove("is-visible"), 2300); }
  function animateCartButton() { const button = document.getElementById("openCart"); button.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 340, easing: "ease-out" }); }
  function updateStoreStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: CONFIG.timezone, weekday: "short", hour: "2-digit", minute:"2-digit", hour12: false }).formatToParts(now);
      const weekday = parts.find(p => p.type === "weekday")?.value;
      const hour = Number(parts.find(p => p.type === "hour")?.value);
      const minute = Number(parts.find(p => p.type === "minute")?.value);
      const dayMap = { Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6 };
      const total = hour*60 + minute; const start = CONFIG.openingHours.startHour*60 + CONFIG.openingHours.startMinute; const end = CONFIG.openingHours.endHour*60 + CONFIG.openingHours.endMinute;
      const open = CONFIG.openingHours.days.includes(dayMap[weekday]) && total >= start && total < end;
      els.statusText.textContent = open ? "Abierto ahora · Cierra a las 10:30 PM" : "Cerrado ahora · Lun–Dom 12:00 PM–10:30 PM";
      document.querySelector(".announcement__dot")?.classList.toggle("is-closed", !open);
    } catch { els.statusText.textContent = "Lun–Dom · 12:00 PM–10:30 PM"; }
  }
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible")); return; }
    if (!observeReveals.observer) observeReveals.observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observeReveals.observer.unobserve(entry.target); } }); }, { threshold: 0.09 });
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => observeReveals.observer.observe(el));
  }
  function bindEvents() {
    els.tabs.addEventListener("click", event => { const button = event.target.closest("[data-category]"); if (!button) return; state.activeCategory = button.dataset.category; renderTabs(); renderMenu(); });
    document.addEventListener("click", event => {
      const productButton = event.target.closest("[data-product-id]"); if (productButton) openProduct(productButton.dataset.productId);
      const serviceButton = event.target.closest("[data-service]"); if (serviceButton) setService(serviceButton.dataset.service);
      const cartAction = event.target.closest("[data-cart-action]"); if (cartAction) changeCartItem(Number(cartAction.dataset.index), cartAction.dataset.cartAction);
      if (event.target.matches("[data-close-modal]")) { const modal = event.target.closest(".modal"); if (modal) closeModal(modal); }
    });
    els.productForm.addEventListener("submit", addCurrentProduct);
    els.productForm.addEventListener("change", updateModalPrice);
    els.checkoutForm.addEventListener("submit", submitCheckout);
    document.getElementById("openCart").addEventListener("click", openCart);
    document.getElementById("heroOpenCart").addEventListener("click", openCart);
    document.getElementById("mobileCartBar").addEventListener("click", openCart);
    document.getElementById("closeCart").addEventListener("click", closeCart);
    document.getElementById("checkoutButton").addEventListener("click", openCheckout);
    els.overlay.addEventListener("click", closeCart);
    document.querySelectorAll(".modal").forEach(modal => { modal.addEventListener("click", event => { if (event.target === modal) closeModal(modal); }); });
    document.addEventListener("keydown", event => { if (event.key !== "Escape") return; closeCart(); document.querySelectorAll(".modal.is-open").forEach(closeModal); });
  }
  function init() {
    renderTabs(); renderMenu(); renderCart(); bindEvents(); updateStoreStatus(); updateServiceUI(); observeReveals(); document.getElementById("year").textContent = new Date().getFullYear();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(() => {}));
  }
  init();
})();
