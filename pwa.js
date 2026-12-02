/**
 * PWA Helper — Padaria Nina & Valter
 * Registra o Service Worker e gerencia a instalação no Android (beforeinstallprompt)
 * e no iOS Safari (modal de instruções "Adicionar à Tela de Início").
 */
(function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* ignore */ });
    });
  }

  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const isIOS = () =>
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  let deferredPrompt = null;

  function updateInstallButtons() {
    const buttons = document.querySelectorAll('.js-install-app');
    if (!buttons.length) return;
    const hide = isStandalone();
    buttons.forEach((btn) => {
      btn.hidden = hide;
    });
  }

  function showInstallGuideModal() {
    let modal = document.getElementById('pwa-install-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pwa-install-modal';
      modal.className = 'modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'pwa-install-title');
      modal.innerHTML = `
        <div class="modal-dialog modal-dialog-sm">
          <div class="modal-header">
            <div>
              <span class="modal-kicker">Acesso Offline</span>
              <h2 id="pwa-install-title" class="modal-title">Instalar Aplicativo</h2>
            </div>
            <button type="button" class="modal-close" id="pwa-install-close" aria-label="Fechar">✕</button>
          </div>
          <div class="modal-body" style="padding: 18px 22px 22px; gap: 12px;">
            <p id="pwa-install-desc" style="margin: 0; font-size: 0.94rem; line-height: 1.5; color: var(--ink);"></p>
            <ol id="pwa-install-steps" style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; color: var(--muted);"></ol>
            <button type="button" class="btn btn-primary" id="pwa-install-ok" style="width: 100%; margin-top: 6px;">Entendi</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const close = () => { modal.hidden = true; };
      modal.querySelector('#pwa-install-close')?.addEventListener('click', close);
      modal.querySelector('#pwa-install-ok')?.addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    }

    const descEl = modal.querySelector('#pwa-install-desc');
    const stepsEl = modal.querySelector('#pwa-install-steps');

    if (isIOS()) {
      descEl.textContent = 'No iPhone ou iPad, instale pelo Safari para usar o Cartão Virtual e o Mini PDV mesmo sem internet:';
      stepsEl.innerHTML = `
        <li>Toque no botão <strong>Compartilhar</strong> (ícone de quadrado com seta para cima) na barra inferior do Safari.</li>
        <li>Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.</li>
        <li>Confirme tocando em <strong>Adicionar</strong> no canto superior direito.</li>
      `;
    } else {
      descEl.textContent = 'Instale o aplicativo no seu celular para abrir o Cartão Virtual e o Mini PDV mesmo sem internet:';
      stepsEl.innerHTML = `
        <li>Abra o menu do navegador (ícone <strong>⋮</strong> no canto superior direito).</li>
        <li>Toque em <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
        <li>Confirme a instalação.</li>
      `;
    }

    modal.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    updateInstallButtons();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    updateInstallButtons();
  });

  document.addEventListener('DOMContentLoaded', () => {
    updateInstallButtons();

    document.querySelectorAll('.js-install-app').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          try {
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
              deferredPrompt = null;
              updateInstallButtons();
            }
          } catch { /* ignore */ }
          return;
        }
        showInstallGuideModal();
      });
    });
  });
})();
