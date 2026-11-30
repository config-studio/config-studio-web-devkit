import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDomStructure, buildLineOffsets, getPositionFromIndex } from '../src/features/linter.js';
import { VOID_ELEMENTS, HTML5_TAGS } from '../src/dictionaries/html5.js';
import { PHP_SUPERGLOBALS, PHP_FUNCTIONS } from '../src/dictionaries/php.js';
import { WEB_BLUEPRINTS } from '../src/dictionaries/blueprints.js';

test('DOM Linter: valid balanced HTML produces no warnings', () => {
  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Тест</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="container">
    <h1>Привет</h1>
    <p>Параграф с <img src="pic.png" alt="картинка"> и <br> переводом строки.</p>
  </div>
</body>
</html>`;

  const markers = validateDomStructure(html);
  assert.equal(markers.length, 0, `Expected 0 warnings, got: ${JSON.stringify(markers)}`);
});

test('DOM Linter: detects unclosed tag', () => {
  const html = `<div>
  <section>
    <p>Текст</p>
  <!-- section не закрыта -->
</div>`;

  const markers = validateDomStructure(html);
  assert.ok(markers.length > 0, 'Expected warnings for unclosed tag');
  const found = markers.some(m => m.message.includes('section'));
  assert.ok(found, `Expected message mentioning section, got: ${JSON.stringify(markers)}`);
});

test('DOM Linter: detects tag nesting mismatch', () => {
  const html = `<div class="box">
  <b><i>текст</b></i>
</div>`;

  const markers = validateDomStructure(html);
  assert.ok(markers.length > 0, 'Expected warnings for nesting mismatch');
  const mismatch = markers.some(m => m.message.includes('вложенности') || m.message.includes('закрыт </b'));
  assert.ok(mismatch, `Expected mismatch warning, got: ${JSON.stringify(markers)}`);
});

test('DOM Linter: detects stray closing tag', () => {
  const html = `<p>Параграф</p>
</div>`;

  const markers = validateDomStructure(html);
  assert.ok(markers.length > 0, 'Expected warning for stray </div>');
  assert.ok(markers.some(m => m.message.includes('Лишний закрывающий тег </div>')));
});

test('DOM Linter: ignores tags inside scripts and PHP tags', () => {
  const html = `<!DOCTYPE html>
<html>
<head>
  <script>
    if (a < 5 && b > 2) {
      console.log("<div>не тег</div>");
    }
  </script>
</head>
<body>
  <?php if ($count < 10): ?>
    <div>PHP блок</div>
  <?php endif; ?>
</body>
</html>`;

  const markers = validateDomStructure(html);
  assert.equal(markers.length, 0, `Expected 0 false positives for JS/PHP code, got: ${JSON.stringify(markers)}`);
});

test('HTML5 Dictionary: contains over 110 tags and correct void elements', () => {
  assert.ok(HTML5_TAGS.length >= 110, `Expected at least 110 tags, got ${HTML5_TAGS.length}`);
  assert.ok(VOID_ELEMENTS.has('img'));
  assert.ok(VOID_ELEMENTS.has('input'));
  assert.ok(VOID_ELEMENTS.has('br'));
  assert.ok(VOID_ELEMENTS.has('meta'));
  assert.ok(!VOID_ELEMENTS.has('div'));
  assert.ok(!VOID_ELEMENTS.has('p'));
});

test('PHP Dictionary: contains superglobals and standard library functions', () => {
  assert.ok(PHP_SUPERGLOBALS.some(s => s.name === '$_GET'));
  assert.ok(PHP_SUPERGLOBALS.some(s => s.name === '$_POST'));
  assert.ok(PHP_SUPERGLOBALS.some(s => s.name === '$_SERVER'));
  assert.ok(PHP_FUNCTIONS.length >= 70, `Expected >= 70 functions, got ${PHP_FUNCTIONS.length}`);
  assert.ok(PHP_FUNCTIONS.some(f => f.name === 'htmlspecialchars'));
  assert.ok(PHP_FUNCTIONS.some(f => f.name === 'json_encode'));
});

test('Web Blueprints: contains 5 starter templates', () => {
  assert.equal(WEB_BLUEPRINTS.length, 5);
  const ids = WEB_BLUEPRINTS.map(b => b.id);
  assert.ok(ids.includes('tailwind-landing'));
  assert.ok(ids.includes('auth-screen'));
  assert.ok(ids.includes('dashboard-layout'));
  assert.ok(ids.includes('php-rest-api'));
  assert.ok(ids.includes('html5-semantic-article'));
});
