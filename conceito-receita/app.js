/* ==========================================================================
   Padaria Nina & Valter — "Da Farinha ao Pão" 3-Layer Depth Engine
   Layer 1: Scroll-scrubbed WebP frame sequence (clip-01 -> clip-05)
   Layer 2: Giant kinetic editorial typography behind pop-outs
   Layer 3: Transparent 3D foreground pop-outs crossing OVER typography
   Layer 4: Sunlit floating flour dust particles
   ========================================================================== */

const SHOP_CONFIG = {
  brandName: 'Padaria Nina & Valter',
  whatsapp: '5511999990000',
  pixKey: 'pix@padarianinaevalter.com.br',
  pixHolder: 'Padaria Nina & Valter',
  pickupAddress: 'Rua das Flores, 128 — Centro (combinar horário pelo WhatsApp)',
  hours: 'Terça a Sábado: 08h às 19h · Domingo: 08h às 13h',
};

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
    badge: 'Estrela da casa',
    badgeStyle: 'gold',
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
    description: 'Massa macia amanteigada, calda suave e cobertura generosa.',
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
    description: 'Seleção especial com pães fresquinhos, fatia de bolo caseiro e brigadeiros gourmet.',
    image: './assets/menu/cesta-cafe.jpg',
  },
];

let orderCart = [];
let lenisInstance = null;

function formatBRL(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buildWhatsAppUrl(msg) {
  return `https://wa.me/${SHOP_CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
}

let toastTimer = null;
function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/* ==========================================================================
   1. 3-LAYER DEPTH SANDWICH + VIDEO FRAME SCRUBBING ENGINE
   ========================================================================== */
function drawCover(ctx, img, w, h, scale = 1) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = w / h;
  let drawW, drawH;
  if (canvasRatio > imgRatio) {
    drawW = w * scale;
    drawH = (w / imgRatio) * scale;
  } else {
    drawH = h * scale;
    drawW = h * imgRatio * scale;
  }
  ctx.drawImage(img, (w - drawW) / 2, (h - drawH) / 2, drawW, drawH);
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function initRecipeStage() {
  const stage = document.getElementById('recipe-stage');
  const canvas = document.getElementById('recipe-canvas');
  const flourCanvas = document.getElementById('flour-particles');
  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d');
  const fCtx = flourCanvas ? flourCanvas.getContext('2d') : null;

  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const giantWords = Array.from(document.querySelectorAll('.giant-word'));
  const railSteps = Array.from(document.querySelectorAll('.rail-step'));
  const scrollCue = document.getElementById('scroll-cue');
  const navbar = document.getElementById('navbar');
  const floatingWa = document.getElementById('floating-wa');

  const popFarinha = document.getElementById('pop-farinha');
  const popOvoLeite = document.getElementById('pop-ovo-leite');
  const popPao = document.getElementById('pop-pao');

  // Load media-manifest.json
  let manifest = { mode: 'frames', desktop: [], mobile: [], poster: './assets/poster.webp' };
  try {
    const res = await fetch('./assets/media-manifest.json');
    if (res.ok) manifest = await res.json();
  } catch { /* fallback */ }

  const isMobile = window.innerWidth <= 768;
  const frameUrls = (isMobile ? manifest.mobile : manifest.desktop) || [];
  const totalFrames = frameUrls.length;
  const frames = new Array(totalFrames).fill(null);

  let canvasW = 1;
  let canvasH = 1;
  let fW = 1;
  let fH = 1;
  let targetProgress = 0;
  let currentProgress = 0;
  let activeChapter = 0;
  let lastPaintedIdx = -1;

  // Sunlit flour dust particles (Layer 4 - floats in front of text & video!)
  const particles = Array.from({ length: 48 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.0 + Math.random() * 2.6,
    vx: (Math.random() - 0.5) * 0.00045,
    vy: 0.0002 + Math.random() * 0.00065,
    alpha: 0.14 + Math.random() * 0.35,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvasW = Math.max(1, Math.floor(rect.width * dpr));
    canvasH = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = canvasW;
    canvas.height = canvasH;
    lastPaintedIdx = -1;

    if (flourCanvas) {
      fW = Math.max(1, Math.floor(rect.width * dpr));
      fH = Math.max(1, Math.floor(rect.height * dpr));
      flourCanvas.width = fW;
      flourCanvas.height = fH;
    }
  }
  resize();
  window.addEventListener('resize', resize);

  // Instant first frame paint
  if (totalFrames > 0) {
    frames[0] = await loadImage(frameUrls[0]);
    if (frames[0]) {
      drawCover(ctx, frames[0], canvasW, canvasH, 1.01);
      lastPaintedIdx = 0;
    }
    // Progressive batch preload: first 24 frames immediately, then batches of 12
    const preloadRange = async (start, end) => {
      const jobs = [];
      for (let i = start; i < Math.min(end, totalFrames); i++) {
        if (!frames[i]) {
          jobs.push(loadImage(frameUrls[i]).then((img) => { frames[i] = img; }));
        }
      }
      await Promise.all(jobs);
    };
    preloadRange(1, 28).then(async () => {
      for (let i = 28; i < totalFrames; i += 14) {
        await preloadRange(i, i + 14);
      }
    });
  }

  function findNearestLoaded(idx) {
    if (frames[idx]) return frames[idx];
    for (let d = 1; d < 20; d++) {
      if (idx - d >= 0 && frames[idx - d]) return frames[idx - d];
      if (idx + d < totalFrames && frames[idx + d]) return frames[idx + d];
    }
    return frames[0];
  }

  // Update 3D Foreground Pop-Outs crossing OVER Giant Typography
  function updatePopOuts(p) {
    // 1. Flour Sack Pop-Out (crosses OVER "FARINHA" during 0.13 -> 0.37)
    if (popFarinha) {
      const enter = smoothstep(0.13, 0.21, p);
      const exit = 1 - smoothstep(0.31, 0.38, p);
      const vis = enter * exit;
      const local = clamp01((p - 0.13) / 0.25);
      const tx = (1 - local) * 18 - local * 10; // glides right -> left over text
      const ty = (local - 0.4) * 18;
      const scale = 0.78 + local * 0.42; // grows toward viewer!
      const rot = 10 - local * 22;
      popFarinha.style.opacity = vis.toFixed(3);
      popFarinha.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    }

    // 2. Cracked Egg + Milk Splash Pop-Out (crosses OVER "OVOS / LEITE" during 0.39 -> 0.69)
    if (popOvoLeite) {
      const enter = smoothstep(0.39, 0.47, p);
      const exit = 1 - smoothstep(0.62, 0.70, p);
      const vis = enter * exit;
      const local = clamp01((p - 0.39) / 0.31);
      const tx = -50 + (local - 0.5) * 18;
      const ty = -50 + (0.5 - local) * 18;
      const scale = 0.74 + local * 0.44;
      const rot = -8 + local * 14;
      popOvoLeite.style.opacity = vis.toFixed(3);
      popOvoLeite.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    }

    // 3. Hero Golden Sourdough Loaf Pop-Out (breaks out OVER "DO FORNO" during 0.82 -> 1.00)
    if (popPao) {
      const enter = smoothstep(0.82, 0.91, p);
      const local = clamp01((p - 0.82) / 0.18);
      const tx = (1 - local) * 14;
      const ty = -50 + (1 - local) * 16;
      const scale = 0.68 + local * 0.48; // jumps right out of the screen!
      const rot = 10 - local * 14;
      popPao.style.opacity = enter.toFixed(3);
      popPao.style.transform = `translate3d(${tx}vw, ${ty}%, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    }
  }

  function renderFlourParticles(p) {
    if (!fCtx) return;
    fCtx.clearRect(0, 0, fW, fH);
    // Boost flour dust visibility during flour pour & kneading chapters
    const flourBoost = (p > 0.12 && p < 0.42) || (p > 0.68 && p < 0.90) ? 1.55 : 0.75;
    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy * flourBoost;
      if (pt.y > 1.02) { pt.y = -0.02; pt.x = Math.random(); }
      if (pt.x < -0.02) pt.x = 1.02;
      if (pt.x > 1.02) pt.x = -0.02;
      fCtx.beginPath();
      fCtx.arc(pt.x * fW, pt.y * fH, pt.r, 0, Math.PI * 2);
      fCtx.fillStyle = `rgba(255, 248, 236, ${Math.min(0.65, pt.alpha * flourBoost).toFixed(3)})`;
      fCtx.fill();
    }
  }

  function syncScroll() {
    const rect = stage.getBoundingClientRect();
    const scrollable = stage.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      targetProgress = clamp01(-rect.top / scrollable);
    }
    if (navbar) navbar.classList.toggle('is-light', rect.bottom <= 90);
    if (floatingWa) floatingWa.classList.toggle('is-visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', syncScroll, { passive: true });
  syncScroll();

  if (window.Lenis) {
    lenisInstance = new window.Lenis({ duration: 1.15, smoothWheel: true });
  }

  function updateChapter(p) {
    let next = 0;
    if (p >= 0.86) next = 5;
    else if (p >= 0.70) next = 4;
    else if (p >= 0.54) next = 3;
    else if (p >= 0.36) next = 2;
    else if (p >= 0.16) next = 1;
    else next = 0;

    if (next !== activeChapter) {
      activeChapter = next;
      chapters.forEach((el, i) => el.classList.toggle('is-active', i === activeChapter));
      giantWords.forEach((el, i) => el.classList.toggle('is-active', i === activeChapter));
      railSteps.forEach((el, i) => el.classList.toggle('is-active', i === activeChapter));
    }

    // Subtle horizontal drift on active giant word (behind the 3D pop-outs!)
    const activeWord = giantWords[activeChapter];
    if (activeWord) {
      const drift = (p * 100 - activeChapter * 18) * -0.45;
      activeWord.style.transform = `translate3d(${drift.toFixed(2)}px, 0, 0) scale(1)`;
    }

    if (scrollCue) scrollCue.classList.toggle('is-hidden', p > 0.03);
  }

  function tick(now) {
    if (lenisInstance) lenisInstance.raf(now);
    syncScroll();

    const diff = targetProgress - currentProgress;
    currentProgress = Math.abs(diff) < 0.0004 ? targetProgress : currentProgress + diff * 0.15;

    if (stage.getBoundingClientRect().bottom > -120) {
      if (totalFrames > 0) {
        const frameIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(currentProgress * (totalFrames - 1))));
        if (frameIdx !== lastPaintedIdx) {
          const img = findNearestLoaded(frameIdx);
          if (img) {
            ctx.clearRect(0, 0, canvasW, canvasH);
            drawCover(ctx, img, canvasW, canvasH, 1.015);
            lastPaintedIdx = frameIdx;
          }
        }
      }
      updateChapter(currentProgress);
      updatePopOuts(currentProgress);
      renderFlourParticles(currentProgress);
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Clickable 6-step recipe rail
  const chapterTargets = [0.0, 0.24, 0.45, 0.61, 0.77, 0.96];
  railSteps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-target-chapter') || 0);
      const scrollable = stage.offsetHeight - window.innerHeight;
      const targetY = stage.offsetTop + scrollable * (chapterTargets[idx] || 0);
      if (lenisInstance) lenisInstance.scrollTo(targetY, { duration: 1.1 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  // Smooth anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenisInstance) lenisInstance.scrollTo(target, { offset: -76, duration: 1.0 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ==========================================================================
   2. MENU, PIX & GUIDED ORDER MODAL
   ========================================================================== */
function hydrateShopConfig() {
  document.querySelectorAll('.js-pix-key').forEach((el) => { el.textContent = SHOP_CONFIG.pixKey; });
  document.querySelectorAll('.js-pix-holder').forEach((el) => { el.textContent = SHOP_CONFIG.pixHolder; });
  document.querySelectorAll('.js-shop-address').forEach((el) => { el.textContent = SHOP_CONFIG.pickupAddress; });
  document.querySelectorAll('.js-shop-hours').forEach((el) => { el.textContent = SHOP_CONFIG.hours; });

  const directMsg = `Olá ${SHOP_CONFIG.brandName}! Vim pelo site e gostaria de fazer uma encomenda.`;
  document.querySelectorAll('.js-wa-direct').forEach((el) => el.setAttribute('href', buildWhatsAppUrl(directMsg)));

  const receiptMsg = `Olá ${SHOP_CONFIG.brandName}! Segue o comprovante do meu pagamento via Pix.`;
  document.querySelectorAll('.js-wa-receipt').forEach((el) => el.setAttribute('href', buildWhatsAppUrl(receiptMsg)));
}

function initPixCopy() {
  document.querySelectorAll('.js-copy-pix').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(SHOP_CONFIG.pixKey);
      } catch { /* fallback */ }
      const orig = btn.textContent;
      btn.textContent = 'Chave copiada!';
      showToast('Chave Pix copiada! Após o pagamento, envie o comprovante no WhatsApp.');
      setTimeout(() => { btn.textContent = orig; }, 2200);
    });
  });
}

function getMenuItem(id) { return MENU_ITEMS.find((i) => i.id === id); }

function updateBagBadge() {
  const badge = document.getElementById('nav-bag-badge');
  if (!badge) return;
  const qty = orderCart.reduce((acc, e) => acc + e.qty, 0);
  badge.textContent = String(qty);
  badge.hidden = qty === 0;
}

function addToOrderCart(id, delta = 1) {
  if (!id || !getMenuItem(id)) return;
  const found = orderCart.find((e) => e.id === id);
  if (found) found.qty = Math.max(1, found.qty + delta);
  else orderCart.push({ id, qty: Math.max(1, delta) });
  updateBagBadge();
  renderOrderItems();
}

function renderOrderItems() {
  const list = document.getElementById('order-items-list');
  const totalEl = document.getElementById('order-total-value');
  if (!list || !totalEl) return;

  if (orderCart.length === 0) {
    list.innerHTML = `<div class="info-callout">Nenhum item selecionado ainda. Escolha um produto abaixo ou descreva nas observações.</div>`;
    totalEl.textContent = formatBRL(0);
    return;
  }

  let total = 0;
  list.innerHTML = orderCart.map((entry) => {
    const item = getMenuItem(entry.id);
    if (!item) return '';
    const sub = item.price * entry.qty;
    total += sub;
    return `
      <div class="order-item-row">
        <div class="order-item-info">
          <strong>${item.name}</strong>
          <span>${formatBRL(item.price)} cada · Subtotal: ${formatBRL(sub)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn js-qty-dec" data-id="${item.id}">−</button>
          <span class="qty-value">${entry.qty}</span>
          <button type="button" class="qty-btn js-qty-inc" data-id="${item.id}">+</button>
          <button type="button" class="remove-item-btn js-qty-remove" data-id="${item.id}">✕</button>
        </div>
      </div>
    `;
  }).join('');
  totalEl.textContent = formatBRL(total);

  list.querySelectorAll('.js-qty-dec').forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute('data-id');
    const found = orderCart.find((e) => e.id === id);
    if (!found) return;
    found.qty -= 1;
    if (found.qty <= 0) orderCart = orderCart.filter((e) => e.id !== id);
    updateBagBadge(); renderOrderItems();
  }));
  list.querySelectorAll('.js-qty-inc').forEach((b) => b.addEventListener('click', () => {
    addToOrderCart(b.getAttribute('data-id'), 1);
  }));
  list.querySelectorAll('.js-qty-remove').forEach((b) => b.addEventListener('click', () => {
    orderCart = orderCart.filter((e) => e.id !== b.getAttribute('data-id'));
    updateBagBadge(); renderOrderItems();
  }));
}

function openOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  renderOrderItems();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (lenisInstance) lenisInstance.stop();
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lenisInstance) lenisInstance.start();
}

function renderMenu(category = 'todos') {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;
  const filtered = category === 'todos' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === category);
  grid.innerHTML = filtered.map((item) => {
    const waQ = buildWhatsAppUrl(`Olá ${SHOP_CONFIG.brandName}! Gostaria de saber mais sobre: ${item.name}.`);
    return `
      <article class="menu-card reveal">
        <div class="menu-card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" width="600" height="450" />
          ${item.badge ? `<span class="menu-badge ${item.badgeStyle === 'gold' ? 'is-gold' : ''}">${item.badge}</span>` : ''}
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">${formatBRL(item.price)}</span>
          </div>
          <span class="menu-card-unit">${item.unit}</span>
          <p class="menu-card-desc">${item.description}</p>
          <div class="menu-card-actions">
            <button type="button" class="btn btn-primary js-order-item" data-item-id="${item.id}">Encomendar</button>
            <a href="${waQ}" class="btn btn-wa-icon" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ${item.name}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2Z"/></svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.js-order-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToOrderCart(btn.getAttribute('data-item-id'), 1);
      openOrderModal();
    });
  });
  observeReveals(grid);
}

function initOrderModal() {
  const modal = document.getElementById('order-modal');
  const addSelect = document.getElementById('add-item-select');
  MENU_ITEMS.forEach((item) => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = `${item.name} — ${formatBRL(item.price)}`;
    addSelect?.appendChild(opt);
  });

  document.getElementById('add-item-btn')?.addEventListener('click', () => {
    if (!addSelect?.value) return;
    addToOrderCart(addSelect.value, 1);
    addSelect.value = '';
  });

  document.getElementById('nav-order-btn')?.addEventListener('click', openOrderModal);
  document.querySelectorAll('[data-open-order]').forEach((b) => b.addEventListener('click', openOrderModal));
  document.querySelectorAll('.feature-pop-section .js-order-item').forEach((b) => {
    b.addEventListener('click', () => { addToOrderCart(b.getAttribute('data-item-id'), 1); openOrderModal(); });
  });
  document.getElementById('order-modal-close')?.addEventListener('click', closeOrderModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeOrderModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeOrderModal(); });

  const pickupBox = document.getElementById('pickup-info-box');
  const addrFields = document.getElementById('delivery-address-fields');
  document.querySelectorAll('input[name="deliveryMode"]').forEach((r) => {
    r.addEventListener('change', () => {
      const isDel = r.value === 'entrega' && r.checked;
      if (pickupBox) pickupBox.hidden = isDel;
      if (addrFields) addrFields.hidden = !isDel;
    });
  });

  const pixBox = document.getElementById('modal-pix-box');
  const cashBox = document.getElementById('modal-cash-box');
  document.querySelectorAll('input[name="paymentMethod"]').forEach((r) => {
    r.addEventListener('change', () => {
      if (!r.checked) return;
      if (pixBox) pixBox.hidden = r.value !== 'Pix';
      if (cashBox) cashBox.hidden = r.value !== 'Dinheiro';
    });
  });

  const errorBox = document.getElementById('order-error');
  document.getElementById('order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fail = (msg) => { if (errorBox) { errorBox.textContent = msg; errorBox.hidden = false; } };
    const name = document.getElementById('customer-name')?.value.trim() || '';
    const dt = document.getElementById('order-datetime')?.value.trim() || '';
    const notes = document.getElementById('order-notes')?.value.trim() || '';
    const mode = document.querySelector('input[name="deliveryMode"]:checked')?.value || 'retirada';
    const pay = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Pix';
    const change = document.getElementById('cash-change')?.value.trim() || '';

    if (orderCart.length === 0 && !notes) return fail('Selecione pelo menos 1 item ou descreva nas observações.');
    if (!name) return fail('Por favor, informe o seu nome.');

    let addr = '';
    if (mode === 'entrega') {
      const st = document.getElementById('addr-street')?.value.trim() || '';
      const num = document.getElementById('addr-number')?.value.trim() || '';
      const nb = document.getElementById('addr-neighborhood')?.value.trim() || '';
      const cp = document.getElementById('addr-complement')?.value.trim() || '';
      if (!st || !num || !nb) return fail('Para entrega, informe Rua, Número e Bairro.');
      addr = `${st}, nº ${num} — ${nb}${cp ? ` (${cp})` : ''}`;
    }
    if (errorBox) errorBox.hidden = true;

    const lines = [`Olá, *${SHOP_CONFIG.brandName}*! Gostaria de fazer uma encomenda:`, '', `*Cliente:* ${name}`];
    if (dt) lines.push(`*Data/Horário:* ${dt}`);
    lines.push('', '*Itens:*');
    let total = 0;
    orderCart.forEach((entry) => {
      const it = getMenuItem(entry.id);
      if (!it) return;
      const sub = it.price * entry.qty;
      total += sub;
      lines.push(`• ${entry.qty}x ${it.name} (${formatBRL(sub)})`);
    });
    if (orderCart.length) lines.push(`*Total estimado:* ${formatBRL(total)}`);
    if (notes) lines.push('', `*Observações:* ${notes}`);
    lines.push('', `*Recebimento:* ${mode === 'entrega' ? 'Entrega' : 'Retirada no local'}`);
    if (addr) lines.push(`*Endereço:* ${addr}`);
    lines.push(`*Pagamento:* ${pay}`);
    if (pay === 'Dinheiro' && change) lines.push(`*Troco:* ${change}`);
    if (pay === 'Pix') lines.push('_Envio o comprovante do Pix por aqui assim que confirmar!_');

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    showToast('Abrindo WhatsApp com sua encomenda pronta!');
  });
}

let revealObs = null;
function observeReveals(root = document) {
  const els = root.querySelectorAll('.section-header, .menu-card, .feature-pop-card, .pix-card, .faq-item, .final-cta-card');
  if (!revealObs && 'IntersectionObserver' in window) {
    revealObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
  }
  els.forEach((el, i) => {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    if (revealObs) revealObs.observe(el);
    else el.classList.add('is-visible');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateShopConfig();
  initPixCopy();
  renderMenu('todos');
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderMenu(btn.getAttribute('data-category') || 'todos');
    });
  });
  initOrderModal();
  initRecipeStage();
  observeReveals();
});
