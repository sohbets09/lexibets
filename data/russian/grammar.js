/* =========================================================
   data/russian/grammar.js
   A1 (12) + A2 (8) + B1 (6) = 26 ders
   Her ders: açıklama + formül + örnek + not + 3-5 quiz
   ========================================================= */
window.ContentRegistry.register('russian', 'grammar', {

  /* ============================================
     A1 — BEGINNER (12 ders)
     ============================================ */

  'a1-present-no-be': {
    id: 'a1-present-no-be', level: 'A1', icon: '📖',
    title: 'Şimdiki Zamanda "Olmak" (быть Yoktur)',
    explanation: 'Rusçada şimdiki zamanda "olmak" (быть) fiili kullanılmaz. İsim ve sıfat cümleleri doğrudan özne + yüklem şeklinde kurulur.',
    formula: [
      { text: 'Я + [isim/sıfat]', note: 'Я студент. / Я рад.' },
      { text: 'Ты / Он / Она + [isim/sıfat]', note: 'Она врач. / Он дома.' },
      { text: 'Мы / Вы / Они + [isim/sıfat]', note: 'Мы из Ашхабада.' },
      { text: 'Olumsuz: не + [isim/sıfat]', note: 'Я не устал.' }
    ],
    examples: [
      'Я студент. (Men talyp)',
      'Она врач. (Ol lukman)',
      'Мы из Туркменистана. (Biz Türkmenistandan)',
      'Он не дома. (Ol öýde däl)',
      'Это интересно. (Bu gyzykly)'
    ],
    notes: [
      '⚠️ Şimdiki zamanda "есть" genellikle "var" anlamında kullanılır, "olmak" anlamında yazılmaz',
      '⚠️ Geçmiş zamanda "был / была / было / были", gelecek zamanda "буду / будешь..." kullanılır'
    ],
    quiz: [
      { q: 'Я ___ студент.', options: ['—', 'есть', 'буду'], answer: 0 },
      { q: 'Она ___ врач.', options: ['—', 'есть', 'была'], answer: 0 },
      { q: 'Мы ___ из Ашхабада.', options: ['—', 'были', 'есть'], answer: 0 },
      { q: 'Он ___ не дома.', options: ['—', 'есть', 'будет'], answer: 0 }
    ]
  },

  'a1-gender': {
    id: 'a1-gender', level: 'A1', icon: '📖',
    title: 'İsimlerde Cinsiyet (Род: мужской, женский, средний)',
    explanation: 'Rusçada isimler eril (мужской), dişil (женский) veya nötr (средний) cinsiyettedir. Cinsiyet, sıfat ve zamir çekimlerini belirler.',
    formula: [
      { text: 'Eril (-а/-я dışındaki sessiz veya -й/-ь)', note: 'стол, брат, музей, день' },
      { text: 'Dişil (-а, -я, bazı -ь)', note: 'книга, сестра, земля, ночь' },
      { text: 'Nötr (-о, -е, -мя)', note: 'окно, море, письмо, время' }
    ],
    examples: [
      'Новый стол (eril). (Täze stol)',
      'Новая книга (dişil). (Täze kitap)',
      'Новое окно (nötr). (Täze penjire)',
      'Мой брат / Моя сестра / Моё письмо. (Meniň doganym / uýam / hatym)'
    ],
    notes: [
      '⚠️ "папа" (baba) ve "дедушка" (dede) -а ile bitse de ERİL cinsiyettedir',
      '⚠️ "-ь" ile biten isimlerin çoğu eril veya dişildir; sözlükten kontrol edilmelidir'
    ],
    quiz: [
      { q: 'Слово "книга" какого рода?', options: ['мужской', 'женский', 'средний'], answer: 1 },
      { q: 'Слово "окно" какого рода?', options: ['мужской', 'женский', 'средний'], answer: 2 },
      { q: 'Слово "стол" какого рода?', options: ['мужской', 'женский', 'средний'], answer: 0 },
      { q: 'Слово "папа" какого рода?', options: ['мужской', 'женский', 'средний'], answer: 0 }
    ]
  },

  'a1-plurals': {
    id: 'a1-plurals', level: 'A1', icon: '📖',
    title: 'İsim Çoğulları (Множественное число)',
    explanation: 'Rusçada çoğul isimler genellikle "-ы" veya "-и" son ekiyle yapılır. Yazım kurallarına (г, к, х, ж, ш, щ, ч) dikkat edilir.',
    formula: [
      { text: 'Eril/Dişil sessiz sonu → + ы', note: 'стол → столы, лампа → лампы' },
      { text: 'г, к, х, ж, ш, щ, ч sonrası → и', note: 'книга → книги, карандаш → карандаши' },
      { text: 'Nötr -о → -а, -е → -я', note: 'окно → окна, море → моря' },
      { text: 'Düzensiz sık kelimeler', note: 'дом → дома, город → города, человек → люди' }
    ],
    examples: [
      'Один стол — два стола — много столов. (Bir stol — iki stol — köp stol)',
      'Книга → книги. (Kitap → kitaplar)',
      'Окно → окна. (Penjire → penjireler)',
      'Человек → люди. (Adam → adamlar)'
    ],
    notes: [
      '⚠️ "г, к, х, ж, ш, щ, ч" harflerinden sonra "ы" YAZILMAZ, "и" yazılır',
      '⚠️ "ребёнок" (çocuk) çoğulda "дети" olur'
    ],
    quiz: [
      { q: 'Книга (множественное число) → ?', options: ['книгы', 'книги', 'книге'], answer: 1 },
      { q: 'Окно (множественное число) → ?', options: ['окны', 'окна', 'окне'], answer: 1 },
      { q: 'Человек (множественное число) → ?', options: ['человеки', 'люди', 'люды'], answer: 1 },
      { q: 'Стол (множественное число) → ?', options: ['столы', 'столи', 'стола'], answer: 0 }
    ]
  },

  'a1-demonstratives': {
    id: 'a1-demonstratives', level: 'A1', icon: '📖',
    title: 'Это ve Этот / Эта / Это / Эти',
    explanation: '"Это" özne konumunda "bu" anlamına gelir ve cinsiyete göre değişmez. İsimden önce sıfat olarak kullanılırsa "этот / эта / это / эти" olur.',
    formula: [
      { text: 'Это + isim cümlesi (değişmez)', note: 'Это мой друг. Это книга.' },
      { text: 'Этот + eril tekil isim', note: 'Этот студент' },
      { text: 'Эта + dişil tekil isim', note: 'Эта девушка' },
      { text: 'Это + nötr / Эти + çoğul', note: 'Это письмо / Эти книги' }
    ],
    examples: [
      'Это мой брат. (Bu meniň doganym)',
      'Этот город большой. (Bu şäher uly)',
      'Эта книга интересная. (Bu kitap gyzykly)',
      'Эти студенты из Ашхабада. (Bu talyplar Aşgabatdan)'
    ],
    notes: [
      '⚠️ "Это..." ile başlayan tanıtma cümlelerinde "это" sabit kalır: Это моя сестра.',
      '⚠️ Sıfat gibi ismin önüne gelince cinsiyet ve sayı uyumu zorunludur'
    ],
    quiz: [
      { q: '___ книга новая. (книга — женский род)', options: ['Этот', 'Эта', 'Это'], answer: 1 },
      { q: '___ город красивый. (город — мужской род)', options: ['Этот', 'Эта', 'Это'], answer: 0 },
      { q: '___ письмо важное. (письмо — средний род)', options: ['Этот', 'Эта', 'Это'], answer: 2 },
      { q: '___ мои друзья. (друзья — множественное число)', options: ['Этот', 'Эта', 'Эти'], answer: 2 }
    ]
  },

  'a1-u-menya-est': {
    id: 'a1-u-menya-est', level: 'A1', icon: '📖',
    title: 'Sahip Olma: У меня есть / У меня нет',
    explanation: 'Rusçada "sahip olmak" anlamı "У + ilgi hali (кого? чего?) + есть" yapısıyla kurulur. Olumsuzlukta "нет + ilgi hali" kullanılır.',
    formula: [
      { text: 'У меня / у тебя / у него / у неё + есть', note: 'У меня есть брат.' },
      { text: 'У нас / у вас / у них + есть', note: 'У нас есть машина.' },
      { text: 'Olumsuz: У + ... + нет + [ilgi hali]', note: 'У меня нет времени.' }
    ],
    examples: [
      'У меня есть новый телефон. (Meniň täze telefonym bar)',
      'У неё есть сестра. (Onuň uýasy bar)',
      'У меня нет денег. (Meniň pulum ýok)',
      'У вас есть вопрос? (Siziň soragyňyz barmy?)'
    ],
    notes: [
      '⚠️ "нет" kullanıldığında nesne ilgi haline (родительный падеж) geçer: нет брата, нет воды',
      '⚠️ Sahip olunan şeyin kendisi vurguysa "есть" düşebilir: У меня болит голова.'
    ],
    quiz: [
      { q: 'У ___ есть интересная книга.', options: ['меня', 'я', 'мне'], answer: 0 },
      { q: 'У неё ___ свободного времени. (нет)', options: ['нет', 'не', 'не есть'], answer: 0 },
      { q: 'У ___ есть два брата.', options: ['них', 'они', 'им'], answer: 0 },
      { q: 'У тебя ___ ручка?', options: ['есть', 'быть', 'суть'], answer: 0 }
    ]
  },

  'a1-present-tense': {
    id: 'a1-present-tense', level: 'A1', icon: '📖',
    title: 'Şimdiki / Geniş Zaman (Настоящее время)',
    explanation: 'Rusçada şimdiki ve geniş zaman tek bir çekimle ifade edilir. Fiiller 1. çekim (-е-) ve 2. çekim (-и-) olarak iki gruba ayrılır.',
    formula: [
      { text: '1. çekim (читать): я читаю, ты читаешь, он читает', note: 'мы читаем, вы читаете, они читают' },
      { text: '2. çekim (говорить): я говорю, ты говоришь, он говорит', note: 'мы говорим, вы говорите, они говорят' },
      { text: 'Olumsuz: не + çekimli fiil', note: 'Я не знаю.' }
    ],
    examples: [
      'Я читаю книгу каждый вечер. (Men her agşam kitap okaýaryn)',
      'Она говорит по-русски. (Ol rusça gepleýär)',
      'Они работают в офисе. (Olar ofisde işleýärler)',
      'Мы не понимаем вопрос. (Biz soraga düşünenok)'
    ],
    notes: [
      '⚠️ "я" çekimi her zaman "-у" veya "-ю" ile biter',
      '⚠️ "они" çekimi 1. çekimde "-ут/-ют", 2. çekimde "-ат/-ят" ile biter'
    ],
    quiz: [
      { q: 'Я ___ кофе каждое утро. (пить)', options: ['пью', 'пьёт', 'пьют'], answer: 0 },
      { q: 'Она хорошо ___ по-английски. (говорить)', options: ['говорю', 'говорит', 'говорят'], answer: 1 },
      { q: 'Они ___ в футбол. (играть)', options: ['играет', 'играют', 'играем'], answer: 1 },
      { q: 'Мы ___ домой. (идти)', options: ['идём', 'идёт', 'идут'], answer: 0 }
    ]
  },

  'a1-personal-pronouns': {
    id: 'a1-personal-pronouns', level: 'A1', icon: '📖',
    title: 'Şahıs Zamirleri (Личные местоимения)',
    explanation: 'Rusçada şahıs zamirleri cümledeki görevine ve edatlara göre hal eki alır. Edatlardan sonra "он, она, оно, они" başına "н-" gelebilir.',
    formula: [
      { text: 'Yalın: я, ты, он, она, оно, мы, вы, они', note: 'Я живу в городе.' },
      { text: 'Yönelme (кому?): мне, тебе, ему, ей, нам, вам, им', note: 'Позвони мне.' },
      { text: 'Belirtme (кого?): меня, тебя, его, её, нас, вас, их', note: 'Я вижу его.' },
      { text: 'Edat sonrası: у него, к ней, с ними', note: 'Я иду к нему.' }
    ],
    examples: [
      'Позвони мне вечером. (Agşam maňa jaň et)',
      'Я хорошо её знаю. (Men ony gowy tanaýaryn)',
      'Мы идём к нему в гости. (Biz onuňka myhmançylyga barýarys)',
      'Он дал им книгу. (Ol olara kitap berdi)'
    ],
    notes: [
      '⚠️ "его" (onun / onu) okunuşta "ево" şeklinde telaffuz edilir',
      '⚠️ Edat + zamir birleşiminde genelde "н-" eklenir: с ним, для неё, о них'
    ],
    quiz: [
      { q: 'Позвони ___ завтра. (мне / я)', options: ['мне', 'я', 'меня'], answer: 0 },
      { q: 'Посмотри на ___! (него / он)', options: ['него', 'он', 'ему'], answer: 0 },
      { q: 'Я ___ давно знаю. (её / она)', options: ['её', 'она', 'ей'], answer: 0 },
      { q: 'Мы идём к ___. (нему / он)', options: ['нему', 'его', 'он'], answer: 0 }
    ]
  },

  'a1-possessives': {
    id: 'a1-possessives', level: 'A1', icon: '📖',
    title: 'İyelik Zamirleri (Притяжательные местоимения)',
    explanation: '"мой, твой, наш, ваш" zamirleri ismin cinsiyetine, sayısına ve haline göre çekimlenir. "его, её, их" zamirleri ise değişmez.',
    formula: [
      { text: 'мой / моя / моё / мои (benim)', note: 'мой брат, моя сестра, моё окно, мои книги' },
      { text: 'твой / твоя / твоё / твои (senin)', note: 'твой друг, твоя книга' },
      { text: 'наш / наша / наше / наши (bizim)', note: 'наш дом, наша страна' },
      { text: 'его / её / их (değişmez)', note: 'его машина, её сумка, их дом' }
    ],
    examples: [
      'Это моя новая книга. (Bu meniň täze kitabym)',
      'Наш город очень красивый. (Biziň şäherimiz örän owadan)',
      'Его брат живёт в Москве. (Onuň dogany Moskwada ýaşaýar)',
      'Где твои ключи? (Seniň açarlaryň nirede?)'
    ],
    notes: [
      '⚠️ "его / её / их" sabit kalır; değişen şey sahip olunan nesnenin cinsiyetidir',
      '⚠️ "мой" yerine ismin kendi sahibine gönderme yaparken A2\'de "свой" kullanılır'
    ],
    quiz: [
      { q: 'Это ___ сестра. (сестра — женский род)', options: ['мой', 'моя', 'моё'], answer: 1 },
      { q: 'Это ___ письмо. (письмо — средний род)', options: ['мой', 'моя', 'моё'], answer: 2 },
      { q: '___ машина стоит у дома. (его / он)', options: ['Его', 'Он', 'Ему'], answer: 0 },
      { q: 'Где ___ книги? (твои / ты)', options: ['твои', 'ты', 'тебе'], answer: 0 }
    ]
  },

  'a1-prepositions-place': {
    id: 'a1-prepositions-place', level: 'A1', icon: '📖',
    title: 'Yer Edatları: в ve на (Где? — Bulunma Hali)',
    explanation: 'Sabit konum (где?) belirtirken "в" ve "на" edatları bulunma hali (предложный падеж: -е, -у, -и) ile kullanılır.',
    formula: [
      { text: 'в + bulunma hali (kapalı alan, şehir, ülke)', note: 'в городе, в школе, в комнате' },
      { text: 'на + bulunma hali (yüzey, etkinlik, bazı yerler)', note: 'на столе, на уроке, на почте' },
      { text: 'В шкафу / на полу (özel -у/-ю bitişleri)', note: 'Книга лежит на столе.' }
    ],
    examples: [
      'Я живу в Ашхабаде. (Men Aşgabatda ýaşaýaryn)',
      'Книга лежит на столе. (Kitap stoluň üstünde ýatyr)',
      'Студенты сидят в аудитории. (Talyplar auditoriýada oturypdyr)',
      'Мы были на концерте. (Biz konsertde bolduk)'
    ],
    notes: [
      '⚠️ "Где?" (nerede) için bulunma hali, "Куда?" (nereye) için belirtme hali kullanılır: в школе vs в школу',
      '⚠️ "на работе, на улице, на стадионе" kalıpları "на" ile kullanılır'
    ],
    quiz: [
      { q: 'Я живу ___ Ашхабаде.', options: ['в', 'на', 'к'], answer: 0 },
      { q: 'Книга лежит ___ столе.', options: ['в', 'на', 'из'], answer: 1 },
      { q: 'Она работает ___ школе.', options: ['в', 'на', 'от'], answer: 0 },
      { q: 'Дети гуляют ___ улице.', options: ['в', 'на', 'с'], answer: 1 }
    ]
  },

  'a1-question-words': {
    id: 'a1-question-words', level: 'A1', icon: '📖',
    title: 'Soru Kelimeleri (Кто? Что? Где? Когда? Как? Почему?)',
    explanation: 'Rusçada soru kelimeleri cümlenin başında yer alır. "Кто" ve "что" belirli hallerde çekimlenir.',
    formula: [
      { text: 'Кто? (kim?) / Что? (ne?)', note: 'Кто это? Что это?' },
      { text: 'Где? (nerede?) / Куда? (nereye?)', note: 'Где ты живёшь? Куда ты идёшь?' },
      { text: 'Когда? (ne zaman?) / Почему? (neden?)', note: 'Когда урок? Почему ты здесь?' },
      { text: 'Как? (nasıl?) / Сколько? (kaç / ne kadar?)', note: 'Как дела? Сколько стоит?' }
    ],
    examples: [
      'Как тебя зовут? (Seniň adyň näme?)',
      'Где находится метро? (Metro nirede ýerleşýär?)',
      'Сколько стоит этот кофе? (Bu kofe näçe durýar?)',
      'Когда начинается фильм? (Film haçan başlanýar?)'
    ],
    notes: [
      '⚠️ "Где?" konum sorar, "Куда?" yönelme/hareket sorar, "Откуда?" nereden olduğunu sorar',
      '⚠️ "Как тебя зовут?" kalıbında "тебя" belirtme halindedir'
    ],
    quiz: [
      { q: '___ тебя зовут?', options: ['Как', 'Где', 'Когда'], answer: 0 },
      { q: '___ ты живёшь?', options: ['Где', 'Что', 'Кто'], answer: 0 },
      { q: '___ стоит эта книга?', options: ['Сколько', 'Кто', 'Где'], answer: 0 },
      { q: '___ ты идёшь? — В магазин.', options: ['Куда', 'Где', 'Откуда'], answer: 0 }
    ]
  },

  'a1-past-basic': {
    id: 'a1-past-basic', level: 'A1', icon: '📖',
    title: 'Geçmiş Zaman Temelleri (Прошедшее время)',
    explanation: 'Rusçada geçmiş zaman şahsa göre değil, öznenin cinsiyetine ve sayısına göre çekimlenir: -л (eril), -ла (dişil), -ло (nötr), -ли (çoğul).',
    formula: [
      { text: 'Eril (он / я-erkek): + л', note: 'он работал, я читал' },
      { text: 'Dişil (она / я-kadın): + ла', note: 'она работала, я читала' },
      { text: 'Nötr (оно): + ло', note: 'письмо пришло, время прошло' },
      { text: 'Çoğul (мы / вы / они): + ли', note: 'мы читали, они пришли' }
    ],
    examples: [
      'Вчера я читал интересную книгу. (Düýn men gyzykly kitap okadym)',
      'Она работала до вечера. (Ol agşama çenli işledi)',
      'Мы гуляли в парке. (Biz seýilgähde gezelenç etdik)',
      'Они пришли вовремя. (Olar wagtynda geldiler)'
    ],
    notes: [
      '⚠️ Geçmiş zamanda kişi zamiri zorunludur çünkü fiil "я" için cinsiyet göstermez',
      '⚠️ "идти" fiilinin geçmişi "шёл / шла / шло / шли" şeklindedir'
    ],
    quiz: [
      { q: 'Вчера она ___ в библиотеку. (пойти)', options: ['пошла', 'пошёл', 'пошли'], answer: 0 },
      { q: 'Вчера он ___ фильм. (смотреть)', options: ['смотрел', 'смотрела', 'смотрели'], answer: 0 },
      { q: 'На выходных мы ___ в кино. (ходить)', options: ['ходили', 'ходил', 'ходила'], answer: 0 },
      { q: 'Письмо ___ утром. (прийти)', options: ['пришло', 'пришёл', 'пришла'], answer: 0 }
    ]
  },

  'a1-future-basic': {
    id: 'a1-future-basic', level: 'A1', icon: '📖',
    title: 'Gelecek Zaman Temelleri (Будущее время)',
    explanation: 'Gelecek zaman iki şekilde kurulur: bitmemiş fiillerde "быть + mastar" (буду читать), bitmiş fiillerde ise tek kelimeyle gelecek çekimi (прочитаю).',
    formula: [
      { text: 'Билеşik: буду / будешь / будет + bitmemiş mastar', note: 'Я буду изучать русский.' },
      { text: 'Билеşik çoğul: будем / будете / будут + mastar', note: 'Мы будем отдыхать.' },
      { text: 'Basit (bitmiş fiil): çekimli gelecek', note: 'Я напишу письмо завтра.' }
    ],
    examples: [
      'Завтра я буду работать дома. (Ertir men öýde işlärin)',
      'Мы будем ужинать в семь часов. (Biz sagat ýedide agşamlyk iýeris)',
      'Я скоро напишу тебе. (Men tizden saňa ýazaryn)',
      'Они приедут в пятницу. (Olar anna güni gelerler)'
    ],
    notes: [
      '⚠️ "буду" yardımcı fiilinden sonra gelen mastar genellikle bitmemiş (несовершенный вид) olmalıdır',
      '⚠️ Bitmiş fiillerde "буду" KULLANILMAZ: "я буду напишу" yanlıştır, "я напишу" doğrudur'
    ],
    quiz: [
      { q: 'Завтра я ___ читать эту книгу.', options: ['буду', 'будет', 'будут'], answer: 0 },
      { q: 'Мы ___ отдыхать на выходных.', options: ['будем', 'буду', 'будут'], answer: 0 },
      { q: 'Я обязательно ___ тебе завтра. (позвонить)', options: ['позвоню', 'буду позвоню', 'позвонил'], answer: 0 },
      { q: 'Они ___ в воскресенье. (приехать)', options: ['приедут', 'приедет', 'приедем'], answer: 0 }
    ]
  },

  /* ============================================
     A2 — ELEMENTARY (8 ders)
     ============================================ */

  'a2-aspect-pairs': {
    id: 'a2-aspect-pairs', level: 'A2', icon: '📖',
    title: 'Fiil Görünüşleri: Bitmemiş vs Bitmiş (Вид глагола)',
    explanation: 'Rusçada fiiller süreç/tekrar için bitmemiş (НСВ: читать, писать) ve tek seferlik/tamamlanmış sonuç için bitmiş (СВ: прочитать, написать) çiftler halinde bulunur.',
    formula: [
      { text: 'НСВ (bitmemiş): süreç, tekrar, alışkanlık', note: 'Я каждый день читаю газету.' },
      { text: 'СВ (bitmiş): sonuç, tek seferlik eylem', note: 'Я уже прочитал эту книгу.' },
      { text: 'СВ\'nin şimdiki zamanı yoktur', note: 'Çekimi gelecek zaman anlamı verir' }
    ],
    examples: [
      'Он долго писал письмо. (Ol uzak wagt hat ýazdy — süreç)',
      'Он написал письмо и отправил. (Ol hat ýazdy we ugratdy — sonuç)',
      'Я обычно пью чай утром. (Men adatça irden çaý içýärin)',
      'Я выпил чашку чая. (Men bir käse çaý içdim)'
    ],
    notes: [
      '⚠️ "уже" (zaten) ve "наконец" (nihayet) çoğu zaman bitmiş fiille kullanılır',
      '⚠️ Olumsuz emirlerde ("не делай") genellikle bitmemiş fiil kullanılır'
    ],
    quiz: [
      { q: 'Она уже ___ домашнее задание. (сделать / делать)', options: ['сделала', 'делала', 'делает'], answer: 0 },
      { q: 'Вчера я долго ___ ответ. (искать / найти)', options: ['искал', 'нашёл', 'ищу'], answer: 0 },
      { q: 'Наконец он ___ правильный ответ. (искать / найти)', options: ['нашёл', 'искал', 'ищет'], answer: 0 },
      { q: 'Я каждый день ___ новости. (читать / прочитать)', options: ['читаю', 'прочитаю', 'прочитал'], answer: 0 }
    ]
  },

  'a2-motion-verbs': {
    id: 'a2-motion-verbs', level: 'A2', icon: '📖',
    title: 'Hareket Fiilleri: идти/ходить ve ехать/ездить',
    explanation: 'Yaya hareket için идти/ходить, araçla hareket için ехать/ездить kullanılır. Tek yönlü/şu anki hareket için идти/ехать, gidiş-dönüş/tekrar için ходить/ездить seçilir.',
    formula: [
      { text: 'Yaya tek yön / şu an: идти', note: 'Я сейчас иду в университет.' },
      { text: 'Yaya gidiş-dönüş / tekrar: ходить', note: 'Я хожу в спортзал три раза в неделю.' },
      { text: 'Araç tek yön / şu an: ехать', note: 'Мы сейчас едем на вокзал.' },
      { text: 'Araç gidiş-dönüş / tekrar: ездить', note: 'Летом мы ездим на море.' }
    ],
    examples: [
      'Куда ты сейчас идёшь? (Sen häzir nirä barýarsyň?)',
      'Каждую неделю я хожу в спортзал. (Her hepde men sport zalyna barýaryn)',
      'Смотри, автобус уже едет! (Seret, awtobus eýýäm gelýär!)',
      'Летом мы часто ездим к морю. (Tomusda biz köplenç deňze gidýäris)'
    ],
    notes: [
      '⚠️ Geçmişte "ходить / ездить" gidiş-dönüş anlamına gelebilir: Вчера я ходил в кино (gittim ve döndüm)',
      '⚠️ "идти" yağmur/kar için de kullanılır: Идёт дождь. (Ýagyş ýagýar)'
    ],
    quiz: [
      { q: 'Куда ты сейчас ___? (пешком)', options: ['идёшь', 'ходишь', 'ездишь'], answer: 0 },
      { q: 'Каждую неделю я ___ в спортзал.', options: ['хожу', 'иду', 'еду'], answer: 0 },
      { q: 'Смотри, поезд уже ___!', options: ['едет', 'ездит', 'ходит'], answer: 0 },
      { q: 'Летом мы часто ___ к морю.', options: ['ездим', 'едем', 'идём'], answer: 0 }
    ]
  },

  'a2-dative-case': {
    id: 'a2-dative-case', level: 'A2', icon: '📖',
    title: 'Yönelme Hali (Дательный падеж — Кому? Чему?)',
    explanation: 'Yönelme hali "кому? чему?" sorularına cevap verir. "нравиться" (hoşuna gitmek), "нужно/надо" (gerekli olmak), "помогать" (yardım etmek) ve "к / по" edatlarıyla kullanılır.',
    formula: [
      { text: 'Eril: -у / -ю', note: 'другу, брату, преподавателю' },
      { text: 'Dişil: -е / -и', note: 'подруге, сестре, маме, Марии' },
      { text: 'Nötr: -у / -ю', note: 'окну, морю' },
      { text: 'Çoğul: -ам / -ям', note: 'друзьям, людям, студентам' }
    ],
    examples: [
      'Я позвонил другу утром. (Men irden dostuma jaň etdim)',
      'Ей нравится эта книга. (Oňa şu kitap ýaraýar)',
      'Мне нужно купить новый телефон. (Maňa täze telefon almak gerek)',
      'Подари этот цветок подруге. (Bu gülü joraňa sowgat ber)'
    ],
    notes: [
      '⚠️ "Мне нравится..." yapısında beğenilen şey özne, beğenen kişi yönelme halindedir',
      '⚠️ "Мне холодно / Мне жарко / Мне нужно" kalıplarında özne "мне"dir'
    ],
    quiz: [
      { q: 'Я позвонил ___ утром. (друг)', options: ['другу', 'друга', 'друг'], answer: 0 },
      { q: '___ нравится этот фильм. (она)', options: ['Ей', 'Она', 'Её'], answer: 0 },
      { q: '___ нужно пойти домой. (я)', options: ['Мне', 'Я', 'Меня'], answer: 0 },
      { q: 'Мы подарили цветы ___. (мама)', options: ['маме', 'маму', 'мамы'], answer: 0 }
    ]
  },

  'a2-genitive-case': {
    id: 'a2-genitive-case', level: 'A2', icon: '📖',
    title: 'İlgi Hali (Родительный падеж — Кого? Чего?)',
    explanation: 'İlgi hali sahiplik ("у меня есть..." dışı iyelik), yokluk ("нет"), miktar ("много, мало, сколько") ve "без, из, от, до, у, после" edatlarıyla kullanılır.',
    formula: [
      { text: 'Eril: -а / -я', note: 'брата, стола, музея' },
      { text: 'Dişil: -ы / -и', note: 'книги, воды, сестры, недели' },
      { text: 'Nötr: -а / -я', note: 'окна, моря, времени' },
      { text: 'Çoğul: sıfır ek / -ов / -ев / -ей', note: 'книг, городов, дней' }
    ],
    examples: [
      'У меня нет свободного времени. (Meniň boş wagtym ýok)',
      'В городе много красивых парков. (Şäherde owadan seýilgähler köp)',
      'Без ключа я не открою дверь. (Açarsyz gapyny açyp bilmerin)',
      'Сколько воды в стакане? (Stakanda näçe suw bar?)'
    ],
    notes: [
      '⚠️ "нет" + ilgi hali zorunludur: нет денег, нет времени',
      '⚠️ "много / мало / несколько / сколько" kelimelerinden sonra çoğul ilgi hali gelir'
    ],
    quiz: [
      { q: 'У меня нет ___. (деньги)', options: ['денег', 'деньги', 'деньгам'], answer: 0 },
      { q: 'Без ___ я не смогу войти. (ключ)', options: ['ключа', 'ключ', 'ключу'], answer: 0 },
      { q: 'Сколько ___ в комнате? (окно)', options: ['окон', 'окна', 'окнам'], answer: 0 },
      { q: 'У нас нет свободного ___. (время)', options: ['времени', 'время', 'временем'], answer: 0 }
    ]
  },

  'a2-instrumental-case': {
    id: 'a2-instrumental-case', level: 'A2', icon: '📖',
    title: 'Araç / Birliktelik Hali (Творительный падеж — Кем? Чем?)',
    explanation: 'Araç/vasıta ("чем?"), birlikte yapılan iş ("с кем? с чем?"), meslekler ("работать кем? быть кем?") ve "заниматься, интересоваться, гордиться" fiilleriyle kullanılır.',
    formula: [
      { text: 'Eril: -ом / -ем / -ём', note: 'карандашом, учителем, врачом' },
      { text: 'Dişil: -ой / -ей / -ёй', note: 'ручкой, сестрой, землёй' },
      { text: 'Nötr: -ом / -ем', note: 'окном, морем' },
      { text: 'Çoğul: -ами / -ями', note: 'друзьями, книгами' }
    ],
    examples: [
      'Он пишет письмо синей ручкой. (Ol haty gök ruçka bilen ýazýar)',
      'Мы встретились с друзьями на вокзале. (Biz wokzalda dostlarymyz bilen duşuşdyk)',
      'Она работает переводчиком. (Ol terjimeçi bolup işleýär)',
      'Я интересуюсь историей. (Men taryh bilen gyzyklanýaryn)'
    ],
    notes: [
      '⚠️ "с + кем? с чем?" (birlikte) edatı araç haliyle kullanılır: с другом, с кофе',
      '⚠️ "быть / стать / работать" fiilleriyle meslek veya durum bildirirken araç hali kullanılır'
    ],
    quiz: [
      { q: 'Он пишет ___ ручкой. (синяя)', options: ['синей', 'синюю', 'синяя'], answer: 0 },
      { q: 'Мы встретились с ___ в парке. (друзья)', options: ['друзьями', 'друзей', 'друзьям'], answer: 0 },
      { q: 'Брат работает ___. (инженер)', options: ['инженером', 'инженер', 'инженеру'], answer: 0 },
      { q: 'Я пью чай с ___. (лимон)', options: ['лимоном', 'лимона', 'лимон'], answer: 0 }
    ]
  },

  'a2-comparatives': {
    id: 'a2-comparatives', level: 'A2', icon: '📖',
    title: 'Karşılaştırma ve Üstünlük (Сравнительная и превосходная степень)',
    explanation: 'Karşılaştırmada "-ее / -е / -ше" son ekleri veya "более / менее + sıfat" kullanılır. Üstünlükte "самый + sıfat" veya "наиболее + sıfat" kullanılır.',
    formula: [
      { text: 'Basit karşılaştırma: -ее / -е', note: 'интересный → интереснее, дорогой → дороже' },
      { text: 'Düzensiz sık sıfatlar', note: 'хороший → лучше, плохой → хуже, большой → больше, маленький → меньше' },
      { text: 'Üstünlük: самый + sıfat (cinsiyet uyumlu)', note: 'самая длинная улица, самый лучший фильм' }
    ],
    examples: [
      'Этот фильм интереснее, чем прошлый. (Bu film öňküsinden gyzykly)',
      'Сегодня погода теплее, чем вчера. (Bu gün howa düýnküden mährem)',
      'Это самая длинная улица в городе. (Bu şäherdäki iň uzyn köçe)',
      'Зимой дни короче, чем летом. (Gyşda günler tomusdakydan gysga)'
    ],
    notes: [
      '⚠️ Basit karşılaştırma (-ее, лучше, выше) cinsiyet ve sayıya göre DEĞİŞMEZ',
      '⚠️ "самый" sıfatı ise isimle cinsiyet, sayı ve hal bakımından UYUMLU olmalıdır'
    ],
    quiz: [
      { q: 'Этот фильм ___, чем прошлый. (интересный)', options: ['интереснее', 'интересный', 'интересно'], answer: 0 },
      { q: 'Зимой дни ___ летом. (короткий)', options: ['короче', 'короткий', 'короткие'], answer: 0 },
      { q: 'Это ___ улица в нашем районе. (длинный)', options: ['самая длинная', 'длиннее', 'длинный'], answer: 0 },
      { q: 'Сегодня погода ___, чем вчера. (тёплый)', options: ['теплее', 'тёплый', 'тёплая'], answer: 0 }
    ]
  },

  'a2-reflexive-svoy': {
    id: 'a2-reflexive-svoy', level: 'A2', icon: '📖',
    title: 'Dönüşlü İyelik Zamiri: свой (свой / своя / своё / свои)',
    explanation: '"свой" zamiri cümlenin öznesine ait olan şeyi gösterir. Özellikle 3. şahısta (он/она/они) kimin kastedildiğini netleştirir.',
    formula: [
      { text: 'Свой (eril), своя (dişil), своё (nötr), свои (çoğul)', note: 'İsmin cinsiyet ve haline göre çekimlenir' },
      { text: 'Özne "я" veya "ты" ise мой/твой yerine de gelebilir', note: 'Я взял свой паспорт.' },
      { text: 'Özne "он/она/они" ise kendi malı için свой kullanılır', note: 'Он читает свою книгу.' }
    ],
    examples: [
      'Она взяла с собой свой паспорт. (Ol öz pasportyny ýany bilen aldy)',
      'Расскажи мне о своём новом проекте. (Maňa öz täze taslamaň barada gürrüň ber)',
      'Он забыл свой телефон дома. (Ol öz telefonuny öýde unutdy)',
      'Они любят свой город. (Olar öz şäherini söýýärler)'
    ],
    notes: [
      '⚠️ "Он читает его книгу" = o, başka bir erkeğin kitabını okuyor; "Он читает свою книгу" = kendi kitabını okuyor',
      '⚠️ "свой" hiçbir zaman doğrudan cümlenin öznesi (yalın halde özne) olamaz'
    ],
    quiz: [
      { q: 'Она взяла с собой ___ паспорт.', options: ['свой', 'своя', 'своё'], answer: 0 },
      { q: 'Расскажи мне о ___ новом проекте.', options: ['своём', 'свою', 'свои'], answer: 0 },
      { q: 'Он забыл ___ ключи дома.', options: ['свои', 'свой', 'своя'], answer: 0 },
      { q: 'Мы любим ___ родину.', options: ['свою', 'свой', 'своё'], answer: 0 }
    ]
  },

  'a2-imperative': {
    id: 'a2-imperative', level: 'A2', icon: '📖',
    title: 'Emir Kipi (Повелительное наклонение)',
    explanation: 'Rica, emir ve öneri bildirmek için kullanılır. Tek/samimi hitapta tekil, çoğul veya resmi hitapta "-те" eki kullanılır.',
    formula: [
      { text: 'Tekil/samimi: читай, пиши, открой, посмотри', note: 'Открой окно, пожалуйста.' },
      { text: 'Çoğul/resmi: + те', note: 'Откройте окно, пожалуйста.' },
      { text: 'Olumsuz (genelde bitmemiş): не + emir', note: 'Не шуми! / Не говори громко.' }
    ],
    examples: [
      'Пожалуйста, открой окно. (Haýyş edýärin, penjireni aç)',
      'Не говори громко, ребёнок спит. (Gaty gepleme, çaga ýatyr)',
      'Позвоните мне завтра утром. (Ertir irden maňa jaň ediň)',
      'Не забудь выключить свет. (Çyrasyny öçürmegi ýatdan çykarma)'
    ],
    notes: [
      '⚠️ "давай / давайте + mastar veya 1. çoğul" öneri/birlikte yapma bildirir: Давай пойдём в кино!',
      '⚠️ Olumlu tek seferlik ricada bitmiş ("открой"), olumsuz yasakta bitmemiş ("не открывай") yaygındır'
    ],
    quiz: [
      { q: 'Пожалуйста, ___ окно, здесь душно. (открыть)', options: ['открой', 'открыл', 'откроешь'], answer: 0 },
      { q: 'Не ___ громко, ребёнок спит. (говорить)', options: ['говори', 'сказал', 'скажи'], answer: 0 },
      { q: 'Пожалуйста, ___ мне завтра. (позвонить — уважительно)', options: ['позвоните', 'позвони', 'позвонил'], answer: 0 },
      { q: 'Не ___ выключить свет перед выходом. (забыть)', options: ['забудь', 'забыл', 'забудешь'], answer: 0 }
    ]
  },

  /* ============================================
     B1 — INTERMEDIATE (6 ders)
     ============================================ */

  'b1-kotoryy': {
    id: 'b1-kotoryy', level: 'B1', icon: '📖',
    title: 'İlgi Zamiri: который (которая / которое / которые)',
    explanation: 'Yan cümle kurarken "который" kelimesinin cinsiyeti ve sayısı gönderme yaptığı isme göre, hali ise kendi yan cümlesindeki görevine göre belirlenir.',
    formula: [
      { text: 'Cinsiyet ve sayı → gönderme yapılan isimden gelir', note: 'книга → которую, город → в котором' },
      { text: 'Hal eki → yan cümledeki fiil/edattan gelir', note: 'я читаю книгу (кого? что?) → которую' },
      { text: 'Edat "который"nin önüne gelir', note: 'в котором, с которой, о котором' }
    ],
    examples: [
      'Книга, которую я сейчас читаю, очень интересная. (Häzir okaýan kitabym örän gyzykly)',
      'Город, в котором он родился, находится на юге. (Onuň doglan şäheri günortada ýerleşýär)',
      'Человек, которого мы встретили вчера, — писатель. (Düýn duşuşan adamymyz ýazyjy)',
      'Фильм, о котором ты говорил, уже вышел. (Seniň aýdan filmiň eýýäm çykdy)'
    ],
    notes: [
      '⚠️ "который" her zaman virgülle ayrılan yan cümle başlatır',
      '⚠️ İyelik bildirmek için "которого / которой / которых" kullanılır: человек, у которого есть опыт'
    ],
    quiz: [
      { q: 'Книга, ___ я читаю, интересная.', options: ['которую', 'которая', 'которой'], answer: 0 },
      { q: 'Город, в ___ он живёт, большой.', options: ['котором', 'который', 'которого'], answer: 0 },
      { q: 'Человек, ___ мы встретили, — врач.', options: ['которого', 'который', 'которому'], answer: 0 },
      { q: 'Девушка, с ___ я говорю, — моя сестра.', options: ['которой', 'которая', 'которую'], answer: 0 }
    ]
  },

  'b1-subjunctive-by': {
    id: 'b1-subjunctive-by', level: 'B1', icon: '📖',
    title: 'Koşul ve Dilek Kipi: бы (Сослагательное наклонение)',
    explanation: '"бы" (veya "б") parçacığı geçmiş zaman fiiliyle birleşerek koşul, dilek, nazik rica ve tavsiye anlamı verir.',
    formula: [
      { text: 'Если бы + geçmiş zaman, [özne] + geçmiş zaman + бы', note: 'Если бы я знал, я бы помог.' },
      { text: 'Nazik rica / istek: Я хотел бы...', note: 'Я хотел бы заказать столик.' },
      { text: '"бы" cümlede fiilden sonra veya bağlacın yanında durabilir', note: 'Я пошёл бы / Я бы пошёл' }
    ],
    examples: [
      'Если бы я знал об этом раньше, я поступил бы иначе. (Bu barada öňräk bilenemde, başgaça hereket ederdim)',
      'Я хотел бы узнать расписание поездов. (Otlylaryň tertibini bilesim gelýär)',
      'Ты не помог бы мне с переводом? (Terjimede maňa kömek etmezmidiň?)',
      'Если бы была хорошая погода, мы поехали бы за город. (Howa gowy bolsady, şäher daşyna giderdik)'
    ],
    notes: [
      '⚠️ "бы" ile kurulan yapılarda şahıs eki yoktur; cinsiyet/sayı geçmiş zaman fiilinden anlaşılır',
      '⚠️ "чтобы" bağlacı amaç ve dilek yan cümlelerinde kullanılır'
    ],
    quiz: [
      { q: 'Если бы я знал раньше, я ___ иначе. (поступить)', options: ['поступил бы', 'поступлю', 'поступаю'], answer: 0 },
      { q: 'Я ___ задать один вопрос. (хотеть)', options: ['хотел бы', 'хочу бы', 'хотел'], answer: 0 },
      { q: 'Если бы у меня было время, я ___ книгу. (прочитать)', options: ['прочитал бы', 'прочитаю', 'читаю'], answer: 0 },
      { q: 'Мы с удовольствием ___ на выставку. (пойти)', options: ['пошли бы', 'пойдём бы', 'пошли'], answer: 0 }
    ]
  },

  'b1-chtoby': {
    id: 'b1-chtoby', level: 'B1', icon: '📖',
    title: 'Amaç ve İstek Cümleleri: чтобы',
    explanation: '"чтобы" bağlacı amaç ("-mek için") veya istek/talep ("-mesini istemek") bildirir. İki cümlenin öznesi farklıysa fiil geçmiş zamanda kullanılır.',
    formula: [
      { text: 'Aynı özne: чтобы + mastar', note: 'Я пришёл, чтобы поговорить с тобой.' },
      { text: 'Farklı özne: чтобы + [yeni özne] + geçmiş zaman', note: 'Я хочу, чтобы ты пришёл вовремя.' },
      { text: 'Dilek/rica fiilleri: просить, хотеть, важно, нужно', note: 'Важно, чтобы все поняли.' }
    ],
    examples: [
      'Он попросил меня, чтобы я позвонил вечером. (Ol agşam jaň etmegimi haýyş etdi)',
      'Важно, чтобы каждый выполнял свои обязанности. (Her kimiň öz borjuny ýerine ýetirmegi möhüm)',
      'Я учу русский язык, чтобы читать книги в оригинале. (Kitaplary asyl nusgasynda okamak üçin rus dilini öwrenýärin)',
      'Мы хотим, чтобы проект был готов к пятнице. (Taslamanyň anna güne taýyn bolmagyny isleýäris)'
    ],
    notes: [
      '⚠️ Farklı özne durumunda "чтобы" sonrası şimdiki veya gelecek zaman KULLANILMAZ, geçmiş zaman kullanılır',
      '⚠️ Aynı özne olduğunda mastar kullanılması daha doğal ve akıcıdır'
    ],
    quiz: [
      { q: 'Он попросил, ___ я пришёл раньше.', options: ['чтобы', 'что', 'если'], answer: 0 },
      { q: 'Важно, чтобы каждый ___ свои обязанности. (выполнять)', options: ['выполнял', 'выполняет', 'выполнит'], answer: 0 },
      { q: 'Я встал рано, ___ успеть на поезд.', options: ['чтобы', 'что', 'потому что'], answer: 0 },
      { q: 'Мама хочет, чтобы мы ___ вовремя. (вернуться)', options: ['вернулись', 'вернёмся', 'возвращаемся'], answer: 0 }
    ]
  },

  'b1-participles': {
    id: 'b1-participles', level: 'B1', icon: '📖',
    title: 'Ortaçlar / Sıfat-Fiiller (Причастия)',
    explanation: 'Ortaçlar fiilden türeyen ve sıfat gibi isimleri niteleyen yapılardır. Etken (-ущ/-ющ/-ащ/-ящ, -вш/-ш) ve edilgen (-ем/-им, -нн/-енн/-т) olarak ikiye ayrılır.',
    formula: [
      { text: 'Etken şimdiki: читающий, работающий', note: 'человек, читающий книгу' },
      { text: 'Etken geçmiş: прочитавший, сдавший', note: 'студенты, сдавшие экзамен' },
      { text: 'Edilgen geçmiş: написанный, открытый, закрытый', note: 'письмо, написанное вчера' }
    ],
    examples: [
      'Студенты, сдавшие экзамен, получили сертификаты. (Synagy tabşyran talyplar şahadatnama aldylar)',
      'Проект, запущенный в прошлом году, уже работает. (Geçen ýyl işe girizilen taslama eýýäm işleýär)',
      'Человек, живущий по соседству, — архитектор. (Goňşuçylykda ýaşaýan adam arhitektor)',
      'Дверь была закрыта на ключ. (Gapyda açar bilen gulplanypdy)'
    ],
    notes: [
      '⚠️ Ortaçlar sıfat gibi cinsiyet, sayı ve hal eki alır',
      '⚠️ Yazılı ve akademik metinlerde "который" cümlelerine alternatif olarak sık kullanılır'
    ],
    quiz: [
      { q: 'Студенты, ___ экзамен, получили дипломы. (сдать)', options: ['сдавшие', 'сдающие', 'сдав'], answer: 0 },
      { q: 'Книга, ___ на русский язык, стала популярной. (перевести)', options: ['переведённая', 'переводящая', 'переведя'], answer: 0 },
      { q: 'Люди, ___ в этом доме, дружные. (жить)', options: ['живущие', 'жившие', 'живущий'], answer: 0 },
      { q: 'Письмо, ___ вчера, уже отправлено. (написать)', options: ['написанное', 'написавший', 'пишущее'], answer: 0 }
    ]
  },

  'b1-gerunds': {
    id: 'b1-gerunds', level: 'B1', icon: '📖',
    title: 'Ulaçlar / Zarf-Fiiller (Деепричастия)',
    explanation: 'Ulaçlar ana eyleme eşlik eden veya ondan önce gerçekleşen yan eylemi gösterir ve zarf gibi çekimsiz kalır.',
    formula: [
      { text: 'Bitmemiş ulaç (-а / -я): eşzamanlı eylem', note: 'читая, улыбаясь, гуляя' },
      { text: 'Bitmiş ulaç (-в / -вши / -ши): önceki eylem', note: 'прочитав, вернувшись, придя' },
      { text: 'Ana cümle öznesiyle aynı özneye ait olmalıdır', note: 'Прочитав письмо, она улыбнулась.' }
    ],
    examples: [
      'Прочитав письмо, она улыбнулась. (Haty okap, ol ýylgyrdy)',
      'Он вышел из дома, взяв зонт. (Ol saýawanyny alyp, öýden çykdy)',
      'Слушая музыку, он готовил ужин. (Saz diňläp, ol agşamlyk taýýarlaýardy)',
      'Вернувшись домой, я сразу позвонил другу. (Öýe dolanyp, dessine dostuma jaň etdim)'
    ],
    notes: [
      '⚠️ Ulaç öbeğindeki eylemle ana cümledeki eylemin öznesi AYNI olmalıdır',
      '⚠️ Ulaçlar çekimlenmez (cinsiyet veya sayı eki almaz)'
    ],
    quiz: [
      { q: '___ письмо, она улыбнулась. (прочитать)', options: ['Прочитав', 'Читавший', 'Читает'], answer: 0 },
      { q: 'Он шёл по улице, тихо ___ песню. (напевать)', options: ['напевая', 'напевший', 'напев'], answer: 0 },
      { q: '___ домой, мы решили отдохнуть. (вернуться)', options: ['Вернувшись', 'Возвращаясь', 'Вернувшийся'], answer: 0 },
      { q: 'Не ___ всех фактов, не делай выводов. (проверить)', options: ['проверив', 'проверяющий', 'проверенный'], answer: 0 }
    ]
  },

  'b1-passive-constructions': {
    id: 'b1-passive-constructions', level: 'B1', icon: '📖',
    title: 'Edilgen Yapılar (Пассивные конструкции)',
    explanation: 'Rusçada edilgen anlam üç temel yolla kurulur: "-ся" ekli bitmemiş fiiller, edilgen ortaçar + "быть" ve belirsiz 3. çoğul şahıs (они).',
    formula: [
      { text: 'Bitmemiş fiil + -ся (süreç/genel)', note: 'Строится новый дом. Книга читается легко.' },
      { text: 'Edilgen kısa ortaç + быть (sonuç)', note: 'Письмо было отправлено вчера.' },
      { text: '3. çoğul etken (özne belirsiz)', note: 'Здесь говорят по-русски. В газете пишут...' }
    ],
    examples: [
      'Письмо было отправлено вчера утром. (Hat düýn irden ugradylypdy)',
      'В этой статье затрагиваются важные вопросы. (Bu makalada möhüm meselelere degilip geçilýär)',
      'Статья была переведена на три языка. (Makala üç dile terjime edilipdi)',
      'В этом зале часто проводят конференции. (Bu zalda köplenç maslahatlar geçirilýär)'
    ],
    notes: [
      '⚠️ "-ся" edilgen yapısında işi yapan kişi genellikle "творительный падеж" ile belirtilir: Проект разработан командой.',
      '⚠️ Kısa edilgen ortaç ("отправлен, написан, открыт") cinsiyet ve sayıya göre çekimlenir'
    ],
    quiz: [
      { q: 'Письмо ___ отправлено вчера утром.', options: ['было', 'была', 'были'], answer: 0 },
      { q: 'Статья ___ переведена на три языка. (статья — женский род)', options: ['была', 'был', 'было'], answer: 0 },
      { q: 'В статье ___ важные проблемы. (затрагивать)', options: ['затрагиваются', 'затрагивает', 'затрагивая'], answer: 0 },
      { q: 'Отчёт ___ подготовлен вовремя. (отчёт — мужской род)', options: ['был', 'была', 'было'], answer: 0 }
    ]
  }

});