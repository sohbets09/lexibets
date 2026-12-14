/* =========================================================
   data/english/blanks.js
   3 seviye, 48 gramer alıştırması — boşluk doldurma
   Her sorunun açıklaması var — yanlışta öğretici
   ========================================================= */
window.ContentRegistry.register('english', 'blanks', {

  a1: {
    id: 'a1', level: 'A1', name: 'Beginner', icon: '🟢',
    exercises: [
      { q: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], answer: 0, explanation: '"I" ile her zaman "am" kullanılır.' },
      { q: 'She ___ my sister.', options: ['am', 'is', 'are', 'be'], answer: 1, explanation: '"She" (o - dişi) ile "is" kullanılır.' },
      { q: 'They ___ from Ashgabat.', options: ['am', 'is', 'are', 'be'], answer: 2, explanation: '"They" (onlar) çoğul → "are".' },
      { q: 'This is ___ apple.', options: ['a', 'an', 'the', '—'], answer: 1, explanation: '"apple" sesli harf ile başlar → "an".' },
      { q: 'He has ___ new car.', options: ['a', 'an', 'the', '—'], answer: 0, explanation: '"new" sessiz harf → "a".' },
      { q: 'I ___ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'drank'], answer: 0, explanation: '"I" 1. tekil → fiil yalın hali.' },
      { q: 'She ___ English very well.', options: ['speak', 'speaks', 'speaking', 'spoke'], answer: 1, explanation: '"She" 3. tekil → fiile -s eklenir.' },
      { q: '___ are you from?', options: ['Where', 'What', 'Who', 'When'], answer: 0, explanation: '"Where" = nerede. Yer sormak için.' },
      { q: 'There ___ a book on the table.', options: ['is', 'are', 'am', 'be'], answer: 0, explanation: '"a book" tekil → "there is".' },
      { q: 'There ___ three chairs in the room.', options: ['is', 'are', 'am', 'be'], answer: 1, explanation: '"three chairs" çoğul → "there are".' },
      { q: 'I can ___ swim.', options: ['to', '—', 'the', 'a'], answer: 1, explanation: '"can" sonra "to" gelmez — direkt fiil gelir.' },
      { q: 'Look at ___! He is my friend.', options: ['he', 'him', 'his', 'her'], answer: 1, explanation: 'Nesne zamiri gerekli → "him".' },
      { q: 'This is ___ book. (the book belongs to me)', options: ['I', 'me', 'my', 'mine'], answer: 2, explanation: 'İyelik sıfatı → "my" + isim.' },
      { q: 'I live ___ Ashgabat.', options: ['in', 'on', 'at', 'to'], answer: 0, explanation: 'Şehir/ülke içinde → "in".' },
      { q: 'The book is ___ the table.', options: ['in', 'on', 'at', 'to'], answer: 1, explanation: 'Yüzey üstünde → "on".' },
      { q: 'I usually get up ___ 7 o\'clock.', options: ['in', 'on', 'at', 'to'], answer: 2, explanation: 'Saat başında → "at".' }
    ]
  },

  a2: {
    id: 'a2', level: 'A2', name: 'Elementary', icon: '🟡',
    exercises: [
      { q: 'Yesterday I ___ to the cinema.', options: ['go', 'went', 'gone', 'going'], answer: 1, explanation: '"Yesterday" → past simple. "go" → "went".' },
      { q: 'She is ___ than her sister.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, explanation: 'Karşılaştırma → "taller than".' },
      { q: 'I have lived here ___ 2015.', options: ['since', 'for', 'from', 'at'], answer: 0, explanation: '"since" + başlangıç yılı. "2015" bir nokta.' },
      { q: 'If it ___ tomorrow, we will stay home.', options: ['rains', 'rain', 'rained', 'will rain'], answer: 0, explanation: 'Type 1 conditional: if + present simple.' },
      { q: 'We ___ dinner when the phone rang.', options: ['have', 'had', 'were having', 'are having'], answer: 2, explanation: 'Geçmişte devam eden → past continuous.' },
      { q: 'You ___ smoke inside the hospital.', options: ['mustn\'t', 'don\'t have to', 'needn\'t', 'might not'], answer: 0, explanation: 'YASAK → "mustn\'t".' },
      { q: 'How ___ water do you drink every day?', options: ['many', 'much', 'few', 'lot'], answer: 1, explanation: '"water" sayılamaz → "much".' },
      { q: 'They haven\'t finished their homework ___.', options: ['already', 'just', 'yet', 'ever'], answer: 2, explanation: 'Olumsuz cümlede "yet" kullanılır.' },
      { q: 'I ___ visit my grandparents next weekend.', options: ['am going to', 'was going to', 'going to', 'am go to'], answer: 0, explanation: 'Planlı gelecek → "going to".' },
      { q: 'The train arrives ___ 8:30.', options: ['in', 'on', 'at', 'to'], answer: 2, explanation: 'Saat → "at".' },
      { q: 'She usually ___ coffee, but today she is drinking tea.', options: ['drink', 'drinks', 'is drinking', 'drank'], answer: 1, explanation: 'Alışkanlık → present simple, 3. tekil + s.' },
      { q: 'Whose bag is this? It\'s ___.', options: ['me', 'my', 'mine', 'I'], answer: 2, explanation: 'İyelik zamiri → "mine" (benimki).' },
      { q: 'I have known each other ___ ten years.', options: ['since', 'for', 'during', 'ago'], answer: 1, explanation: '"for" + süre (10 yıl).' },
      { q: 'He speaks English very ___.', options: ['good', 'well', 'better', 'best'], answer: 1, explanation: 'Fiilden sonra zarf → "well".' },
      { q: 'If I ___ more free time, I would learn guitar.', options: ['have', 'had', 'would have', 'will have'], answer: 1, explanation: 'Type 2 conditional: if + past simple.' }
    ]
  },

  b1: {
    id: 'b1', level: 'B1', name: 'Intermediate', icon: '🟠',
    exercises: [
      { q: 'I ___ my homework before my mother came home.', options: ['finished', 'had finished', 'have finished', 'was finishing'], answer: 1, explanation: 'Geçmişten önce olan → past perfect.' },
      { q: 'The book ___ by Mark Twain.', options: ['wrote', 'was written', 'is writing', 'has wrote'], answer: 1, explanation: 'Passive voice → was + V3.' },
      { q: 'It\'s the first time I ___ such a beautiful place.', options: ['see', 'saw', 'have seen', 'am seeing'], answer: 2, explanation: '"first time" → present perfect.' },
      { q: 'By the time we arrived, the train ___.', options: ['left', 'has left', 'had left', 'was leaving'], answer: 2, explanation: 'Geçmişten önce → past perfect.' },
      { q: 'He asked me where I ___ from.', options: ['come', 'came', 'am coming', 'have come'], answer: 1, explanation: 'Reported speech → past simple.' },
      { q: 'New electric buses ___ in our city next year.', options: ['will introduce', 'will be introduced', 'are introducing', 'have introduced'], answer: 1, explanation: 'Passive future → will be + V3.' },
      { q: 'I\'m not used ___ up so early on weekends.', options: ['get', 'getting', 'to get', 'to getting'], answer: 3, explanation: 'be used to + V-ing (alışkın olmak).' },
      { q: 'That\'s the man ___ car broke down outside our house.', options: ['who', 'whose', 'which', 'whom'], answer: 1, explanation: 'İyelik ilgi zamiri → "whose".' },
      { q: 'Unless you ___ harder, you won\'t pass the final exam.', options: ['study', 'don\'t study', 'studied', 'will study'], answer: 0, explanation: '"unless" = "if ... not" → olumlu fiil.' },
      { q: 'I wish I ___ taller so I could reach the top shelf.', options: ['am', 'will be', 'were', 'have been'], answer: 2, explanation: '"I wish" + past simple (were).' },
      { q: 'She suggested ___ a taxi instead of waiting.', options: ['take', 'to take', 'taking', 'taken'], answer: 2, explanation: '"suggest + V-ing" kullanılır.' },
      { q: 'The movie was so ___ that half of the audience fell asleep.', options: ['bore', 'bored', 'boring', 'bores'], answer: 2, explanation: 'Şeyin sıfatı → "-ing" (-ing vs -ed).' },
      { q: 'I\'ll call you as soon as I ___ home.', options: ['get', 'will get', 'got', 'am getting'], answer: 0, explanation: '"as soon as" + present simple (gelecek değil).' },
      { q: 'Hardly anyone ___ the answer to that difficult question.', options: ['know', 'knows', 'are knowing', 'have known'], answer: 1, explanation: '"Hardly anyone" 3. tekil → "knows".' },
      { q: 'The more you practice, ___ confident you become.', options: ['more', 'the more', 'most', 'the most'], answer: 1, explanation: '"the more ... the more ..." yapısı.' },
      { q: 'I haven\'t seen Daniel ___ we left the café.', options: ['for', 'since', 'when', 'while'], answer: 1, explanation: '"since" + geçmiş zaman noktası.' },
      { q: 'They ___ be at home; all the lights are off.', options: ['must', 'can\'t', 'should', 'need'], answer: 1, explanation: 'Olumsuz çıkarım → "can\'t" (olamaz).' }
    ]
  }

});