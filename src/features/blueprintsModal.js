/**
 * Web Blueprints Modal for Config Studio Web DevKit
 * Renders a canonical @config-studio/ui modal allowing users to preview and insert starter templates.
 */

import { escapeHtml, getCS } from '@config-studio/plugin-sdk';
import { WEB_BLUEPRINTS } from '../dictionaries/blueprints.js';

let activeModalCtrl = null;
const uiControllers = [];

function cleanupUiControllers() {
  while (uiControllers.length > 0) {
    uiControllers.pop()?.destroy?.();
  }
}

export function openBlueprintsModal() {
  closeBlueprintsModal();
  const cs = getCS();
  if (!cs?.ui) return;

  const modal = cs.ui.renderModal({
    id: 'web-devkit-blueprints-modal',
    title: 'Библиотека веб-шаблонов (Blueprints)',
    subtitle: 'Готовые адаптивные шаблоны HTML5, Tailwind CSS и PHP для мгновенного старта',
    badgeText: `${WEB_BLUEPRINTS.length} шт`,
    size: 'xl',
    height: 'full',
    allowMaximize: true,
    onClose: () => {
      cleanupUiControllers();
      activeModalCtrl = null;
    }
  });

  const body = modal.bodyEl;
  body.className = 'p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs';

  WEB_BLUEPRINTS.forEach((bp, idx) => {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-xl border border-base-border bg-base-surface hover:border-accent/50 transition flex flex-col justify-between group';

    const iconGlyph = bp.icon === 'server' ? '🐘' : bp.icon === 'lock' ? '🔐' : bp.icon === 'grid' ? '📊' : bp.icon === 'file-text' ? '📝' : '⚡';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-lg">${iconGlyph}</span>
            <h3 class="text-sm font-bold text-[var(--text-primary)] group-hover:text-accent transition">${escapeHtml(bp.name)}</h3>
          </div>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
            ${escapeHtml(bp.badge)}
          </span>
        </div>
        <p class="text-xs text-[var(--text-muted)] leading-relaxed mb-4">${escapeHtml(bp.description)}</p>
      </div>
      <div class="pt-3 border-t border-base-border/50 flex items-center justify-between gap-2">
        <span class="text-[11px] font-mono text-[var(--text-muted)] truncate">Файл: ${escapeHtml(bp.filename)}</span>
        <div class="flex items-center gap-2 shrink-0">
          <div id="bp-insert-host-${idx}"></div>
          <div id="bp-create-host-${idx}"></div>
        </div>
      </div>
    `;

    body.appendChild(card);

    const insertHost = card.querySelector(`#bp-insert-host-${idx}`);
    if (insertHost) {
      uiControllers.push(
        cs.ui.renderButton(insertHost, {
          label: 'Вставить',
          title: 'Заменить содержимое в открытом редакторе',
          variant: 'secondary',
          size: 'xs',
          onClick: () => {
            try {
              const editor = cs.getEditor ? cs.getEditor() : null;
              if (editor && typeof editor.setValue === 'function') {
                editor.setValue(bp.content);
                cs.showNotification?.(`Шаблон «${bp.name}» вставлен в редактор`, 'success');
                closeBlueprintsModal();
              } else {
                cs.showNotification?.('Редактор не активен. Создайте файл.', 'warning');
              }
            } catch (err) {
              console.error('[WebDevKit] Error inserting blueprint:', err);
            }
          }
        })
      );
    }

    const createHost = card.querySelector(`#bp-create-host-${idx}`);
    if (createHost) {
      uiControllers.push(
        cs.ui.renderButton(createHost, {
          label: `Создать ${bp.filename}`,
          title: `Создать отдельный файл ${bp.filename}`,
          variant: 'primary',
          size: 'xs',
          onClick: async () => {
            try {
              if (typeof cs.createFile === 'function') {
                await cs.createFile(bp.filename, bp.content);
                cs.showNotification?.(`Файл ${bp.filename} создан с шаблоном «${bp.name}»!`, 'success');
                closeBlueprintsModal();
              } else {
                const editor = cs.getEditor ? cs.getEditor() : null;
                if (editor && typeof editor.setValue === 'function') {
                  editor.setValue(bp.content);
                  cs.showNotification?.(`Шаблон «${bp.name}» вставлен в открытый файл.`, 'info');
                  closeBlueprintsModal();
                }
              }
            } catch (err) {
              console.error('[WebDevKit] Error creating file for blueprint:', err);
              cs.showNotification?.(`Ошибка создания файла: ${err.message || err}`, 'error');
            }
          }
        })
      );
    }
  });

  activeModalCtrl = modal;
}

export function closeBlueprintsModal() {
  cleanupUiControllers();
  if (activeModalCtrl) {
    activeModalCtrl.close();
    activeModalCtrl = null;
  }
}
