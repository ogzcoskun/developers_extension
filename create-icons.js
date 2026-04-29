// Icon oluşturma scripti
// Çalıştırmak için: node create-icons.js

const fs = require('fs');
const path = require('path');

// Canvas kullanmak için node-canvas gerekiyor, ama daha basit bir yol:
// SVG icon oluşturup PNG'ye çevirmek yerine, basit bir çözüm:
// Kullanıcıya create-icons.html dosyasını açmasını söyleyelim

console.log('Icon oluşturma scripti');
console.log('Lütfen create-icons.html dosyasını bir tarayıcıda açın ve iconları indirin.');
console.log('Alternatif olarak, kendi icon dosyalarınızı icons/ klasörüne ekleyebilirsiniz:');
console.log('  - icon16.png (16x16 piksel)');
console.log('  - icon48.png (48x48 piksel)');
console.log('  - icon128.png (128x128 piksel)');

