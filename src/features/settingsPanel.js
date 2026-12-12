/**
 * Plugin Settings UI for Web DevKit (Core Plugin Settings Tab).
 * Built strictly with cs.ui.* controllers; persists to data/plugin-settings/web-devkit.json.
 */

import { escapeHtml } from '@config-studio/plugin-sdk';
import { WEB_BLUEPRINTS } from '../dictionaries/blueprints.js';
import {
  DEFAULT_SETTINGS,
  applyBlueprintsImport,
  exportBlueprintsPayload,
  getSettings,
  parseAndValidateBlueprintsImport,
  sanitizeBlueprintId,
  saveSettings,
} from './settings.js';

const ICON_OPTIONS = [
  { value: 'zap', label: '⚡ Молния (zap)' },
  { value: 'layout', label: '📐 Макет (layout)' },
  { value: 'server', label: '🐘 Сервер / PHP (server)' },
  { value: 'lock', label: '🔐 Авторизация (lock)' },
  { value: 'grid', label: '📊 Дашборд / Сетка (grid)' },
  { value: 'file-text', label: '📝 Статья / Файл (file-text)' },
];

function iconGlyph(icon) {
  if (icon === 'server') return '🐘';
  if (icon === 'lock') return '🔐';
  if (icon === 'grid') return '📊';
  if (icon === 'file-text') return '📝';
  if (icon === 'layout') return '📐';
  return '⚡';
}

function downloadJsonFile(filename, data) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function makeUniqueCustomId(baseName, customList) {
  const existing = new Set((customList || []).map((b) => b.id));
  const base = sanitizeBlueprintId('', baseName);
  if (!existing.has(base)) return base;
  let n = 2;
  while (existing.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

export function renderWebDevkitSettingsPanel(container, cs) {
  if (!container || !cs?.ui) return;

  const panelControllers = [];
  let portSaveTimer = null;

  const cleanupPanelControllers = () => {
    if (portSaveTimer) {
      clearTimeout(portSaveTimer);
      portSaveTimer = null;
    }
    while (panelControllers.length > 0) {
      try {
        panelControllers.pop()?.destroy?.();
      } catch (_) {}
    }
  };

  if (typeof container.__webDevkitCleanup === 'function') {
    container.__webDevkitCleanup();
  }
  container.__webDevkitCleanup = cleanupPanelControllers;

  const notify = (msg, type = 'info') => {
    if (cs.ui?.toast) cs.ui.toast(msg, type);
    else cs.showNotification?.(msg, type);
  };

  const persistPatch = async (patch, successMsg) => {
    try {
      await saveSettings(cs, patch);
      if (successMsg) notify(successMsg, 'success');
      render();
    } catch (err) {
      notify(`Ошибка сохранения настроек: ${err?.message || err}`, 'error');
    }
  };

  const openBlueprintEditorModal = ({ mode, builtinBase = null, initial }) => {
    const modalCtrls = [];
    const cleanupModal = () => {
      while (modalCtrls.length > 0) {
        try {
          modalCtrls.pop()?.destroy?.();
        } catch (_) {}
      }
    };

    const modalTitle =
      mode === 'create'
        ? 'Новый шаблон Blueprint'
        : mode === 'edit-builtin'
          ? `Редактировать встроенный шаблон «${builtinBase?.name || initial.name}»`
          : `Редактировать шаблон «${initial.name}»`;

    const modal = cs.ui.renderModal({
      id: 'web-devkit-blueprint-editor-modal',
      title: modalTitle,
      subtitle:
        mode === 'edit-builtin'
          ? 'Переопределение сохраняется локально. Оригинал всегда можно вернуть кнопкой «Сбросить».'
          : 'Шаблон будет доступен в модалке «📐 Шаблоны» и на панели запуска.',
      size: 'xl',
      showFooter: true,
      footerJustify: 'end',
      onClose: cleanupModal,
    });

    const body = modal.bodyEl;
    body.className = 'p-4 sm:p-5 space-y-4 text-xs';

    const topGrid = document.createElement('div');
    topGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-3';
    body.appendChild(topGrid);

    const nameHost = document.createElement('div');
    const fileHost = document.createElement('div');
    const badgeHost = document.createElement('div');
    const iconHost = document.createElement('div');
    topGrid.appendChild(nameHost);
    topGrid.appendChild(fileHost);
    topGrid.appendChild(badgeHost);
    topGrid.appendChild(iconHost);

    const descHost = document.createElement('div');
    body.appendChild(descHost);

    const contentHost = document.createElement('div');
    body.appendChild(contentHost);

    const nameCtrl = cs.ui.renderInput(nameHost, {
      label: 'Название *',
      placeholder: 'Например: Tailwind + Alpine Starter',
      value: initial.name || '',
    });
    const fileCtrl = cs.ui.renderInput(fileHost, {
      label: 'Имя файла *',
      placeholder: 'index.html или api.php',
      value: initial.filename || '',
    });
    const badgeCtrl = cs.ui.renderInput(badgeHost, {
      label: 'Бейдж',
      placeholder: 'HTML5, PHP API, Tailwind...',
      value: initial.badge || (mode === 'create' ? 'Свой' : ''),
    });
    const iconCtrl = cs.ui.renderDropdown(iconHost, {
      label: 'Иконка',
      options: ICON_OPTIONS,
      value: initial.icon || 'file-text',
    });
    const descCtrl = cs.ui.renderInput(descHost, {
      label: 'Описание',
      placeholder: 'Краткое описание назначения шаблона',
      value: initial.description || '',
    });
    const contentCtrl = cs.ui.renderTextarea(contentHost, {
      label: 'Содержимое шаблона *',
      placeholder: '<!DOCTYPE html>...',
      rows: 14,
      className: 'font-mono text-xs',
      value: initial.content || '',
    });

    requestAnimationFrame(() => {
      const ta = contentHost.querySelector('textarea');
      if (ta) {
        ta.setAttribute('spellcheck', 'false');
        ta.style.fontFamily = "'JetBrains Mono', 'Fira Code', monospace";
      }
    });

    modalCtrls.push(nameCtrl, fileCtrl, badgeCtrl, iconCtrl, descCtrl, contentCtrl);

    const footerActions = document.createElement('div');
    footerActions.className = 'flex items-center justify-end gap-2 w-full';
    modal.footerEl.innerHTML = '';
    modal.footerEl.appendChild(footerActions);

    const cancelHost = document.createElement('div');
    const saveHost = document.createElement('div');
    footerActions.appendChild(cancelHost);
    footerActions.appendChild(saveHost);

    modalCtrls.push(
      cs.ui.renderButton(cancelHost, {
        label: 'Отмена',
        variant: 'secondary',
        size: 'sm',
        onClick: () => modal.close(),
      })
    );

    const saveBtnCtrl = cs.ui.renderButton(saveHost, {
      label: 'Сохранить шаблон',
      variant: 'primary',
      size: 'sm',
      onClick: async () => {
        const name = nameCtrl.getValue().trim();
        const filename = fileCtrl.getValue().trim();
        const badge = badgeCtrl.getValue().trim() || 'Свой';
        const icon = iconCtrl.getValue() || 'file-text';
        const description = descCtrl.getValue().trim();
        const content = contentCtrl.getValue();

        let hasErr = false;
        nameCtrl.setError(name ? undefined : 'Укажите название');
        fileCtrl.setError(filename ? undefined : 'Укажите имя файла');
        contentCtrl.setError(content.length > 0 ? undefined : 'Содержимое шаблона не может быть пустым');
        if (!name || !filename || content.length === 0) hasErr = true;
        if (hasErr) return;

        saveBtnCtrl.setLoading(true);
        try {
          const s = getSettings();
          if (mode === 'create') {
            const id = makeUniqueCustomId(name, s.customBlueprints);
            const nextCustom = [
              ...s.customBlueprints,
              { id, name, description, filename, badge, icon, content },
            ];
            await persistPatch({ customBlueprints: nextCustom }, `Шаблон «${name}» добавлен`);
          } else if (mode === 'edit-custom') {
            const nextCustom = s.customBlueprints.map((item) =>
              item.id === initial.id
                ? { ...item, name, description, filename, badge, icon, content }
                : item
            );
            await persistPatch({ customBlueprints: nextCustom }, `Шаблон «${name}» обновлён`);
          } else if (mode === 'edit-builtin' && builtinBase) {
            const override = {};
            if (name !== builtinBase.name) override.name = name;
            if (description !== (builtinBase.description || '')) override.description = description;
            if (filename !== builtinBase.filename) override.filename = filename;
            if (badge !== (builtinBase.badge || '')) override.badge = badge;
            if (icon !== (builtinBase.icon || 'file-text')) override.icon = icon;
            if (content !== builtinBase.content) override.content = content;

            const nextOverrides = { ...s.blueprintOverrides };
            if (Object.keys(override).length > 0) {
              nextOverrides[builtinBase.id] = override;
            } else {
              delete nextOverrides[builtinBase.id];
            }
            await persistPatch({ blueprintOverrides: nextOverrides }, `Шаблон «${name}» обновлён`);
          }
          modal.close();
        } finally {
          saveBtnCtrl.setLoading(false);
        }
      },
    });
    modalCtrls.push(saveBtnCtrl);
  };

  const openImportModal = () => {
    const modalCtrls = [];
    const cleanupModal = () => {
      while (modalCtrls.length > 0) {
        try {
          modalCtrls.pop()?.destroy?.();
        } catch (_) {}
      }
    };

    const modal = cs.ui.renderModal({
      id: 'web-devkit-blueprint-import-modal',
      title: 'Импорт шаблонов Blueprints (.json)',
      subtitle: 'Выберите файл экспорта или вставьте JSON ниже. Структура проверяется перед импортом.',
      size: 'lg',
      showFooter: true,
      footerJustify: 'end',
      onClose: cleanupModal,
    });

    const body = modal.bodyEl;
    body.className = 'p-4 sm:p-5 space-y-3 text-xs';

    const fileRow = document.createElement('div');
    fileRow.className = 'flex flex-wrap items-center justify-between gap-2';
    const fileBtnHost = document.createElement('div');
    const fileNameSpan = document.createElement('span');
    fileNameSpan.className = 'text-[11px] font-mono text-[var(--text-muted)]';
    fileNameSpan.textContent = 'Файл не выбран';

    const hiddenFileInput = document.createElement('input');
    hiddenFileInput.type = 'file';
    hiddenFileInput.accept = '.json,application/json';
    hiddenFileInput.className = 'hidden';

    fileRow.appendChild(fileBtnHost);
    fileRow.appendChild(fileNameSpan);
    fileRow.appendChild(hiddenFileInput);
    body.appendChild(fileRow);

    const modeHost = document.createElement('div');
    const jsonHost = document.createElement('div');
    const statusBox = document.createElement('div');
    statusBox.className = 'p-2.5 rounded-lg border text-xs hidden';
    body.appendChild(modeHost);
    body.appendChild(jsonHost);
    body.appendChild(statusBox);

    let importMode = 'merge';
    let parsedResult = null;
    let importBtnCtrl = null;

    const refreshValidation = (rawJson) => {
      if (!rawJson.trim()) {
        parsedResult = null;
        statusBox.className = 'p-2.5 rounded-lg border text-xs hidden';
        statusBox.textContent = '';
        importBtnCtrl?.setDisabled(true);
        return;
      }
      const res = parseAndValidateBlueprintsImport(rawJson);
      parsedResult = res;
      if (res.ok) {
        statusBox.className =
          'p-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 dark:text-emerald-300 text-xs';
        statusBox.textContent =
          `✓ Валидация пройдена. Найдено: ${res.summary.customCount} своих, ` +
          `${res.summary.overrideCount} переопределений, ${res.summary.hiddenCount} скрытых.`;
        importBtnCtrl?.setDisabled(false);
      } else {
        statusBox.className =
          'p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-300 text-xs';
        statusBox.textContent = `✕ ${res.error}`;
        importBtnCtrl?.setDisabled(true);
      }
    };

    const jsonCtrl = cs.ui.renderTextarea(jsonHost, {
      label: 'JSON шаблонов',
      placeholder: '{\n  "schemaVersion": 1,\n  "plugin": "web-devkit",\n  "customBlueprints": [...]\n}',
      rows: 10,
      className: 'font-mono text-xs',
      onChange: (val) => refreshValidation(val),
    });

    requestAnimationFrame(() => {
      const ta = jsonHost.querySelector('textarea');
      if (ta) ta.setAttribute('spellcheck', 'false');
    });

    const modeCtrl = cs.ui.renderDropdown(modeHost, {
      label: 'Режим импорта',
      value: importMode,
      options: [
        { value: 'merge', label: 'Объединить (добавить / обновить существующие)' },
        { value: 'replace', label: 'Заменить полностью (перезаписать библиотеку шаблонов)' },
      ],
      onChange: (val) => {
        importMode = val === 'replace' ? 'replace' : 'merge';
      },
    });

    const pickFileBtn = cs.ui.renderButton(fileBtnHost, {
      label: 'Выбрать .json файл',
      variant: 'secondary',
      size: 'xs',
      onClick: () => hiddenFileInput.click(),
    });

    hiddenFileInput.onchange = async (e) => {
      const file = e.target?.files?.[0];
      if (!file) return;
      fileNameSpan.textContent = file.name;
      try {
        const text = await file.text();
        jsonCtrl.setValue(text);
        refreshValidation(text);
      } catch (err) {
        notify(`Не удалось прочитать файл: ${err?.message || err}`, 'error');
      }
    };

    modalCtrls.push(pickFileBtn, modeCtrl, jsonCtrl);

    const footerActions = document.createElement('div');
    footerActions.className = 'flex items-center justify-end gap-2 w-full';
    modal.footerEl.innerHTML = '';
    modal.footerEl.appendChild(footerActions);

    const cancelHost = document.createElement('div');
    const importHost = document.createElement('div');
    footerActions.appendChild(cancelHost);
    footerActions.appendChild(importHost);

    modalCtrls.push(
      cs.ui.renderButton(cancelHost, {
        label: 'Отмена',
        variant: 'secondary',
        size: 'sm',
        onClick: () => modal.close(),
      })
    );

    importBtnCtrl = cs.ui.renderButton(importHost, {
      label: 'Импортировать',
      variant: 'primary',
      size: 'sm',
      disabled: true,
      onClick: async () => {
        if (!parsedResult?.ok) return;
        importBtnCtrl.setLoading(true);
        try {
          const next = applyBlueprintsImport(getSettings(), parsedResult.data, importMode);
          await persistPatch(
            {
              hiddenBlueprints: next.hiddenBlueprints,
              blueprintOverrides: next.blueprintOverrides,
              customBlueprints: next.customBlueprints,
            },
            `Шаблоны импортированы (${parsedResult.summary.customCount} своих, ${parsedResult.summary.overrideCount} переопределений)`
          );
          modal.close();
        } finally {
          importBtnCtrl.setLoading(false);
        }
      },
    });
    modalCtrls.push(importBtnCtrl);
  };

  function render() {
    cleanupPanelControllers();
    const s = getSettings();
    container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'space-y-6 text-xs';
    container.appendChild(root);

    // ------------------------------------------------------------------------
    // Block 1: Core Parameters
    // ------------------------------------------------------------------------
    const coreSection = document.createElement('div');
    coreSection.className = 'p-4 rounded-xl border border-base-border bg-base-surface space-y-4';
    coreSection.innerHTML = `
      <div>
        <h3 class="text-sm font-bold text-[var(--text-primary)]">Основные параметры</h3>
        <p class="text-[11px] text-[var(--text-muted)] mt-0.5">Настройки локального сервера предпросмотра и поведения редактора Web DevKit.</p>
      </div>
    `;
    root.appendChild(coreSection);

    const portHost = document.createElement('div');
    coreSection.appendChild(portHost);

    let portCtrl;
    const validateAndCommitPort = (rawVal, immediate = false) => {
      if (portSaveTimer) {
        clearTimeout(portSaveTimer);
        portSaveTimer = null;
      }
      const trimmed = String(rawVal ?? '').trim();
      const num = Number(trimmed);
      if (!trimmed || !Number.isInteger(num) || num < 1024 || num > 65535) {
        portCtrl?.setError('Укажите целый порт от 1024 до 65535');
        return;
      }
      portCtrl?.setError(undefined);
      if (num === getSettings().serverPort) return;
      const runSave = () => persistPatch({ serverPort: num }, `Порт по умолчанию: ${num}`);
      if (immediate) runSave();
      else portSaveTimer = setTimeout(runSave, 450);
    };

    portCtrl = cs.ui.renderInput(portHost, {
      type: 'number',
      label: 'Порт локального сервера по умолчанию',
      description: 'По умолчанию 8095. Если порт занят, ядро автоматически подберёт ближайший свободный.',
      value: String(s.serverPort ?? DEFAULT_SETTINGS.serverPort),
      onChange: (val) => validateAndCommitPort(val, false),
      onEnter: (val) => validateAndCommitPort(val, true),
    });
    panelControllers.push(portCtrl);

    const togglesGrid = document.createElement('div');
    togglesGrid.className = 'space-y-3 pt-2 border-t border-base-border/60';
    coreSection.appendChild(togglesGrid);

    const rtHost = document.createElement('div');
    const acHost = document.createElement('div');
    const lintHost = document.createElement('div');
    togglesGrid.appendChild(rtHost);
    togglesGrid.appendChild(acHost);
    togglesGrid.appendChild(lintHost);

    panelControllers.push(
      cs.ui.renderToggle(rtHost, {
        label: 'Real-Time предпросмотр по умолчанию',
        description: 'Автоматически обновлять preview HTML/SVG при вводе текста в редакторе.',
        checked: s.realtimeDefault,
        onChange: (checked) => persistPatch({ realtimeDefault: checked }),
      }),
      cs.ui.renderToggle(acHost, {
        label: 'Автозакрытие HTML-тегов',
        description: 'Автоматически подставлять закрывающий </tag> при вводе >.',
        checked: s.autocloseTags,
        onChange: (checked) => persistPatch({ autocloseTags: checked }),
      }),
      cs.ui.renderToggle(lintHost, {
        label: 'DOM-линтер в реальном времени',
        description: 'Подсвечивать незакрытые теги и нарушения вложенности и выводить их в панель «Проблемы».',
        checked: s.domLinter,
        onChange: (checked) => persistPatch({ domLinter: checked }),
      })
    );

    // ------------------------------------------------------------------------
    // Block 2: Blueprints Library Management
    // ------------------------------------------------------------------------
    const bpSection = document.createElement('div');
    bpSection.className = 'p-4 rounded-xl border border-base-border bg-base-surface space-y-4';
    root.appendChild(bpSection);

    const bpHeader = document.createElement('div');
    bpHeader.className = 'flex flex-wrap items-start justify-between gap-3';
    bpHeader.innerHTML = `
      <div>
        <h3 class="text-sm font-bold text-[var(--text-primary)]">Библиотека шаблонов (Blueprints)</h3>
        <p class="text-[11px] text-[var(--text-muted)] mt-0.5">Добавляйте свои шаблоны, переопределяйте или скрывайте встроенные, переносите через JSON.</p>
      </div>
    `;
    const bpToolbar = document.createElement('div');
    bpToolbar.className = 'flex flex-wrap items-center gap-2';
    bpHeader.appendChild(bpToolbar);
    bpSection.appendChild(bpHeader);

    const addBtnHost = document.createElement('div');
    const exportBtnHost = document.createElement('div');
    const copyBtnHost = document.createElement('div');
    const importBtnHost = document.createElement('div');
    bpToolbar.appendChild(addBtnHost);
    bpToolbar.appendChild(exportBtnHost);
    bpToolbar.appendChild(copyBtnHost);
    bpToolbar.appendChild(importBtnHost);

    panelControllers.push(
      cs.ui.renderButton(addBtnHost, {
        label: '+ Добавить шаблон',
        variant: 'primary',
        size: 'xs',
        onClick: () =>
          openBlueprintEditorModal({
            mode: 'create',
            initial: {
              name: '',
              description: '',
              filename: 'index.html',
              badge: 'Свой',
              icon: 'zap',
              content: '<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <title>New Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>\n',
            },
          }),
      }),
      cs.ui.renderButton(exportBtnHost, {
        label: '⬇ Экспорт (.json)',
        variant: 'secondary',
        size: 'xs',
        onClick: () => {
          downloadJsonFile('web-devkit-blueprints.json', exportBlueprintsPayload(getSettings()));
          notify('Файл web-devkit-blueprints.json выгружен', 'success');
        },
      }),
      cs.ui.renderCopyButton(copyBtnHost, {
        label: 'Копировать JSON',
        copiedLabel: 'Скопировано',
        variant: 'secondary',
        size: 'xs',
        value: () => JSON.stringify(exportBlueprintsPayload(getSettings()), null, 2),
        onCopied: () => notify('JSON шаблонов скопирован в буфер обмена', 'success'),
      }),
      cs.ui.renderButton(importBtnHost, {
        label: '⬆ Импорт (.json)',
        variant: 'secondary',
        size: 'xs',
        onClick: () => openImportModal(),
      })
    );

    // Built-in templates list
    const builtinTitle = document.createElement('div');
    builtinTitle.className = 'text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] pt-1';
    builtinTitle.textContent = `Встроенные шаблоны (${WEB_BLUEPRINTS.length})`;
    bpSection.appendChild(builtinTitle);

    const builtinList = document.createElement('div');
    builtinList.className = 'space-y-2';
    bpSection.appendChild(builtinList);

    WEB_BLUEPRINTS.forEach((baseBp) => {
      const isHidden = s.hiddenBlueprints.includes(baseBp.id);
      const override = s.blueprintOverrides[baseBp.id];
      const isOverridden = Boolean(override && Object.keys(override).length > 0);
      const eff = { ...baseBp, ...(override || {}) };

      const row = document.createElement('div');
      row.className = `p-3 rounded-lg border border-base-border bg-base-default/60 flex flex-wrap items-center justify-between gap-3 ${isHidden ? 'opacity-65' : ''}`;
      row.innerHTML = `
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-sm">${iconGlyph(eff.icon)}</span>
            <span class="font-semibold text-[var(--text-primary)] truncate">${escapeHtml(eff.name)}</span>
            <span class="font-mono text-[10px] text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-base-surface border border-base-border">${escapeHtml(eff.filename)}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-500/15 text-[var(--text-muted)]">Встроенный</span>
            ${isOverridden ? '<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 font-semibold">Изменён</span>' : ''}
            ${isHidden ? '<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 font-semibold">Скрыт</span>' : ''}
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0" data-actions="1"></div>
      `;
      builtinList.appendChild(row);

      const actionsEl = row.querySelector('[data-actions="1"]');
      const editHost = document.createElement('div');
      const toggleHideHost = document.createElement('div');
      actionsEl.appendChild(editHost);
      actionsEl.appendChild(toggleHideHost);

      panelControllers.push(
        cs.ui.renderButton(editHost, {
          label: 'Изменить',
          variant: 'ghost',
          size: 'xs',
          onClick: () =>
            openBlueprintEditorModal({
              mode: 'edit-builtin',
              builtinBase: baseBp,
              initial: eff,
            }),
        }),
        cs.ui.renderButton(toggleHideHost, {
          label: isHidden ? 'Показать' : 'Скрыть',
          variant: 'ghost',
          size: 'xs',
          onClick: () => {
            const cur = getSettings().hiddenBlueprints;
            const nextHidden = isHidden
              ? cur.filter((id) => id !== baseBp.id)
              : [...cur, baseBp.id];
            persistPatch({ hiddenBlueprints: nextHidden });
          },
        })
      );

      if (isOverridden) {
        const resetHost = document.createElement('div');
        actionsEl.appendChild(resetHost);
        panelControllers.push(
          cs.ui.renderButton(resetHost, {
            label: 'Сбросить',
            variant: 'ghost',
            size: 'xs',
            onClick: async () => {
              const ok = await cs.ui.confirm?.({
                title: 'Сбросить изменения шаблона?',
                message: `Вернуть встроенный шаблон «${baseBp.name}» к исходному виду?`,
                confirmText: 'Сбросить',
                variant: 'warning',
              });
              if (!ok) return;
              const nextOverrides = { ...getSettings().blueprintOverrides };
              delete nextOverrides[baseBp.id];
              await persistPatch({ blueprintOverrides: nextOverrides }, `Шаблон «${baseBp.name}» сброшен`);
            },
          })
        );
      }
    });

    // Custom templates list
    const customTitle = document.createElement('div');
    customTitle.className = 'text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] pt-2';
    customTitle.textContent = `Пользовательские шаблоны (${s.customBlueprints.length})`;
    bpSection.appendChild(customTitle);

    if (s.customBlueprints.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'p-4 rounded-lg border border-dashed border-base-border text-center text-[var(--text-muted)]';
      emptyBox.textContent = 'Своих шаблонов пока нет. Нажмите «+ Добавить шаблон» или импортируйте .json.';
      bpSection.appendChild(emptyBox);
    } else {
      const customList = document.createElement('div');
      customList.className = 'space-y-2';
      bpSection.appendChild(customList);

      s.customBlueprints.forEach((bp) => {
        const row = document.createElement('div');
        row.className = 'p-3 rounded-lg border border-base-border bg-base-default/60 flex flex-wrap items-center justify-between gap-3';
        row.innerHTML = `
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-sm">${iconGlyph(bp.icon)}</span>
              <span class="font-semibold text-[var(--text-primary)] truncate">${escapeHtml(bp.name)}</span>
              <span class="font-mono text-[10px] text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-base-surface border border-base-border">${escapeHtml(bp.filename)}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/15 text-accent font-semibold">${escapeHtml(bp.badge || 'Свой')}</span>
            </div>
            ${bp.description ? `<p class="text-[11px] text-[var(--text-muted)] mt-1 truncate">${escapeHtml(bp.description)}</p>` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0" data-actions="1"></div>
        `;
        customList.appendChild(row);

        const actionsEl = row.querySelector('[data-actions="1"]');
        const editHost = document.createElement('div');
        const dupHost = document.createElement('div');
        const delHost = document.createElement('div');
        actionsEl.appendChild(editHost);
        actionsEl.appendChild(dupHost);
        actionsEl.appendChild(delHost);

        panelControllers.push(
          cs.ui.renderButton(editHost, {
            label: 'Изменить',
            variant: 'ghost',
            size: 'xs',
            onClick: () =>
              openBlueprintEditorModal({
                mode: 'edit-custom',
                initial: bp,
              }),
          }),
          cs.ui.renderButton(dupHost, {
            label: 'Дублировать',
            variant: 'ghost',
            size: 'xs',
            onClick: () => {
              const cur = getSettings().customBlueprints;
              const copyName = `${bp.name} (копия)`;
              const copyId = makeUniqueCustomId(copyName, cur);
              persistPatch(
                {
                  customBlueprints: [...cur, { ...bp, id: copyId, name: copyName }],
                },
                `Создана копия «${copyName}»`
              );
            },
          }),
          cs.ui.renderButton(delHost, {
            label: 'Удалить',
            variant: 'danger',
            size: 'xs',
            onClick: async () => {
              const ok = await cs.ui.confirm?.({
                title: 'Удалить шаблон?',
                message: `Удалить пользовательский шаблон «${bp.name}»? Это действие нельзя отменить.`,
                confirmText: 'Удалить',
                variant: 'danger',
              });
              if (!ok) return;
              const nextCustom = getSettings().customBlueprints.filter((item) => item.id !== bp.id);
              await persistPatch({ customBlueprints: nextCustom }, `Шаблон «${bp.name}» удалён`);
            },
          })
        );
      });
    }
  }

  render();
}
