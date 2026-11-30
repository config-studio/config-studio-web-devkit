const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');

async function build() {
  console.log('[Build] Building Web DevKit plugin bundle...');
  try {
    const entry = path.join(__dirname, 'src', 'index.js');
    if (!fs.existsSync(entry)) {
      console.error(`[Build] Entry file not found: ${entry}`);
      process.exit(1);
    }

    const outfile = path.join(__dirname, 'main.js');

    await esbuild.build({
      entryPoints: [entry],
      bundle: true,
      outfile: outfile,
      format: 'iife',
      globalName: 'ConfigStudioWebDevKitPlugin',
      target: ['es2020'],
      platform: 'browser',
      sourcemap: false,
    });

    const stat = fs.statSync(outfile);
    console.log(`[Build] Successfully generated main.js (${(stat.size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error('[Build] Build failed:', err);
    process.exit(1);
  }
}

build();
