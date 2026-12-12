/**
 * Plugin Settings Store, Blueprint Overrides & JSON Export/Import for Web DevKit.
 * Persists via Core Plugin Settings API (data/plugin-settings/web-devkit.json).
 */

import { WEB_BLUEPRINTS } from '../dictionaries/blueprints.js';

export const PLUGIN_ID = 'web-devkit';

export const DEFAULT_SETTINGS = Object.freeze({
  serverPort: 8095,
  realtimeDefault: true,
  autocloseTags: true,
  domLinter: true,
  hiddenBlueprints: [],
  blueprintOverrides: {},
  customBlueprints: [],
});

const ALLOWED_OVERRIDE_FIELDS = ['name', 'description', 'filename', 'badge', 'icon', 'content'];
const ALLOWED_ICONS = new Set(['zap', 'server', 'lock', 'grid', 'file-text', 'layout']);

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function normalizePort(value) {
  const num = Number(value);
  if (Number.isInteger(num) && num >= 1024 && num <= 65535) {
    return num;
  }
  return DEFAULT_SETTINGS.serverPort;
}

export function sanitizeBlueprintId(rawId, fallbackName = 'template') {
  const base = (typeof rawId === 'string' && rawId.trim()) ? rawId.trim() : String(fallbackName || 'template');
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || `bp-${Date.now().toString(36)}`;
}

function normalizeBlueprintItem(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const filename = typeof raw.filename === 'string' ? raw.filename.trim() : '';
  const content = typeof raw.content === 'string' ? raw.content : null;
  if (!name || !filename || content === null) return null;

  const iconRaw = typeof raw.icon === 'string' ? raw.icon.trim() : 'file-text';
  return {
    id: sanitizeBlueprintId(raw.id, name),
    name,
    description: typeof raw.description === 'string' ? raw.description.trim() : '',
    filename,
    badge: typeof raw.badge === 'string' && raw.badge.trim() ? raw.badge.trim() : 'Свой',
    icon: ALLOWED_ICONS.has(iconRaw) ? iconRaw : 'file-text',
    content,
  };
}

function normalizeOverrideEntry(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const clean = {};
  for (const field of ALLOWED_OVERRIDE_FIELDS) {
    if (typeof raw[field] === 'string') {
      if (field === 'content') {
        clean[field] = raw[field];
      } else if (field === 'icon') {
        const iconVal = raw[field].trim();
        if (ALLOWED_ICONS.has(iconVal)) clean[field] = iconVal;
      } else {
        const trimmed = raw[field].trim();
        if (trimmed || field === 'description' || field === 'badge') {
          clean[field] = trimmed;
        }
      }
    }
  }
  return Object.keys(clean).length > 0 ? clean : null;
}

export function normalizeSettings(raw = {}) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};

  const hiddenSet = new Set();
  if (Array.isArray(src.hiddenBlueprints)) {
    for (const id of src.hiddenBlueprints) {
      if (typeof id === 'string' && id.trim()) {
        hiddenSet.add(id.trim());
      }
    }
  }

  const overrides = {};
  if (src.blueprintOverrides && typeof src.blueprintOverrides === 'object' && !Array.isArray(src.blueprintOverrides)) {
    for (const [id, entry] of Object.entries(src.blueprintOverrides)) {
      const cleanId = id.trim();
      if (!cleanId) continue;
      const cleanEntry = normalizeOverrideEntry(entry);
      if (cleanEntry) overrides[cleanId] = cleanEntry;
    }
  }

  const customList = [];
  const seenCustomIds = new Set();
  if (Array.isArray(src.customBlueprints)) {
    for (const item of src.customBlueprints) {
      const clean = normalizeBlueprintItem(item);
      if (clean && !seenCustomIds.has(clean.id)) {
        seenCustomIds.add(clean.id);
        customList.push(clean);
      }
    }
  }

  return {
    serverPort: normalizePort(src.serverPort),
    realtimeDefault: typeof src.realtimeDefault === 'boolean' ? src.realtimeDefault : DEFAULT_SETTINGS.realtimeDefault,
    autocloseTags: typeof src.autocloseTags === 'boolean' ? src.autocloseTags : DEFAULT_SETTINGS.autocloseTags,
    domLinter: typeof src.domLinter === 'boolean' ? src.domLinter : DEFAULT_SETTINGS.domLinter,
    hiddenBlueprints: Array.from(hiddenSet),
    blueprintOverrides: overrides,
    customBlueprints: customList,
  };
}

let currentSettings = normalizeSettings(DEFAULT_SETTINGS);
let settingsLoaded = false;
const listeners = new Set();

function notifyListeners() {
  for (const cb of listeners) {
    try {
      cb(currentSettings);
    } catch (err) {
      console.warn('[WebDevKit] Settings subscriber error:', err);
    }
  }
}

export function getSettings() {
  return currentSettings;
}

export function isSettingsLoaded() {
  return settingsLoaded;
}

export function subscribeSettings(cb) {
  if (typeof cb !== 'function') return () => {};
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export async function loadSettings(cs) {
  try {
    if (cs && typeof cs.getPluginSettings === 'function') {
      const raw = await cs.getPluginSettings(PLUGIN_ID);
      currentSettings = normalizeSettings(raw || {});
    }
  } catch (err) {
    console.warn('[WebDevKit] Failed to load plugin settings, using defaults:', err);
  }
  settingsLoaded = true;
  notifyListeners();
  return currentSettings;
}

export async function saveSettings(cs, patch) {
  const merged = normalizeSettings({
    ...deepClone(currentSettings),
    ...(patch && typeof patch === 'object' ? patch : {}),
  });
  if (cs && typeof cs.savePluginSettings === 'function') {
    await cs.savePluginSettings(PLUGIN_ID, merged);
  }
  currentSettings = merged;
  settingsLoaded = true;
  notifyListeners();
  return currentSettings;
}

export function resetSettingsStoreForTests() {
  currentSettings = normalizeSettings(DEFAULT_SETTINGS);
  settingsLoaded = false;
  listeners.clear();
}

export function getEffectiveBlueprints(settings = currentSettings) {
  const normalized = normalizeSettings(settings);
  const hiddenSet = new Set(normalized.hiddenBlueprints);
  const result = [];

  for (const bp of WEB_BLUEPRINTS) {
    if (hiddenSet.has(bp.id)) continue;
    const override = normalized.blueprintOverrides[bp.id];
    result.push({
      ...bp,
      ...(override || {}),
      id: bp.id,
      isBuiltin: true,
      isOverridden: Boolean(override && Object.keys(override).length > 0),
      isCustom: false,
    });
  }

  for (const custom of normalized.customBlueprints) {
    result.push({
      ...custom,
      isBuiltin: false,
      isOverridden: false,
      isCustom: true,
    });
  }

  return result;
}

export function exportBlueprintsPayload(settings = currentSettings) {
  const normalized = normalizeSettings(settings);
  return {
    schemaVersion: 1,
    plugin: PLUGIN_ID,
    exportedAt: new Date().toISOString(),
    hiddenBlueprints: [...normalized.hiddenBlueprints],
    blueprintOverrides: deepClone(normalized.blueprintOverrides),
    customBlueprints: normalized.customBlueprints.map((bp) => ({
      id: bp.id,
      name: bp.name,
      description: bp.description,
      filename: bp.filename,
      badge: bp.badge,
      icon: bp.icon,
      content: bp.content,
    })),
  };
}

export function parseAndValidateBlueprintsImport(rawInput) {
  let payload = rawInput;
  if (typeof rawInput === 'string') {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { ok: false, error: 'Введите или выберите JSON с шаблонами.' };
    }
    try {
      payload = JSON.parse(trimmed);
    } catch (err) {
      return { ok: false, error: `Некорректный JSON: ${err.message || err}` };
    }
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'Корневой элемент JSON должен быть объектом.' };
  }
  if (payload.schemaVersion !== 1) {
    return { ok: false, error: `Неподдерживаемая schemaVersion: ${String(payload.schemaVersion)} (ожидается 1).` };
  }
  if (payload.plugin !== undefined && payload.plugin !== PLUGIN_ID) {
    return { ok: false, error: `Файл принадлежит другому плагину (${String(payload.plugin)}).` };
  }

  if (payload.hiddenBlueprints !== undefined && !Array.isArray(payload.hiddenBlueprints)) {
    return { ok: false, error: 'Поле hiddenBlueprints должно быть массивом строк.' };
  }
  const hiddenBlueprints = [];
  for (const item of payload.hiddenBlueprints || []) {
    if (typeof item !== 'string' || !item.trim()) {
      return { ok: false, error: 'Каждый элемент hiddenBlueprints должен быть непустой строкой.' };
    }
    if (!hiddenBlueprints.includes(item.trim())) {
      hiddenBlueprints.push(item.trim());
    }
  }

  if (
    payload.blueprintOverrides !== undefined &&
    (!payload.blueprintOverrides || typeof payload.blueprintOverrides !== 'object' || Array.isArray(payload.blueprintOverrides))
  ) {
    return { ok: false, error: 'Поле blueprintOverrides должно быть объектом.' };
  }
  const blueprintOverrides = {};
  for (const [id, entry] of Object.entries(payload.blueprintOverrides || {})) {
    if (!id.trim()) {
      return { ok: false, error: 'Ключ в blueprintOverrides не может быть пустым.' };
    }
    const clean = normalizeOverrideEntry(entry);
    if (!clean) {
      return { ok: false, error: `Некорректное переопределение шаблона "${id}".` };
    }
    blueprintOverrides[id.trim()] = clean;
  }

  if (payload.customBlueprints !== undefined && !Array.isArray(payload.customBlueprints)) {
    return { ok: false, error: 'Поле customBlueprints должно быть массивом.' };
  }
  const customBlueprints = [];
  const seenIds = new Set();
  for (let i = 0; i < (payload.customBlueprints || []).length; i++) {
    const bp = payload.customBlueprints[i];
    if (!bp || typeof bp !== 'object' || Array.isArray(bp)) {
      return { ok: false, error: `customBlueprints[${i}] должен быть объектом.` };
    }
    if (typeof bp.id !== 'string' || !bp.id.trim()) {
      return { ok: false, error: `customBlueprints[${i}]: отсутствует обязательное строковое поле id.` };
    }
    if (typeof bp.name !== 'string' || !bp.name.trim()) {
      return { ok: false, error: `customBlueprints[${i}]: отсутствует обязательное строковое поле name.` };
    }
    if (typeof bp.filename !== 'string' || !bp.filename.trim()) {
      return { ok: false, error: `customBlueprints[${i}]: отсутствует обязательное строковое поле filename.` };
    }
    if (typeof bp.content !== 'string') {
      return { ok: false, error: `customBlueprints[${i}]: отсутствует обязательное строковое поле content.` };
    }
    const normalized = normalizeBlueprintItem(bp);
    if (!normalized || seenIds.has(normalized.id)) {
      return { ok: false, error: `customBlueprints[${i}]: дублирующийся или некорректный id "${bp.id}".` };
    }
    seenIds.add(normalized.id);
    customBlueprints.push(normalized);
  }

  return {
    ok: true,
    data: {
      hiddenBlueprints,
      blueprintOverrides,
      customBlueprints,
    },
    summary: {
      customCount: customBlueprints.length,
      overrideCount: Object.keys(blueprintOverrides).length,
      hiddenCount: hiddenBlueprints.length,
    },
  };
}

export function applyBlueprintsImport(current, importedData, mode = 'merge') {
  const base = normalizeSettings(current);
  const src = importedData || {};

  if (mode === 'replace') {
    return normalizeSettings({
      ...base,
      hiddenBlueprints: src.hiddenBlueprints || [],
      blueprintOverrides: src.blueprintOverrides || {},
      customBlueprints: src.customBlueprints || [],
    });
  }

  const hiddenMerged = Array.from(new Set([...base.hiddenBlueprints, ...(src.hiddenBlueprints || [])]));
  const overridesMerged = {
    ...deepClone(base.blueprintOverrides),
    ...deepClone(src.blueprintOverrides || {}),
  };

  const customById = new Map();
  for (const bp of base.customBlueprints) {
    customById.set(bp.id, bp);
  }
  for (const bp of src.customBlueprints || []) {
    customById.set(bp.id, bp);
  }

  return normalizeSettings({
    ...base,
    hiddenBlueprints: hiddenMerged,
    blueprintOverrides: overridesMerged,
    customBlueprints: Array.from(customById.values()),
  });
}
