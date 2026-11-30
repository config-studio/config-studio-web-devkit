/**
 * Web Blueprints Modal for Config Studio Web DevKit
 * Renders a canonical @config-studio/ui modal allowing users to preview and insert starter templates.
 */

import { WEB_BLUEPRINTS } from '../dictionaries/blueprints.js';

let activeModalCtrl = null;

export function openBlueprintsModal() {
  closeBlueprintsModal();

  const modal = window.ConfigStudio.ui.renderModal({
    id: 'web-devkit-blueprints-modal',
    title: 'Библиотека веб-шаблонов (Blueprints)',
    subtitle: 'Готовые адаптивные шаблоны HTML5, Tailwind CSS и PHP для мгновенного старта',
    badgeText: `${WEB_BLUEPRINTS.length} шт`,
    size: 'xl',
    height: 'full',
    allowMaximize: true,
    onClose: () => {
      activeModalCtrl = null;
    }
  });

  const body = modal.bodyEl;
  body.className = 'p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs';

  for (const bp of WEB_BLUEPRINTS) {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-xl border border-base-border bg-base-surface hover:border-accent/50 transition flex flex-col justify-between group';

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-lg">${bp.icon === 'server' ? '🐘' : bp.icon === 'lock' ? '🔐' : bp.icon === 'grid' ? '📊' : bp.icon === 'file-text' ? '📝' : '⚡'}</span>
            <h3 class="text-sm font-bold text-[var(--text-primary)] group-hover:text-accent transition">${bp.name}</h3>
          </div>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
            ${bp.badge}
          </span>
        </div>
        <p class="text-xs text-[var(--text-muted)] leading-relaxed mb-4">${bp.description}</p>
      </div>
      <div class="pt-3 border-t border-base-border/50 flex items-center justify-between gap-2">
        <span class="text-[11px] font-mono text-[var(--text-muted)] truncate">Файл: ${bp.filename}</span>
        <div class="flex items-center gap-2 shrink-0">
          <button data-action="insert" data-id="${bp.id}" class="px-3 py-1.5 rounded-lg bg-base-surface hover:bg-base-surface-hover/80 text-[var(--text-primary)] text-xs font-medium border border-base-border transition cursor-pointer" title="Заменить содержимое в открытом редакторе">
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
          window.ConfigStudio.showNotification?.(`Шаблон «${bp.name}» вставлен в редактор`, 'success');
          closeBlueprintsModal();
        } else {
          window.ConfigStudio.showNotification?.('Редактор не активен. Создайте файл.', 'warning');
        }
      } catch (err) {
        console.error('[WebDevKit] Error inserting blueprint:', err);
      }
    } else if (action === 'create') {
      try {
        if (typeof window.ConfigStudio.createFile === 'function') {
          await window.ConfigStudio.createFile(bp.filename, bp.content);
          window.ConfigStudio.showNotification?.(`Файл ${bp.filename} создан с шаблоном «${bp.name}»!`, 'success');
          closeBlueprintsModal();
        } else {
          const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
          if (editor && typeof editor.setValue === 'function') {
            editor.setValue(bp.content);
            window.ConfigStudio.showNotification?.(`Шаблон «${bp.name}» вставлен в открытый файл.`, 'info');
            closeBlueprintsModal();
          }
        }
      } catch (err) {
        console.error('[WebDevKit] Error creating file for blueprint:', err);
        window.ConfigStudio.showNotification?.(`Ошибка создания файла: ${err.message || err}`, 'error');
      }
    }
  };

  activeModalCtrl = modal;
}

export function closeBlueprintsModal() {
  if (activeModalCtrl) {
    activeModalCtrl.close();
    activeModalCtrl = null;
  }
}
