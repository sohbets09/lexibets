/* =========================================================
   languages.js — Yüklenecek dil config dosyaları
   YENİ DİL EKLEMEK İÇİN: aşağıya 1 satır ekle
   ========================================================= */
(function () {
  var files = [
    'data/english/config.js',
    'data/russian/config.js',
    'data/german/config.js'
    // 👇 Yeni dil buraya
    // 'data/german/config.js',
    // 'data/french/config.js',
    // 'data/spanish/config.js'
  ];

  var promises = files.map(function (src) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        console.warn('Language config not found:', src);
        resolve();
      };
      document.head.appendChild(s);
    });
  });

  window.LANGUAGES_LOADED = Promise.all(promises);
})();