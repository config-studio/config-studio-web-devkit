/**
 * Auto-Closing Tags for Monaco Editor
 * Automatically inserts matching </tag> when user types '>' for non-void HTML elements,
 * keeping cursor positioned inside <tag>|</tag>.
 */

import { VOID_ELEMENTS } from '../dictionaries/html5.js';

let isAutoclosing = false;

export function registerAutoClosingTags(editor) {
  if (!editor || typeof editor.onDidChangeModelContent !== 'function') return null;

  return editor.onDidChangeModelContent((event) => {
    if (isAutoclosing) return;

    // Check if the user typed '>'
    const changes = event.changes;
    if (!changes || changes.length !== 1) return;
    const change = changes[0];
    if (change.text !== '>') return;

    const model = editor.getModel();
    if (!model) return;

    // Verify language is web-related (html, php, svg, etc.)
    const lang = model.getLanguageId ? model.getLanguageId().toLowerCase() : '';
    const isWebLang = ['html', 'htm', 'php', 'phtml', 'svg', 'vue', 'blade'].includes(lang);
    if (!isWebLang && lang) {
      // Check file extension if languageId isn't set to html/php
      const uri = model.uri ? model.uri.toString().toLowerCase() : '';
      const hasWebExt = /\.(html|htm|php|phtml|svg)$/.test(uri);
      if (!hasWebExt) return;
    }

    const pos = editor.getPosition();
    if (!pos) return;

    const lineContent = model.getLineContent(pos.lineNumber);
    // Everything on this line before cursor (including the '>' just typed)
    const textBefore = lineContent.substring(0, pos.column - 1);

    // Look for opening tag pattern immediately preceding cursor: e.g. <div ...> or <span>
    // Match <([a-zA-Z0-9\-]+)([^>]*)>$
    const tagMatch = textBefore.match(/<([a-zA-Z0-9\-]+)([^>]*)>$/);
    if (!tagMatch) return;

    const rawTag = tagMatch[1];
    const attrsPart = tagMatch[2] || '';
    const tagLower = rawTag.toLowerCase();

    // 1. Guard against closing tags </tag>
    if (textBefore.endsWith(`</${rawTag}>`)) return;

    // 2. Guard against self-closing tags <tag ... />
    if (attrsPart.trim().endsWith('/')) return;

    // 3. Guard against DOCTYPE and comments
    if (rawTag.startsWith('!') || rawTag.startsWith('?')) return;

    // 4. Guard against Void Elements (area, base, br, col, embed, hr, img, input, link, meta, param, source, track, wbr)
    if (VOID_ELEMENTS.has(tagLower)) return;

    // 5. Check if the closing tag is already immediately following cursor
    const textAfter = lineContent.substring(pos.column - 1);
    const expectedClosing = `</${rawTag}>`;
    if (textAfter.startsWith(expectedClosing)) return;

    // Insert closing tag and keep cursor in between <tag>|</tag>
    try {
      isAutoclosing = true;
      const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
      if (!monaco) {
        isAutoclosing = false;
        return;
      }

      const range = new monaco.Range(pos.lineNumber, pos.column, pos.lineNumber, pos.column);
      editor.executeEdits('web-devkit-autoclose', [
        {
          range: range,
          text: expectedClosing,
          forceMoveMarkers: false
        }
      ]);

      // Reposition cursor between tags
      editor.setPosition(pos);
    } catch (err) {
      console.warn('[WebDevKit] Auto-closing tag error:', err);
    } finally {
      isAutoclosing = false;
    }
  });
}
