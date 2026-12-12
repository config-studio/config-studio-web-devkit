import test from 'node:test';
import assert from 'node:assert/strict';
import { createHtmlCompletionProvider } from '../src/dictionaries/html5.js';
import { createPhpCompletionProvider } from '../src/dictionaries/php.js';

function makeMockModel(lines) {
  return {
    getLineContent(lineNumber) {
      return lines[lineNumber - 1] ?? '';
    },
    getWordUntilPosition(position) {
      const line = lines[position.lineNumber - 1] ?? '';
      const before = line.slice(0, position.column - 1);
      const match = before.match(/([a-zA-Z0-9_-]*)$/);
      const word = match ? match[1] : '';
      return {
        word,
        startColumn: position.column - word.length,
        endColumn: position.column,
      };
    },
  };
}

test('HTML5 completion replaces leading < on <br without double <<', () => {
  const provider = createHtmlCompletionProvider();
  const model = makeMockModel(['  <br']);
  const position = { lineNumber: 1, column: 6 }; // after "  <br"

  const result = provider.provideCompletionItems(model, position);
  const brItems = result.suggestions.filter((s) => s.filterText === '<br' || s.label === 'br' || s.label === '<br>');

  assert.equal(brItems.length, 1, 'Expected exactly 1 entry per tag when < is typed');
  assert.equal(brItems[0].label, '<br>');
  assert.equal(brItems[0].filterText, '<br');
  assert.equal(brItems[0].insertText, '<br />');
  assert.deepEqual(brItems[0].range, {
    startLineNumber: 1,
    endLineNumber: 1,
    startColumn: 3, // column of '<'
    endColumn: 6,
  });
});

test('HTML5 completion without leading < uses wordRange', () => {
  const provider = createHtmlCompletionProvider();
  const model = makeMockModel(['  di']);
  const position = { lineNumber: 1, column: 5 };

  const result = provider.provideCompletionItems(model, position);
  const divItem = result.suggestions.find((s) => s.label === 'div');
  assert.ok(divItem);
  assert.deepEqual(divItem.range, {
    startLineNumber: 1,
    endLineNumber: 1,
    startColumn: 3,
    endColumn: 5,
  });
});

test('PHP completion removes space trigger and handles $_ superglobals without double $$', () => {
  const provider = createPhpCompletionProvider();
  assert.ok(!provider.triggerCharacters.includes(' '), 'Space must not be a triggerCharacter');

  const model = makeMockModel(['<?php echo $_']);
  const position = { lineNumber: 1, column: 14 }; // after "$_"

  const result = provider.provideCompletionItems(model, position);
  const getItem = result.suggestions.find((s) => s.label === '$_GET');
  const postItem = result.suggestions.find((s) => s.label === '$_POST');
  const serverItem = result.suggestions.find((s) => s.label === '$_SERVER');

  assert.ok(getItem && postItem && serverItem, 'Expected superglobals on $_');
  assert.equal(getItem.filterText, '$_GET');
  assert.equal(getItem.insertText, '$_GET');
  assert.deepEqual(getItem.range, {
    startLineNumber: 1,
    endLineNumber: 1,
    startColumn: 12, // column of '$'
    endColumn: 14,
  });
  assert.equal(
    result.suggestions.some((s) => s.label === 'json_encode'),
    false,
    'Non-$ snippets/functions should not pollute $_ variable completions'
  );
});

test('PHP completion provides functions with wordRange', () => {
  const provider = createPhpCompletionProvider();
  const model = makeMockModel(['<?php json_']);
  const position = { lineNumber: 1, column: 12 };

  const result = provider.provideCompletionItems(model, position);
  const fnItem = result.suggestions.find((s) => s.label === 'json_encode');
  assert.ok(fnItem);
  assert.deepEqual(fnItem.range, {
    startLineNumber: 1,
    endLineNumber: 1,
    startColumn: 7,
    endColumn: 12,
  });
});
