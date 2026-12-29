const esbuild = require('esbuild');

esbuild.buildSync({
  entryPoints: ['src/card.js'],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: true,
  loader: { '.css': 'text' },
  outfile: 'toilet-card.js',
});
console.log('BUILD_OK: toilet-card.js');
