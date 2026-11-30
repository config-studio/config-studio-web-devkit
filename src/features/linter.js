/**
 * Client-side DOM Structure Linter for Config Studio Monaco Editor
 * Analyzes HTML/PHP tag balancing, unclosed tags, and nesting mismatches.
 * Emits non-blocking Warning markers.
 */

import { VOID_ELEMENTS } from '../dictionaries/html5.js';

/**
 * Builds line offsets to convert character indices into 1-based lineNumber and column.
 */
export function buildLineOffsets(text) {
  const offsets = [0];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') {
      offsets.push(i + 1);
    }
  }
  return offsets;
}

export function getPositionFromIndex(offsets, index) {
  let low = 0;
  let high = offsets.length - 1;
  let line = 1;

  while (low <= high) {
    const mid = (low + high) >> 1;
    if (offsets[mid] <= index) {
      line = mid + 1;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  const column = index - offsets[line - 1] + 1;
  return { line, column };
}

/**
 * Validates DOM structure and returns an array of warning diagnostics.
 */
export function validateDomStructure(content) {
  if (!content || typeof content !== 'string') return [];

  const markers = [];
  const lineOffsets = buildLineOffsets(content);

  // Mask PHP blocks, comments, script and style bodies so internal code doesn't produce false positives
  let masked = content
    .replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length))
    .replace(/<\?(?:php)?[\s\S]*?\?>/gi, (m) => ' '.repeat(m.length))
    .replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, (m, body, offset) => {
      const startTagEnd = m.indexOf('>') + 1;
      const endTagStart = m.lastIndexOf('</script>');
      return m.slice(0, startTagEnd) + ' '.repeat(endTagStart - startTagEnd) + m.slice(endTagStart);
    })
    .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (m, body, offset) => {
      const startTagEnd = m.indexOf('>') + 1;
      const endTagStart = m.lastIndexOf('</style>');
      return m.slice(0, startTagEnd) + ' '.repeat(endTagStart - startTagEnd) + m.slice(endTagStart);
    });

  const tagRegex = /<(\/)?([a-zA-Z0-9\-]+)((?:\s+[^>]*?)?)(\/?)>/g;
  const stack = [];
  let match;

  while ((match = tagRegex.exec(masked)) !== null) {
    const fullMatch = match[0];
    const isClosing = match[1] === '/';
    const rawTag = match[2];
    const tag = rawTag.toLowerCase();
    const attrsPart = match[3] || '';
    const isSelfClosing = match[4] === '/' || attrsPart.trim().endsWith('/');
    const matchIndex = match.index;
    const matchLength = fullMatch.length;

    // Skip DOCTYPE and xml headers
    if (tag.startsWith('!') || tag.startsWith('?')) continue;

    // Void elements cannot have closing tags and are never pushed to stack
    if (VOID_ELEMENTS.has(tag)) {
      if (isClosing) {
        const pos = getPositionFromIndex(lineOffsets, matchIndex);
        markers.push({
          startLineNumber: pos.line,
          startColumn: pos.column,
          endLineNumber: pos.line,
          endColumn: pos.column + matchLength,
          message: `Тег <${tag}> является пустым (void) элементом и не должен иметь закрывающего тега </${tag}>`,
          severity: 'warning'
        });
      }
      continue;
    }

    if (isClosing) {
      if (stack.length === 0) {
        const pos = getPositionFromIndex(lineOffsets, matchIndex);
        markers.push({
          startLineNumber: pos.line,
          startColumn: pos.column,
          endLineNumber: pos.line,
          endColumn: pos.column + matchLength,
          message: `Лишний закрывающий тег </${rawTag}> без соответствующего открывающего тега`,
          severity: 'warning'
        });
        continue;
      }

      const top = stack[stack.length - 1];
      if (top.tag === tag) {
        stack.pop();
      } else {
        // Tag mismatch: check if the closing tag exists deeper in the stack
        let foundIndex = -1;
        for (let i = stack.length - 1; i >= 0; i--) {
          if (stack[i].tag === tag) {
            foundIndex = i;
            break;
          }
        }

        const pos = getPositionFromIndex(lineOffsets, matchIndex);

        if (foundIndex !== -1) {
          // Tag exists deeper: unclosed intermediate tags
          const skippedTags = stack.slice(foundIndex + 1).map(s => `<${s.rawTag}>`).join(', ');
          markers.push({
            startLineNumber: pos.line,
            startColumn: pos.column,
            endLineNumber: pos.line,
            endColumn: pos.column + matchLength,
            message: `Нарушение вложенности: закрыт </${rawTag}>, однако теги ${skippedTags} не были закрыты`,
            severity: 'warning'
          });
          stack.length = foundIndex; // Pop down to the matched tag
        } else {
          // Stray closing tag with no match
          markers.push({
            startLineNumber: pos.line,
            startColumn: pos.column,
            endLineNumber: pos.line,
            endColumn: pos.column + matchLength,
            message: `Неожиданный закрывающий тег </${rawTag}>: ожидался закрывающий тег </${top.rawTag}> (открыт на строке ${top.line})`,
            severity: 'warning'
          });
        }
      }
    } else {
      // Opening tag
      if (!isSelfClosing) {
        const pos = getPositionFromIndex(lineOffsets, matchIndex);
        stack.push({
          tag,
          rawTag,
          line: pos.line,
          column: pos.column,
          index: matchIndex,
          length: matchLength
        });
      }
    }
  }

  // Any remaining unclosed tags on the stack
  for (const item of stack) {
    markers.push({
      startLineNumber: item.line,
      startColumn: item.column,
      endLineNumber: item.line,
      endColumn: item.column + item.length,
      message: `Не закрыт парный тег <${item.rawTag}> (строка ${item.line})`,
      severity: 'warning'
    });
  }

  return markers;
}

/**
 * Registers Monaco model DOM linter with a 300ms debounce.
 */
export function registerDomLinter(editor) {
  if (!editor) return null;

  let debounceTimer = null;

  const performLint = () => {
    const model = editor.getModel();
    if (!model) return;

    const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
    if (!monaco || !monaco.editor || typeof monaco.editor.setModelMarkers !== 'function') return;

    const content = model.getValue();
    const uri = model.uri ? model.uri.toString().toLowerCase() : '';
    const lang = model.getLanguageId ? model.getLanguageId().toLowerCase() : '';

    const isWeb = ['html', 'htm', 'xhtml', 'php', 'phtml', 'svg'].includes(lang) ||
                  /\.(html|htm|xhtml|php|phtml|svg)$/i.test(uri);

    if (!isWeb) {
      monaco.editor.setModelMarkers(model, 'web-devkit-dom-linter', []);
      return;
    }

    const rawMarkers = validateDomStructure(content);

    // Map to Monaco markers format with MarkerSeverity.Warning (4)
    const monacoMarkers = rawMarkers.map(m => ({
      startLineNumber: m.startLineNumber,
      startColumn: m.startColumn,
      endLineNumber: m.endLineNumber,
      endColumn: m.endColumn,
      message: m.message,
      severity: monaco.MarkerSeverity ? monaco.MarkerSeverity.Warning : 4
    }));

    monaco.editor.setModelMarkers(model, 'web-devkit-dom-linter', monacoMarkers);
  };

  const listener = editor.onDidChangeModelContent(() => {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(performLint, 300);
  });

  // Run initial linting
  performLint();

  return {
    dispose: () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      if (listener && typeof listener.dispose === 'function') listener.dispose();
      const model = editor.getModel();
      const monaco = window.ConfigStudio ? window.ConfigStudio.getMonaco() : null;
      if (model && monaco && monaco.editor) {
        monaco.editor.setModelMarkers(model, 'web-devkit-dom-linter', []);
      }
    }
  };
}
