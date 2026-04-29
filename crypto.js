// Şifreleme fonksiyonları
// Basit bir şifreleme sistemi - gerçek uygulamalarda daha güvenli yöntemler kullanılmalı

class SimpleCrypto {
  // Metni şifrele
  static encrypt(text, password) {
    try {
      // Basit XOR tabanlı şifreleme (eğitim amaçlı)
      // Gerçek uygulamalarda Web Crypto API kullanılmalı
      let encrypted = '';
      for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        const passwordChar = password.charCodeAt(i % password.length);
        encrypted += String.fromCharCode(charCode ^ passwordChar);
      }
      return btoa(encrypted); // Base64 encode
    } catch (error) {
      console.error('Şifreleme hatası:', error);
      return null;
    }
  }

  // Metni çöz
  static decrypt(encryptedText, password) {
    try {
      const decoded = atob(encryptedText); // Base64 decode
      let decrypted = '';
      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i);
        const passwordChar = password.charCodeAt(i % password.length);
        decrypted += String.fromCharCode(charCode ^ passwordChar);
      }
      return decrypted;
    } catch (error) {
      console.error('Çözme hatası:', error);
      return null;
    }
  }

  // Şifre hash'i oluştur (basit)
  static hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 32bit integer'a çevir
    }
    return hash.toString();
  }

  // Rastgele şifre oluştur
  static generatePassword(length = 16) {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
  }
}

