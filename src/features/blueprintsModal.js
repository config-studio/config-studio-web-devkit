/**
 * Web Blueprints Modal for Config Studio Web DevKit
 * Renders a modal interface allowing users to preview and insert starter templates.
 */

import { WEB_BLUEPRINTS } from '../dictionaries/blueprints.js';

let activeModalEl = null;

export function openBlueprintsModal() {
  closeBlueprintsModal();

  const overlay = document.createElement('div');
  overlay.id = 'web-devkit-blueprints-modal';
  overlay.className = 'fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in';

  const modal = document.createElement('div');
  modal.className = 'web-devkit-card max-w-4xl w-full max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-base-border';

  // Modal Header
  const header = document.createElement('div');
  header.className = 'px-6 py-4 border-b border-base-border flex items-center justify-between bg-base-surface/80 shrink-0';
  header.innerHTML = `
    <div class="flex items-center space-x-3">
      <span class="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center text-lg shrink-0">
        📐
      </span>
      <div>
        <h2 class="text-base font-bold text-base-primary leading-tight">Библиотека веб-шаблонов (Blueprints)</h2>
        <p class="text-xs text-base-muted">Готовые адаптивные шаблоны HTML5, Tailwind CSS и PHP для мгновенного старта</p>
      </div>
    </div>
    <button id="web-devkit-modal-close" class="p-1.5 rounded-lg text-base-muted hover:text-base-primary hover:bg-base-surface-hover transition cursor-pointer" title="Закрыть (Esc)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
  `;
  modal.appendChild(header);

  // Modal Body (List of Templates)
  const body = document.createElement('div');
  body.className = 'p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 bg-base-surface';

  for (const bp of WEB_BLUEPRINTS) {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-xl border border-base-border bg-base-default/60 hover:border-accent/50 hover:bg-base-surface-hover/80 transition flex flex-col justify-between group';

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-lg">${bp.icon === 'server' ? '🐘' : bp.icon === 'lock' ? '🔐' : bp.icon === 'grid' ? '📊' : bp.icon === 'file-text' ? '📝' : '⚡'}</span>
            <h3 class="text-sm font-bold text-base-primary group-hover:text-accent transition">${bp.name}</h3>
          </div>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
            ${bp.badge}
          </span>
        </div>
        <p class="text-xs text-base-muted leading-relaxed mb-4">${bp.description}</p>
      </div>
      <div class="pt-3 border-t border-base-border/60 flex items-center justify-between gap-2">
        <span class="text-[11px] font-mono text-base-muted truncate">Файл: ${bp.filename}</span>
        <div class="flex items-center gap-2 shrink-0">
          <button data-action="insert" data-id="${bp.id}" class="px-3 py-1.5 rounded-lg bg-base-surface hover:bg-base-surface-hover text-base-primary text-xs font-medium border border-base-border transition cursor-pointer" title="Заменить содержимое в открытом редакторе">
            Вставить
          </button>
          <button data-action="create" data-id="${bp.id}" class="px-3 py-1.5 rounded-lg bg-accent text-slate-950 hover:bg-accent/90 text-xs font-bold transition shadow-sm cursor-pointer" title="Создать отдельный файл ${bp.filename}">
            Создать ${bp.filename}
          </button>
        </div>
      </div>
    `;

    body.appendChild(card);
  }

  modal.appendChild(body);
  overlay.appendChild(modal);

  // Close handlers
  const closeBtn = header.querySelector('#web-devkit-modal-close');
  if (closeBtn) closeBtn.onclick = closeBlueprintsModal;

  overlay.onclick = (e) => {
    if (e.target === overlay) closeBlueprintsModal();
  };

  const keydownListener = (e) => {
    if (e.key === 'Escape') closeBlueprintsModal();
  };
  window.addEventListener('keydown', keydownListener);
  overlay._keydownListener = keydownListener;

  // Actions delegate (insert & create)
  body.onclick = async (e) => {
    const target = e.target.closest('button[data-action]');
    if (!target) return;

    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');
    const bp = WEB_BLUEPRINTS.find(b => b.id === id);
    if (!bp) return;

    if (action === 'insert') {
      try {
        const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
        if (editor && typeof editor.setValue === 'function') {
          editor.setValue(bp.content);
          if (window.ConfigStudio.showNotification) {
            window.ConfigStudio.showNotification(`Шаблон «${bp.name}» вставлен в редактор`, 'success');
          }
          closeBlueprintsModal();
        } else {
          if (window.ConfigStudio.showNotification) {
            window.ConfigStudio.showNotification('Редактор не активен. Создайте файл.', 'warning');
          }
        }
      } catch (err) {
        console.error('[WebDevKit] Error inserting blueprint:', err);
      }
    } else if (action === 'create') {
      try {
        if (typeof window.ConfigStudio.createFile === 'function') {
          await window.ConfigStudio.createFile(bp.filename, bp.content);
          if (window.ConfigStudio.showNotification) {
            window.ConfigStudio.showNotification(`Файл ${bp.filename} создан с шаблоном «${bp.name}»!`, 'success');
          }
          closeBlueprintsModal();
        } else {
          // Fallback: insert to active editor
          const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
          if (editor && typeof editor.setValue === 'function') {
            editor.setValue(bp.content);
            if (window.ConfigStudio.showNotification) {
              window.ConfigStudio.showNotification(`Шаблон «${bp.name}» вставлен в открытый файл.`, 'info');
            }
            closeBlueprintsModal();
          }
        }
      } catch (err) {
        console.error('[WebDevKit] Error creating file for blueprint:', err);
        if (window.ConfigStudio.showNotification) {
          window.ConfigStudio.showNotification(`Ошибка создания файла: ${err.message || err}`, 'error');
        }
      }
    }
  };

  document.body.appendChild(overlay);
  activeModalEl = overlay;
}

export function closeBlueprintsModal() {
  if (activeModalEl) {
    if (activeModalEl._keydownListener) {
      window.removeEventListener('keydown', activeModalEl._keydownListener);
    }
    activeModalEl.remove();
    activeModalEl = null;
  }
}
