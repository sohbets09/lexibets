/* =========================================================
   lang-registry.js — Merkezi dil kayıt sistemi
   Her dil kendi config.js dosyasında kendini kaydeder
   ========================================================= */
window.LanguageRegistry = (function () {
  var languages = {};
  var order = [];

  function register(config) {
    if (!config || !config.code) {
      console.warn('LanguageRegistry: invalid config', config);
      return;
    }
    if (!languages[config.code]) order.push(config.code);
    languages[config.code] = config;
  }

  function get(code) { return languages[code] || null; }
  function all() { return order.map(function (c) { return languages[c]; }); }
  function enabled() { return all().filter(function (l) { return l.enabled !== false; }); }
  function count() { return order.length; }

  return {
    register: register,
    get: get,
    all: all,
    enabled: enabled,
    count: count
  };
})();