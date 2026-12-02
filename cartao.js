/**
 * Padaria Nina & Valter — Cartão Virtual + Mini PDV
 * 100% estático (GitHub Pages) com persistência em localStorage
 */

const STORAGE_KEYS = {
  config: 'nv_vcard_config_v1',
  draft: 'nv_pdv_draft_v1',
  history: 'nv_pdv_history_v1',
};

const DEFAULT_CONFIG = {
  brandName: 'Padaria Nina & Valter',
  whatsapp: '5511999990000',
  pixKey: 'pix@padarianinaevalter.com.br',
  pixHolder: 'Padaria Nina & Valter',
};

const DEFAULT_CATALOG = [
  { id: 'pao-caseiro', name: 'Pão Caseiro Tradicional', price: 18.0 },
  { id: 'pao-fermentacao', name: 'Pão Rústico Artesanal', price: 26.0 },
  { id: 'rosca-coco', name: 'Rosca Doce Trançada com Coco', price: 28.0 },
  { id: 'croissant-artesanal', name: 'Croissant Amanteigado (4 un)', price: 28.0 },
  { id: 'bolo-brigadeiro', name: 'Bolo Brigadeiro com Morangos', price: 115.0 },
  { id: 'bolo-cenoura', name: 'Bolo de Cenoura Vulcão', price: 48.0 },
  { id: 'brigadeiros-gourmet', name: 'Caixa Brigadeiros Gourmet (12 un)', price: 42.0 },
  { id: 'cesta-cafe', name: 'Cesta Café da Manhã', price: 138.0 },
];

let shopConfig = loadJSON(STORAGE_KEYS.config, DEFAULT_CONFIG);
let saleState = loadJSON(STORAGE_KEYS.draft, {
  clientName: '',
  clientPhone: '',
  items: [], // { id, name, price, qty }
  discountValue: '',
  discountType: 'brl',
});
let salesHistory = loadJSON(STORAGE_KEYS.history, []);
let activeView = 'card';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    return { ...structuredClone(fallback), ...JSON.parse(raw) };
  } catch {
    return structuredClone(fallback);
  }
}

function loadArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
salesHistory = loadArray(STORAGE_KEYS.history);

function saveDraft() {
  try { localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(saleState)); } catch { /* ignore */ }
}

function saveConfig() {
  try { localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(shopConfig)); } catch { /* ignore */ }
}

function saveHistory() {
  try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(salesHistory.slice(0, 40))); } catch { /* ignore */ }
}

function formatBRL(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function normalizePhoneBR(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55') && digits.length >= 12) return digits;
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return digits;
}

function buildWaUrl(phone, text) {
  const clean = normalizePhoneBR(phone);
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

/* ==========================================================================
   CARTÃO VIRTUAL & QR CODE WHATSAPP
   ========================================================================== */
function hydrateCardView() {
  document.querySelectorAll('.js-pix-key').forEach((el) => { el.textContent = shopConfig.pixKey; });
  document.querySelectorAll('.js-pix-holder').forEach((el) => { el.textContent = shopConfig.pixHolder; });

  const waMsg = `Olá ${shopConfig.brandName}! Vim pelo Cartão Virtual e gostaria de fazer uma encomenda.`;
  const waUrl = buildWaUrl(shopConfig.whatsapp, waMsg);
  document.querySelectorAll('.js-wa-direct').forEach((el) => el.setAttribute('href', waUrl));

  const qrCanvas = document.getElementById('wa-qr-canvas');
  if (qrCanvas && window.QRCode) {
    window.QRCode.toCanvas(qrCanvas, waUrl, {
      width: 210,
      margin: 1,
      color: { dark: '#261712', light: '#FFFFFF' },
    }).catch(() => { /* ignore */ });
  }
}

/* ==========================================================================
   MINI PDV — CÁLCULOS E MENSAGENS FORMATADAS
   ========================================================================== */
function computeTotals() {
  const subtotal = saleState.items.reduce((acc, it) => acc + it.price * it.qty, 0);
  const rawDisc = parseFloat(String(saleState.discountValue || '0').replace(',', '.')) || 0;
  let discount = 0;
  if (rawDisc > 0) {
    discount = saleState.discountType === 'pct'
      ? Math.min(subtotal, subtotal * (Math.min(100, rawDisc) / 100))
      : Math.min(subtotal, rawDisc);
  }
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function buildFormattedMessage({ includeClientPhone = false } = {}) {
  const { subtotal, discount, total } = computeTotals();
  const clientName = saleState.clientName.trim() || 'Cliente';
  const clientPhone = saleState.clientPhone.trim();

  const lines = [
    `Olá, *${clientName}*! 🥖✨`,
    `Muito obrigada por escolher a *${shopConfig.brandName}*!`,
    '',
  ];

  if (includeClientPhone) {
    lines.push(`*Cliente:* ${clientName}`);
    if (clientPhone) lines.push(`*WhatsApp:* ${clientPhone}`);
    lines.push('');
  }

  lines.push('*Resumo do pedido:*');
  saleState.items.forEach((it) => {
    const sub = it.price * it.qty;
    lines.push(`• ${it.qty}x ${it.name} — ${formatBRL(sub)}`);
  });

  lines.push('');
  if (discount > 0) {
    lines.push(`*Subtotal:* ${formatBRL(subtotal)}`);
    lines.push(`*Desconto:* - ${formatBRL(discount)}`);
  }
  lines.push(`*Total:* *${formatBRL(total)}*`);
  lines.push('');
  lines.push('*Chave Pix para pagamento:*');
  lines.push(shopConfig.pixKey);

  if (!includeClientPhone) {
    lines.push('');
    lines.push('Assim que fizer o Pix, pode enviar o comprovante por aqui. Obrigada! 💛');
  }

  return lines.join('\n');
}

function changeItemQty(itemObj, delta) {
  const idx = saleState.items.findIndex((x) => x.id === itemObj.id);
  if (idx >= 0) {
    saleState.items[idx].qty += delta;
    if (saleState.items[idx].qty <= 0) saleState.items.splice(idx, 1);
  } else if (delta > 0) {
    saleState.items.push({ ...itemObj, qty: delta });
  }
  saveDraft();
  renderPdv();
}

function renderPdv() {
  const catalogEl = document.getElementById('pdv-catalog');
  if (catalogEl) {
    catalogEl.innerHTML = DEFAULT_CATALOG.map((prod) => {
      const found = saleState.items.find((x) => x.id === prod.id);
      const qty = found ? found.qty : 0;
      return `
        <div class="pdv-item ${qty > 0 ? 'is-selected' : ''}">
          <div class="pdv-item-info">
            <strong>${prod.name}</strong>
            <span>${formatBRL(prod.price)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn js-pdv-dec" data-id="${prod.id}" aria-label="Remover ${prod.name}">−</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn js-pdv-inc" data-id="${prod.id}" aria-label="Adicionar ${prod.name}">+</button>
          </div>
        </div>
      `;
    }).join('');

    catalogEl.querySelectorAll('.js-pdv-dec').forEach((b) => {
      b.addEventListener('click', () => {
        const prod = DEFAULT_CATALOG.find((p) => p.id === b.dataset.id);
        if (prod) changeItemQty(prod, -1);
      });
    });
    catalogEl.querySelectorAll('.js-pdv-inc').forEach((b) => {
      b.addEventListener('click', () => {
        const prod = DEFAULT_CATALOG.find((p) => p.id === b.dataset.id);
        if (prod) changeItemQty(prod, 1);
      });
    });
  }

  const listEl = document.getElementById('pdv-selected-list');
  if (listEl) {
    if (saleState.items.length === 0) {
      listEl.innerHTML = `<div class="info-callout">Nenhum produto adicionado ainda. Selecione acima ou adicione um item avulso.</div>`;
    } else {
      listEl.innerHTML = saleState.items.map((it) => `
        <div class="pdv-selected-row">
          <span><strong>${it.qty}x</strong> ${it.name}</span>
          <span>
            <strong>${formatBRL(it.price * it.qty)}</strong>
            <button type="button" class="remove-item-btn js-pdv-rm" data-id="${it.id}" aria-label="Remover">✕</button>
          </span>
        </div>
      `).join('');

      listEl.querySelectorAll('.js-pdv-rm').forEach((b) => {
        b.addEventListener('click', () => {
          saleState.items = saleState.items.filter((x) => x.id !== b.dataset.id);
          saveDraft();
          renderPdv();
        });
      });
    }
  }

  const { subtotal, discount, total } = computeTotals();
  document.getElementById('pdv-subtotal').textContent = formatBRL(subtotal);
  document.getElementById('pdv-total').textContent = formatBRL(total);
  const discLine = document.getElementById('pdv-discount-line');
  if (discLine) {
    discLine.hidden = discount <= 0;
    document.getElementById('pdv-discount-display').textContent = `- ${formatBRL(discount)}`;
  }

  const histCount = document.getElementById('history-count');
  if (histCount) histCount.textContent = String(salesHistory.length);

  const canCloseDay = salesHistory.length > 1;
  const dailyBtn = document.getElementById('btn-daily-closing');
  if (dailyBtn) dailyBtn.hidden = !canCloseDay;
  const histDailyBtn = document.getElementById('btn-history-daily-closing');
  if (histDailyBtn) histDailyBtn.hidden = !canCloseDay;
}

function buildDailyClosingMessage() {
  const todayStr = new Date().toLocaleDateString('pt-BR');
  const ordered = [...salesHistory].reverse();
  const totalSubtotal = ordered.reduce((acc, s) => acc + Number(s.subtotal || s.total || 0), 0);
  const totalDiscount = ordered.reduce((acc, s) => acc + Number(s.discount || 0), 0);
  const grandTotal = ordered.reduce((acc, s) => acc + Number(s.total || 0), 0);

  const lines = [
    `*Fechamento do Dia — ${shopConfig.brandName}* 📊🥖`,
    `*Data:* ${todayStr}`,
    `*Quantidade de vendas:* ${ordered.length}`,
    '',
    '*Vendas registradas:*',
  ];

  ordered.forEach((sale, idx) => {
    const itemsSummary = (sale.items || []).map((it) => `${it.qty}x ${it.name}`).join(', ');
    lines.push(`${idx + 1}. *${sale.clientName}* (${sale.date}) — *${formatBRL(sale.total)}*`);
    if (itemsSummary) lines.push(`   _${itemsSummary}_`);
  });

  lines.push('');
  if (totalDiscount > 0) {
    lines.push(`*Subtotal geral:* ${formatBRL(totalSubtotal)}`);
    lines.push(`*Total de descontos:* - ${formatBRL(totalDiscount)}`);
  }
  lines.push(`*Total geral do dia:* *${formatBRL(grandTotal)}*`);

  return lines.join('\n');
}

function sendDailyClosing() {
  if (salesHistory.length <= 1) {
    showToast('Registre mais de uma venda para enviar o fechamento do dia.');
    return;
  }
  const msg = buildDailyClosingMessage();
  window.open(buildWaUrl(shopConfig.whatsapp, msg), '_blank', 'noopener,noreferrer');
  showToast('Abrindo WhatsApp com o fechamento do dia...');
}

function recordSaleInHistory() {
  const { subtotal, discount, total } = computeTotals();
  salesHistory.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
    clientName: saleState.clientName.trim() || 'Cliente',
    clientPhone: saleState.clientPhone.trim(),
    items: structuredClone(saleState.items),
    subtotal,
    discount,
    total,
    msgClient: buildFormattedMessage({ includeClientPhone: false }),
    msgSelf: buildFormattedMessage({ includeClientPhone: true }),
  });
  saveHistory();
  renderPdv();
}

function renderHistoryModal() {
  const list = document.getElementById('history-list');
  if (!list) return;
  if (!salesHistory.length) {
    list.innerHTML = `<div class="info-callout">Nenhuma venda registrada neste celular ainda.</div>`;
    return;
  }
  list.innerHTML = salesHistory.map((h) => `
    <div class="history-item">
      <div class="history-item-top">
        <strong>${h.clientName}</strong>
        <strong>${formatBRL(h.total)}</strong>
      </div>
      <div class="history-item-meta">${h.date}${h.clientPhone ? ` · ${h.clientPhone}` : ''} · ${h.items.length} item(ns)</div>
      <div class="history-item-actions">
        ${h.clientPhone ? `<a href="${buildWaUrl(h.clientPhone, h.msgClient)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-xs">Reenviar Cliente</a>` : ''}
        <a href="${buildWaUrl(shopConfig.whatsapp, h.msgSelf)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">Reenviar p/ Mim</a>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   NAVEGAÇÃO CARTÃO <-> PDV (COM PIN)
   ========================================================================== */
function setView(view) {
  activeView = view;
  const cardEl = document.getElementById('view-card');
  const pdvEl = document.getElementById('view-pdv');
  const triggerLabel = document.getElementById('pdv-trigger-label');
  if (cardEl) cardEl.hidden = view !== 'card';
  if (pdvEl) pdvEl.hidden = view !== 'pdv';
  if (triggerLabel) triggerLabel.textContent = view === 'pdv' ? 'Ver Cartão' : 'PDV';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

function initApp() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  hydrateCardView();

  // Restaurar campos do rascunho
  const nameIn = document.getElementById('pdv-client-name');
  const phoneIn = document.getElementById('pdv-client-phone');
  const discValIn = document.getElementById('pdv-discount-value');
  const discTypeIn = document.getElementById('pdv-discount-type');
  if (nameIn) nameIn.value = saleState.clientName || '';
  if (phoneIn) phoneIn.value = saleState.clientPhone || '';
  if (discValIn) discValIn.value = saleState.discountValue || '';
  if (discTypeIn) discTypeIn.value = saleState.discountType || 'brl';
  renderPdv();

  // Listeners de rascunho
  nameIn?.addEventListener('input', () => { saleState.clientName = nameIn.value; saveDraft(); });
  phoneIn?.addEventListener('input', () => { saleState.clientPhone = phoneIn.value; saveDraft(); });
  discValIn?.addEventListener('input', () => { saleState.discountValue = discValIn.value; saveDraft(); renderPdv(); });
  discTypeIn?.addEventListener('change', () => { saleState.discountType = discTypeIn.value; saveDraft(); renderPdv(); });

  // Copiar chave Pix
  document.querySelectorAll('.js-copy-pix').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(shopConfig.pixKey); } catch { /* ignore */ }
      showToast('Chave Pix copiada!');
    });
  });

  // Compartilhar Cartão
  document.getElementById('btn-share-card')?.addEventListener('click', async () => {
    const shareUrl = window.location.href.split('#')[0];
    if (navigator.share) {
      try {
        await navigator.share({ title: shopConfig.brandName, text: 'Cartão Virtual — Padaria Nina & Valter', url: shareUrl });
        return;
      } catch { /* cancelado */ }
    }
    try { await navigator.clipboard.writeText(shareUrl); } catch { /* ignore */ }
    showToast('Link do Cartão Virtual copiado!');
  });

  // Alternar Cartão / PDV direto (sem PIN)
  document.getElementById('btn-toggle-pdv')?.addEventListener('click', () => {
    setView(activeView === 'pdv' ? 'card' : 'pdv');
  });

  // Adicionar item avulso
  document.getElementById('btn-add-custom')?.addEventListener('click', () => {
    const cName = document.getElementById('pdv-custom-name');
    const cPrice = document.getElementById('pdv-custom-price');
    const name = cName.value.trim();
    const price = parseFloat(String(cPrice.value || '').replace(',', '.'));
    if (!name || !(price > 0)) {
      showToast('Informe o nome e o valor do item avulso.');
      return;
    }
    changeItemQty({ id: `custom-${Date.now()}`, name, price }, 1);
    cName.value = '';
    cPrice.value = '';
  });

  // Limpar venda
  document.getElementById('btn-clear-sale')?.addEventListener('click', () => {
    saleState = { clientName: '', clientPhone: '', items: [], discountValue: '', discountType: 'brl' };
    if (nameIn) nameIn.value = '';
    if (phoneIn) phoneIn.value = '';
    if (discValIn) discValIn.value = '';
    if (discTypeIn) discTypeIn.value = 'brl';
    saveDraft();
    renderPdv();
    showToast('Venda limpa.');
  });

  const validateBeforeSend = (requireClientPhone) => {
    const err = document.getElementById('pdv-error');
    const fail = (m) => { err.textContent = m; err.hidden = false; return false; };
    if (!saleState.clientName.trim()) return fail('Informe o nome do cliente.');
    if (!saleState.items.length) return fail('Adicione pelo menos 1 produto.');
    if (requireClientPhone && !normalizePhoneBR(saleState.clientPhone)) {
      return fail('Informe o WhatsApp do cliente com DDD para enviar direto para ele.');
    }
    err.hidden = true;
    return true;
  };

  // Enviar para o Cliente
  document.getElementById('btn-send-client')?.addEventListener('click', () => {
    if (!validateBeforeSend(true)) return;
    const msg = buildFormattedMessage({ includeClientPhone: false });
    recordSaleInHistory();
    window.open(buildWaUrl(saleState.clientPhone, msg), '_blank', 'noopener,noreferrer');
    showToast('Abrindo WhatsApp do cliente...');
  });

  // Enviar para Mim (Cópia da Padaria)
  document.getElementById('btn-send-self')?.addEventListener('click', () => {
    if (!validateBeforeSend(false)) return;
    const msg = buildFormattedMessage({ includeClientPhone: true });
    recordSaleInHistory();
    window.open(buildWaUrl(shopConfig.whatsapp, msg), '_blank', 'noopener,noreferrer');
    showToast('Abrindo seu WhatsApp com a cópia da venda...');
  });

  // Copiar mensagem do cliente
  document.getElementById('btn-copy-msg-client')?.addEventListener('click', async () => {
    if (!validateBeforeSend(false)) return;
    const msg = buildFormattedMessage({ includeClientPhone: false });
    try { await navigator.clipboard.writeText(msg); } catch { /* ignore */ }
    showToast('Mensagem copiada!');
  });

  // Configurações
  document.getElementById('btn-pdv-settings')?.addEventListener('click', () => {
    document.getElementById('cfg-whatsapp').value = shopConfig.whatsapp;
    document.getElementById('cfg-pix-key').value = shopConfig.pixKey;
    document.getElementById('cfg-pix-holder').value = shopConfig.pixHolder;
    openModal('settings-modal');
  });

  document.getElementById('settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    shopConfig.whatsapp = normalizePhoneBR(document.getElementById('cfg-whatsapp').value) || DEFAULT_CONFIG.whatsapp;
    shopConfig.pixKey = document.getElementById('cfg-pix-key').value.trim() || DEFAULT_CONFIG.pixKey;
    shopConfig.pixHolder = document.getElementById('cfg-pix-holder').value.trim() || DEFAULT_CONFIG.pixHolder;
    saveConfig();
    hydrateCardView();
    closeModal('settings-modal');
    showToast('Configurações salvas neste celular!');
  });

  // Zerar Local Storage completo do PDV
  document.getElementById('btn-reset-storage')?.addEventListener('click', () => {
    if (!window.confirm('Deseja zerar todas as configurações, rascunho e histórico salvos neste navegador?')) return;
    Object.values(STORAGE_KEYS).forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* ignore */ }
    });
    shopConfig = structuredClone(DEFAULT_CONFIG);
    saleState = { clientName: '', clientPhone: '', items: [], discountValue: '', discountType: 'brl' };
    salesHistory = [];
    if (nameIn) nameIn.value = '';
    if (phoneIn) phoneIn.value = '';
    if (discValIn) discValIn.value = '';
    if (discTypeIn) discTypeIn.value = 'brl';
    hydrateCardView();
    renderPdv();
    closeModal('settings-modal');
    showToast('Dados do PDV zerados com sucesso!');
  });

  // Histórico e Fechamento do Dia
  document.getElementById('btn-daily-closing')?.addEventListener('click', sendDailyClosing);
  document.getElementById('btn-history-daily-closing')?.addEventListener('click', sendDailyClosing);

  document.getElementById('btn-pdv-history')?.addEventListener('click', () => {
    renderHistoryModal();
    openModal('history-modal');
  });

  document.getElementById('btn-clear-history')?.addEventListener('click', () => {
    salesHistory = [];
    saveHistory();
    renderHistoryModal();
    renderPdv();
    showToast('Histórico limpo.');
  });

  // Fechar modais
  document.querySelectorAll('[data-close-modal]').forEach((b) => {
    b.addEventListener('click', () => closeModal(b.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.hidden = true; });
  });
  // Se veio por cartao.html#pdv, abre o PDV direto
  if (window.location.hash === '#pdv') {
    setView('pdv');
  }
}

document.addEventListener('DOMContentLoaded', initApp);
