// Background service worker
// Chrome Extension v3 için service worker

chrome.runtime.onInstalled.addListener(() => {
  console.log('MyPassword extension yüklendi');
});

// Extension icon'una tıklandığında
chrome.action.onClicked.addListener((tab) => {
  // Popup açılacak, burada özel bir işlem yapmaya gerek yok
});

