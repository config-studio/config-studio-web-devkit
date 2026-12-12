/**
 * Web Blueprints Modal for Config Studio Web DevKit
 * Renders a canonical @config-studio/ui modal allowing users to preview and insert starter templates.
 */

import { escapeHtml, getCS } from '@config-studio/plugin-sdk';
import { getEffectiveBlueprints, getSettings } from './settings.js';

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

  const blueprints = getEffectiveBlueprints(getSettings());

  const modal = cs.ui.renderModal({
    id: 'web-devkit-blueprints-modal',
    title: 'Библиотека веб-шаблонов (Blueprints)',
    subtitle: 'Готовые адаптивные шаблоны HTML5, Tailwind CSS, PHP и ваши пользовательские заготовки',
    badgeText: `${blueprints.length} шт`,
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

  if (blueprints.length === 0) {
    body.className = 'p-8 flex flex-col items-center justify-center text-center text-xs text-[var(--text-muted)]';
    body.innerHTML = '<p class="text-sm font-semibold text-[var(--text-primary)] mb-1">Нет доступных шаблонов</p><p>Все встроенные шаблоны скрыты, а пользовательские ещё не добавлены. Управлять библиотекой можно в Настройках плагина → Web DevKit.</p>';
    activeModalCtrl = modal;
    return;
  }

  blueprints.forEach((bp, idx) => {
    const card = document.createElement('div');
    card.className = 'p-5 rounded-xl border border-base-border bg-base-surface hover:border-accent/50 transition flex flex-col justify-between group';

    const iconGlyph = bp.icon === 'server' ? '🐘' : bp.icon === 'lock' ? '🔐' : bp.icon === 'grid' ? '📊' : bp.icon === 'file-text' ? '📝' : bp.icon === 'layout' ? '📐' : '⚡';
    const originBadge = bp.isCustom
      ? '<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">Свой</span>'
      : bp.isOverridden
        ? '<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0">Изменён</span>'
        : '';

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-lg shrink-0">${iconGlyph}</span>
            <h3 class="text-sm font-bold text-[var(--text-primary)] group-hover:text-accent transition truncate">${escapeHtml(bp.name)}</h3>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${originBadge}
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
              ${escapeHtml(bp.badge)}
            </span>
          </div>
        </div>
        <p class="text-xs text-[var(--text-muted)] leading-relaxed mb-4">${escapeHtml(bp.description || '')}</p>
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
