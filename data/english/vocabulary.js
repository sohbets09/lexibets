/* =========================================================
   data/english/vocabulary.js
   10 kategori, ~180 kelime
   ========================================================= */
window.ContentRegistry.register('english', 'vocabulary', {

  animals: {
    id: 'animals', name: 'Animals', nameNative: 'Haýwanlar', icon: '🐾',
    words: [
      { en: 'cat', tm: 'pişik', emoji: '🐱' },
      { en: 'dog', tm: 'it', emoji: '🐶' },
      { en: 'bird', tm: 'guş', emoji: '🐦' },
      { en: 'fish', tm: 'balyk', emoji: '🐟' },
      { en: 'horse', tm: 'at', emoji: '🐴' },
      { en: 'cow', tm: 'sygyr', emoji: '🐮' },
      { en: 'sheep', tm: 'goýun', emoji: '🐑' },
      { en: 'lion', tm: 'ýolbars', emoji: '🦁' },
      { en: 'tiger', tm: 'gaplaň', emoji: '🐯' },
      { en: 'elephant', tm: 'pil', emoji: '🐘' },
      { en: 'monkey', tm: 'maýmyn', emoji: '🐵' },
      { en: 'bear', tm: 'aýy', emoji: '🐻' },
      { en: 'rabbit', tm: 'towşan', emoji: '🐰' },
      { en: 'mouse', tm: 'syçan', emoji: '🐭' },
      { en: 'snake', tm: 'ýylan', emoji: '🐍' },
      { en: 'frog', tm: 'palta', emoji: '🐸' },
      { en: 'chicken', tm: 'towuk', emoji: '🐔' },
      { en: 'duck', tm: 'ördek', emoji: '🦆' },
      { en: 'wolf', tm: 'möjek', emoji: '🐺' },
      { en: 'fox', tm: 'tulki', emoji: '🦊' }
    ]
  },

  food: {
    id: 'food', name: 'Food & Drink', nameNative: 'Iýmit & Içgi', icon: '🍎',
    words: [
      { en: 'apple', tm: 'alma', emoji: '🍎' },
      { en: 'bread', tm: 'çörek', emoji: '🍞' },
      { en: 'water', tm: 'suw', emoji: '💧' },
      { en: 'milk', tm: 'süýt', emoji: '🥛' },
      { en: 'meat', tm: 'et', emoji: '🍖' },
      { en: 'fish', tm: 'balyk', emoji: '🐟' },
      { en: 'rice', tm: 'tüwi', emoji: '🍚' },
      { en: 'egg', tm: 'ýumurtga', emoji: '🥚' },
      { en: 'cheese', tm: 'peýnir', emoji: '🧀' },
      { en: 'banana', tm: 'banan', emoji: '🍌' },
      { en: 'orange', tm: 'apelsin', emoji: '🍊' },
      { en: 'grapes', tm: 'üzüm', emoji: '🍇' },
      { en: 'watermelon', tm: 'garpyz', emoji: '🍉' },
      { en: 'tomato', tm: 'pomidor', emoji: '🍅' },
      { en: 'potato', tm: 'kartoşka', emoji: '🥔' },
      { en: 'onion', tm: 'sogan', emoji: '🧅' },
      { en: 'tea', tm: 'çaý', emoji: '🍵' },
      { en: 'coffee', tm: 'kofe', emoji: '☕' },
      { en: 'juice', tm: 'şire', emoji: '🧃' },
      { en: 'cake', tm: 'kek', emoji: '🎂' }
    ]
  },

  family: {
    id: 'family', name: 'Family', nameNative: 'Maşgala', icon: '👨‍👩‍👧',
    words: [
      { en: 'mother', tm: 'ene', emoji: '👩' },
      { en: 'father', tm: 'kaka', emoji: '👨' },
      { en: 'sister', tm: 'uýa', emoji: '👧' },
      { en: 'brother', tm: 'dogan', emoji: '👦' },
      { en: 'grandmother', tm: 'mama', emoji: '👵' },
      { en: 'grandfather', tm: 'baba', emoji: '👴' },
      { en: 'son', tm: 'ogul', emoji: '👶' },
      { en: 'daughter', tm: 'gyz', emoji: '👶' },
      { en: 'aunt', tm: 'däýza', emoji: '👩' },
      { en: 'uncle', tm: 'aga', emoji: '👨' },
      { en: 'wife', tm: 'aýal', emoji: '👰' },
      { en: 'husband', tm: 'är', emoji: '🤵' },
      { en: 'baby', tm: 'bäbek', emoji: '👶' },
      { en: 'family', tm: 'maşgala', emoji: '👨‍👩‍👧' }
    ]
  },

  colors: {
    id: 'colors', name: 'Colors', nameNative: 'Reňkler', icon: '🎨',
    words: [
      { en: 'red', tm: 'gyzyl', emoji: '🔴' },
      { en: 'blue', tm: 'gök', emoji: '🔵' },
      { en: 'green', tm: 'ýaşyl', emoji: '🟢' },
      { en: 'yellow', tm: 'sary', emoji: '🟡' },
      { en: 'black', tm: 'gara', emoji: '⚫' },
      { en: 'white', tm: 'ak', emoji: '⚪' },
      { en: 'orange', tm: 'narynç', emoji: '🟠' },
      { en: 'purple', tm: 'melewşe', emoji: '🟣' },
      { en: 'pink', tm: 'gülgüne', emoji: '🩷' },
      { en: 'brown', tm: 'goňur', emoji: '🟤' },
      { en: 'gray', tm: 'çal', emoji: '🩶' },
      { en: 'gold', tm: 'altyn', emoji: '🟡' }
    ]
  },

  numbers: {
    id: 'numbers', name: 'Numbers', nameNative: 'Sanlar', icon: '🔢',
    words: [
      { en: 'one', tm: 'bir', emoji: '1️⃣' },
      { en: 'two', tm: 'iki', emoji: '2️⃣' },
      { en: 'three', tm: 'üç', emoji: '3️⃣' },
      { en: 'four', tm: 'dört', emoji: '4️⃣' },
      { en: 'five', tm: 'bäş', emoji: '5️⃣' },
      { en: 'six', tm: 'alty', emoji: '6️⃣' },
      { en: 'seven', tm: 'ýedi', emoji: '7️⃣' },
      { en: 'eight', tm: 'sekiz', emoji: '8️⃣' },
      { en: 'nine', tm: 'dokuz', emoji: '9️⃣' },
      { en: 'ten', tm: 'on', emoji: '🔟' },
      { en: 'twenty', tm: 'ýigrimi', emoji: '2️⃣0️⃣' },
      { en: 'thirty', tm: 'otuz', emoji: '3️⃣0️⃣' },
      { en: 'fifty', tm: 'elli', emoji: '5️⃣0️⃣' },
      { en: 'hundred', tm: 'ýüz', emoji: '💯' },
      { en: 'thousand', tm: 'müň', emoji: '🔢' },
      { en: 'million', tm: 'million', emoji: '🔢' }
    ]
  },

  body: {
    id: 'body', name: 'Body', nameNative: 'Bedeniň agzalary', icon: '💪',
    words: [
      { en: 'head', tm: 'kelle', emoji: '👤' },
      { en: 'hair', tm: 'saç', emoji: '💇' },
      { en: 'eye', tm: 'göz', emoji: '👁️' },
      { en: 'ear', tm: 'gulak', emoji: '👂' },
      { en: 'nose', tm: 'burun', emoji: '👃' },
      { en: 'mouth', tm: 'agyz', emoji: '👄' },
      { en: 'tooth', tm: 'diş', emoji: '🦷' },
      { en: 'tongue', tm: 'dil', emoji: '👅' },
      { en: 'arm', tm: 'gol', emoji: '💪' },
      { en: 'hand', tm: 'el', emoji: '✋' },
      { en: 'finger', tm: 'barmak', emoji: '👆' },
      { en: 'leg', tm: 'aýak', emoji: '🦵' },
      { en: 'foot', tm: 'aýak', emoji: '🦶' },
      { en: 'heart', tm: 'ýürek', emoji: '❤️' }
    ]
  },

  calendar: {
    id: 'calendar', name: 'Days & Months', nameNative: 'Günler & Aýlar', icon: '📅',
    words: [
      { en: 'Monday', tm: 'Duşenbe', emoji: '📅' },
      { en: 'Tuesday', tm: 'Sişenbe', emoji: '📅' },
      { en: 'Wednesday', tm: 'Çarşenbe', emoji: '📅' },
      { en: 'Thursday', tm: 'Penşenbe', emoji: '📅' },
      { en: 'Friday', tm: 'Anna', emoji: '📅' },
      { en: 'Saturday', tm: 'Şenbe', emoji: '📅' },
      { en: 'Sunday', tm: 'Ýekşenbe', emoji: '📅' },
      { en: 'January', tm: 'Ýanwar', emoji: '❄️' },
      { en: 'February', tm: 'Fewral', emoji: '❄️' },
      { en: 'March', tm: 'Mart', emoji: '🌱' },
      { en: 'April', tm: 'Aprel', emoji: '🌷' },
      { en: 'May', tm: 'Maý', emoji: '🌸' },
      { en: 'June', tm: 'Iýun', emoji: '☀️' },
      { en: 'July', tm: 'Iýul', emoji: '☀️' },
      { en: 'August', tm: 'Awgust', emoji: '🌞' },
      { en: 'September', tm: 'Sentýabr', emoji: '🍂' },
      { en: 'October', tm: 'Oktýabr', emoji: '🍁' },
      { en: 'November', tm: 'Noýabr', emoji: '🍂' },
      { en: 'December', tm: 'Dekabr', emoji: '❄️' }
    ]
  },

  house: {
    id: 'house', name: 'House', nameNative: 'Öý', icon: '🏠',
    words: [
      { en: 'house', tm: 'öý', emoji: '🏠' },
      { en: 'door', tm: 'gapy', emoji: '🚪' },
      { en: 'window', tm: 'penjire', emoji: '🪟' },
      { en: 'room', tm: 'otag', emoji: '🛏️' },
      { en: 'kitchen', tm: 'aşhana', emoji: '🍳' },
      { en: 'bathroom', tm: 'hammam', emoji: '🚿' },
      { en: 'table', tm: 'stol', emoji: '🪑' },
      { en: 'chair', tm: 'oturgyç', emoji: '🪑' },
      { en: 'bed', tm: 'krowat', emoji: '🛏️' },
      { en: 'sofa', tm: 'divan', emoji: '🛋️' },
      { en: 'lamp', tm: 'çyra', emoji: '💡' },
      { en: 'mirror', tm: 'aýna', emoji: '🪞' },
      { en: 'carpet', tm: 'haly', emoji: '🧶' },
      { en: 'key', tm: 'açar', emoji: '🔑' },
      { en: 'book', tm: 'kitap', emoji: '📕' },
      { en: 'phone', tm: 'telefon', emoji: '📱' },
      { en: 'computer', tm: 'kompýuter', emoji: '💻' },
      { en: 'TV', tm: 'telewizor', emoji: '📺' },
      { en: 'clock', tm: 'sagat', emoji: '🕐' }
    ]
  },

  clothes: {
    id: 'clothes', name: 'Clothes', nameNative: 'Eşikler', icon: '👕',
    words: [
      { en: 'shirt', tm: 'köýnek', emoji: '👔' },
      { en: 'pants', tm: 'balak', emoji: '👖' },
      { en: 'dress', tm: 'eşik', emoji: '👗' },
      { en: 'skirt', tm: 'ýubka', emoji: '🩱' },
      { en: 'shoes', tm: 'aýakgap', emoji: '👟' },
      { en: 'boots', tm: 'ädik', emoji: '🥾' },
      { en: 'socks', tm: 'jorap', emoji: '🧦' },
      { en: 'hat', tm: 'telpek', emoji: '👒' },
      { en: 'cap', tm: 'kepka', emoji: '🧢' },
      { en: 'coat', tm: 'palto', emoji: '🧥' },
      { en: 'jacket', tm: 'penjek', emoji: '🧥' },
      { en: 'scarf', tm: 'şarf', emoji: '🧣' },
      { en: 'gloves', tm: 'eliň gapjyg', emoji: '🧤' },
      { en: 'belt', tm: 'guşak', emoji: '🎗️' }
    ]
  },

  verbs: {
    id: 'verbs', name: 'Common Verbs', nameNative: 'Işlikler', icon: '⚡',
    words: [
      { en: 'go', tm: 'gitmek', emoji: '🚶' },
      { en: 'come', tm: 'gelmek', emoji: '🏃' },
      { en: 'eat', tm: 'iýmek', emoji: '🍽️' },
      { en: 'drink', tm: 'içmek', emoji: '🥤' },
      { en: 'sleep', tm: 'ýatmak', emoji: '😴' },
      { en: 'see', tm: 'görmek', emoji: '👀' },
      { en: 'hear', tm: 'eşitmek', emoji: '👂' },
      { en: 'speak', tm: 'geplemek', emoji: '🗣️' },
      { en: 'read', tm: 'okamak', emoji: '📖' },
      { en: 'write', tm: 'ýazmak', emoji: '✍️' },
      { en: 'run', tm: 'ylgamak', emoji: '🏃' },
      { en: 'walk', tm: 'ýöremek', emoji: '🚶' },
      { en: 'work', tm: 'işlemek', emoji: '💼' },
      { en: 'play', tm: 'oýnamak', emoji: '🎮' },
      { en: 'learn', tm: 'öwrenmek', emoji: '📚' },
      { en: 'teach', tm: 'öwretmek', emoji: '👨‍🏫' },
      { en: 'love', tm: 'söýmek', emoji: '❤️' },
      { en: 'like', tm: 'halatmak', emoji: '👍' },
      { en: 'have', tm: 'bar bolmak', emoji: '✅' },
      { en: 'give', tm: 'bermek', emoji: '🎁' },
      { en: 'take', tm: 'almak', emoji: '🤲' },
      { en: 'make', tm: 'ýasamak', emoji: '🔨' },
      { en: 'know', tm: 'bilmek', emoji: '🧠' },
      { en: 'think', tm: 'pikir etmek', emoji: '💭' }
    ]
  }

});