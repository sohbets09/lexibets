/* =========================================================
   data/english/listening.js
   3 seviye, 30 dinleme alıştırması
   ========================================================= */
window.ContentRegistry.register('english', 'listening', {

  a1: {
    id: 'a1', level: 'A1', name: 'Beginner', icon: '🟢',
    exercises: [
      { audio: 'apple',  options: ['apple', 'apron', 'able', 'ample'], answer: 0, tm: 'alma' },
      { audio: 'cat',    options: ['cat', 'cap', 'cut', 'car'], answer: 0, tm: 'pişik' },
      { audio: 'water',  options: ['water', 'waiter', 'winter', 'walker'], answer: 0, tm: 'suw' },
      { audio: 'book',   options: ['book', 'look', 'cook', 'hook'], answer: 0, tm: 'kitap' },
      { audio: 'dog',    options: ['dog', 'bag', 'big', 'dig'], answer: 0, tm: 'it' },
      { audio: 'mother', options: ['mother', 'brother', 'father', 'matter'], answer: 0, tm: 'ene' },
      { audio: 'house',  options: ['house', 'horse', 'mouse', 'hose'], answer: 0, tm: 'öý' },
      { audio: 'friend', options: ['friend', 'fried', 'framed', 'frame'], answer: 0, tm: 'dost' },
      { audio: 'school', options: ['school', 'stool', 'slow', 'small'], answer: 0, tm: 'mekdep' },
      { audio: 'good morning', options: ['good morning', 'good evening', 'good night', 'good day'], answer: 0, tm: 'ertiriňiz haýyrly' }
    ]
  },

  a2: {
    id: 'a2', level: 'A2', name: 'Elementary', icon: '🟡',
    exercises: [
      { audio: 'I live in Ashgabat.', options: ['I live in Ashgabat.', 'I love in Ashgabat.', 'I leave in Ashgabat.', 'I look in Ashgabat.'], answer: 0, tm: 'Men Aşgabatda ýaşaýaryn' },
      { audio: 'She goes to school every day.', options: ['She goes to school every day.', 'She goes to school every week.', 'She goes to school every night.', 'She goes to school every morning.'], answer: 0, tm: 'Ol her gün mekdebe gidýär' },
      { audio: 'I would like a coffee, please.', options: ['I would like a coffee, please.', 'I would like a tea, please.', 'I would like a water, please.', 'I would like a juice, please.'], answer: 0, tm: 'Bir kofe, haýyş' },
      { audio: 'How much is this?', options: ['How much is this?', 'How many is this?', 'How old is this?', 'How far is this?'], answer: 0, tm: 'Bunyň bahasy näçe?' },
      { audio: 'Where is the bank?', options: ['Where is the bank?', 'Where is the park?', 'Where is the bus?', 'Where is the book?'], answer: 0, tm: 'Bank nirede?' },
      { audio: 'I have two brothers.', options: ['I have two brothers.', 'I have three brothers.', 'I have ten brothers.', 'I have one brother.'], answer: 0, tm: 'Meniň iki doganym bar' },
      { audio: 'Can you help me, please?', options: ['Can you help me, please?', 'Can you call me, please?', 'Can you tell me, please?', 'Can you see me, please?'], answer: 0, tm: 'Maňa kömek edip bilersiňizmi?' },
      { audio: 'What time is it?', options: ['What time is it?', 'What day is it?', 'What year is it?', 'What name is it?'], answer: 0, tm: 'Sagat näçe?' },
      { audio: 'I am very tired today.', options: ['I am very tired today.', 'I am very happy today.', 'I am very hungry today.', 'I am very busy today.'], answer: 0, tm: 'Bu gün men örän ýadaw' },
      { audio: 'See you later!', options: ['See you later!', 'See you soon!', 'See you tomorrow!', 'See you tonight!'], answer: 0, tm: 'Soň görüşeris!' }
    ]
  },

  b1: {
    id: 'b1', level: 'B1', name: 'Intermediate', icon: '🟠',
    exercises: [
      { audio: 'I have been learning English for two years.', options: ['I have been learning English for two years.', 'I have been teaching English for two years.', 'I have been learning English for three years.', 'I have been speaking English for two years.'], answer: 0, tm: 'Men iki ýyldan bäri iňlisçe öwrenýärin' },
      { audio: 'The book was written by Mark Twain.', options: ['The book was written by Mark Twain.', 'The book was read by Mark Twain.', 'The book was bought by Mark Twain.', 'The book was sold by Mark Twain.'], answer: 0, tm: 'Kitap Mark Twain tarapyndan ýazyldy' },
      { audio: 'If I had more time, I would travel the world.', options: ['If I had more time, I would travel the world.', 'If I had more money, I would travel the world.', 'If I have more time, I will travel the world.', 'If I had more time, I would travel the city.'], answer: 0, tm: 'Köp wagt bolsa, dünýäni gezeredim' },
      { audio: 'She said she would call me tomorrow.', options: ['She said she would call me tomorrow.', 'She said she will call me tomorrow.', 'She said she called me tomorrow.', 'She said she could call me tomorrow.'], answer: 0, tm: 'Ol ertir jaň etjekdigini aýtdy' },
      { audio: 'I wish I were taller.', options: ['I wish I were taller.', 'I wish I am taller.', 'I wish I will be taller.', 'I wish I have been taller.'], answer: 0, tm: 'Keşbi men uzynrak bolsa' },
      { audio: 'The city where I grew up is very small.', options: ['The city where I grew up is very small.', 'The city where I grew up is very big.', 'The city where I grew up is very old.', 'The city where I grew up is very new.'], answer: 0, tm: 'Men ösen şäherim örän kiçi' },
      { audio: 'He has been working here since 2020.', options: ['He has been working here since 2020.', 'He has been working here for 2020.', 'He worked here since 2020.', 'He is working here since 2020.'], answer: 0, tm: 'Ol 2020-nji ýyldan bäri şu ýerde işleýär' },
      { audio: 'The more you practice, the better you become.', options: ['The more you practice, the better you become.', 'The more you practice, the worse you become.', 'The more you practice, the best you become.', 'The less you practice, the better you become.'], answer: 0, tm: 'Näçe köp türgenleşseň, şonça gowy bolýarsyň' },
      { audio: 'I am looking forward to meeting you.', options: ['I am looking forward to meeting you.', 'I am looking for meeting you.', 'I am looking after meeting you.', 'I am looking to meet you.'], answer: 0, tm: 'Siziň bilen duşuşmaga sabyrsyzlyk bilen garaşýaryn' },
      { audio: 'You mustn\'t smoke in the hospital.', options: ['You mustn\'t smoke in the hospital.', 'You don\'t have to smoke in the hospital.', 'You shouldn\'t smoke in the hospital.', 'You can smoke in the hospital.'], answer: 0, tm: 'Hassahanada çilim çekip bolmaýar' }
    ]
  }

});