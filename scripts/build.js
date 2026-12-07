const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const files = ['index.html', 'styles.css', 'app.js', 'about.html', 'features.html'];
const apiBaseUrl = process.env.API_BASE_URL || '';

if (apiBaseUrl && !/^https?:\/\/[^/]+$/i.test(apiBaseUrl)) {
  throw new Error('API_BASE_URL must be an origin such as https://api.example.com.');
}

fs.mkdirSync(dist, { recursive: true });
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(dist, file));
fs.copyFileSync(path.join(root, 'node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js'), path.join(dist, 'jspdf.umd.min.js'));
fs.copyFileSync(path.join(root, 'node_modules', 'jszip', 'dist', 'jszip.min.js'), path.join(dist, 'jszip.min.js'));
fs.writeFileSync(
  path.join(dist, 'config.js'),
  `window.ROOTED_API_BASE = ${JSON.stringify(apiBaseUrl)};\n`
);
