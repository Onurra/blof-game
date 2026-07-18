/* Blöf! — web dosyalarını www/ klasörüne kopyalar (Capacitor webDir="www").
   Kök dizindeki kaynak dosyaları alır, www/ altına temiz bir kopya üretir.
   node_modules, ios/, android/, capacitor.config.json gibi dosyalar kopyalanmaz. */
var fs = require('fs');
var path = require('path');

var root = __dirname;
var outDir = path.join(root, 'www');

// Kopyalanacak sabit web dosyaları
var files = [
  'index.html',
  'manifest.json',
  'sw.js',
  'sitemap.xml',
  'robots.txt',
  'privacy.html',
  'terms.html',
  'support.html'
];

// Kök dizindeki tüm PNG görsellerini (ikonlar, og-image) otomatik ekle
fs.readdirSync(root).forEach(function (f) {
  if (f.toLowerCase().slice(-4) === '.png') files.push(f);
});

// www/ klasörünü temizle ve yeniden oluştur
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

var copied = 0;
var missing = [];
files.forEach(function (f) {
  var src = path.join(root, f);
  if (!fs.existsSync(src)) { missing.push(f); return; }
  fs.copyFileSync(src, path.join(outDir, f));
  copied++;
});

console.log('✓ ' + copied + ' dosya www/ klasörüne kopyalandı.');
if (missing.length) console.warn('⚠ Bulunamadı: ' + missing.join(', '));
