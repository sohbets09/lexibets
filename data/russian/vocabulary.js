/* =========================================================
   data/russian/vocabulary.js
   10 kategori, ~180 kelime
   ========================================================= */
window.ContentRegistry.register('russian', 'vocabulary', {

  animals: {
    id: 'animals', name: 'Животные', nameNative: 'Haýwanlar', icon: '🐾',
    words: [
      { ru: 'кошка', tm: 'pişik', emoji: '🐱' },
      { ru: 'собака', tm: 'it', emoji: '🐶' },
      { ru: 'птица', tm: 'guş', emoji: '🐦' },
      { ru: 'рыба', tm: 'balyk', emoji: '🐟' },
      { ru: 'лошадь', tm: 'at', emoji: '🐴' },
      { ru: 'корова', tm: 'sygyr', emoji: '🐮' },
      { ru: 'овца', tm: 'goýun', emoji: '🐑' },
      { ru: 'лев', tm: 'ýolbars', emoji: '🦁' },
      { ru: 'тигр', tm: 'gaplaň', emoji: '🐯' },
      { ru: 'слон', tm: 'pil', emoji: '🐘' },
      { ru: 'обезьяна', tm: 'maýmyn', emoji: '🐵' },
      { ru: 'медведь', tm: 'aýy', emoji: '🐻' },
      { ru: 'заяц', tm: 'towşan', emoji: '🐰' },
      { ru: 'мышь', tm: 'syçan', emoji: '🐭' },
      { ru: 'змея', tm: 'ýylan', emoji: '🐍' },
      { ru: 'лягушка', tm: 'gurbaga', emoji: '🐸' },
      { ru: 'курица', tm: 'towuk', emoji: '🐔' },
      { ru: 'утка', tm: 'ördek', emoji: '🦆' },
      { ru: 'волк', tm: 'möjek', emoji: '🐺' },
      { ru: 'лиса', tm: 'tulki', emoji: '🦊' }
    ]
  },

  food: {
    id: 'food', name: 'Еда и напитки', nameNative: 'Iýmit & Içgi', icon: '🍎',
    words: [
      { ru: 'яблоко', tm: 'alma', emoji: '🍎' },
      { ru: 'хлеб', tm: 'çörek', emoji: '🍞' },
      { ru: 'вода', tm: 'suw', emoji: '💧' },
      { ru: 'молоко', tm: 'süýt', emoji: '🥛' },
      { ru: 'мясо', tm: 'et', emoji: '🍖' },
      { ru: 'рыба', tm: 'balyk', emoji: '🐟' },
      { ru: 'рис', tm: 'tüwi', emoji: '🍚' },
      { ru: 'яйцо', tm: 'ýumurtga', emoji: '🥚' },
      { ru: 'сыр', tm: 'peýnir', emoji: '🧀' },
      { ru: 'банан', tm: 'banan', emoji: '🍌' },
      { ru: 'апельсин', tm: 'apelsin', emoji: '🍊' },
      { ru: 'виноград', tm: 'üzüm', emoji: '🍇' },
      { ru: 'арбуз', tm: 'garpyz', emoji: '🍉' },
      { ru: 'помидор', tm: 'pomidor', emoji: '🍅' },
      { ru: 'картофель', tm: 'kartoşka', emoji: '🥔' },
      { ru: 'лук', tm: 'sogan', emoji: '🧅' },
      { ru: 'чай', tm: 'çaý', emoji: '🍵' },
      { ru: 'кофе', tm: 'kofe', emoji: '☕' },
      { ru: 'сок', tm: 'şire', emoji: '🧃' },
      { ru: 'торт', tm: 'tort', emoji: '🎂' }
    ]
  },

  family: {
    id: 'family', name: 'Семья', nameNative: 'Maşgala', icon: '👨‍👩‍👧',
    words: [
      { ru: 'мать', tm: 'ene', emoji: '👩' },
      { ru: 'отец', tm: 'kaka', emoji: '👨' },
      { ru: 'сестра', tm: 'uýa', emoji: '👧' },
      { ru: 'брат', tm: 'dogan', emoji: '👦' },
      { ru: 'бабушка', tm: 'mama', emoji: '👵' },
      { ru: 'дедушка', tm: 'baba', emoji: '👴' },
      { ru: 'сын', tm: 'ogul', emoji: '👶' },
      { ru: 'дочь', tm: 'gyz', emoji: '👶' },
      { ru: 'тётя', tm: 'däýza', emoji: '👩' },
      { ru: 'дядя', tm: 'aga', emoji: '👨' },
      { ru: 'жена', tm: 'aýal', emoji: '👰' },
      { ru: 'муж', tm: 'är', emoji: '🤵' },
      { ru: 'ребёнок', tm: 'çaga', emoji: '👶' },
      { ru: 'семья', tm: 'maşgala', emoji: '👨‍👩‍👧' }
    ]
  },

  colors: {
    id: 'colors', name: 'Цвета', nameNative: 'Reňkler', icon: '🎨',
    words: [
      { ru: 'красный', tm: 'gyzyl', emoji: '🔴' },
      { ru: 'синий', tm: 'gök', emoji: '🔵' },
      { ru: 'зелёный', tm: 'ýaşyl', emoji: '🟢' },
      { ru: 'жёлтый', tm: 'sary', emoji: '🟡' },
      { ru: 'чёрный', tm: 'gara', emoji: '⚫' },
      { ru: 'белый', tm: 'ak', emoji: '⚪' },
      { ru: 'оранжевый', tm: 'narynç', emoji: '🟠' },
      { ru: 'фиолетовый', tm: 'melewşe', emoji: '🟣' },
      { ru: 'розовый', tm: 'gülgüne', emoji: '🩷' },
      { ru: 'коричневый', tm: 'goňur', emoji: '🟤' },
      { ru: 'серый', tm: 'çal', emoji: '🩶' },
      { ru: 'золотой', tm: 'altyn', emoji: '🟡' }
    ]
  },

  numbers: {
    id: 'numbers', name: 'Числа', nameNative: 'Sanlar', icon: '🔢',
    words: [
      { ru: 'один', tm: 'bir', emoji: '1️⃣' },
      { ru: 'два', tm: 'iki', emoji: '2️⃣' },
      { ru: 'три', tm: 'üç', emoji: '3️⃣' },
      { ru: 'четыре', tm: 'dört', emoji: '4️⃣' },
      { ru: 'пять', tm: 'bäş', emoji: '5️⃣' },
      { ru: 'шесть', tm: 'alty', emoji: '6️⃣' },
      { ru: 'семь', tm: 'ýedi', emoji: '7️⃣' },
      { ru: 'восемь', tm: 'sekiz', emoji: '8️⃣' },
      { ru: 'девять', tm: 'dokuz', emoji: '9️⃣' },
      { ru: 'десять', tm: 'on', emoji: '🔟' },
      { ru: 'двадцать', tm: 'ýigrimi', emoji: '2️⃣0️⃣' },
      { ru: 'тридцать', tm: 'otuz', emoji: '3️⃣0️⃣' },
      { ru: 'пятьдесят', tm: 'elli', emoji: '5️⃣0️⃣' },
      { ru: 'сто', tm: 'ýüz', emoji: '💯' },
      { ru: 'тысяча', tm: 'müň', emoji: '🔢' },
      { ru: 'миллион', tm: 'million', emoji: '🔢' }
    ]
  },

  body: {
    id: 'body', name: 'Части тела', nameNative: 'Bedeniň agzalary', icon: '💪',
    words: [
      { ru: 'голова', tm: 'kelle', emoji: '👤' },
      { ru: 'волосы', tm: 'saç', emoji: '💇' },
      { ru: 'глаз', tm: 'göz', emoji: '👁️' },
      { ru: 'ухо', tm: 'gulak', emoji: '👂' },
      { ru: 'нос', tm: 'burun', emoji: '👃' },
      { ru: 'рот', tm: 'agyz', emoji: '👄' },
      { ru: 'зуб', tm: 'diş', emoji: '🦷' },
      { ru: 'язык', tm: 'dil', emoji: '👅' },
      { ru: 'рука', tm: 'gol', emoji: '💪' },
      { ru: 'кисть', tm: 'el', emoji: '✋' },
      { ru: 'палец', tm: 'barmak', emoji: '👆' },
      { ru: 'нога', tm: 'aýak', emoji: '🦵' },
      { ru: 'ступня', tm: 'daban', emoji: '🦶' },
      { ru: 'сердце', tm: 'ýürek', emoji: '❤️' }
    ]
  },

  calendar: {
    id: 'calendar', name: 'Дни и месяцы', nameNative: 'Günler & Aýlar', icon: '📅',
    words: [
      { ru: 'понедельник', tm: 'Duşenbe', emoji: '📅' },
      { ru: 'вторник', tm: 'Sişenbe', emoji: '📅' },
      { ru: 'среда', tm: 'Çarşenbe', emoji: '📅' },
      { ru: 'четверг', tm: 'Penşenbe', emoji: '📅' },
      { ru: 'пятница', tm: 'Anna', emoji: '📅' },
      { ru: 'суббота', tm: 'Şenbe', emoji: '📅' },
      { ru: 'воскресенье', tm: 'Ýekşenbe', emoji: '📅' },
      { ru: 'январь', tm: 'Ýanwar', emoji: '❄️' },
      { ru: 'февраль', tm: 'Fewral', emoji: '❄️' },
      { ru: 'март', tm: 'Mart', emoji: '🌱' },
      { ru: 'апрель', tm: 'Aprel', emoji: '🌷' },
      { ru: 'май', tm: 'Maý', emoji: '🌸' },
      { ru: 'июнь', tm: 'Iýun', emoji: '☀️' },
      { ru: 'июль', tm: 'Iýul', emoji: '☀️' },
      { ru: 'август', tm: 'Awgust', emoji: '🌞' },
      { ru: 'сентябрь', tm: 'Sentýabr', emoji: '🍂' },
      { ru: 'октябрь', tm: 'Oktýabr', emoji: '🍁' },
      { ru: 'ноябрь', tm: 'Noýabr', emoji: '🍂' },
      { ru: 'декабрь', tm: 'Dekabr', emoji: '❄️' }
    ]
  },

  house: {
    id: 'house', name: 'Дом', nameNative: 'Öý', icon: '🏠',
    words: [
      { ru: 'дом', tm: 'öý', emoji: '🏠' },
      { ru: 'дверь', tm: 'gapy', emoji: '🚪' },
      { ru: 'окно', tm: 'penjire', emoji: '🪟' },
      { ru: 'комната', tm: 'otag', emoji: '🛏️' },
      { ru: 'кухня', tm: 'aşhana', emoji: '🍳' },
      { ru: 'ванная', tm: 'hammam', emoji: '🚿' },
      { ru: 'стол', tm: 'stol', emoji: '🪑' },
      { ru: 'стул', tm: 'oturgyç', emoji: '🪑' },
      { ru: 'кровать', tm: 'krowat', emoji: '🛏️' },
      { ru: 'диван', tm: 'divan', emoji: '🛋️' },
      { ru: 'лампа', tm: 'çyra', emoji: '💡' },
      { ru: 'зеркало', tm: 'aýna', emoji: '🪞' },
      { ru: 'ковёр', tm: 'haly', emoji: '🧶' },
      { ru: 'ключ', tm: 'açar', emoji: '🔑' },
      { ru: 'книга', tm: 'kitap', emoji: '📕' },
      { ru: 'телефон', tm: 'telefon', emoji: '📱' },
      { ru: 'компьютер', tm: 'kompýuter', emoji: '💻' },
      { ru: 'телевизор', tm: 'telewizor', emoji: '📺' },
      { ru: 'часы', tm: 'sagat', emoji: '🕐' }
    ]
  },

  clothes: {
    id: 'clothes', name: 'Одежда', nameNative: 'Eşikler', icon: '👕',
    words: [
      { ru: 'рубашка', tm: 'köýnek', emoji: '👔' },
      { ru: 'брюки', tm: 'balak', emoji: '👖' },
      { ru: 'платье', tm: 'köýnek (aýal)', emoji: '👗' },
      { ru: 'юбка', tm: 'ýubka', emoji: '🩱' },
      { ru: 'обувь', tm: 'aýakgap', emoji: '👟' },
      { ru: 'сапоги', tm: 'ädik', emoji: '🥾' },
      { ru: 'носки', tm: 'jorap', emoji: '🧦' },
      { ru: 'шапка', tm: 'telpek', emoji: '👒' },
      { ru: 'кепка', tm: 'kepka', emoji: '🧢' },
      { ru: 'пальто', tm: 'palto', emoji: '🧥' },
      { ru: 'куртка', tm: 'kurtka', emoji: '🧥' },
      { ru: 'шарф', tm: 'şarf', emoji: '🧣' },
      { ru: 'перчатки', tm: 'ellik', emoji: '🧤' },
      { ru: 'ремень', tm: 'guşak', emoji: '🎗️' }
    ]
  },

  verbs: {
    id: 'verbs', name: 'Глаголы', nameNative: 'Işlikler', icon: '⚡',
    words: [
      { ru: 'идти', tm: 'gitmek', emoji: '🚶' },
      { ru: 'приходить', tm: 'gelmek', emoji: '🏃' },
      { ru: 'есть', tm: 'iýmek', emoji: '🍽️' },
      { ru: 'пить', tm: 'içmek', emoji: '🥤' },
      { ru: 'спать', tm: 'ýatmak', emoji: '😴' },
      { ru: 'видеть', tm: 'görmek', emoji: '👀' },
      { ru: 'слышать', tm: 'eşitmek', emoji: '👂' },
      { ru: 'говорить', tm: 'geplemek', emoji: '🗣️' },
      { ru: 'читать', tm: 'okamak', emoji: '📖' },
      { ru: 'писать', tm: 'ýazmak', emoji: '✍️' },
      { ru: 'бегать', tm: 'ylgamak', emoji: '🏃' },
      { ru: 'ходить', tm: 'ýöremek', emoji: '🚶' },
      { ru: 'работать', tm: 'işlemek', emoji: '💼' },
      { ru: 'играть', tm: 'oýnamak', emoji: '🎮' },
      { ru: 'учиться', tm: 'öwrenmek', emoji: '📚' },
      { ru: 'учить', tm: 'öwretmek', emoji: '👨‍🏫' },
      { ru: 'любить', tm: 'söýmek', emoji: '❤️' },
      { ru: 'нравиться', tm: 'halamak', emoji: '👍' },
      { ru: 'иметь', tm: 'bar bolmak', emoji: '✅' },
      { ru: 'давать', tm: 'bermek', emoji: '🎁' },
      { ru: 'брать', tm: 'almak', emoji: '🤲' },
      { ru: 'делать', tm: 'etmek / ýasamak', emoji: '🔨' },
      { ru: 'знать', tm: 'bilmek', emoji: '🧠' },
      { ru: 'думать', tm: 'pikir etmek', emoji: '💭' }
    ]
  }

});