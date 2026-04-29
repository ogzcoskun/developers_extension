# 🔐 MyPassword - Chrome Extension

Kişisel şifre yöneticisi Chrome Extension'ı. 1Password benzeri bir deneyim sunar ve tüm verilerinizi tarayıcı içinde güvenli bir şekilde saklar.

## ✨ Özellikler

- 🔒 Güvenli şifre saklama (şifreleme ile)
- 🌐 Mevcut sayfanın bilgilerini otomatik alma
- 🔍 Şifre arama özelliği
- 📋 Kullanıcı adı ve şifre kopyalama
- 🎲 Rastgele güçlü şifre oluşturma
- ⚙️ Master şifre değiştirme
- 🎨 Modern ve kullanıcı dostu arayüz

## 📦 Kurulum

### Adım 1: Extension Dosyalarını Hazırlayın

1. Tüm dosyaların doğru konumda olduğundan emin olun:
   ```
   MyPassword/
   ├── manifest.json
   ├── popup.html
   ├── popup.css
   ├── popup.js
   ├── crypto.js
   ├── content.js
   ├── background.js
   ├── icons/
   │   ├── icon16.png
   │   ├── icon48.png
   │   └── icon128.png
   └── README.md
   ```

### Adım 2: Icon Dosyalarını Oluşturun

Icon dosyaları henüz yoksa:

1. `create-icons.html` dosyasını bir tarayıcıda açın
2. "İconları İndir" butonuna tıklayın
3. İndirilen icon dosyalarını `icons` klasörüne kopyalayın:
   - `icon16.png` → `icons/icon16.png`
   - `icon48.png` → `icons/icon48.png`
   - `icon128.png` → `icons/icon128.png`

**Alternatif:** İsterseniz kendi icon dosyalarınızı da kullanabilirsiniz. Sadece 16x16, 48x48 ve 128x128 piksel boyutlarında PNG dosyaları olduğundan emin olun.

### Adım 3: Chrome'a Extension'ı Yükleyin

1. **Chrome'u açın** ve adres çubuğuna şunu yazın:
   ```
   chrome://extensions/
   ```
   Veya menüden: **Üç nokta (⋮) → Diğer araçlar → Uzantılar**

2. **Geliştirici modunu açın:**
   - Sayfanın sağ üst köşesinde **"Geliştirici modu"** (Developer mode) anahtarını açın

3. **Extension'ı yükleyin:**
   - **"Paketlenmemiş uzantı yükle"** (Load unpacked) butonuna tıklayın
   - `MyPassword` klasörünü seçin (tüm dosyaların bulunduğu klasör)
   - **"Klasör Seç"** (Select Folder) butonuna tıklayın

4. **Extension yüklendi!** 🎉
   - Tarayıcınızın üst kısmında (toolbar'da) MyPassword iconunu göreceksiniz

## 🚀 Kullanım

### İlk Giriş

1. Extension iconuna tıklayın
2. Varsayılan şifre: **`Pass123!`**
3. Şifreyi girin ve "Giriş Yap" butonuna tıklayın

### Şifre Ekleme

1. Extension'ı açın
2. **➕** (artı) butonuna tıklayın
3. Formu doldurun:
   - **Site Adı:** Örn: Gmail, Facebook
   - **Site URL:** Web sitesinin adresi
   - **Kullanıcı Adı/E-posta:** Giriş bilgisi
   - **Şifre:** Şifreniz veya "Rastgele Oluştur" ile güçlü bir şifre oluşturun
   - **Notlar:** İsteğe bağlı ek bilgiler
4. **"Mevcut Sayfayı Kullan"** butonu ile bulunduğunuz sayfanın bilgilerini otomatik alabilirsiniz
5. **"Kaydet"** butonuna tıklayın

### Şifreleri Görüntüleme ve Kullanma

1. Ana ekranda kayıtlı şifrelerinizi görürsünüz
2. Bir şifreye tıklayarak detaylarını görüntüleyebilirsiniz
3. **📋** butonları ile kullanıcı adı veya şifreyi kopyalayabilirsiniz
4. **👁️** butonu ile şifreyi görünür/gizli yapabilirsiniz

### Şifre Arama

- Ana ekrandaki arama kutusuna site adı, URL veya kullanıcı adı yazarak şifrelerinizi filtreleyebilirsiniz

### Şifre Düzenleme

1. Şifre detaylarını açın
2. **"Düzenle"** butonuna tıklayın
3. Bilgileri güncelleyin
4. **"Kaydet"** butonuna tıklayın

### Şifre Silme

1. Şifre detaylarını açın
2. **"Sil"** butonuna tıklayın
3. Onaylayın

### Master Şifre Değiştirme

1. Extension'ı açın
2. **⚙️** (ayarlar) butonuna tıklayın
3. Mevcut şifrenizi girin
4. Yeni şifrenizi iki kez girin
5. **"Şifreyi Değiştir"** butonuna tıklayın

**Not:** Şifre değiştirdiğinizde, tüm kayıtlı şifreleriniz yeni master şifre ile yeniden şifrelenir.

### Çıkış Yapma

- **🚪** (çıkış) butonuna tıklayarak güvenli bir şekilde çıkış yapabilirsiniz

## 🔒 Güvenlik

- Tüm şifreler master şifre ile şifrelenerek saklanır
- Master şifre hiçbir zaman düz metin olarak saklanmaz
- Veriler sadece tarayıcınızda (Chrome Storage) saklanır, dışarıya gönderilmez
- Her oturum için kimlik doğrulama gereklidir

**Önemli Notlar:**
- Master şifrenizi unutursanız, kayıtlı şifrelerinize erişemezsiniz
- Veriler sadece bu tarayıcıda saklanır, senkronize edilmez
- Tarayıcı verilerini temizlerseniz, tüm şifreleriniz silinir

## 🛠️ Teknik Detaylar

- **Manifest Version:** 3
- **Veri Depolama:** Chrome Storage API (local)
- **Şifreleme:** XOR tabanlı basit şifreleme (eğitim amaçlı)
- **Tarayıcı Desteği:** Chrome, Edge, Brave ve diğer Chromium tabanlı tarayıcılar

## 📝 Dosya Yapısı

```
MyPassword/
├── manifest.json          # Extension manifest dosyası
├── popup.html            # Ana popup arayüzü
├── popup.css             # Stil dosyası
├── popup.js              # Ana JavaScript mantığı
├── crypto.js             # Şifreleme fonksiyonları
├── content.js            # Content script (sayfa etkileşimi)
├── background.js         # Background service worker
├── create-icons.html     # Icon oluşturma aracı
├── icons/                # Extension iconları
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # Bu dosya
```

## 🐛 Sorun Giderme

### Extension görünmüyor
- `chrome://extensions/` sayfasında extension'ın etkin olduğundan emin olun
- Sayfayı yenileyin (F5)

### Şifre hatası alıyorum
- Varsayılan şifre: `Pass123!` (büyük/küçük harf duyarlı)
- Şifreyi değiştirdiyseniz yeni şifrenizi kullanın

### Şifreler kayboldu
- Tarayıcı verilerini temizlediyseniz şifreler silinmiş olabilir
- Chrome Storage'ı kontrol edin: `chrome://extensions/` → MyPassword → "Ayrıntılar" → "Depolama alanını görüntüle"

### Icon görünmüyor
- `icons` klasörünün ve içindeki PNG dosyalarının doğru konumda olduğundan emin olun
- Extension'ı yeniden yükleyin

## 📄 Lisans

Bu proje kişisel kullanım için oluşturulmuştur.

## 🤝 Katkıda Bulunma

Bu bir kişisel projedir, ancak önerileriniz için issue açabilirsiniz.

---

**Not:** Bu extension eğitim ve kişisel kullanım amaçlıdır. Kritik şifreler için profesyonel şifre yöneticileri kullanmanız önerilir.

