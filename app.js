/* ==========================================================================
   Padaria Nina & Valter — Main Application Script
   Hybrid <canvas> 4-Act Scroll Engine + Menu + Guided Order Modal + Pix + WA
   ========================================================================== */

/**
 * 1. CONFIGURAÇÃO DA PADARIA (Edite aqui os dados reais da Nina & Valter)
 */
const SHOP_CONFIG = {
  brandName: 'Padaria Nina & Valter',
  whatsapp: '5511999990000', // Substitua pelo número oficial com DDI 55 + DDD (somente números)
  pixKey: 'pix@padarianinaevalter.com.br', // Substitua pela chave Pix oficial (CPF/CNPJ/Email/Telefone/Aleatória)
  pixHolder: 'Padaria Nina & Valter',
  pickupAddress: 'Rua das Flores, 128 — Centro (combinar horário pelo WhatsApp)',
  hours: 'Terça a Sábado: 08h às 19h · Domingo: 08h às 13h',
};

/**
 * 2. CARDÁPIO (Edite nomes, descrições, preços ou adicione novos itens facilmente)
 */
const MENU_ITEMS = [
  {
    id: 'pao-caseiro',
    name: 'Pão Caseiro Tradicional',
    category: 'paes',
    price: 18.0,
    unit: 'Unidade · aprox. 600g',
    badge: 'Fornada do dia',
    badgeStyle: 'gold',
    description: 'Massa fofinha, casquinha dourada e perfume de pão quentinho recém-saído do forno.',
    image: './assets/menu/pao-caseiro.jpg',
  },
  {
    id: 'pao-fermentacao',
    name: 'Pão Rústico Artesanal',
    category: 'paes',
    price: 26.0,
    unit: 'Unidade · aprox. 700g',
    badge: 'Artesanal',
    badgeStyle: 'dark',
    description: 'Fermentação lenta, crosta crocante e miolo aerado. Perfeito com manteiga ou café passado.',
    image: './assets/menu/pao-fermentacao.jpg',
  },
  {
    id: 'rosca-coco',
    name: 'Rosca Doce Trançada com Coco',
    category: 'paes',
    price: 28.0,
    unit: 'Unidade · serve 8 fatias',
    badge: 'Mais pedido',
    badgeStyle: 'gold',
    description: 'Massa macia amanteigada, calda suave de leite condensado e cobertura generosa de coco ralado.',
    image: './assets/menu/rosca-coco.jpg',
  },
  {
    id: 'croissant-artesanal',
    name: 'Croissant Amanteigado Artesanal',
    category: 'paes',
    price: 28.0,
    unit: 'Caixa com 4 unidades',
    badge: 'Receita da casa',
    badgeStyle: 'dark',
    description: 'Massa folhada dourada, crocante por fora e leve por dentro, feita com manteiga de verdade.',
    image: './assets/menu/pao-de-queijo.jpg',
  },
  {
    id: 'bolo-brigadeiro',
    name: 'Bolo Brigadeiro com Morangos',
    category: 'bolos',
    price: 115.0,
    unit: 'Bolo festivo · aprox. 1,5 kg',
    badge: 'Campeão de encomendas',
    badgeStyle: 'gold',
    description: 'Massa fofinha de cacau, recheio cremoso de brigadeiro gourmet, calda brilhante e morangos frescos.',
    image: './assets/menu/bolo-brigadeiro.jpg',
  },
  {
    id: 'bolo-cenoura',
    name: 'Bolo de Cenoura Vulcão',
    category: 'bolos',
    price: 48.0,
    unit: 'Unidade · serve 10 fatias',
    badge: 'Fornada do dia',
    badgeStyle: 'dark',
    description: 'Bolo caseiro bem macio com calda abundante e brilhante de chocolate meio amargo.',
    image: './assets/menu/bolo-cenoura.jpg',
  },
  {
    id: 'brigadeiros-gourmet',
    name: 'Caixa de Brigadeiros Gourmet',
    category: 'doces',
    price: 42.0,
    unit: 'Caixa com 12 unidades sortidas',
    badge: 'Presenteável',
    badgeStyle: 'gold',
    description: 'Sabores tradicionais, chocolate belga, beijinho de coco e morango. Feitos à mão no dia.',
    image: './assets/menu/brigadeiros-gourmet.jpg',
  },
  {
    id: 'cesta-cafe',
    name: 'Cesta Café da Manhã Nina & Valter',
    category: 'kits',
    price: 138.0,
    unit: 'Kit completo · serve 2 pessoas',
    badge: 'Sob encomenda',
    badgeStyle: 'dark',
    description: 'Seleção especial com pães fresquinhos, pão de queijo, fatia de bolo caseiro e brigadeiros gourmet.',
    image: './assets/menu/cesta-cafe.jpg',
  },
];

const FALLBACK_MANIFEST = {
  mode: 'scenes',
  scenes: [
    './assets/scenes/scene-01.jpg',
    './assets/scenes/scene-02.jpg',
    './assets/scenes/scene-03.jpg',
    './assets/scenes/scene-04.jpg',
  ],
};

/* ==========================================================================
   HELPERS
   ========================================================================== */
function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buildWhatsAppUrl(message) {
  const cleanPhone = SHOP_CONFIG.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

/* ==========================================================================
   POPULATE GLOBAL SHOP CONFIG IN DOM
   ========================================================================== */
function hydrateShopConfig() {
  document.querySelectorAll('.js-pix-key').forEach((el) => {
    el.textContent = SHOP_CONFIG.pixKey;
  });
  document.querySelectorAll('.js-pix-holder').forEach((el) => {
    el.textContent = SHOP_CONFIG.pixHolder;
  });
  document.querySelectorAll('.js-shop-address').forEach((el) => {
    el.textContent = SHOP_CONFIG.pickupAddress;
  });
  document.querySelectorAll('.js-shop-hours').forEach((el) => {
    el.textContent = SHOP_CONFIG.hours;
  });

  const directMsg = `Olá ${SHOP_CONFIG.brandName}! Vim pelo site e gostaria de fazer uma encomenda / tirar uma dúvida.`;
  document.querySelectorAll('.js-wa-direct').forEach((el) => {
    el.setAttribute('href', buildWhatsAppUrl(directMsg));
  });

  const receiptMsg = `Olá ${SHOP_CONFIG.brandName}! Segue o comprovante do meu pagamento via Pix.`;
  document.querySelectorAll('.js-wa-receipt').forEach((el) => {
    el.setAttribute('href', buildWhatsAppUrl(receiptMsg));
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   PIX COPY HANDLER
   ========================================================================== */
function initPixCopy() {
  document.querySelectorAll('.js-copy-pix').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(SHOP_CONFIG.pixKey);
        } else {
          const temp = document.createElement('textarea');
          temp.value = SHOP_CONFIG.pixKey;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        const original = btn.textContent;
        btn.textContent = 'Chave copiada!';
        showToast('Chave Pix copiada! Após o pagamento, envie o comprovante no WhatsApp.');
        setTimeout(() => {
          btn.textContent = original;
        }, 2200);
      } catch {
        showToast(`Copie a chave Pix: ${SHOP_CONFIG.pixKey}`);
      }
    });
  });
}

/* ==========================================================================
   CARDÁPIO + FILTROS + CARRINHO DE ENCOMENDA
   ========================================================================== */
let orderCart = []; // [{ id, qty }]
let lenisInstance = null;

function getMenuItem(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}

function updateBagBadge() {
  const badge = document.getElementById('nav-bag-badge');
  if (!badge) return;
  const totalQty = orderCart.reduce((acc, item) => acc + item.qty, 0);
  if (totalQty > 0) {
    badge.textContent = String(totalQty);
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

function renderMenu(category = 'todos') {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  const filtered =
    category === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  grid.innerHTML = filtered
    .map((item) => {
      const waQuestion = buildWhatsAppUrl(
        `Olá ${SHOP_CONFIG.brandName}! Gostaria de saber mais sobre: ${item.name} (${formatBRL(item.price)}).`
      );
      const badgeClass = item.badgeStyle === 'gold' ? 'menu-badge is-gold' : 'menu-badge';
      return `
        <article class="menu-card" data-category="${item.category}">
          <div class="menu-card-media">
            <img src="${item.image}" alt="${item.name} — ${SHOP_CONFIG.brandName}" loading="lazy" width="600" height="450" />
            ${item.badge ? `<span class="${badgeClass}">${item.badge}</span>` : ''}
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${item.name}</h3>
              <span class="menu-card-price">${formatBRL(item.price)}</span>
            </div>
            <span class="menu-card-unit">${item.unit}</span>
            <p class="menu-card-desc">${item.description}</p>
            <div class="menu-card-actions">
              <button type="button" class="btn btn-primary js-order-item" data-item-id="${item.id}">
                Encomendar
              </button>
              <a href="${waQuestion}" class="btn btn-wa-icon" target="_blank" rel="noopener noreferrer" aria-label="Tirar dúvida sobre ${item.name} no WhatsApp" title="Dúvida no WhatsApp">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.23 14.98 3.79 13.47 3.79 11.91C3.79 7.37 7.49 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15Z"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.js-order-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-item-id');
      addToOrderCart(id, 1);
      openOrderModal();
    });
  });

  if (typeof observeReveals === 'function') {
    observeReveals(grid);
  }
}

function initMenuFilters() {
  const buttons = document.querySelectorAll('.filter-pill');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderMenu(btn.getAttribute('data-category') || 'todos');
    });
  });
}

function addToOrderCart(id, delta = 1) {
  if (!id || !getMenuItem(id)) return;
  const existing = orderCart.find((entry) => entry.id === id);
  if (existing) {
    existing.qty = Math.max(1, existing.qty + delta);
  } else {
    orderCart.push({ id, qty: Math.max(1, delta) });
  }
  updateBagBadge();
  renderOrderItems();
}

function updateItemQty(id, delta) {
  const existing = orderCart.find((entry) => entry.id === id);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) {
    orderCart = orderCart.filter((entry) => entry.id !== id);
  }
  updateBagBadge();
  renderOrderItems();
}

function removeItemFromCart(id) {
  orderCart = orderCart.filter((entry) => entry.id !== id);
  updateBagBadge();
  renderOrderItems();
}

function renderOrderItems() {
  const container = document.getElementById('order-items-list');
  const totalEl = document.getElementById('order-total-value');
  if (!container || !totalEl) return;

  if (orderCart.length === 0) {
    container.innerHTML = `
      <div class="info-callout">
        Nenhum item selecionado ainda. Escolha um produto abaixo ou descreva seu pedido personalizado nas observações.
      </div>
    `;
    totalEl.textContent = formatBRL(0);
    return;
  }

  let total = 0;
  container.innerHTML = orderCart
    .map((entry) => {
      const item = getMenuItem(entry.id);
      if (!item) return '';
      const subtotal = item.price * entry.qty;
      total += subtotal;
      return `
        <div class="order-item-row">
          <div class="order-item-info">
            <strong>${item.name}</strong>
            <span>${formatBRL(item.price)} cada · Subtotal: ${formatBRL(subtotal)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn js-qty-dec" data-id="${item.id}" aria-label="Diminuir quantidade de ${item.name}">−</button>
            <span class="qty-value">${entry.qty}</span>
            <button type="button" class="qty-btn js-qty-inc" data-id="${item.id}" aria-label="Aumentar quantidade de ${item.name}">+</button>
            <button type="button" class="remove-item-btn js-qty-remove" data-id="${item.id}" aria-label="Remover ${item.name}">✕</button>
          </div>
        </div>
      `;
    })
    .join('');

  totalEl.textContent = formatBRL(total);

  container.querySelectorAll('.js-qty-dec').forEach((btn) => {
    btn.addEventListener('click', () => updateItemQty(btn.getAttribute('data-id'), -1));
  });
  container.querySelectorAll('.js-qty-inc').forEach((btn) => {
    btn.addEventListener('click', () => updateItemQty(btn.getAttribute('data-id'), 1));
  });
  container.querySelectorAll('.js-qty-remove').forEach((btn) => {
    btn.addEventListener('click', () => removeItemFromCart(btn.getAttribute('data-id')));
  });
}

/* ==========================================================================
   GUIDED ORDER MODAL LOGIC
   ========================================================================== */
function openOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  renderOrderItems();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (lenisInstance) lenisInstance.stop();
  const errorBox = document.getElementById('order-error');
  if (errorBox) errorBox.hidden = true;
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lenisInstance) lenisInstance.start();
}

function initOrderModal() {
  const modal = document.getElementById('order-modal');
  const closeBtn = document.getElementById('order-modal-close');
  const navOrderBtn = document.getElementById('nav-order-btn');
  const addSelect = document.getElementById('add-item-select');
  const addBtn = document.getElementById('add-item-btn');
  const form = document.getElementById('order-form');
  const errorBox = document.getElementById('order-error');

  // Populate dropdown
  if (addSelect) {
    MENU_ITEMS.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${item.name} — ${formatBRL(item.price)}`;
      addSelect.appendChild(opt);
    });
  }

  if (addBtn && addSelect) {
    addBtn.addEventListener('click', () => {
      if (!addSelect.value) return;
      addToOrderCart(addSelect.value, 1);
      addSelect.value = '';
    });
  }

  // Open triggers
  if (navOrderBtn) navOrderBtn.addEventListener('click', openOrderModal);
  document.querySelectorAll('[data-open-order]').forEach((el) => {
    el.addEventListener('click', openOrderModal);
  });

  // Close triggers
  if (closeBtn) closeBtn.addEventListener('click', closeOrderModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeOrderModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeOrderModal();
  });

  // Delivery mode toggle
  const pickupBox = document.getElementById('pickup-info-box');
  const addressFields = document.getElementById('delivery-address-fields');
  document.querySelectorAll('input[name="deliveryMode"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const isDelivery = radio.value === 'entrega' && radio.checked;
      if (pickupBox) pickupBox.hidden = isDelivery;
      if (addressFields) addressFields.hidden = !isDelivery;
    });
  });

  // Payment method toggle
  const pixBox = document.getElementById('modal-pix-box');
  const cashBox = document.getElementById('modal-cash-box');
  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      if (pixBox) pixBox.hidden = radio.value !== 'Pix';
      if (cashBox) cashBox.hidden = radio.value !== 'Dinheiro';
    });
  });

  // Form submit -> WhatsApp message
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const showError = (msg) => {
        if (!errorBox) return;
        errorBox.textContent = msg;
        errorBox.hidden = false;
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };

      const name = document.getElementById('customer-name')?.value.trim() || '';
      const datetime = document.getElementById('order-datetime')?.value.trim() || '';
      const notes = document.getElementById('order-notes')?.value.trim() || '';
      const deliveryMode =
        document.querySelector('input[name="deliveryMode"]:checked')?.value || 'retirada';
      const paymentMethod =
        document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Pix';
      const cashChange = document.getElementById('cash-change')?.value.trim() || '';

      if (orderCart.length === 0 && !notes) {
        return showError('Selecione pelo menos 1 item do cardápio ou descreva sua encomenda nas observações.');
      }

      if (!name) {
        return showError('Por favor, informe o seu nome para identificarmos a encomenda.');
      }

      let addressSummary = '';
      if (deliveryMode === 'entrega') {
        const street = document.getElementById('addr-street')?.value.trim() || '';
        const number = document.getElementById('addr-number')?.value.trim() || '';
        const neighborhood = document.getElementById('addr-neighborhood')?.value.trim() || '';
        const complement = document.getElementById('addr-complement')?.value.trim() || '';

        if (!street || !number || !neighborhood) {
          return showError('Para entrega, informe Rua/Avenida, Número e Bairro.');
        }
        addressSummary = `${street}, nº ${number} — ${neighborhood}${complement ? ` (${complement})` : ''}`;
      }

      if (errorBox) errorBox.hidden = true;

      // Build structured WhatsApp order message
      const lines = [
        `Olá, *${SHOP_CONFIG.brandName}*! Gostaria de fazer uma encomenda:`,
        '',
        `*Cliente:* ${name}`,
      ];

      if (datetime) {
        lines.push(`*Data/Horário desejado:* ${datetime}`);
      }

      lines.push('', '*Itens da Encomenda:*');
      let total = 0;
      if (orderCart.length > 0) {
        orderCart.forEach((entry) => {
          const item = getMenuItem(entry.id);
          if (!item) return;
          const sub = item.price * entry.qty;
          total += sub;
          lines.push(`• ${entry.qty}x ${item.name} (${formatBRL(sub)})`);
        });
        lines.push(`*Total estimado:* ${formatBRL(total)}`);
      } else {
        lines.push('• Pedido personalizado (ver observações abaixo)');
      }

      if (notes) {
        lines.push('', `*Observações:* ${notes}`);
      }

      lines.push(
        '',
        `*Recebimento:* ${deliveryMode === 'entrega' ? 'Entrega' : 'Retirada no local'}`
      );
      if (deliveryMode === 'entrega') {
        lines.push(`*Endereço:* ${addressSummary}`);
      }

      lines.push(`*Forma de pagamento:* ${paymentMethod}`);
      if (paymentMethod === 'Dinheiro' && cashChange) {
        lines.push(`*Troco:* ${cashChange}`);
      }
      if (paymentMethod === 'Pix') {
        lines.push('_Assim que confirmar o pedido, envio o comprovante do Pix por aqui._');
      }

      const waUrl = buildWhatsAppUrl(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Abrindo WhatsApp com sua encomenda pronta!');
    });
  }
}

/* ==========================================================================
   HYBRID <CANVAS> 4-ACT CINEMATIC SCROLL ENGINE
   ========================================================================== */
function drawCover(ctx, img, width, height, scale = 1, panX = 0, panY = 0, alpha = 1) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;

  let drawW, drawH;
  if (canvasRatio > imgRatio) {
    drawW = width * scale;
    drawH = (width / imgRatio) * scale;
  } else {
    drawH = height * scale;
    drawW = height * imgRatio * scale;
  }

  const dx = (width - drawW) / 2 + panX * width;
  const dy = (height - drawH) / 2 + panY * height;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function initCinemaEngine() {
  const canvas = document.getElementById('cinema-canvas');
  const stage = document.getElementById('cinema-stage');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  const acts = Array.from(document.querySelectorAll('.act'));
  const railSteps = Array.from(document.querySelectorAll('.rail-step'));
  const scrollCue = document.getElementById('scroll-cue');
  const navbar = document.getElementById('navbar');
  const floatingWa = document.getElementById('floating-wa');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Load manifest (with safe fallback)
  let manifest = FALLBACK_MANIFEST;
  try {
    const res = await fetch('./assets/media-manifest.json');
    if (res.ok) {
      manifest = await res.json();
    }
  } catch {
    manifest = FALLBACK_MANIFEST;
  }

  let canvasW = 0;
  let canvasH = 0;
  let targetProgress = 0;
  let currentProgress = 0;
  let activeActIndex = 0;
  let sceneImages = [];
  let frameImages = [];
  let startTime = performance.now();

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvasW = Math.max(1, Math.floor(rect.width * dpr));
    canvasH = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = canvasW;
    canvas.height = canvasH;
    renderStage(currentProgress, performance.now());
  }

  function renderStage(progress, now = performance.now()) {
    currentProgress = Math.max(0, Math.min(1, progress));
    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.fillStyle = '#1C110D';
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Subtle continuous ambient Ken Burns drift so the hero always feels alive
    const elapsed = (now - startTime) * 0.001;
    const ambientScale = 0.025 + Math.sin(elapsed * 0.45) * 0.02;
    const ambientPanX = Math.sin(elapsed * 0.32) * 0.012;
    const ambientPanY = Math.cos(elapsed * 0.28) * 0.008;

    if (manifest.mode === 'frames' && frameImages.length > 0) {
      const idx = Math.min(
        frameImages.length - 1,
        Math.max(0, Math.round(currentProgress * (frameImages.length - 1)))
      );
      const img = frameImages[idx] || frameImages[0];
      drawCover(ctx, img, canvasW, canvasH, 1.02 + ambientScale * 0.3, ambientPanX * 0.4, 0, 1);
    } else if (sceneImages.length > 0) {
      const count = sceneImages.length;
      if (count === 1) {
        drawCover(
          ctx,
          sceneImages[0],
          canvasW,
          canvasH,
          1.02 + currentProgress * 0.08 + ambientScale,
          ambientPanX,
          ambientPanY,
          1
        );
      } else {
        const segments = count - 1;
        const scaled = currentProgress * segments;
        const segIdx = Math.min(segments - 1, Math.floor(scaled));
        const localT = scaled - segIdx;

        const currImg = sceneImages[segIdx];
        const nextImg = sceneImages[segIdx + 1];

        const panDir = segIdx % 2 === 0 ? -1 : 1;
        const scaleA = 1.02 + localT * 0.1 + ambientScale;
        const panXA = panDir * localT * 0.024 + ambientPanX;

        drawCover(ctx, currImg, canvasW, canvasH, scaleA, panXA, -localT * 0.014 + ambientPanY, 1);

        // Smooth crossfade during final 38% of each segment
        const fadeStart = 0.62;
        if (localT > fadeStart && nextImg) {
          const fadeT = (localT - fadeStart) / (1 - fadeStart);
          const smoothFade = fadeT * fadeT * (3 - 2 * fadeT);
          const scaleB = 1.08 - smoothFade * 0.06 + ambientScale * 0.5;
          drawCover(
            ctx,
            nextImg,
            canvasW,
            canvasH,
            scaleB,
            -panDir * (1 - smoothFade) * 0.016 + ambientPanX,
            ambientPanY,
            smoothFade
          );
        }
      }
    }

    // Act text sync
    let nextAct = 0;
    if (currentProgress >= 0.78) nextAct = 3;
    else if (currentProgress >= 0.52) nextAct = 2;
    else if (currentProgress >= 0.24) nextAct = 1;
    else nextAct = 0;

    if (nextAct !== activeActIndex) {
      activeActIndex = nextAct;
      acts.forEach((el, i) => el.classList.toggle('is-active', i === activeActIndex));
      railSteps.forEach((el, i) => el.classList.toggle('is-active', i === activeActIndex));
    }

    if (scrollCue) {
      scrollCue.classList.toggle('is-hidden', currentProgress > 0.04);
    }
  }

  // Preload media
  if (manifest.mode === 'frames') {
    const isMobile = window.innerWidth <= 768;
    const list = (isMobile ? manifest.mobile : manifest.desktop) || [];
    frameImages = new Array(list.length).fill(null);
    if (list.length > 0) {
      frameImages[0] = await loadImage(list[0]);
      resizeCanvas();
      list.slice(1).forEach((src, idx) => {
        loadImage(src).then((img) => {
          frameImages[idx + 1] = img;
        });
      });
    }
  } else {
    const list = manifest.scenes || FALLBACK_MANIFEST.scenes;
    const firstImg = await loadImage(list[0]);
    sceneImages = [firstImg];
    resizeCanvas();
    const rest = await Promise.all(list.slice(1).map(loadImage));
    sceneImages = [firstImg, ...rest].filter(Boolean);
    renderStage(currentProgress);
  }

  window.addEventListener('resize', resizeCanvas);

  // Sync scroll progress directly and reliably
  function syncTargetProgress() {
    const rect = stage.getBoundingClientRect();
    const scrollable = stage.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    }
    const stageBottom = rect.bottom;
    if (navbar) {
      navbar.classList.toggle('is-light', stageBottom <= 90);
    }
    if (floatingWa) {
      floatingWa.classList.toggle('is-visible', window.scrollY > 360);
    }
  }

  window.addEventListener('scroll', syncTargetProgress, { passive: true });
  syncTargetProgress();

  // Initialize Lenis smooth scrolling
  if (window.Lenis && !prefersReduced) {
    lenisInstance = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    if (window.gsap && window.ScrollTrigger) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
    }
  }

  // Unified 60fps animation loop: smooth lerped scroll + ambient Ken Burns motion
  function tick(now) {
    if (lenisInstance) {
      lenisInstance.raf(now);
    }
    syncTargetProgress();
    const diff = targetProgress - currentProgress;
    const nextProgress = Math.abs(diff) < 0.0005 ? targetProgress : currentProgress + diff * 0.14;
    // Only redraw canvas when stage is near/in viewport
    if (stage.getBoundingClientRect().bottom > -100) {
      renderStage(nextProgress, now);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Rail step click navigation
  const actTargets = [0.02, 0.36, 0.64, 0.94];
  railSteps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-target-act') || 0);
      const scrollable = stage.offsetHeight - window.innerHeight;
      const targetY = stage.offsetTop + scrollable * (actTargets[idx] || 0);
      if (lenisInstance) {
        lenisInstance.scrollTo(targetY, { duration: 1.1 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -76, duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   SCROLL-TRIGGERED REVEAL ANIMATIONS (BELOW THE FOLD)
   ========================================================================== */
let revealObserver = null;

function observeReveals(root = document) {
  const selectors = [
    '.section-header',
    '.menu-card',
    '.custom-order-strip',
    '.metric-card',
    '.how-card',
    '.steps-list li',
    '.pix-card',
    '.review-card',
    '.faq-item',
    '.final-cta-card',
  ];

  const elements = Array.from(root.querySelectorAll(selectors.join(', ')));
  if (!elements.length) return;

  if (!revealObserver && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
  }

  elements.forEach((el, idx) => {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('reveal');
    const stagger = (idx % 4) * 75;
    el.style.transitionDelay = `${stagger}ms`;
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add('is-visible');
    }
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateShopConfig();
  initPixCopy();
  renderMenu('todos');
  initMenuFilters();
  initOrderModal();
  initCinemaEngine();
  observeReveals();
});
