import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SETTINGS,
  applyBlueprintsImport,
  exportBlueprintsPayload,
  getEffectiveBlueprints,
  getSettings,
  loadSettings,
  parseAndValidateBlueprintsImport,
  resetSettingsStoreForTests,
  saveSettings,
} from '../src/features/settings.js';
import { buildServerPreviewUrls, encodeRelativePath } from '../src/features/previewUrls.js';

test('Settings: defaults use port 8095 and load/save syncs store', async () => {
  resetSettingsStoreForTests();
  assert.equal(DEFAULT_SETTINGS.serverPort, 8095);

  let savedPayload = null;
  const mockCs = {
    async getPluginSettings() {
      return { serverPort: 8102, autocloseTags: false };
    },
    async savePluginSettings(_id, data) {
      savedPayload = data;
    },
  };

  const loaded = await loadSettings(mockCs);
  assert.equal(loaded.serverPort, 8102);
  assert.equal(loaded.autocloseTags, false);
  assert.equal(loaded.domLinter, true);

  await saveSettings(mockCs, {
    customBlueprints: [
      {
        id: 'my-card',
        name: 'My Card',
        description: 'Custom HTML card',
        filename: 'card.html',
        badge: 'Custom',
        icon: 'zap',
        content: '<div>custom</div>',
      },
    ],
  });
  assert.equal(savedPayload.customBlueprints.length, 1);
  assert.equal(getSettings().customBlueprints[0].id, 'my-card');
});

test('Blueprints: getEffectiveBlueprints applies hidden, overrides and custom items', () => {
  const effective = getEffectiveBlueprints({
    hiddenBlueprints: ['auth-screen'],
    blueprintOverrides: {
      'tailwind-landing': {
        name: 'Custom Landing',
        content: '<h1>Overridden</h1>',
      },
    },
    customBlueprints: [
      {
        id: 'api-stub',
        name: 'API Stub',
        description: 'Stub',
        filename: 'stub.php',
        badge: 'PHP',
        icon: 'server',
        content: '<?php echo "ok";',
      },
    ],
  });

  assert.equal(effective.some((b) => b.id === 'auth-screen'), false);
  const landing = effective.find((b) => b.id === 'tailwind-landing');
  assert.equal(landing.name, 'Custom Landing');
  assert.equal(landing.content, '<h1>Overridden</h1>');
  assert.equal(landing.isBuiltin, true);
  assert.equal(landing.isOverridden, true);

  const custom = effective.find((b) => b.id === 'api-stub');
  assert.equal(custom.isCustom, true);
  assert.equal(custom.isBuiltin, false);
});

test('Blueprints Export/Import: validates JSON, supports merge & replace, rejects invalid payloads', () => {
  const exported = exportBlueprintsPayload({
    serverPort: 8095,
    hiddenBlueprints: ['dashboard-layout'],
    blueprintOverrides: { 'php-rest-api': { badge: 'REST v2' } },
    customBlueprints: [
      {
        id: 'starter',
        name: 'Starter',
        description: 'Desc',
        filename: 'starter.html',
        badge: 'Custom',
        icon: 'zap',
        content: '<!DOCTYPE html><html></html>\n',
      },
    ],
  });

  const jsonText = JSON.stringify(exported, null, 2);
  const parsed = parseAndValidateBlueprintsImport(jsonText);
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.summary, { customCount: 1, overrideCount: 1, hiddenCount: 1 });

  const merged = applyBlueprintsImport(
    {
      serverPort: 8111,
      hiddenBlueprints: ['auth-screen'],
      customBlueprints: [
        {
          id: 'existing',
          name: 'Existing',
          description: '',
          filename: 'existing.html',
          badge: 'Свой',
          icon: 'file-text',
          content: '<p>keep</p>',
        },
      ],
    },
    parsed.data,
    'merge'
  );
  assert.equal(merged.serverPort, 8111);
  assert.deepEqual(merged.hiddenBlueprints, ['auth-screen', 'dashboard-layout']);
  assert.equal(merged.customBlueprints.length, 2);

  const replaced = applyBlueprintsImport(merged, {
    hiddenBlueprints: [],
    blueprintOverrides: {},
    customBlueprints: parsed.data.customBlueprints,
  }, 'replace');
  assert.equal(replaced.serverPort, 8111);
  assert.equal(replaced.hiddenBlueprints.length, 0);
  assert.equal(replaced.customBlueprints.length, 1);

  assert.equal(parseAndValidateBlueprintsImport('{bad json').ok, false);
  assert.equal(parseAndValidateBlueprintsImport('{"schemaVersion": 99}').ok, false);
  assert.equal(
    parseAndValidateBlueprintsImport('{"schemaVersion": 1, "customBlueprints": [{"name": "No ID"}]}').ok,
    false
  );
});

test('Preview URLs: encodes subpaths, spaces and parentheses cleanly with cache busting', () => {
  assert.equal(encodeRelativePath('sub dir\\index(1).html'), 'sub%20dir/index(1).html');
  assert.equal(encodeRelativePath('/root/test page.php'), 'root/test%20page.php');

  const urls = buildServerPreviewUrls(
    {
      port: 8096,
      proxyUrl: '/api/plugin-processes/proc_123/p/tok456/',
    },
    {
      name: 'index(1).html',
      path: 'sub dir/index(1).html',
    },
    { bustCache: true, timestamp: 1700000000 }
  );

  assert.equal(
    urls.iframeUrl,
    '/api/plugin-processes/proc_123/p/tok456/sub%20dir/index(1).html?_t=1700000000'
  );
  assert.equal(urls.displayUrl, 'http://127.0.0.1:8096/sub dir/index(1).html');
});
