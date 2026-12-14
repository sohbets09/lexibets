/* =========================================================
   quiz-data.js — QuizData Registry + Dynamic Loader
   ========================================================= */
window.QuizData = (function () {
  var store = {};
  var pending = {};

  return {
    register: function (lang, level, data) {
      if (!store[lang]) store[lang] = {};
      store[lang][level] = data;
    },
    has: function (lang, level) {
      return !!(store[lang] && store[lang][level]);
    },
    get: function (lang, level) {
      return (store[lang] && store[lang][level]) || null;
    },
    levels: function (lang) {
      return store[lang] ? Object.keys(store[lang]) : [];
    },
    load: function (lang, level) {
      var k = lang + '/' + level;
      if (this.has(lang, level)) return Promise.resolve(this.get(lang, level));
      if (pending[k]) return pending[k];

      var self = this;
      pending[k] = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'data/' + lang + '/' + level + '.js';
        s.async = true;
        s.onload = function () {
          delete pending[k];
          if (self.has(lang, level)) resolve(self.get(lang, level));
          else reject(new Error('Script loaded but no data registered: ' + k));
        };
        s.onerror = function () {
          delete pending[k];
          reject(new Error('Failed to load: ' + s.src));
        };
        document.head.appendChild(s);
      });
      return pending[k];
    }
  };
})();