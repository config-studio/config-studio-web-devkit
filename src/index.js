/**
 * Web DevKit Plugin for Config Studio v1.5.4
 * Provides Live HTML/PHP Preview with Chrome Browser Simulation,
 * Proxied Static/PHP Dev Server, Real-Time Keystroke Rendering,
 * HTML5 & PHP Dictionaries, Auto-Closing Tags, Client-side DOM Structure Linter,
 * and Customizable Web Blueprints Library.
 */

import { escapeHtml, getCS } from '@config-studio/plugin-sdk';
import { VOID_ELEMENTS, createHtmlCompletionProvider } from './dictionaries/html5.js';
import { createPhpCompletionProvider } from './dictionaries/php.js';
import { registerAutoClosingTags } from './features/autoclose.js';
import { registerDomLinter } from './features/linter.js';
import { openBlueprintsModal } from './features/blueprintsModal.js';
import { buildServerPreviewUrls, normalizeDisplayPath } from './features/previewUrls.js';
import {
  DEFAULT_SETTINGS,
  getSettings,
  loadSettings,
  subscribeSettings,
} from './features/settings.js';
import { renderWebDevkitSettingsPanel } from './features/settingsPanel.js';

(function() {
  const pluginId = 'web-devkit';
  const cs = getCS();
  if (!cs) {
    console.warn('[WebDevKit] ConfigStudio API not found.');
    return;
  }

  let previewActive = false;
  let serverProcess = null;
  let serverPort = DEFAULT_SETTINGS.serverPort;
  let serverRootId = '';
  let serverMode = 'php'; // 'php' | 'static'
  let activePreviewFile = null;
  let lastWebFile = null;
  let deviceMode = 'responsive'; // 'responsive', 'desktop', 'tablet', 'mobile'
  let realtimeEnabled = DEFAULT_SETTINGS.realtimeDefault;
  let realtimeUserOverrode = false;
  let realtimeDebounceTimer = null;
  let activeModelListener = null;
  let activeAutocloseListener = null;
  let activeLinterInstance = null;
  let editorModelChangeBound = false;
  const previewUiControllers = [];

  if (typeof cs.registerPluginSettings === 'function') {
    cs.registerPluginSettings(pluginId, {
      render: (container) => renderWebDevkitSettingsPanel(container, cs),
    });
  }

  subscribeSettings((next) => {
    if (!serverProcess) {
      serverPort = next.serverPort || DEFAULT_SETTINGS.serverPort;
    }
    if (!realtimeUserOverrode) {
      realtimeEnabled = Boolean(next.realtimeDefault);
    }
    bindEditorRealtimeListener();
    if (previewActive) {
      const container = document.getElementById('web-devkit-preview-panel');
      if (container) renderPreviewUI(container, cs.getActiveFile?.() || activePreviewFile);
    }
  });
  void loadSettings(cs);

  function cleanupPreviewControllers() {
    while (previewUiControllers.length > 0) {
      previewUiControllers.pop()?.destroy?.();
    }
  }

  const WEB_EXTENSIONS = ['.html', '.htm', '.xhtml', '.php', '.phtml', '.svg', '.vue'];

  const isWebFile = (file) => {
    if (!file) return false;
    const name = typeof file === 'string' ? file : (file.name || file.path || '');
    if (!name) return false;
    const lower = name.toLowerCase();
    return WEB_EXTENSIONS.some((ext) => lower.endsWith(ext));
  };

  // ==========================================================================
  // 1. AST Outline Providers for HTML and PHP
  // ==========================================================================
  function buildLineOffsets(content) {
    const offsets = [0];
    for (let i = 0; i < content.length; i++) {
      if (content[i] === '\n') {
        offsets.push(i + 1);
      }
    }
    return offsets;
  }

  function getLineNumber(offsets, pos) {
    let low = 0;
    let high = offsets.length - 1;
    while (low <= high) {
      const mid = (low + high) >> 1;
      if (offsets[mid] <= pos) {
        if (mid === offsets.length - 1 || offsets[mid + 1] > pos) {
          return mid + 1;
        }
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return 1;
  }

  function parseHtmlOutline(content, filename) {
    const lineOffsets = buildLineOffsets(content);
    const outline = [];
    let idCounter = 0;

    const stack = [];
    const tagRegex = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9\-:]+)\s*>|<(!?[a-zA-Z0-9\-:]+)((?:\s+[^>]*?)?)(\/?)>/g;
    let match;

    while ((match = tagRegex.exec(content)) !== null) {
      const fullMatch = match[0];
      const matchIndex = match.index;
      const lineNumber = getLineNumber(lineOffsets, matchIndex);

      if (fullMatch.startsWith('<!--')) continue;

      if (match[1]) {
        const closeTag = match[1].toLowerCase();
        for (let i = stack.length - 1; i >= 0; i--) {
          if (stack[i].tag === closeTag) {
            stack.length = i;
            break;
          }
        }
        continue;
      }

      const rawTag = match[2];
      if (!rawTag) continue;
      const tag = rawTag.toLowerCase();
      const attrsStr = match[3] || '';
      const isSelfClosing = match[4] === '/' || VOID_ELEMENTS.has(tag);

      const idMatch = attrsStr.match(/\bid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const idVal = idMatch ? (idMatch[1] ?? idMatch[2] ?? idMatch[3]) : '';

      const classMatch = attrsStr.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const classVal = classMatch ? (classMatch[1] ?? classMatch[2] ?? classMatch[3]) : '';

      const isHeading = /^h[1-6]$/.test(tag);
      const isLandmark = /^(header|nav|main|section|article|aside|footer|form)$/.test(tag);
      const isRoot = /^(html|head|body)$/.test(tag);
      const isImportantControl = /^(button|input|select|textarea|table|dialog|template)$/.test(tag);
      const isScriptOrStyle = /^(script|style|title)$/.test(tag);
      const isCustomTag = tag.includes('-');

      const shouldInclude =
        isRoot || isLandmark || isHeading || Boolean(idVal) || isImportantControl ||
        isScriptOrStyle || isCustomTag || (tag === 'div' && (Boolean(idVal) || Boolean(classVal)));

      if (!shouldInclude) continue;

      let label = `<${tag}>`;
      if (isHeading) {
        const afterTag = content.slice(matchIndex + fullMatch.length, matchIndex + fullMatch.length + 80);
        const textMatch = afterTag.match(/^([^<]+)/);
        const headingText = textMatch ? textMatch[1].trim() : '';
        label = `${tag.toUpperCase()}: ${headingText ? (headingText.length > 20 ? headingText.slice(0, 20) + '…' : headingText) : tag}`;
      } else if (tag === 'title') {
        const afterTag = content.slice(matchIndex + fullMatch.length, matchIndex + fullMatch.length + 80);
        const textMatch = afterTag.match(/^([^<]+)/);
        const titleText = textMatch ? textMatch[1].trim() : '';
        label = `<title>: ${titleText ? (titleText.length > 18 ? titleText.slice(0, 18) + '…' : titleText) : 'Document'}`;
      } else if (idVal) {
        label = `<${tag}#${idVal}>`;
      } else if (classVal) {
        const firstClass = classVal.split(/\s+/).filter(Boolean)[0] || '';
        label = `<${tag}.${firstClass}>`;
      }

      const node = {
        id: `html_${idCounter++}`,
        label: label,
        name: label,
        type: isHeading || isLandmark ? 'section' : isImportantControl ? 'string' : 'object',
        kind: isHeading || isLandmark ? 'section' : isImportantControl ? 'string' : 'object',
        line: lineNumber,
        children: isSelfClosing ? undefined : []
      };

      if (stack.length > 0) {
        const parent = stack[stack.length - 1].node;
        if (!parent.children) parent.children = [];
        parent.children.push(node);
      } else {
        outline.push(node);
      }

      if (!isSelfClosing) {
        stack.push({ tag, node });
      }
    }

    return outline;
  }

  function parsePhpOutline(content, filename) {
    const outline = [];
    let idCounter = 0;
    const lines = content.split('\n');
    let currentClassNode = null;
    let inClassBraceDepth = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      const lineNum = i + 1;

      const nsMatch = trimmed.match(/^namespace\s+([^;{]+)/);
      if (nsMatch) {
        outline.push({
          id: `php_${idCounter++}`,
          label: `namespace ${nsMatch[1].trim()}`,
          name: `namespace ${nsMatch[1].trim()}`,
          type: 'section',
          kind: 'section',
          line: lineNum
        });
        continue;
      }

      const classMatch = trimmed.match(/^(?:(?:abstract|final|readonly)\s+)*(class|interface|trait)\s+([a-zA-Z0-9_]+)/i);
      if (classMatch) {
        const kind = classMatch[1].toLowerCase();
        const name = classMatch[2];
        currentClassNode = {
          id: `php_${idCounter++}`,
          label: `${kind} ${name}`,
          name: `${kind} ${name}`,
          type: 'section',
          kind: 'class',
          line: lineNum,
          children: []
        };
        outline.push(currentClassNode);
        inClassBraceDepth = 0;
        continue;
      }

      if (currentClassNode) {
        const openCount = (line.match(/{/g) || []).length;
        const closeCount = (line.match(/}/g) || []).length;
        inClassBraceDepth += openCount - closeCount;

        const methodMatch = trimmed.match(/^(?:(public|protected|private)\s+)?(?:(static)\s+)?function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/i);
        if (methodMatch) {
          const methodName = methodMatch[3];
          const params = methodMatch[4].trim();
          currentClassNode.children.push({
            id: `php_${idCounter++}`,
            label: `${methodName}(${params.length > 15 ? params.slice(0, 15) + '…' : params})`,
            name: `${methodName}(${params.length > 15 ? params.slice(0, 15) + '…' : params})`,
            type: 'section',
            kind: 'function',
            line: lineNum
          });
          continue;
        }

        if (inClassBraceDepth <= 0 && i > currentClassNode.line - 1) {
          currentClassNode = null;
        }
      } else {
        const funcMatch = trimmed.match(/^function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/i);
        if (funcMatch) {
          outline.push({
            id: `php_${idCounter++}`,
            label: `function ${funcMatch[1]}()`,
            name: `function ${funcMatch[1]}()`,
            type: 'section',
            kind: 'function',
            line: lineNum
          });
        }
      }
    }

    if (content.includes('<html') || content.includes('<body') || content.includes('<div')) {
      const htmlNodes = parseHtmlOutline(content, filename);
      if (htmlNodes.length > 0) {
        if (outline.length > 0) {
          return [
            {
              id: `php_symbols_${idCounter++}`,
              label: '🐘 PHP Символы',
              name: '🐘 PHP Символы',
              type: 'section',
              kind: 'section',
              line: outline[0].line,
              children: outline
            },
            ...htmlNodes
          ];
        }
        return htmlNodes;
      }
    }

    return outline;
  }

  // Register Outlines with Core
  try {
    if (typeof window.ConfigStudio.registerOutlineProvider === 'function') {
      window.ConfigStudio.registerOutlineProvider({ language: 'html', parse: parseHtmlOutline });
      window.ConfigStudio.registerOutlineProvider({ language: 'htm', parse: parseHtmlOutline });
      window.ConfigStudio.registerOutlineProvider({ language: 'php', parse: parsePhpOutline });
      window.ConfigStudio.registerOutlineProvider({ language: 'phtml', parse: parsePhpOutline });
      window.ConfigStudio.registerOutlineProvider({ language: 'svg', parse: parseHtmlOutline });
    }
  } catch (e) {
    console.warn('[WebDevKit] registerOutlineProvider error:', e);
  }

  // ==========================================================================
  // 2. Monaco Autocomplete Providers for HTML & PHP (Modular Dictionaries)
  // ==========================================================================
  try {
    if (typeof window.ConfigStudio.registerCompletionProvider === 'function') {
      const htmlProvider = createHtmlCompletionProvider();
      const phpProvider = createPhpCompletionProvider();

      window.ConfigStudio.registerCompletionProvider('html', htmlProvider);
      window.ConfigStudio.registerCompletionProvider('htm', htmlProvider);
      window.ConfigStudio.registerCompletionProvider('php', phpProvider);
      window.ConfigStudio.registerCompletionProvider('phtml', phpProvider);
    }
  } catch (err) {
    console.warn('[WebDevKit] Error setting up completions:', err);
  }

  // ==========================================================================
  // 3. UI Buttons, Context Menu and Toolbar Integration
  // ==========================================================================
  window.ConfigStudio.registerToolbarButton({
    id: 'web-devkit-preview-btn',
    pluginId: pluginId,
    label: 'Live Preview',
    title: 'Web DevKit — Живой предпросмотр HTML/PHP с браузерной вкладкой Chrome',
    icon: 'globe',
    onClick: () => togglePreview()
  });

  window.ConfigStudio.registerCommand({
    id: 'web-devkit.togglePreview',
    title: 'Web DevKit: Открыть/закрыть живой предпросмотр (Live Preview)',
    handler: () => togglePreview()
  });

  window.ConfigStudio.registerContextMenu({
    id: 'web-devkit-open-preview',
    label: 'Открыть в Live Preview (Web DevKit)',
    icon: 'globe',
    when: (target) => {
      const filename = target ? (target.name || target.path || '') : '';
      return isWebFile(filename);
    },
    action: (target) => {
      if (!previewActive) togglePreview();
    }
  });

  function togglePreview() {
    previewActive = !previewActive;
    if (previewActive) {
      activePreviewFile = cs.getActiveFile?.() || activePreviewFile;
      if (isWebFile(activePreviewFile)) lastWebFile = activePreviewFile;
      bindEditorRealtimeListener();
    }
    window.ConfigStudio.toggleSplitPanel({
      id: 'web-devkit-preview-panel',
      pluginId: pluginId,
      title: 'Web DevKit — Предпросмотр',
      open: previewActive,
      render: (container) => renderPreviewUI(container, activePreviewFile)
    });
    if (previewActive) {
      scheduleRealtimeUpdate();
    }
  }

  function extractPageMeta(content) {
    if (!content) return { title: 'Document', favicon: null };
    const titleMatch = content.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? escapeHtml(titleMatch[1].trim()) : 'Document';

    const favMatch = content.match(/<link[^>]+rel=["']?(?:shortcut )?icon["']?[^>]+href=["']?([^"'>\s]+)["']?/i);
    const rawFav = favMatch ? favMatch[1].trim() : null;
    const favicon = rawFav && /^https?:\/\//i.test(rawFav) ? encodeURI(rawFav) : null;

    return { title, favicon };
  }

  function renderPreviewUI(container, explicitFile = null) {
    cleanupPreviewControllers();
    container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'web-devkit-container flex flex-col h-full w-full bg-base-surface text-xs select-none';

    const file = explicitFile || cs.getActiveFile?.() || activePreviewFile || null;
    if (file) {
      activePreviewFile = file;
      if (isWebFile(file)) lastWebFile = file;
    }
    const hasWebFile = Boolean(file && isWebFile(file));
    const meta = extractPageMeta(file ? file.content : '');

    // ========================================================================
    // Browser Chrome Window Bar (Edge/Chrome style tab + address bar)
    // ========================================================================
    const browserBar = document.createElement('div');
    browserBar.className = 'web-devkit-chrome-bar flex flex-col';

    // 1. Chrome Tab Strip
    const tabStrip = document.createElement('div');
    tabStrip.className = 'web-devkit-tab-strip flex items-center justify-between px-3 pt-2';

    const tab = document.createElement('div');
    tab.className = 'web-devkit-tab flex items-center gap-2 px-3 py-1.5 rounded-t-lg max-w-[240px] truncate text-xs shadow-sm font-medium';
    tab.innerHTML = `
      <span class="text-sm shrink-0" id="web-devkit-tab-icon">${meta.favicon ? `<img src="${meta.favicon}" class="w-3.5 h-3.5 inline-block" onerror="this.outerHTML='<svg width=\\'12\\' height=\\'12\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><circle cx=\\'12\\' cy=\\'12\\' r=\\'10\\'/><path d=\\'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20\\'/></svg>'"/>` : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="inline"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>'}</span>
      <span class="truncate" id="web-devkit-tab-title">${meta.title}</span>
    `;
    tabStrip.appendChild(tab);

    // Device size switcher buttons in tab strip
    const deviceControls = document.createElement('div');
    deviceControls.className = 'flex items-center gap-1 pb-1';

    // Real-Time Keystroke Toggle Button
    const realtimeToggleBtn = document.createElement('button');
    realtimeToggleBtn.className = 'px-1.5 py-0.5 rounded text-[10px] transition font-medium flex items-center gap-1 cursor-pointer ' + 
      (realtimeEnabled ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30' : 'bg-base-surface text-base-muted hover:text-base-primary');
    realtimeToggleBtn.innerHTML = realtimeEnabled
      ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> ⚡ Real-Time'
      : '⚡ Real-Time: OFF';
    realtimeToggleBtn.title = 'Рендеринг в реальном времени при вводе в Monaco Editor (Real-Time Keystroke Rendering)';
    realtimeToggleBtn.onclick = () => {
      realtimeUserOverrode = true;
      realtimeEnabled = !realtimeEnabled;
      if (realtimeEnabled) {
        scheduleRealtimeUpdate();
      }
      renderPreviewUI(container, file);
    };
    deviceControls.appendChild(realtimeToggleBtn);

    const createDeviceBtn = (mode, label, title) => {
      const btn = document.createElement('button');
      btn.className = 'px-1.5 py-0.5 rounded text-[10px] transition font-medium cursor-pointer ' + 
        (deviceMode === mode ? 'bg-accent text-gray-900 font-bold' : 'hover:bg-base-surface text-base-muted');
      btn.textContent = label;
      btn.title = title;
      btn.onclick = () => {
        deviceMode = mode;
        updateFrameSize();
        renderPreviewUI(container, file);
      };
      return btn;
    };

    deviceControls.appendChild(createDeviceBtn('responsive', 'Full', 'Полная ширина'));
    deviceControls.appendChild(createDeviceBtn('desktop', '1280', 'Desktop (1280px)'));
    deviceControls.appendChild(createDeviceBtn('tablet', '768', 'Tablet (768px)'));
    deviceControls.appendChild(createDeviceBtn('mobile', '375', 'Mobile (375px)'));
    tabStrip.appendChild(deviceControls);
    browserBar.appendChild(tabStrip);

    // 2. Navigation & Address Bar
    const navBar = document.createElement('div');
    navBar.className = 'web-devkit-nav-bar flex items-center gap-2 px-3 py-1.5';

    const navBtns = document.createElement('div');
    navBtns.className = 'flex items-center gap-1 text-base-muted';
    const reloadHost = document.createElement('div');
    navBtns.appendChild(reloadHost);
    navBar.appendChild(navBtns);
    previewUiControllers.push(
      cs.ui.renderButton(reloadHost, {
        label: '↻',
        title: 'Обновить страницу',
        variant: 'ghost',
        size: 'xs',
        onClick: () => refreshPreview(file, { bustCache: true })
      })
    );

    // Address Bar Input Box
    const addressBox = document.createElement('div');
    addressBox.className = 'web-devkit-address-box flex-1 flex items-center gap-2 px-2.5 py-1 rounded-lg font-mono text-[11px] truncate shadow-inner';
    const serverActive = Boolean(serverProcess);
    const configuredPort = getSettings().serverPort || DEFAULT_SETTINGS.serverPort;
    const serverUrls = serverActive ? buildServerPreviewUrls(serverProcess, file) : null;
    const localRelPath = normalizeDisplayPath(file) || 'index.html';
    const hostUrl = serverActive ? serverUrls.displayUrl : `preview://local/${localRelPath}`;

    const modeBadgeLabel = serverMode === 'static' ? 'Static' : 'PHP';
    const statusBadgeHtml = serverActive
      ? `<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold font-sans flex items-center gap-1 shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> ${modeBadgeLabel} :${serverProcess.port || serverPort}</span>`
      : (realtimeEnabled 
          ? '<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold font-sans flex items-center gap-1 shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> ⚡ Real-Time</span>'
          : '<span class="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-base-surface text-base-muted font-sans shrink-0">Static</span>');

    addressBox.title = serverActive ? serverUrls.externalUrl : hostUrl;
    addressBox.innerHTML = `
      <span class="text-xs text-accent flex items-center">${serverActive ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>'}</span>
      <span class="truncate">${escapeHtml(hostUrl)}</span>
      ${statusBadgeHtml}
    `;
    navBar.appendChild(addressBox);

    // Blueprints Button (Option B - in Chrome Browser Bar)
    const blueprintsHost = document.createElement('div');
    blueprintsHost.id = 'web-devkit-blueprints-btn';
    navBar.appendChild(blueprintsHost);
    previewUiControllers.push(
      cs.ui.renderButton(blueprintsHost, {
        label: '📐 Шаблоны',
        title: 'Библиотека веб-шаблонов (Blueprints): Tailwind Landing, Auth, Dashboard, PHP API',
        variant: 'secondary',
        size: 'xs',
        onClick: () => openBlueprintsModal()
      })
    );

    // Server controls
    const serverHost = document.createElement('div');
    navBar.appendChild(serverHost);
    previewUiControllers.push(
      cs.ui.renderButton(serverHost, {
        html: serverActive
          ? `<span class="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse mr-1"></span>:${serverProcess.port || serverPort}`
          : `▶ Сервер :${configuredPort}`,
        variant: serverActive ? 'secondary' : 'outline',
        size: 'xs',
        onClick: async () => {
          if (serverActive) {
            await stopServer();
          } else {
            await startServer(file);
          }
          renderPreviewUI(container, file);
        }
      })
    );

    if (serverActive) {
      const openExternalHost = document.createElement('div');
      navBar.appendChild(openExternalHost);
      previewUiControllers.push(
        cs.ui.renderButton(openExternalHost, {
          label: '↗',
          title: 'Открыть в отдельной вкладке браузера (через безопасный прокси)',
          variant: 'ghost',
          size: 'xs',
          onClick: () => {
            window.open(serverUrls.externalUrl, '_blank', 'noopener,noreferrer');
          }
        })
      );
    }

    browserBar.appendChild(navBar);
    wrapper.appendChild(browserBar);

    // ========================================================================
    // Main Content Area
    // ========================================================================
    const applyScrollFill = (scrollCtrl, host) => {
      if (!scrollCtrl) return host;
      const target = scrollCtrl.contentEl;
      requestAnimationFrame(() => {
        if (target.parentElement) target.parentElement.style.height = '100%';
        if (target.parentElement?.parentElement) target.parentElement.parentElement.style.height = '100%';
      });
      return target;
    };

    if (hasWebFile) {
      const frameScrollHost = document.createElement('div');
      frameScrollHost.className = 'web-devkit-viewport flex-1 min-h-0 h-full';
      wrapper.appendChild(frameScrollHost);
      container.appendChild(wrapper);

      const frameScroll = cs.ui?.renderScrollArea?.(frameScrollHost, {
        orientation: 'both',
        fillHeight: true,
        className: 'h-full p-2',
        contentClassName: 'h-full flex items-center justify-center'
      });
      if (frameScroll) previewUiControllers.push(frameScroll);
      const frameTarget = applyScrollFill(frameScroll, frameScrollHost);
      frameTarget.className = 'h-full flex items-center justify-center';
      frameTarget.style.height = '100%';

      const iframe = document.createElement('iframe');
      iframe.id = 'web-devkit-frame';
      iframe.className = 'h-full bg-white transition-all duration-200 rounded shadow-2xl border border-base-border';
      iframe.style.height = '100%';
      iframe.sandbox = 'allow-scripts allow-forms allow-modals';

      if (deviceMode === 'desktop') iframe.style.width = '1280px';
      else if (deviceMode === 'tablet') iframe.style.width = '768px';
      else if (deviceMode === 'mobile') iframe.style.width = '375px';
      else iframe.style.width = '100%';

      frameTarget.appendChild(iframe);
      loadIframeContent(iframe, null, file);
    } else {
      // Launchpad view
      const launchpadHost = document.createElement('div');
      launchpadHost.className = 'web-devkit-viewport flex-1 min-h-0 h-full';
      wrapper.appendChild(launchpadHost);
      container.appendChild(wrapper);

      const launchpadScroll = cs.ui?.renderScrollArea?.(launchpadHost, {
        orientation: 'both',
        fillHeight: true,
        className: 'h-full p-6',
        contentClassName: 'h-full flex flex-col items-center justify-center text-center'
      });
      if (launchpadScroll) previewUiControllers.push(launchpadScroll);
      const launchpad = applyScrollFill(launchpadScroll, launchpadHost);
      launchpad.className = 'h-full min-h-full flex flex-col items-center justify-center text-center';
      launchpad.innerHTML = `
        <div class="web-devkit-card max-w-md p-6 rounded-2xl shadow-2xl text-left">
          <div class="flex items-center space-x-3 mb-4">
            <span class="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>
            </span>
            <div>
              <h3 class="text-base font-bold text-base-primary">Web DevKit v1.5.4</h3>
              <p class="text-xs text-base-muted">Живой предпросмотр, Chrome-симуляция, DOM-линтер и шаблоны</p>
            </div>
          </div>
          <div class="p-3 mb-4 rounded-xl bg-base-default border border-base-border text-xs text-base-secondary">
            <span class="text-base-muted">Активный файл:</span> 
            <span class="font-mono text-accent font-semibold">${file ? escapeHtml(file.name) : 'файл не открыт'}</span>
            <div class="mt-1 text-[11px] text-base-muted">
              ${file ? 'Файл не является веб-страницей. Вы можете быстро создать шаблон:' : 'Откройте или создайте HTML/PHP файл.'}
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 mb-4">
            <button id="devkit-create-html" class="p-3 rounded-xl bg-accent/15 border border-accent/30 hover:bg-accent/25 text-accent font-semibold text-xs flex flex-col items-center text-center transition cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mb-1"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
              <span>Создать index.html</span>
              <span class="text-[10px] text-base-muted font-normal mt-0.5">HTML5 + Tailwind CDN</span>
            </button>
            <button id="devkit-create-php" class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 hover:bg-purple-500/25 text-purple-300 font-semibold text-xs flex flex-col items-center text-center transition cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mb-1"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10M6 10h10"/></svg>
              <span>Создать index.php</span>
              <span class="text-[10px] text-base-muted font-normal mt-0.5">PHP скрипт с сервером</span>
            </button>
          </div>
          <div id="devkit-open-blueprints" class="w-full"></div>
        </div>
      `;
      wrapper.appendChild(launchpad);
      container.appendChild(wrapper);

      const htmlBtn = wrapper.querySelector('#devkit-create-html');
      if (htmlBtn) {
        htmlBtn.onclick = async () => {
          const starterHtml = '<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Мой сайт — Web DevKit</title>\n  <script src="https://cdn.tailwindcss.com"></script>\n</head>\n<body class="bg-gray-900 text-gray-100 min-h-screen flex items-center justify-center p-6">\n  <div class="max-w-md w-full p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-center">\n    <div class="text-5xl mb-4">🚀</div>\n    <h1 class="text-2xl font-bold text-white mb-2">Web DevKit Работает!</h1>\n    <p class="text-gray-400 text-sm mb-6">Живой предпросмотр HTML & CSS прямо внутри Config Studio.</p>\n    <button class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-gray-900 font-bold rounded-xl shadow-lg transition" onclick="alert(\'Кнопка нажата!\')">\n      Нажми меня!\n    </button>\n  </div>\n</body>\n</html>';
          await window.ConfigStudio.createFile('index.html', starterHtml);
          window.ConfigStudio.showNotification('Файл index.html создан!', 'success');
        };
      }

      const phpBtn = wrapper.querySelector('#devkit-create-php');
      if (phpBtn) {
        phpBtn.onclick = async () => {
          const starterPhp = '<?php\nheader("Content-Type: text/html; charset=utf-8");\n$time = date("H:i:s d.m.Y");\n$phpVersion = phpversion();\n?>\n<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <title>PHP Сервер — Web DevKit</title>\n  <script src="https://cdn.tailwindcss.com"></script>\n</head>\n<body class="bg-slate-900 text-white min-h-screen flex items-center justify-center p-6">\n  <div class="max-w-md p-6 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl text-center">\n    <div class="text-4xl mb-3">🐘</div>\n    <h2 class="text-xl font-bold mb-2">PHP Выполняется на сервере</h2>\n    <p class="text-sm text-slate-300 mb-4">Время сервера: <span class="font-mono text-emerald-400"><?= $time ?></span></p>\n    <p class="text-xs text-slate-400">Версия PHP: <?= $phpVersion ?></p>\n  </div>\n</body>\n</html>';
          await window.ConfigStudio.createFile('index.php', starterPhp);
          window.ConfigStudio.showNotification('Файл index.php создан! Запустите сервер кнопкой выше для выполнения PHP.', 'info');
        };
      }

      const blueprintsLaunchpadBtn = wrapper.querySelector('#devkit-open-blueprints');
      if (blueprintsLaunchpadBtn) {
        previewUiControllers.push(
          cs.ui.renderButton(blueprintsLaunchpadBtn, {
            label: '📐 Открыть библиотеку шаблонов (Blueprints)',
            variant: 'secondary',
            size: 'sm',
            className: 'w-full',
            onClick: () => openBlueprintsModal()
          })
        );
      }
    }
  }

  function updateFrameSize() {
    const iframe = document.getElementById('web-devkit-frame');
    if (!iframe) return;
    if (deviceMode === 'desktop') iframe.style.width = '1280px';
    else if (deviceMode === 'tablet') iframe.style.width = '768px';
    else if (deviceMode === 'mobile') iframe.style.width = '375px';
    else iframe.style.width = '100%';
  }

  function getCurrentEditorContent() {
    try {
      const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
      if (editor && typeof editor.getValue === 'function') {
        const val = editor.getValue();
        if (typeof val === 'string') return val;
      }
    } catch (_) {}
    if (typeof window.ConfigStudio.getActiveContent === 'function') {
      try {
        const val = window.ConfigStudio.getActiveContent();
        if (typeof val === 'string') return val;
      } catch (_) {}
    }
    const file = window.ConfigStudio.getActiveFile ? window.ConfigStudio.getActiveFile() : null;
    return file ? (file.content || '') : '';
  }

  function applyContentToIframe(iframe, htmlContent) {
    if (!iframe) return;
    let scrollX = 0;
    let scrollY = 0;
    try {
      if (iframe.contentWindow) {
        scrollX = iframe.contentWindow.scrollX || iframe.contentWindow.pageXOffset || 0;
        scrollY = iframe.contentWindow.scrollY || iframe.contentWindow.pageYOffset || 0;
      }
    } catch (_) {}

    iframe.removeAttribute('src');
    iframe.srcdoc = htmlContent;

    const restoreScroll = () => {
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.scrollTo(scrollX, scrollY);
        }
      } catch (_) {}
    };

    iframe.onload = restoreScroll;
    setTimeout(restoreScroll, 40);
  }

  async function verifyServerProcessAlive() {
    if (!serverProcess || typeof cs.listProcesses !== 'function') return true;
    try {
      const procs = await cs.listProcesses();
      const found = (procs || []).find((p) => p.id === serverProcess?.id && p.status === 'running');
      if (found) return true;

      const deadId = serverProcess.id;
      let logs = '';
      if (typeof cs.getProcessLogs === 'function') {
        logs = (await cs.getProcessLogs(deadId)) || '';
      }
      serverProcess = null;
      serverMode = 'php';
      serverRootId = '';
      const snippet = logs.trim().slice(-240);
      cs.showNotification?.(
        `Локальный сервер неожиданно остановился${snippet ? `: ${snippet}` : '.'}`,
        'error'
      );
      if (previewActive) {
        const container = document.getElementById('web-devkit-preview-panel');
        if (container) renderPreviewUI(container, activePreviewFile);
      }
      return false;
    } catch (_) {
      return true;
    }
  }

  function loadIframeContent(iframe, overrideContent = null, explicitFile = null, options = {}) {
    const file = explicitFile || cs.getActiveFile?.() || activePreviewFile;
    if (!file || !iframe) return;

    const lower = (file.path || file.name || '').toLowerCase();
    const isPhp = lower.endsWith('.php') || lower.endsWith('.phtml');
    const configuredPort = getSettings().serverPort || DEFAULT_SETTINGS.serverPort;

    if (serverProcess) {
      if (isPhp && serverMode === 'static') {
        iframe.removeAttribute('src');
        iframe.srcdoc = `
          <!DOCTYPE html>
          <html>
          <head><meta charset="utf-8"><script src="https://cdn.tailwindcss.com"></script></head>
          <body class="bg-gray-900 text-white flex flex-col items-center justify-center h-screen p-6 text-center font-sans">
            <div class="max-w-md p-6 bg-gray-800 rounded-2xl border border-amber-500/40 shadow-xl">
              <div class="text-4xl mb-3">⚠️</div>
              <h3 class="text-base font-bold mb-2">Статический сервер (без PHP)</h3>
              <p class="text-xs text-gray-300 mb-3">Сейчас запущен встроенный статический HTTP-сервер на порту <span class="font-mono text-amber-400">:${serverProcess.port || serverPort}</span>, потому что <span class="font-mono">php</span> не найден в системе.</p>
              <p class="text-[11px] text-gray-400">Для выполнения <span class="font-mono">.php</span> скриптов установите PHP CLI (<span class="font-mono text-emerald-400">php</span>) на сервере Config Studio и перезапустите сервер превью.</p>
            </div>
          </body>
          </html>
        `;
        return;
      }

      const urls = buildServerPreviewUrls(serverProcess, file, {
        bustCache: Boolean(options.bustCache),
      });
      iframe.onload = null;
      iframe.onerror = () => {
        void verifyServerProcessAlive();
      };
      iframe.removeAttribute('srcdoc');
      iframe.src = urls.iframeUrl;
      if (options.bustCache) {
        void verifyServerProcessAlive();
      }
    } else {
      if (isPhp) {
        iframe.removeAttribute('src');
        iframe.srcdoc = `
          <!DOCTYPE html>
          <html>
          <head><meta charset="utf-8"><script src="https://cdn.tailwindcss.com"></script></head>
          <body class="bg-gray-900 text-white flex flex-col items-center justify-center h-screen p-6 text-center font-sans">
            <div class="max-w-sm p-6 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl">
              <div class="text-4xl mb-3">🐘</div>
              <h3 class="text-base font-bold mb-2">Требуется запуск сервера</h3>
              <p class="text-xs text-gray-400 mb-4">Для выполнения PHP скриптов запустите веб-сервер кнопкой в панели сверху.</p>
              <div class="text-[11px] font-mono text-emerald-400 bg-gray-900 p-2 rounded">php -S 127.0.0.1:${configuredPort}</div>
            </div>
          </body>
          </html>
        `;
      } else {
        const content = typeof overrideContent === 'string'
          ? overrideContent
          : (getCurrentEditorContent() || file.content || '');
        applyContentToIframe(iframe, content);
      }
    }
  }

  function refreshPreview(explicitFile = null, options = {}) {
    const iframe = document.getElementById('web-devkit-frame');
    if (iframe) loadIframeContent(iframe, null, explicitFile, options);
  }

  function scheduleRealtimeUpdate() {
    if (!previewActive || !realtimeEnabled) return;
    if (realtimeDebounceTimer) {
      clearTimeout(realtimeDebounceTimer);
    }
    realtimeDebounceTimer = setTimeout(() => {
      performRealtimeUpdate();
    }, 75);
  }

  function performRealtimeUpdate() {
    const iframe = document.getElementById('web-devkit-frame');
    if (!iframe) return;

    const file = activePreviewFile || (cs.getActiveFile ? cs.getActiveFile() : null);
    if (!file || !isWebFile(file)) return;

    if (serverProcess) return;

    const lower = (file.path || file.name || '').toLowerCase();
    const isPhp = lower.endsWith('.php') || lower.endsWith('.phtml');

    const content = getCurrentEditorContent();

    // 1. Live update tab title in Chrome bar
    const meta = extractPageMeta(content);
    const tabTitleEl = document.getElementById('web-devkit-tab-title');
    if (tabTitleEl && meta.title) {
      tabTitleEl.textContent = meta.title;
    }

    // 2. Live update IFrame content with scroll preservation
    if (!isPhp) {
      applyContentToIframe(iframe, content);
    }
  }

  function bindEditorRealtimeListener() {
    const editor = window.ConfigStudio.getEditor ? window.ConfigStudio.getEditor() : null;
    if (!editor) return false;

    const settings = getSettings();

    // 1. Clean up old listeners
    if (activeModelListener && typeof activeModelListener.dispose === 'function') {
      try { activeModelListener.dispose(); } catch (_) {}
      activeModelListener = null;
    }
    if (activeAutocloseListener && typeof activeAutocloseListener.dispose === 'function') {
      try { activeAutocloseListener.dispose(); } catch (_) {}
      activeAutocloseListener = null;
    }
    if (activeLinterInstance && typeof activeLinterInstance.dispose === 'function') {
      try { activeLinterInstance.dispose(); } catch (_) {}
      activeLinterInstance = null;
    }

    // 2. Bind Live Preview Keystroke listener
    const model = typeof editor.getModel === 'function' ? editor.getModel() : null;
    if (model && typeof model.onDidChangeContent === 'function') {
      activeModelListener = model.onDidChangeContent(() => {
        scheduleRealtimeUpdate();
      });
    } else if (typeof editor.onDidChangeModelContent === 'function') {
      activeModelListener = editor.onDidChangeModelContent(() => {
        scheduleRealtimeUpdate();
      });
    }

    // 3. Bind Auto-Closing Tags and DOM Structure Linter per settings
    if (settings.autocloseTags !== false) {
      activeAutocloseListener = registerAutoClosingTags(editor);
    }
    if (settings.domLinter !== false) {
      activeLinterInstance = registerDomLinter(editor);
    } else {
      const monaco = cs.getMonaco ? cs.getMonaco() : null;
      if (model && monaco?.editor?.setModelMarkers) {
        monaco.editor.setModelMarkers(model, 'web-devkit-dom-linter', []);
      }
    }

    // 4. Bind Model Switching
    if (typeof editor.onDidChangeModel === 'function' && !editorModelChangeBound) {
      editorModelChangeBound = true;
      editor.onDidChangeModel(() => {
        bindEditorRealtimeListener();
        if (previewActive) {
          const container = document.getElementById('web-devkit-preview-panel');
          if (container) renderPreviewUI(container, cs.getActiveFile?.() || activePreviewFile);
        }
      });
    }

    return Boolean(activeModelListener);
  }

  function initEditorRealtime() {
    if (!bindEditorRealtimeListener()) {
      let attempts = 0;
      const timer = setInterval(() => {
        attempts++;
        if (bindEditorRealtimeListener() || attempts >= 20) {
          clearInterval(timer);
        }
      }, 350);
    }
  }

  async function startServer(explicitFile = null) {
    const targetFile = explicitFile || activePreviewFile || cs.getActiveFile?.() || lastWebFile;
    const rootId = targetFile?.root || '';
    const configuredPort = getSettings().serverPort || DEFAULT_SETTINGS.serverPort;

    if (serverProcess?.id) {
      try {
        await cs.stopProcess(serverProcess.id);
      } catch (_) {}
      serverProcess = null;
    }

    const lower = ((targetFile && (targetFile.path || targetFile.name)) || '').toLowerCase();
    const isPhpFile = lower.endsWith('.php') || lower.endsWith('.phtml');

    cs.showNotification(`Запуск веб-сервера (целевой порт ${configuredPort})...`, 'info');

    try {
      const proc = await cs.startProcess({
        pluginId,
        mode: 'process',
        command: 'php',
        args: ['-S', '127.0.0.1:{port}'],
        port: configuredPort,
        autoPort: true,
        waitReady: true,
        rootId,
      });
      serverProcess = proc;
      serverPort = proc.port || configuredPort;
      serverRootId = rootId;
      serverMode = proc.mode === 'static' ? 'static' : 'php';
      const portNote = serverPort !== configuredPort ? ` (порт ${configuredPort} был занят)` : '';
      cs.showNotification(`PHP-сервер запущен на порту ${serverPort}${portNote}`, 'success');
      refreshPreview(targetFile, { bustCache: true });
      return;
    } catch (_phpErr) {
      try {
        const proc = await cs.startProcess({
          pluginId,
          mode: 'static',
          port: configuredPort,
          autoPort: true,
          rootId,
        });
        serverProcess = proc;
        serverPort = proc.port || configuredPort;
        serverRootId = rootId;
        serverMode = 'static';
        const portNote = serverPort !== configuredPort ? ` (порт ${configuredPort} был занят)` : '';
        if (isPhpFile) {
          cs.showNotification(
            `PHP не найден в системе — запущен встроенный статический сервер (:${serverPort})${portNote}. PHP-скрипты выполняться не будут.`,
            'warning'
          );
        } else {
          cs.showNotification(
            `Встроенный статический сервер запущен на порту ${serverPort}${portNote}`,
            'success'
          );
        }
        refreshPreview(targetFile, { bustCache: true });
      } catch (staticErr) {
        cs.showNotification(`Не удалось запустить сервер: ${staticErr?.message || staticErr}`, 'error');
      }
    }
  }

  async function stopServer() {
    if (serverProcess && serverProcess.id) {
      await cs.stopProcess(serverProcess.id);
      serverProcess = null;
      serverMode = 'php';
      serverRootId = '';
      cs.showNotification('Сервер остановлен', 'info');
      refreshPreview(activePreviewFile);
    }
  }

  window.ConfigStudio.onFileSave((file) => {
    if (file) {
      activePreviewFile = file;
      if (isWebFile(file)) lastWebFile = file;
    }
    if (previewActive) {
      refreshPreview(file || activePreviewFile, { bustCache: Boolean(serverProcess) });
    }
  });

  window.ConfigStudio.onFileOpen((file) => {
    if (file) {
      activePreviewFile = file;
      if (isWebFile(file)) lastWebFile = file;
    }
    bindEditorRealtimeListener();

    const fileRoot = file?.root || '';
    if (serverProcess && fileRoot && serverRootId !== fileRoot) {
      void (async () => {
        await startServer(file);
        if (previewActive) {
          const container = document.getElementById('web-devkit-preview-panel');
          if (container) renderPreviewUI(container, file);
        }
      })();
      return;
    }

    if (previewActive) {
      const container = document.getElementById('web-devkit-preview-panel');
      if (container) renderPreviewUI(container, file);
    }
  });

  // Initialize real-time listeners for Monaco Editor
  initEditorRealtime();

  console.log('[WebDevKit v1.5.4] Plugin loaded with Proxied Dev/Static Server, Real-Time Preview, HTML5/PHP Dictionaries, Auto-Closing Tags, DOM Linter, and Configurable Blueprints.');
})();
