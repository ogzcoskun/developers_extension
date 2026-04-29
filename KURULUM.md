# 🚀 MyPassword Chrome Extension - Kurulum Kılavuzu

Bu kılavuz, MyPassword Chrome Extension'ını Chrome tarayıcınıza nasıl yükleyeceğinizi adım adım anlatır.

## 📋 Gereksinimler

- Google Chrome, Microsoft Edge veya Chromium tabanlı bir tarayıcı
- Tüm extension dosyalarının bulunduğu `MyPassword` klasörü

## 🔧 Kurulum Adımları

### 1️⃣ Icon Dosyalarını Oluşturun

Extension'ın düzgün çalışması için icon dosyalarına ihtiyacınız var. İki yöntemle icon oluşturabilirsiniz:

#### Yöntem 1: HTML Aracı ile (Önerilen)

1. `create-icons.html` dosyasını Chrome'da açın (dosyaya çift tıklayın veya Chrome'a sürükleyip bırakın)
2. Sayfa açıldığında iconlar otomatik oluşturulacak
3. **"İconları İndir"** butonuna tıklayın
4. İndirilen 3 dosyayı (`icon16.png`, `icon48.png`, `icon128.png`) `icons` klasörüne kopyalayın

#### Yöntem 2: Kendi Iconlarınızı Kullanın

1. `icons` klasörüne gidin
2. Şu isimlerde 3 PNG dosyası ekleyin:
   - `icon16.png` (16x16 piksel)
   - `icon48.png` (48x48 piksel)
   - `icon128.png` (128x128 piksel)

**Not:** Icon dosyaları olmadan extension çalışmayabilir!

### 2️⃣ Chrome'da Geliştirici Modunu Açın

1. Chrome'u açın
2. Adres çubuğuna şunu yazın ve Enter'a basın:
   ```
   chrome://extensions/
   ```
   
   **VEYA**
   
   Chrome menüsünden:
   - Sağ üst köşedeki **üç nokta (⋮)** butonuna tıklayın
   - **"Diğer araçlar"** (More tools) seçeneğine tıklayın
   - **"Uzantılar"** (Extensions) seçeneğine tıklayın

3. Sayfanın sağ üst köşesinde **"Geliştirici modu"** (Developer mode) anahtarını bulun
4. Anahtarı **açık** konuma getirin (mavi olmalı)

### 3️⃣ Extension'ı Yükleyin

1. **"Paketlenmemiş uzantı yükle"** (Load unpacked) butonuna tıklayın
   - Bu buton sayfanın sol üst köşesinde görünür

2. Açılan dosya seçici penceresinde:
   - `MyPassword` klasörünü bulun
   - Klasörü seçin (içine girmeyin, klasörün kendisini seçin)
   - **"Klasör Seç"** (Select Folder) butonuna tıklayın

3. Extension yüklendi! 🎉

### 4️⃣ Extension'ı Kontrol Edin

1. Chrome'un üst kısmında (toolbar'da) MyPassword iconunu görmelisiniz
2. Icon'a tıklayarak extension'ı açabilirsiniz
3. İlk giriş için varsayılan şifre: **`Pass123!`**

## ✅ Kurulum Tamamlandı!

Artık MyPassword extension'ını kullanmaya başlayabilirsiniz!

## 🔍 Sorun Giderme

### Extension görünmüyor

- `chrome://extensions/` sayfasında extension'ın listede olduğundan emin olun
- Extension'ın yanındaki anahtarın **açık** (mavi) olduğundan emin olun
- Sayfayı yenileyin (F5)

### Icon hatası alıyorum

- `icons` klasörünün içinde 3 PNG dosyası olduğundan emin olun
- Dosya isimlerinin tam olarak `icon16.png`, `icon48.png`, `icon128.png` olduğundan emin olun
- Extension'ı kaldırıp yeniden yükleyin

### "Hatalı manifest" hatası

- `manifest.json` dosyasının `MyPassword` klasörünün içinde olduğundan emin olun
- Tüm dosyaların doğru konumda olduğundan emin olun
- Dosya yapısını kontrol edin (README.md'deki dosya yapısına bakın)

### Extension çalışmıyor

- Chrome'u yeniden başlatın
- Extension'ı kaldırıp yeniden yükleyin
- Geliştirici konsolunu açın (F12) ve hataları kontrol edin

## 📞 Yardım

Sorun yaşıyorsanız:
1. `README.md` dosyasındaki "Sorun Giderme" bölümüne bakın
2. Chrome'un geliştirici konsolunu açın (F12) ve hataları kontrol edin
3. Extension'ı kaldırıp yeniden yüklemeyi deneyin

---

**İyi kullanımlar! 🔐**

