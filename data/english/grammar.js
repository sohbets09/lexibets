/* =========================================================
   data/english/grammar.js
   A1 (12) + A2 (8) + B1 (6) = 26 ders
   Her ders: açıklama + formül + örnek + not + 3-5 quiz
   ========================================================= */
window.ContentRegistry.register('english', 'grammar', {

  /* ============================================
     A1 — BEGINNER (12 ders)
     ============================================ */

  'a1-to-be': {
    id: 'a1-to-be', level: 'A1', icon: '📖',
    title: 'To Be (am / is / are)',
    explanation: '"To be" fiili İngilizce\'nin en temel fiilidir. "Olmak" anlamına gelir. Özne kişiye göre am / is / are kullanılır.',
    formula: [
      { text: 'I + am', note: 'I am a student.' },
      { text: 'He/She/It + is', note: 'She is a teacher.' },
      { text: 'You/We/They + are', note: 'They are friends.' },
      { text: 'Olumsuz: I am not / He is not (isn\'t)', note: 'I am not tired.' },
      { text: 'Soru: Am I...? / Is he...? / Are they...?', note: 'Are you a student?' }
    ],
    examples: [
      'I am a student. (Men okuwçy)',
      'She is a doctor. (Ol lukman)',
      'They are from Turkey. (Olar Türkiýeden)',
      'It is cold today. (Bu gün sowuk)',
      'We are not late. (Biz gijä galanok)'
    ],
    notes: [
      '⚠️ "am/is/are" kısaltılabilir: I\'m, he\'s, she\'s, it\'s, we\'re, you\'re, they\'re',
      '⚠️ Olumsuz: isn\'t, aren\'t, am not (I am not ile "amn\'t" KULLANILMAZ)'
    ],
    quiz: [
      { q: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0 },
      { q: 'She ___ my sister.', options: ['am', 'is', 'are'], answer: 1 },
      { q: 'They ___ from Ashgabat.', options: ['am', 'is', 'are'], answer: 2 },
      { q: '___ you tired?', options: ['Am', 'Is', 'Are'], answer: 2 },
      { q: 'He ___ not here.', options: ['am', 'is', 'are'], answer: 1 }
    ]
  },

  'a1-articles': {
    id: 'a1-articles', level: 'A1', icon: '📖',
    title: 'Articles (a / an / the)',
    explanation: '"a/an" = bir (belirsiz). "the" = belirli. "a" sessiz harften önce, "an" sesli harften önce gelir.',
    formula: [
      { text: 'a + sessiz harf', note: 'a book, a cat, a car' },
      { text: 'an + sesli harf (a,e,i,o,u)', note: 'an apple, an egg, an orange' },
      { text: 'the — belirli şey', note: 'the sun, the book (bahsedilen)' },
      { text: 'Çoğul + genel = makale YOK', note: 'I like cats. (pişikleri severim)' }
    ],
    examples: [
      'This is a book. (Bu kitap)',
      'She has an umbrella. (Onuň saýawany bar)',
      'The sun is hot. (Gün yssy)',
      'I like apples. (Almalary halaýaryn)',
      'The apple on the table is red. (Stoldaky alma gyzyl)'
    ],
    notes: [
      '⚠️ "hour" → "an hour" (h sesi okunmaz!)',
      '⚠️ "university" → "a university" (yu sesi — sessiz harf gibi)'
    ],
    quiz: [
      { q: 'This is ___ apple.', options: ['a', 'an', 'the'], answer: 1 },
      { q: 'I have ___ book.', options: ['a', 'an', 'the'], answer: 0 },
      { q: '___ sun is very bright.', options: ['A', 'An', 'The'], answer: 2 },
      { q: 'She is ___ engineer.', options: ['a', 'an', 'the'], answer: 1 },
      { q: 'I like ___ cats.', options: ['a', 'an', 'the (no article)'], answer: 2 }
    ]
  },

  'a1-plurals': {
    id: 'a1-plurals', level: 'A1', icon: '📖',
    title: 'Plurals (İsim Çoğulları)',
    explanation: 'İngilizcede çoğul isimler "-s" veya "-es" ile yapılır. Bazı isimler düzensizdir.',
    formula: [
      { text: 'Genel: + s', note: 'cat → cats, book → books' },
      { text: 's, x, ch, sh + es', note: 'bus → buses, box → boxes, watch → watches' },
      { text: 'Sessiz + y → ies', note: 'baby → babies, city → cities' },
      { text: 'Sesli + y → ys', note: 'boy → boys, day → days' },
      { text: 'Düzensiz (ezberle)', note: 'man → men, child → children, foot → feet' }
    ],
    examples: [
      'One cat, two cats. (Bir pişik, iki pişik)',
      'Box → boxes (guty → gutylar)',
      'Baby → babies (bäbek → bäbekler)',
      'Child → children (çaga → çagalar)',
      'Woman → women (aýal → aýallar)'
    ],
    notes: [
      '⚠️ "fish", "sheep", "deer" çoğulda değişmez: one fish, two fish',
      '⚠️ "person" → "people" (en sık kullanılan düzensiz)'
    ],
    quiz: [
      { q: 'One book, two ___.', options: ['books', 'bookes', 'book'], answer: 0 },
      { q: 'Child → ?', options: ['childs', 'children', 'childes'], answer: 1 },
      { q: 'Baby → ?', options: ['babys', 'babyes', 'babies'], answer: 2 },
      { q: 'Box → ?', options: ['boxs', 'boxes', 'boxies'], answer: 1 },
      { q: 'One man, two ___.', options: ['mans', 'men', 'manes'], answer: 1 }
    ]
  },

  'a1-demonstratives': {
    id: 'a1-demonstratives', level: 'A1', icon: '📖',
    title: 'This / That / These / Those',
    explanation: 'Yakın ve uzak şeyleri göstermek için kullanılır. Tekil ve çoğul farklıdır.',
    formula: [
      { text: 'This (bu, tekil, yakın)', note: 'This is a pen.' },
      { text: 'That (o, tekil, uzak)', note: 'That is a car.' },
      { text: 'These (bunlar, çoğul, yakın)', note: 'These are books.' },
      { text: 'Those (onlar, çoğul, uzak)', note: 'Those are houses.' }
    ],
    examples: [
      'This is my bag. (Bu meniň sumkamy)',
      'That man is my father. (Şol adam meniň kakam)',
      'These apples are sweet. (Bu almalar süýji)',
      'Those children are playing. (Şol çagalar oýnaýarlar)'
    ],
    notes: [
      '⚠️ "This/That" + is → tekil',
      '⚠️ "These/Those" + are → çoğul'
    ],
    quiz: [
      { q: '___ is my book. (yakın)', options: ['This', 'That', 'These', 'Those'], answer: 0 },
      { q: '___ are my friends. (uzak)', options: ['This', 'That', 'These', 'Those'], answer: 3 },
      { q: '___ is a car over there. (uzak)', options: ['This', 'That', 'These', 'Those'], answer: 1 },
      { q: '___ are my shoes. (yakın)', options: ['This', 'That', 'These', 'Those'], answer: 2 }
    ]
  },

  'a1-have-got': {
    id: 'a1-have-got', level: 'A1', icon: '📖',
    title: 'Have Got / Has Got',
    explanation: '"Have got" ve "has got" = "sahip olmak". Günlük İngilizcede "have/has"ten daha yaygındır.',
    formula: [
      { text: 'I/You/We/They + have got', note: 'I have got a car.' },
      { text: 'He/She/It + has got', note: 'She has got a cat.' },
      { text: 'Olumsuz: haven\'t got / hasn\'t got', note: 'I haven\'t got money.' },
      { text: 'Soru: Have you got...? / Has she got...?', note: 'Have you got a pen?' }
    ],
    examples: [
      'I have got two brothers. (Meniň iki doganym bar)',
      'She has got a new phone. (Onuň täze telefony bar)',
      'We haven\'t got time. (Biziň wagtymyz ýok)',
      'Have you got a sister? (Seniň uýaň barmy?)'
    ],
    notes: [
      '⚠️ "have got" ve "have" ikisi de doğru: I have a car = I have got a car',
      '⚠️ Amerikan İngilizcesi genelde "have" kullanır, İngiliz "have got"'
    ],
    quiz: [
      { q: 'I ___ got a dog.', options: ['have', 'has', 'am'], answer: 0 },
      { q: 'She ___ got a brother.', options: ['have', 'has', 'is'], answer: 1 },
      { q: 'They ___ got a house.', options: ['have', 'has', 'are'], answer: 0 },
      { q: '___ you got a pen?', options: ['Have', 'Has', 'Are'], answer: 0 }
    ]
  },

  'a1-present-simple': {
    id: 'a1-present-simple', level: 'A1', icon: '📖',
    title: 'Present Simple (Geniş Zaman)',
    explanation: 'Alışkanlıklar, genel gerçekler, programlar için kullanılır. En sık kullanılan zamandır.',
    formula: [
      { text: 'I/You/We/They + V1', note: 'I play football.' },
      { text: 'He/She/It + V1 + s', note: 'She plays football.' },
      { text: 'Olumsuz: don\'t / doesn\'t + V1', note: 'I don\'t play. She doesn\'t play.' },
      { text: 'Soru: Do/Does + özne + V1', note: 'Do you play? Does she play?' }
    ],
    examples: [
      'I drink coffee every morning. (Her irden kofe içýärin)',
      'She speaks English very well. (Ol iňlisçe gowy gepleýär)',
      'They don\'t like fish. (Olar balygy halamok)',
      'Do you live in Ashgabat? (Sen Aşgabatda ýaşaýarsyňmy?)',
      'The sun rises in the east. (Gün gündogardan çykýar)'
    ],
    notes: [
      '⚠️ 3. tekil şahısta (-s) UNUTMA: he goES, she playS',
      '⚠️ Olumsuz ve soruda -s KAYBOLUR: Does she play? (playS değil)',
      '⚠️ Sıklık zarfları: always, usually, often, sometimes, never'
    ],
    quiz: [
      { q: 'She ___ to school every day.', options: ['go', 'goes', 'going'], answer: 1 },
      { q: 'I ___ coffee in the morning.', options: ['drink', 'drinks', 'drinking'], answer: 0 },
      { q: 'They ___ football on Sundays.', options: ['play', 'plays', 'playing'], answer: 0 },
      { q: '___ she speak French?', options: ['Do', 'Does', 'Is'], answer: 1 },
      { q: 'He ___ not work on Sundays.', options: ['do', 'does', 'is'], answer: 1 }
    ]
  },

  'a1-present-continuous': {
    id: 'a1-present-continuous', level: 'A1', icon: '📖',
    title: 'Present Continuous (Şimdiki Zaman)',
    explanation: 'Şu an olan eylemler için kullanılır. "am/is/are + V-ing" formülü.',
    formula: [
      { text: 'I + am + V-ing', note: 'I am reading.' },
      { text: 'He/She/It + is + V-ing', note: 'She is cooking.' },
      { text: 'You/We/They + are + V-ing', note: 'They are playing.' },
      { text: 'Olumsuz: am/is/are + not + V-ing', note: 'I am not sleeping.' },
      { text: 'Soru: Am/Is/Are + özne + V-ing', note: 'Are you working?' }
    ],
    examples: [
      'I am reading a book now. (Men häzir kitap okaýaryn)',
      'She is cooking dinner. (Ol agşamlyk taýýarlaýar)',
      'They are playing football. (Olar futbol oýnaýarlar)',
      'It is raining outside. (Daşarda ýagyş ýagýar)'
    ],
    notes: [
      '⚠️ Zaman kelimeleri: now, right now, at the moment, currently',
      '⚠️ Bazı fiiller -ing almaz: know, like, love, want, need, believe'
    ],
    quiz: [
      { q: 'She ___ cooking dinner.', options: ['am', 'is', 'are'], answer: 1 },
      { q: 'I ___ reading a book.', options: ['am', 'is', 'are'], answer: 0 },
      { q: 'They ___ playing football.', options: ['am', 'is', 'are'], answer: 2 },
      { q: 'What ___ you doing?', options: ['am', 'is', 'are'], answer: 2 }
    ]
  },

  'a1-can': {
    id: 'a1-can', level: 'A1', icon: '📖',
    title: 'Can / Can\'t (Yetenek)',
    explanation: '"Can" = "-abilmek". Yetenek, izin, olasılık için kullanılır. Tüm kişilerde aynı.',
    formula: [
      { text: 'Özne + can + V1', note: 'I can swim.' },
      { text: 'Olumsuz: can\'t (cannot) + V1', note: 'I can\'t swim.' },
      { text: 'Soru: Can + özne + V1?', note: 'Can you swim?' },
      { text: 'Kısa cevap: Yes, I can / No, I can\'t', note: '—' }
    ],
    examples: [
      'I can speak English. (Men iňlisçe gepläp bilýärin)',
      'She can play the piano. (Ol pianino çalyp bilýär)',
      'We can\'t come to the party. (Biz partiýa gelip bilemzok)',
      'Can you help me? (Maňa kömek edip bilersiňmi?)'
    ],
    notes: [
      '⚠️ "can" sonra "to" GELMEZ: I can swim (can to swim DEĞİL)',
      '⚠️ "can" tüm kişilerde aynıdır: I can, you can, he can'
    ],
    quiz: [
      { q: 'I ___ swim very well.', options: ['can', 'can to', 'cans'], answer: 0 },
      { q: 'She ___ speak English.', options: ['can', 'cans', 'can to'], answer: 0 },
      { q: '___ you play football?', options: ['Can', 'Do', 'Are'], answer: 0 },
      { q: 'I can\'t ___ to the party.', options: ['come', 'to come', 'coming'], answer: 0 }
    ]
  },

  'a1-there-is': {
    id: 'a1-there-is', level: 'A1', icon: '📖',
    title: 'There is / There are',
    explanation: '"There is/are" = "var". Bir şeyin varlığından bahseder. Tekil → there is, çoğul → there are.',
    formula: [
      { text: 'There is + tekil isim', note: 'There is a book on the table.' },
      { text: 'There are + çoğul isim', note: 'There are three chairs.' },
      { text: 'Olumsuz: There isn\'t / There aren\'t', note: 'There isn\'t any milk.' },
      { text: 'Soru: Is there...? / Are there...?', note: 'Is there a bank near here?' }
    ],
    examples: [
      'There is a cat in the garden. (Bagda bir pişik bar)',
      'There are many people here. (Bu ýerde köp adam bar)',
      'There isn\'t any water. (Suw ýok)',
      'Is there a hospital nearby? (Ýakyn ýerde hassahana barmy?)'
    ],
    notes: [
      '⚠️ "some" olumlu, "any" olumsuz/soru: There is some milk / Is there any milk?',
      '⚠️ Sayılamayan isimler "is": There is some rice (pirinç — sayılmaz)'
    ],
    quiz: [
      { q: 'There ___ a book on the table.', options: ['is', 'are', 'am'], answer: 0 },
      { q: 'There ___ three chairs.', options: ['is', 'are', 'am'], answer: 1 },
      { q: '___ there a bank near here?', options: ['Is', 'Are', 'Am'], answer: 0 },
      { q: 'There ___ any milk in the fridge.', options: ['isn\'t', 'aren\'t', 'not'], answer: 0 }
    ]
  },

  'a1-prepositions-place': {
    id: 'a1-prepositions-place', level: 'A1', icon: '📖',
    title: 'Prepositions of Place (in / on / at)',
    explanation: 'Yer/mekan belirtmek için kullanılır. "in" içinde, "on" üstünde, "at" belirli bir noktada.',
    formula: [
      { text: 'in — içinde / büyük mekan', note: 'in the box, in Ashgabat, in a room' },
      { text: 'on — üstünde / yüzeyde', note: 'on the table, on the wall, on the bus' },
      { text: 'at — belirli nokta', note: 'at the door, at school, at 7 o\'clock' }
    ],
    examples: [
      'The book is on the table. (Kitap stoluň üstünde)',
      'I live in Ashgabat. (Men Aşgabatda ýaşaýaryn)',
      'She is at work. (Ol işde)',
      'The cat is in the box. (Pişik gutynyň içinde)'
    ],
    notes: [
      '⚠️ "at home", "at school", "at work" — değişmez ifadeler',
      '⚠️ "in the morning", "on Monday", "at night" — zaman için de kullanılır'
    ],
    quiz: [
      { q: 'I live ___ Ashgabat.', options: ['in', 'on', 'at'], answer: 0 },
      { q: 'The book is ___ the table.', options: ['in', 'on', 'at'], answer: 1 },
      { q: 'She is ___ work.', options: ['in', 'on', 'at'], answer: 2 },
      { q: 'The cat is ___ the box.', options: ['in', 'on', 'at'], answer: 0 }
    ]
  },

  'a1-pronouns': {
    id: 'a1-pronouns', level: 'A1', icon: '📖',
    title: 'Pronouns (Zamirler)',
    explanation: 'Özne (I, you, he...) ve nesne (me, you, him...) zamirleri. Ayrıca aitlik (my, your, his...).',
    formula: [
      { text: 'Özne: I, you, he, she, it, we, they', note: 'I am a student.' },
      { text: 'Nesne: me, you, him, her, it, us, them', note: 'Look at me!' },
      { text: 'Aitlik (sıfat): my, your, his, her, its, our, their', note: 'my book, your car' },
      { text: 'Aitlik (zamir): mine, yours, his, hers, ours, theirs', note: 'This is mine.' }
    ],
    examples: [
      'She is my sister. (Ol meniň uýam)',
      'Look at him! (Oňa seret!)',
      'This is her bag. (Bu onuň sumkasy)',
      'The book is mine. (Kitap meniňki)'
    ],
    notes: [
      '⚠️ "me" (nesne) vs "my" (aitlik): Give me my pen.',
      '⚠️ "mine" = "my + isim" değil, tek başına kullanılır'
    ],
    quiz: [
      { q: 'Look at ___! He is my friend.', options: ['he', 'him', 'his'], answer: 1 },
      { q: '___ is my sister. ___ name is Ayna.', options: ['She / Her', 'Her / She', 'She / She'], answer: 0 },
      { q: 'This is ___ book. (benim)', options: ['I', 'me', 'my'], answer: 2 },
      { q: 'The bag is ___. (benim)', options: ['my', 'mine', 'me'], answer: 1 }
    ]
  },

  'a1-question-words': {
    id: 'a1-question-words', level: 'A1', icon: '📖',
    title: 'Question Words (What / Where / When / Who / Why / How)',
    explanation: 'Soru kelimeleri. Her biri farklı bilgi ister: ne, nerede, ne zaman, kim, neden, nasıl.',
    formula: [
      { text: 'What = ne', note: 'What is your name?' },
      { text: 'Where = nerede', note: 'Where do you live?' },
      { text: 'When = ne zaman', note: 'When is your birthday?' },
      { text: 'Who = kim', note: 'Who is your teacher?' },
      { text: 'Why = neden', note: 'Why are you sad?' },
      { text: 'How = nasıl', note: 'How are you?' }
    ],
    examples: [
      'What is your favourite colour? (Halaýan reňkiň nämek?)',
      'Where are you from? (Sen nireli?)',
      'When does the train leave? (Otly haçan gidýär?)',
      'Who is that man? (Ol adam kim?)',
      'How old are you? (Sen näçe ýaşyňda?)'
    ],
    notes: [
      '⚠️ "How + sıfat" = ne kadar: How old, How big, How far',
      '⚠️ "How much" (sayılamaz) / "How many" (sayılabilir)'
    ],
    quiz: [
      { q: '___ is your name?', options: ['What', 'Where', 'Who'], answer: 0 },
      { q: '___ are you from?', options: ['What', 'Where', 'When'], answer: 1 },
      { q: '___ is your teacher? — Mr. Brown.', options: ['What', 'Where', 'Who'], answer: 2 },
      { q: '___ old are you?', options: ['What', 'How', 'Where'], answer: 1 },
      { q: '___ do you go to school? — By bus.', options: ['What', 'How', 'Why'], answer: 1 }
    ]
  },

  /* ============================================
     A2 — ELEMENTARY (8 ders)
     ============================================ */

  'a2-past-simple': {
    id: 'a2-past-simple', level: 'A2', icon: '📖',
    title: 'Past Simple (Geçmiş Zaman)',
    explanation: 'Geçmişte bitmiş eylemler. Düzenli fiiller "-ed" alır, düzensizler değişir.',
    formula: [
      { text: 'Düzenli: V1 + ed', note: 'play → played, work → worked' },
      { text: 'Düzensiz (ezberle)', note: 'go → went, eat → ate, see → saw' },
      { text: 'Olumsuz: didn\'t + V1', note: 'I didn\'t go. (went DEĞİL)' },
      { text: 'Soru: Did + özne + V1', note: 'Did you see him?' }
    ],
    examples: [
      'I went to the cinema yesterday. (Düýn kinoteatra gitdim)',
      'She watched TV last night. (Dün agşam telewizor gördi)',
      'We didn\'t see the film. (Biz filmi görmedik)',
      'Did you call your mother? (Eneňe jaň etdiňmi?)'
    ],
    notes: [
      '⚠️ Zaman ifadeleri: yesterday, last week, two days ago, in 2020',
      '⚠️ "didn\'t" sonra FİİL 1. HALİ: didn\'t go (didn\'t went DEĞİL)',
      '⚠️ "was/were" (to be geçmişi): I was, you were, he was'
    ],
    quiz: [
      { q: 'I ___ to the cinema yesterday.', options: ['go', 'went', 'gone'], answer: 1 },
      { q: 'She ___ TV last night.', options: ['watch', 'watched', 'watching'], answer: 1 },
      { q: 'They ___ the movie.', options: ['didn\'t saw', 'didn\'t see', 'didn\'t seen'], answer: 1 },
      { q: '___ you call your mother?', options: ['Do', 'Did', 'Were'], answer: 1 },
      { q: 'We ___ at home yesterday.', options: ['was', 'were', 'are'], answer: 1 }
    ]
  },

  'a2-past-continuous': {
    id: 'a2-past-continuous', level: 'A2', icon: '📖',
    title: 'Past Continuous (Şimdiki Zamanın Hikayesi)',
    explanation: 'Geçmişte belirli bir anda devam eden eylem. "was/were + V-ing" formülü.',
    formula: [
      { text: 'I/He/She/It + was + V-ing', note: 'I was sleeping.' },
      { text: 'You/We/They + were + V-ing', note: 'They were playing.' },
      { text: 'Olumsuz: wasn\'t / weren\'t + V-ing', note: 'I wasn\'t working.' },
      { text: 'Soru: Was/Were + özne + V-ing', note: 'Were you sleeping?' }
    ],
    examples: [
      'I was sleeping at 10 pm. (Men sagat 10-da ýatýardym)',
      'They were playing when it started to rain. (Ýagyş başlanda olar oýnaýardylar)',
      'What were you doing at 8? (Sagat 8-de näme edýärdiň?)',
      'She wasn\'t listening. (Ol diňlemeýärdi)'
    ],
    notes: [
      '⚠️ "when" + past simple → arka plan: I was reading when the phone rang.',
      '⚠️ "while" + past continuous → paralel: While I was cooking, she was reading.'
    ],
    quiz: [
      { q: 'I ___ sleeping at 10 pm.', options: ['was', 'were', 'am'], answer: 0 },
      { q: 'They ___ playing when it rained.', options: ['was', 'were', 'are'], answer: 1 },
      { q: 'What ___ you doing at 8?', options: ['was', 'were', 'are'], answer: 1 },
      { q: 'She ___ listening to me.', options: ['wasn\'t', 'weren\'t', 'didn\'t'], answer: 0 }
    ]
  },

  'a2-present-perfect': {
    id: 'a2-present-perfect', level: 'A2', icon: '📖',
    title: 'Present Perfect (Yakın Geçmiş)',
    explanation: 'Geçmişte olan ama etkisi şu an süren eylemler. "have/has + V3" formülü.',
    formula: [
      { text: 'I/You/We/They + have + V3', note: 'I have finished.' },
      { text: 'He/She/It + has + V3', note: 'She has arrived.' },
      { text: 'Olumsuz: haven\'t / hasn\'t + V3', note: 'I haven\'t seen it.' },
      { text: 'Soru: Have/Has + özne + V3', note: 'Have you ever been?' }
    ],
    examples: [
      'I have lived here for 10 years. (Men 10 ýyldan bäri şu ýerde ýaşaýaryn)',
      'She has never been to London. (Ol hiç haçan Londonda bolmady)',
      'We have already finished. (Biz eýýäm gutardyk)',
      'Have you seen this film? (Bu filmi gördüňmi?)'
    ],
    notes: [
      '⚠️ "for" + süre (for 5 years), "since" + başlangıç (since 2020)',
      '⚠️ "ever, never, already, yet, just" sık kullanılır',
      '⚠️ Geçmiş zaman ifadesiyle KULLANILMAZ: yesterday (past simple kullan)'
    ],
    quiz: [
      { q: 'I ___ lived here for 10 years.', options: ['have', 'has', 'am'], answer: 0 },
      { q: 'She ___ been to London.', options: ['have never', 'has never', 'never have'], answer: 1 },
      { q: 'They have ___ finished.', options: ['already', 'yet', 'never'], answer: 0 },
      { q: '___ you ever been to Paris?', options: ['Did', 'Have', 'Were'], answer: 1 },
      { q: 'I have lived here ___ 2020.', options: ['for', 'since', 'from'], answer: 1 }
    ]
  },

  'a2-comparatives': {
    id: 'a2-comparatives', level: 'A2', icon: '📖',
    title: 'Comparatives (Karşılaştırma)',
    explanation: 'İki şeyi karşılaştırma. Kısa sıfatlar "-er", uzun sıfatlar "more + sıfat".',
    formula: [
      { text: 'Kısa sıfat: + er + than', note: 'tall → taller than' },
      { text: 'Uzun sıfat: more + sıfat + than', note: 'interesting → more interesting than' },
      { text: 'Düzensiz: good → better, bad → worse', note: 'She is better than me.' },
      { text: 'Sessiz + y → ier', note: 'happy → happier' }
    ],
    examples: [
      'She is taller than her sister. (Ol uýasyndan uzyn)',
      'This book is more interesting than that one. (Bu kitap ondan gyzykly)',
      'My car is better than yours. (Meniň maşynym seniňkiden gowy)',
      'The weather is worse today. (Howa bu gün erbet)'
    ],
    notes: [
      '⚠️ "than" — "den/dan": taller than me',
      '⚠️ "a lot / much / a little" ile güçlendirilebilir: much taller',
      '⚠️ Tek heceli sıfatlarda "more" KULLANILMAZ'
    ],
    quiz: [
      { q: 'She is ___ than her sister.', options: ['tall', 'taller', 'tallest'], answer: 1 },
      { q: 'This book is ___ interesting.', options: ['more', 'most', 'much'], answer: 0 },
      { q: 'Good → ?', options: ['gooder', 'better', 'more good'], answer: 1 },
      { q: 'Happy → ?', options: ['happyer', 'happier', 'more happy'], answer: 1 }
    ]
  },

  'a2-superlatives': {
    id: 'a2-superlatives', level: 'A2', icon: '📖',
    title: 'Superlatives (En Üstünlük)',
    explanation: 'Bir şeyin grup içindeki en üstünlüğü. Kısa sıfatlar "-est", uzun sıfatlar "the most + sıfat".',
    formula: [
      { text: 'Kısa sıfat: the + sıfat + est', note: 'the tallest, the biggest' },
      { text: 'Uzun sıfat: the most + sıfat', note: 'the most interesting' },
      { text: 'Düzensiz: good → the best, bad → the worst', note: 'the best day' },
      { text: 'Sessiz + y → iest', note: 'happy → the happiest' }
    ],
    examples: [
      'She is the tallest in the class. (Ol synpda iň uzyn)',
      'This is the most interesting book. (Bu iň gyzykly kitap)',
      'It was the best day of my life. (Bu durmuşymyň iň gowy güni)',
      'He is the worst player. (Ol iň erbet oýunçy)'
    ],
    notes: [
      '⚠️ "the" UNUTMA: the tallest (tallest DEĞİL)',
      '⚠️ "in" ile grup: the best IN the class'
    ],
    quiz: [
      { q: 'She is ___ in the class.', options: ['the tallest', 'tallest', 'taller'], answer: 0 },
      { q: 'This is ___ book.', options: ['most interesting', 'the most interesting', 'more interesting'], answer: 1 },
      { q: 'Good → ?', options: ['the goodest', 'the best', 'the better'], answer: 1 },
      { q: 'He is ___ player in the team.', options: ['the worst', 'worse', 'the worse'], answer: 0 }
    ]
  },

  'a2-be-going-to': {
    id: 'a2-be-going-to', level: 'A2', icon: '📖',
    title: 'Be Going To (Gelecek Planı)',
    explanation: 'Planlanmış gelecek eylemler için kullanılır. "am/is/are + going to + V1".',
    formula: [
      { text: 'I + am + going to + V1', note: 'I am going to study.' },
      { text: 'He/She/It + is + going to + V1', note: 'She is going to travel.' },
      { text: 'You/We/They + are + going to + V1', note: 'They are going to move.' },
      { text: 'Olumsuz: am/is/are + not + going to', note: 'I am not going to come.' }
    ],
    examples: [
      'I am going to visit my grandmother. (Men mamama baryp görmekçi)',
      'She is going to start a new job. (Ol täze işe başlamakçy)',
      'We are going to watch a film. (Biz film görmekçi)',
      'What are you going to do? (Sen näme etjek?)'
    ],
    notes: [
      '⚠️ "will" vs "going to": "going to" = plan, "will" = anlık karar',
      '⚠️ "going to" bir de "kesin olacak" tahmin: It\'s going to rain.'
    ],
    quiz: [
      { q: 'I ___ visit my grandmother.', options: ['am going to', 'is going to', 'are going to'], answer: 0 },
      { q: 'She ___ start a new job.', options: ['am going to', 'is going to', 'are going to'], answer: 1 },
      { q: 'They ___ watch a film.', options: ['am going to', 'is going to', 'are going to'], answer: 2 },
      { q: 'What ___ you going to do?', options: ['am', 'is', 'are'], answer: 2 }
    ]
  },

  'a2-will': {
    id: 'a2-will', level: 'A2', icon: '📖',
    title: 'Will (Gelecek - Anlık Karar)',
    explanation: 'Anlık kararlar, tahminler, sözler için "will" kullanılır. Tüm kişilerde aynı.',
    formula: [
      { text: 'Özne + will + V1', note: 'I will help you.' },
      { text: 'Olumsuz: won\'t (will not)', note: 'I won\'t come.' },
      { text: 'Soru: Will + özne + V1?', note: 'Will you help me?' },
      { text: 'Kısa cevap: Yes, I will / No, I won\'t', note: '—' }
    ],
    examples: [
      'I will help you. (Saňa kömek ederin)',
      'I think it will rain tomorrow. (Menimçä ertir ýagar)',
      'She won\'t come to the party. (Ol partiýa gelmez)',
      'Will you open the door? (Gapyny açarmysyň?)'
    ],
    notes: [
      '⚠️ "will" + V1 (to YOK): I will go (will to go DEĞİL)',
      '⚠️ "will" anlık: — I am tired. — I will get you a chair.',
      '⚠️ "going to" planlı: I am going to buy a car (planladım)'
    ],
    quiz: [
      { q: 'I ___ help you.', options: ['will', 'am', 'going to'], answer: 0 },
      { q: 'She ___ come to the party.', options: ['won\'t', 'don\'t', 'isn\'t'], answer: 0 },
      { q: '___ you open the door?', options: ['Do', 'Will', 'Are'], answer: 1 },
      { q: 'I think it ___ rain.', options: ['will', 'is going', 'going to'], answer: 0 }
    ]
  },

  'a2-modals': {
    id: 'a2-modals', level: 'A2', icon: '📖',
    title: 'Must / Have to / Mustn\'t (Zorunluluk)',
    explanation: '"Must" = kişisel zorunluluk, "have to" = dış zorunluluk, "mustn\'t" = yasak.',
    formula: [
      { text: 'must + V1', note: 'I must study.' },
      { text: 'have to / has to + V1', note: 'She has to work.' },
      { text: 'mustn\'t + V1 (yasak)', note: 'You mustn\'t smoke here.' },
      { text: 'don\'t have to (gerek yok)', note: 'You don\'t have to come.' }
    ],
    examples: [
      'I must study for the exam. (Synag üçin okamaly)',
      'She has to wear a uniform. (Ol forma geýmeli)',
      'You mustn\'t smoke here. (Bu ýerde çilim çekip bolmaýar)',
      'You don\'t have to come. (Gelmegiň hökman däl)'
    ],
    notes: [
      '⚠️ "mustn\'t" ≠ "don\'t have to" (çok farklı!)',
      '⚠️ "mustn\'t" = YASAK, "don\'t have to" = GEREK YOK',
      '⚠️ "must" sadece present tense: geçmiş için "had to" kullan'
    ],
    quiz: [
      { q: 'I ___ study for the exam.', options: ['must', 'mustn\'t', 'don\'t have'], answer: 0 },
      { q: 'You ___ smoke here. (yasak)', options: ['must', 'mustn\'t', 'don\'t have to'], answer: 1 },
      { q: 'You ___ come. (gerek yok)', options: ['mustn\'t', 'don\'t have to', 'must'], answer: 1 },
      { q: 'She ___ wear a uniform. (dış zorunluluk)', options: ['must', 'has to', 'have to'], answer: 1 }
    ]
  },

  /* ============================================
     B1 — INTERMEDIATE (6 ders)
     ============================================ */

  'b1-present-perfect-continuous': {
    id: 'b1-present-perfect-continuous', level: 'B1', icon: '📖',
    title: 'Present Perfect Continuous',
    explanation: 'Geçmişte başlamış ve hâlâ devam eden eylem. "have/has been + V-ing" formülü.',
    formula: [
      { text: 'I/You/We/They + have been + V-ing', note: 'I have been working.' },
      { text: 'He/She/It + has been + V-ing', note: 'She has been studying.' },
      { text: 'Süre: for/since ile', note: 'for 3 hours, since morning' }
    ],
    examples: [
      'I have been learning English for 2 years. (2 ýyldan bäri iňlisçe öwrenýärin)',
      'She has been working since morning. (Ol irden bäri işleýär)',
      'They have been waiting for an hour. (Olar bir sagatdan bäri garaşýarlar)',
      'It has been raining all day. (Bütin gün ýagyş ýagýar)'
    ],
    notes: [
      '⚠️ Present perfect ile fark: sonuç vs süreç',
      '⚠️ "have been to" (deneyim) ile karıştırma: I have been to Paris (gittim, gördüm)'
    ],
    quiz: [
      { q: 'I ___ learning English for 2 years.', options: ['have been', 'has been', 'am'], answer: 0 },
      { q: 'She ___ working since morning.', options: ['have been', 'has been', 'is'], answer: 1 },
      { q: 'They ___ waiting for an hour.', options: ['have been', 'has been', 'are'], answer: 0 },
      { q: 'It ___ raining all day.', options: ['have been', 'has been', 'is been'], answer: 1 }
    ]
  },

  'b1-past-perfect': {
    id: 'b1-past-perfect', level: 'B1', icon: '📖',
    title: 'Past Perfect (Geçmişin Geçmişi)',
    explanation: 'Geçmişteki bir olaydan önce olan olay. "had + V3" formülü.',
    formula: [
      { text: 'Özne + had + V3', note: 'I had finished.' },
      { text: 'Olumsuz: hadn\'t + V3', note: 'She hadn\'t arrived.' },
      { text: '"by the time" + past simple', note: 'By the time I arrived, the film had started.' }
    ],
    examples: [
      'I had finished my homework before my mother came home. (Ejem öýe gelmezinden öň men öý işimi gutarypdym)',
      'When I arrived, the train had left. (Men gelenimde otly gidipdi)',
      'She had never seen the sea before. (Ol öň deňzi hiç görmändi)',
      'By the time they got there, the meeting had ended. (Olar baranda ýygnak gutarypdy)'
    ],
    notes: [
      '⚠️ İki geçmiş olay: ilki = past perfect, ikincisi = past simple',
      '⚠️ "before / after / by the time" ile sık kullanılır'
    ],
    quiz: [
      { q: 'I ___ finished before she came.', options: ['had', 'have', 'was'], answer: 0 },
      { q: 'When I arrived, the train ___.', options: ['left', 'has left', 'had left'], answer: 2 },
      { q: 'She ___ never seen the sea.', options: ['had', 'has', 'have'], answer: 0 },
      { q: 'By the time they got there, the meeting ___.', options: ['had ended', 'ended', 'has ended'], answer: 0 }
    ]
  },

  'b1-conditionals-1': {
    id: 'b1-conditionals-1', level: 'B1', icon: '📖',
    title: 'Conditionals Type 1 (Birinci Şart)',
    explanation: 'Gerçek/olası durumlar. "If + present simple, will + V1".',
    formula: [
      { text: 'If + present simple, will + V1', note: 'If it rains, I will stay home.' },
      { text: 'Unless + olumlu (if...not)', note: 'Unless you study, you will fail.' },
      { text: 'Sıra değişebilir', note: 'I will stay home if it rains.' }
    ],
    examples: [
      'If it rains tomorrow, we will stay at home. (Ertir ýagarsa, öýde galarys)',
      'If you study hard, you will pass the exam. (Zähmet çekip okasaň, synagdan geçersiň)',
      'Unless you hurry, you will miss the bus. (Howlukmasaň, awtobusy sypdyrsyň)',
      'I will call you if I need help. (Kömek gerek bolsa jaň ederin)'
    ],
    notes: [
      '⚠️ "if" sonra "will" KULLANILMAZ: If it will rain DEĞİL',
      '⚠️ "unless" = "if ... not" (olumsuz anlam)',
      '⚠️ "will" yerine "can/may/must" de olabilir: If it rains, we can stay home'
    ],
    quiz: [
      { q: 'If it ___ tomorrow, we will stay home.', options: ['rains', 'will rain', 'rained'], answer: 0 },
      { q: 'If you study hard, you ___ pass.', options: ['will', 'would', 'have'], answer: 0 },
      { q: '___ you hurry, you will miss the bus.', options: ['If', 'Unless', 'When'], answer: 1 },
      { q: 'I will call you if I ___ help.', options: ['will need', 'need', 'needed'], answer: 1 }
    ]
  },

  'b1-conditionals-2': {
    id: 'b1-conditionals-2', level: 'B1', icon: '📖',
    title: 'Conditionals Type 2 (İkinci Şart)',
    explanation: 'Hayali/gerçek dışı durumlar (şu an). "If + past simple, would + V1".',
    formula: [
      { text: 'If + past simple, would + V1', note: 'If I had money, I would travel.' },
      { text: '"were" (tüm kişiler için: if I were)', note: 'If I were you, I would...' },
      { text: 'Olumsuz: wouldn\'t + V1', note: 'If I knew, I wouldn\'t say that.' }
    ],
    examples: [
      'If I had more time, I would learn another language. (Köp wagt bolsa, başga dil öwrenerdim)',
      'If I were you, I would take that job. (Seniň ýeriňde bolsam, şol işi alardym)',
      'I would travel the world if I had money. (Pulum bolsa, dünýäni gezeredim)',
      'What would you do if you saw a ghost? (Arwah görseň näme ederdiň?)'
    ],
    notes: [
      '⚠️ "was" yerine "were" (resmi/doğru): If I were you (If I was you da günlük)',
      '⚠️ Bu şartlar HAYALİ — gerçek olmayabilir',
      '⚠️ "would" + V1 (to YOK): I would go (would to go DEĞİL)'
    ],
    quiz: [
      { q: 'If I ___ more time, I would learn another language.', options: ['have', 'had', 'would have'], answer: 1 },
      { q: 'If I ___ you, I would take that job.', options: ['am', 'was', 'were'], answer: 2 },
      { q: 'What ___ you do if you saw a ghost?', options: ['will', 'would', 'do'], answer: 1 },
      { q: 'I would travel if I ___ money.', options: ['have', 'had', 'will have'], answer: 1 }
    ]
  },

  'b1-passive': {
    id: 'b1-passive', level: 'B1', icon: '📖',
    title: 'Passive Voice (Edilgen Çatı)',
    explanation: 'Özne değil eylem önemliyse passive kullanılır. "be + V3" formülü.',
    formula: [
      { text: 'Present: am/is/are + V3', note: 'The book is written.' },
      { text: 'Past: was/were + V3', note: 'The film was watched.' },
      { text: 'Future: will be + V3', note: 'The result will be announced.' },
      { text: 'Present perfect: have/has been + V3', note: 'The work has been done.' }
    ],
    examples: [
      'English is spoken in many countries. (Iňlis dili köp ýurtlarda gepleýär)',
      'The book was written by Mark Twain. (Kitap Mark Twain tarapyndan ýazyldy)',
      'The announcement will be made tomorrow. (Duýduryş ertir ediler)',
      'The project has been completed. (Taslama gutaryldy)'
    ],
    notes: [
      '⚠️ "by + kişi" — kim tarafından: written by Mark Twain',
      '⚠️ Passive\'de özne önemli değilse atlanır',
      '⚠️ Aktif ↔ Passive: I write the letter → The letter is written (by me)'
    ],
    quiz: [
      { q: 'English ___ in many countries.', options: ['speaks', 'is spoken', 'is speaking'], answer: 1 },
      { q: 'The book ___ by Mark Twain.', options: ['wrote', 'was written', 'is writing'], answer: 1 },
      { q: 'The result ___ tomorrow.', options: ['will announce', 'will be announced', 'announces'], answer: 1 },
      { q: 'The work ___ completed.', options: ['has been', 'have been', 'is been'], answer: 0 }
    ]
  },

  'b1-relative-clauses': {
    id: 'b1-relative-clauses', level: 'B1', icon: '📖',
    title: 'Relative Clauses (İlgi Cümleleri)',
    explanation: 'İki cümleyi birleştirmek için "who, which, that, whose, where, when" kullanılır.',
    formula: [
      { text: 'who — kişi', note: 'The man who lives here is my uncle.' },
      { text: 'which / that — şey', note: 'The book which/that I bought is good.' },
      { text: 'whose — aitlik', note: 'The man whose car broke down.' },
      { text: 'where — yer', note: 'The city where I grew up.' },
      { text: 'when — zaman', note: 'The day when we met.' }
    ],
    examples: [
      'The man who lives here is my uncle. (Bu ýerde ýaşaýan adam meniň agam)',
      'The book which I bought is very interesting. (Men alan kitap örän gyzykly)',
      'That\'s the girl whose father is a doctor. (Bu kakasy lukman bolan gyz)',
      'The city where I grew up is small. (Men ösen şäherim kiçi)'
    ],
    notes: [
      '⚠️ Kişi için "who" veya "that", şey için "which" veya "that"',
      '⚠️ "whose" = "kimin": the man whose car',
      '⚠️ "where" (yer), "when" (zaman) için kullanılır'
    ],
    quiz: [
      { q: 'The man ___ lives here is my uncle.', options: ['who', 'which', 'whose'], answer: 0 },
      { q: 'The book ___ I bought is good.', options: ['who', 'which', 'whose'], answer: 1 },
      { q: 'That\'s the girl ___ father is a doctor.', options: ['who', 'which', 'whose'], answer: 2 },
      { q: 'The city ___ I grew up is small.', options: ['which', 'where', 'when'], answer: 1 }
    ]
  }

});