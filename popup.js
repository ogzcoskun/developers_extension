// Ana popup JavaScript dosyası

const DEFAULT_PASSWORD = 'Pass123!';
let currentPassword = '';
let passwords = [];
let editingPasswordId = null;

// DOM yüklendiğinde
document.addEventListener('DOMContentLoaded', async () => {
  await initializeApp();
  setupEventListeners();
});

// Uygulamayı başlat
async function initializeApp() {
  // Varsayılan şifreyi kontrol et
  const storedPasswordHash = await chrome.storage.local.get(['masterPasswordHash']);
  
  if (!storedPasswordHash.masterPasswordHash) {
    // İlk kullanım - varsayılan şifreyi kaydet
    const hash = SimpleCrypto.hashPassword(DEFAULT_PASSWORD);
    await chrome.storage.local.set({ masterPasswordHash: hash });
  }

  // Oturum kontrolü
  const session = await chrome.storage.session.get(['isAuthenticated']);
  if (session.isAuthenticated) {
    showMainScreen();
    await loadPasswords();
  } else {
    showLoginScreen();
  }
}

// Event listener'ları kur
function setupEventListeners() {
  // Giriş ekranı
  document.getElementById('loginBtn').addEventListener('click', handleLogin);
  document.getElementById('loginPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });

  // Ana ekran
  document.getElementById('addPasswordBtn').addEventListener('click', () => openPasswordModal());
  document.getElementById('settingsBtn').addEventListener('click', () => openSettingsModal());
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  document.getElementById('searchInput').addEventListener('input', handleSearch);

  // Modal'lar
  document.getElementById('closeModal').addEventListener('click', closePasswordModal);
  document.getElementById('cancelBtn').addEventListener('click', closePasswordModal);
  document.getElementById('savePasswordBtn').addEventListener('click', savePassword);
  document.getElementById('getCurrentPageBtn').addEventListener('click', getCurrentPageInfo);
  document.getElementById('generatePasswordBtn').addEventListener('click', generateRandomPassword);
  document.getElementById('togglePasswordVisibility').addEventListener('click', togglePasswordVisibility);

  // Detay modal
  document.getElementById('closeDetailModal').addEventListener('click', closePasswordDetailModal);
  document.getElementById('closeDetailBtn').addEventListener('click', closePasswordDetailModal);
  document.getElementById('editPasswordBtn').addEventListener('click', editPassword);
  document.getElementById('deletePasswordBtn').addEventListener('click', deletePassword);
  document.getElementById('toggleDetailPassword').addEventListener('click', toggleDetailPasswordVisibility);
  
  // Copy butonları
  document.querySelectorAll('.btn-copy').forEach(btn => {
    btn.addEventListener('click', (e) => handleCopy(e.target.dataset.copy));
  });

  // Ayarlar modal
  document.getElementById('closeSettingsModal').addEventListener('click', closeSettingsModal);
  document.getElementById('cancelSettingsBtn').addEventListener('click', closeSettingsModal);
  document.getElementById('saveSettingsBtn').addEventListener('click', changePassword);
}

// Giriş yap
async function handleLogin() {
  const passwordInput = document.getElementById('loginPassword');
  const password = passwordInput.value;
  const errorMsg = document.getElementById('loginError');

  if (!password) {
    errorMsg.textContent = 'Lütfen şifre girin';
    errorMsg.classList.add('show');
    return;
  }

  // Şifreyi kontrol et
  const storedPasswordHash = await chrome.storage.local.get(['masterPasswordHash']);
  const inputHash = SimpleCrypto.hashPassword(password);

  if (inputHash === storedPasswordHash.masterPasswordHash) {
    currentPassword = password;
    await chrome.storage.session.set({ isAuthenticated: true });
    showMainScreen();
    await loadPasswords();
    passwordInput.value = '';
    errorMsg.classList.remove('show');
  } else {
    errorMsg.textContent = 'Hatalı şifre!';
    errorMsg.classList.add('show');
    passwordInput.value = '';
  }
}

// Çıkış yap
async function handleLogout() {
  await chrome.storage.session.clear();
  currentPassword = '';
  passwords = [];
  showLoginScreen();
}

// Ekranları göster/gizle
function showLoginScreen() {
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('mainScreen').classList.add('hidden');
}

function showMainScreen() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainScreen').classList.remove('hidden');
}

// Şifreleri yükle
async function loadPasswords() {
  const stored = await chrome.storage.local.get(['passwords']);
  if (stored.passwords) {
    // Şifreleri çöz
    passwords = JSON.parse(SimpleCrypto.decrypt(stored.passwords, currentPassword));
    renderPasswords();
  } else {
    passwords = [];
    renderPasswords();
  }
}

// Şifreleri kaydet
async function savePasswords() {
  const encrypted = SimpleCrypto.encrypt(JSON.stringify(passwords), currentPassword);
  await chrome.storage.local.set({ passwords: encrypted });
}

// Şifreleri render et
function renderPasswords(filteredPasswords = null) {
  const list = document.getElementById('passwordList');
  const emptyState = document.getElementById('emptyState');
  const displayPasswords = filteredPasswords || passwords;

  list.innerHTML = '';

  if (displayPasswords.length === 0) {
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  displayPasswords.forEach((pwd, index) => {
    const item = document.createElement('div');
    item.className = 'password-item';
    item.innerHTML = `
      <div class="password-item-header">
        <div>
          <div class="password-item-name">${escapeHtml(pwd.siteName)}</div>
          <div class="password-item-url">${escapeHtml(pwd.siteUrl)}</div>
        </div>
      </div>
    `;
    item.addEventListener('click', () => showPasswordDetail(pwd.id));
    list.appendChild(item);
  });
}

// Şifre ara
function handleSearch(e) {
  const query = e.target.value.toLowerCase();
  if (!query) {
    renderPasswords();
    return;
  }

  const filtered = passwords.filter(pwd => 
    pwd.siteName.toLowerCase().includes(query) ||
    pwd.siteUrl.toLowerCase().includes(query) ||
    (pwd.username && pwd.username.toLowerCase().includes(query))
  );
  renderPasswords(filtered);
}

// Şifre modal'ını aç
function openPasswordModal(passwordId = null) {
  editingPasswordId = passwordId;
  const modal = document.getElementById('passwordModal');
  const title = document.getElementById('modalTitle');
  
  if (passwordId) {
    title.textContent = 'Şifreyi Düzenle';
    const pwd = passwords.find(p => p.id === passwordId);
    if (pwd) {
      document.getElementById('siteName').value = pwd.siteName;
      document.getElementById('siteUrl').value = pwd.siteUrl;
      document.getElementById('username').value = pwd.username || '';
      document.getElementById('password').value = SimpleCrypto.decrypt(pwd.encryptedPassword, currentPassword);
      document.getElementById('notes').value = pwd.notes || '';
    }
  } else {
    title.textContent = 'Yeni Şifre Ekle';
    document.getElementById('siteName').value = '';
    document.getElementById('siteUrl').value = '';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('notes').value = '';
  }
  
  modal.classList.remove('hidden');
}

// Şifre modal'ını kapat
function closePasswordModal() {
  document.getElementById('passwordModal').classList.add('hidden');
  editingPasswordId = null;
}

// Şifre kaydet
async function savePassword() {
  const siteName = document.getElementById('siteName').value.trim();
  const siteUrl = document.getElementById('siteUrl').value.trim();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const notes = document.getElementById('notes').value.trim();

  if (!siteName || !siteUrl || !password) {
    alert('Lütfen site adı, URL ve şifre alanlarını doldurun');
    return;
  }

  const encryptedPassword = SimpleCrypto.encrypt(password, currentPassword);

  if (editingPasswordId) {
    // Düzenle
    const index = passwords.findIndex(p => p.id === editingPasswordId);
    if (index !== -1) {
      passwords[index] = {
        ...passwords[index],
        siteName,
        siteUrl,
        username,
        encryptedPassword,
        notes,
        updatedAt: new Date().toISOString()
      };
    }
  } else {
    // Yeni ekle
    passwords.push({
      id: Date.now().toString(),
      siteName,
      siteUrl,
      username,
      encryptedPassword,
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  await savePasswords();
  await loadPasswords();
  closePasswordModal();
}

// Mevcut sayfa bilgilerini al
async function getCurrentPageInfo() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const siteUrl = tab.url;
    const siteName = tab.title || new URL(siteUrl).hostname;
    
    document.getElementById('siteUrl').value = siteUrl;
    if (!document.getElementById('siteName').value) {
      document.getElementById('siteName').value = siteName;
    }
  } catch (error) {
    console.error('Sayfa bilgisi alınamadı:', error);
  }
}

// Rastgele şifre oluştur
function generateRandomPassword() {
  const password = SimpleCrypto.generatePassword(16);
  document.getElementById('password').value = password;
  document.getElementById('password').type = 'text';
}

// Şifre görünürlüğünü değiştir
function togglePasswordVisibility() {
  const input = document.getElementById('password');
  input.type = input.type === 'password' ? 'text' : 'password';
}

// Şifre detayını göster
function showPasswordDetail(passwordId) {
  const pwd = passwords.find(p => p.id === passwordId);
  if (!pwd) return;

  const modal = document.getElementById('passwordDetailModal');
  document.getElementById('detailTitle').textContent = pwd.siteName;
  document.getElementById('detailSiteName').textContent = pwd.siteName;
  document.getElementById('detailUrl').textContent = pwd.siteUrl;
  document.getElementById('detailUsername').textContent = pwd.username || '-';
  document.getElementById('detailPassword').value = SimpleCrypto.decrypt(pwd.encryptedPassword, currentPassword);
  document.getElementById('detailPassword').type = 'password';
  document.getElementById('detailNotes').textContent = pwd.notes || '-';
  
  // Copy butonlarına ID ekle
  document.querySelectorAll('.btn-copy').forEach(btn => {
    btn.dataset.passwordId = passwordId;
  });

  modal.classList.remove('hidden');
}

// Şifre detay modal'ını kapat
function closePasswordDetailModal() {
  document.getElementById('passwordDetailModal').classList.add('hidden');
}

// Şifre düzenle
function editPassword() {
  const passwordId = document.querySelector('.btn-copy').dataset.passwordId;
  closePasswordDetailModal();
  setTimeout(() => openPasswordModal(passwordId), 100);
}

// Şifre sil
async function deletePassword() {
  const passwordId = document.querySelector('.btn-copy').dataset.passwordId;
  if (confirm('Bu şifreyi silmek istediğinizden emin misiniz?')) {
    passwords = passwords.filter(p => p.id !== passwordId);
    await savePasswords();
    await loadPasswords();
    closePasswordDetailModal();
  }
}

// Detay şifre görünürlüğü
function toggleDetailPasswordVisibility() {
  const input = document.getElementById('detailPassword');
  input.type = input.type === 'password' ? 'text' : 'password';
}

// Kopyala
async function handleCopy(type) {
  const passwordId = document.querySelector('.btn-copy').dataset.passwordId;
  const pwd = passwords.find(p => p.id === passwordId);
  if (!pwd) return;

  let text = '';
  if (type === 'username') {
    text = pwd.username || '';
  } else if (type === 'password') {
    text = SimpleCrypto.decrypt(pwd.encryptedPassword, currentPassword);
  }

  try {
    await navigator.clipboard.writeText(text);
    alert('Kopyalandı!');
  } catch (error) {
    console.error('Kopyalama hatası:', error);
  }
}

// Ayarlar modal'ını aç
function openSettingsModal() {
  document.getElementById('settingsModal').classList.remove('hidden');
  document.getElementById('currentPassword').value = '';
  document.getElementById('newPassword').value = '';
  document.getElementById('confirmPassword').value = '';
  document.getElementById('settingsError').classList.remove('show');
  document.getElementById('settingsSuccess').classList.remove('show');
}

// Ayarlar modal'ını kapat
function closeSettingsModal() {
  document.getElementById('settingsModal').classList.add('hidden');
}

// Şifre değiştir
async function changePassword() {
  const currentPwd = document.getElementById('currentPassword').value;
  const newPwd = document.getElementById('newPassword').value;
  const confirmPwd = document.getElementById('confirmPassword').value;
  const errorMsg = document.getElementById('settingsError');
  const successMsg = document.getElementById('settingsSuccess');

  errorMsg.classList.remove('show');
  successMsg.classList.remove('show');

  // Validasyon
  if (!currentPwd || !newPwd || !confirmPwd) {
    errorMsg.textContent = 'Lütfen tüm alanları doldurun';
    errorMsg.classList.add('show');
    return;
  }

  if (newPwd !== confirmPwd) {
    errorMsg.textContent = 'Yeni şifreler eşleşmiyor';
    errorMsg.classList.add('show');
    return;
  }

  // Mevcut şifreyi kontrol et
  const storedPasswordHash = await chrome.storage.local.get(['masterPasswordHash']);
  const currentHash = SimpleCrypto.hashPassword(currentPwd);

  if (currentHash !== storedPasswordHash.masterPasswordHash) {
    errorMsg.textContent = 'Mevcut şifre hatalı';
    errorMsg.classList.add('show');
    return;
  }

  // Şifreleri yeniden şifrele
  const oldPassword = currentPassword;
  const newPasswordHash = SimpleCrypto.hashPassword(newPwd);
  
  // Tüm şifreleri yeni şifre ile yeniden şifrele
  if (passwords.length > 0) {
    passwords = passwords.map(pwd => {
      // Eski şifre ile çöz
      const decryptedPassword = SimpleCrypto.decrypt(pwd.encryptedPassword, oldPassword);
      // Yeni şifre ile şifrele
      return {
        ...pwd,
        encryptedPassword: SimpleCrypto.encrypt(decryptedPassword, newPwd)
      };
    });

    await savePasswords();
  }

  // Master şifreyi güncelle
  await chrome.storage.local.set({ masterPasswordHash: newPasswordHash });
  currentPassword = newPwd;

  successMsg.textContent = 'Şifre başarıyla değiştirildi!';
  successMsg.classList.add('show');

  setTimeout(() => {
    closeSettingsModal();
  }, 1500);
}

// HTML escape
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

