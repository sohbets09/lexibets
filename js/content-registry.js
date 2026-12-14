/* =========================================================
   content-registry.js — İçerik modül sistemi
   vocabulary, grammar, phrases, dialogues yükler
   ========================================================= */
window.ContentRegistry = (function () {
  'use strict';

  var content = {};
  var loaded = {};
  var loading = {};

  function register(lang, type, data) {
    if (!content[lang]) content[lang] = {};
    if (!content[lang][type]) content[lang][type] = {};
    Object.keys(data).forEach(function (key) {
      content[lang][type][key] = data[key];
    });
  }

  function get(lang, type) {
    return (content[lang] && content[lang][type]) || {};
  }

  function getItem(lang, type, id) {
    var obj = get(lang, type);
    return obj[id] || null;
  }

  function getList(lang, type) {
    var obj = get(lang, type);
    return Object.keys(obj).map(function (k) { return obj[k]; });
  }

  function has(lang, type) {
    return !!(content[lang] && content[lang][type] &&
      Object.keys(content[lang][type]).length);
  }

  function load(lang, type) {
    var key = lang + '::' + type;
    if (loaded[key]) return Promise.resolve(get(lang, type));
    if (loading[key]) return loading[key];

    loading[key] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'data/' + lang + '/' + type + '.js';
      s.async = true;
      s.onload = function () {
        delete loading[key];
        loaded[key] = true;
        if (has(lang, type)) resolve(get(lang, type));
        else reject(new Error('Content not registered: ' + key));
      };
      s.onerror = function () {
        delete loading[key];
        reject(new Error('Failed to load: ' + s.src));
      };
      document.head.appendChild(s);
    });
    return loading[key];
  }

  return {
    register: register,
    get: get,
    getItem: getItem,
    getList: getList,
    has: has,
    load: load
  };
})();