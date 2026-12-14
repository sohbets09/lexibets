/* =========================================================
   data/russian/phrases.js
   10 kategori, 100 günlük ifade
   ========================================================= */
window.ContentRegistry.register('russian', 'phrases', {

  greetings: {
    id: 'greetings', name: 'Приветствия', nameNative: 'Selamlaşma', icon: '👋',
    phrases: [
      { ru: 'Здравствуйте!', tm: 'Salam!', situation: 'Genel selamlaşma' },
      { ru: 'Привет!', tm: 'Salam!', situation: 'Samimi selamlaşma' },
      { ru: 'Доброе утро!', tm: 'Ertiriňiz haýyrly bolsun!', situation: 'Sabah' },
      { ru: 'Добрый день!', tm: 'Günortanyňyz haýyrly bolsun!', situation: 'Öýlenden soň' },
      { ru: 'Добрый вечер!', tm: 'Agşamyňyz haýyrly bolsun!', situation: 'Agşam' },
      { ru: 'Спокойной ночи!', tm: 'Agşamyňyz rahat bolsun!', situation: 'Ýatarken' },
      { ru: 'Как дела?', tm: 'Nähili?', situation: 'Hal-ahwal sormak' },
      { ru: 'Хорошо, спасибо.', tm: 'Ýagşy, sag bol.', situation: 'Cevap' },
      { ru: 'Приятно познакомиться!', tm: 'Tanşanyma şat!', situation: 'Ilkinji duşuşyk' },
      { ru: 'До свидания!', tm: 'Hoş gal!', situation: 'Aýrylyşma' }
    ]
  },

  politeness: {
    id: 'politeness', name: 'Вежливость', nameNative: 'Nezaket', icon: '🙏',
    phrases: [
      { ru: 'Пожалуйста.', tm: 'Haýyş edýärin.', situation: 'Iltimas etmek' },
      { ru: 'Большое спасибо.', tm: 'Köp sag bol.', situation: 'Minnetdarlyk' },
      { ru: 'Пожалуйста (не за что).', tm: 'Arzuw edýärin.', situation: 'Cevap' },
      { ru: 'Извините.', tm: 'Bagyşlaň.', situation: 'Üns çekmek' },
      { ru: 'Простите.', tm: 'Bagyşlaň.', situation: 'Özür dilemek' },
      { ru: 'Без проблем.', tm: 'Mesele däl.', situation: 'Cevap' },
      { ru: 'Это очень мило с вашей стороны.', tm: 'Siz örän mähirli.', situation: 'Minnetdarlyk' },
      { ru: 'Я очень признателен.', tm: 'Minnetdar.', situation: 'Minnetdarlyk' },
      { ru: 'После вас.', tm: 'Siz öň.', situation: 'Geçiş hukugy' },
      { ru: 'Хорошего дня!', tm: 'Günüňiz gowy geçsin!', situation: 'Dileg' }
    ]
  },

  introductions: {
    id: 'introductions', name: 'Знакомство', nameNative: 'Tanışma', icon: '🤝',
    phrases: [
      { ru: 'Как вас зовут?', tm: 'Adyňyz näme?', situation: 'Adyny sormak' },
      { ru: 'Меня зовут...', tm: 'Meniň adym...', situation: 'Adyny aýtmak' },
      { ru: 'Откуда вы?', tm: 'Nireli?', situation: 'Ýurdy soramak' },
      { ru: 'Я из Туркменистана.', tm: 'Men Türkmenistandan.', situation: 'Ýurt aýtmak' },
      { ru: 'Сколько вам лет?', tm: 'Näçe ýaşyňyzda?', situation: 'Ýaş sormak' },
      { ru: 'Чем вы занимаетесь?', tm: 'Näme iş bilen meşgul?', situation: 'Käri soramak' },
      { ru: 'Я студент.', tm: 'Men okuwçy.', situation: 'Käri aýtmak' },
      { ru: 'Вы говорите по-русски?', tm: 'Rusça gepleýärsiňizmi?', situation: 'Dil sormak' },
      { ru: 'Немного.', tm: 'Azajyk.', situation: 'Cevap' },
      { ru: 'Увидимся позже!', tm: 'Soň görüşeris!', situation: 'Aýrylyşma' }
    ]
  },

  directions: {
    id: 'directions', name: 'Как пройти', nameNative: 'Ýol sorma', icon: '🗺️',
    phrases: [
      { ru: 'Где находится банк?', tm: 'Bank nirede?', situation: 'Yer sormak' },
      { ru: 'Как пройти к...?', tm: '... nädip baryp bolar?', situation: 'Ýol sormak' },
      { ru: 'Это далеко?', tm: 'Uzakmy?', situation: 'Aratyklyk' },
      { ru: 'Поверните налево.', tm: 'Çepe öwrül.', situation: 'Ýol görkezme' },
      { ru: 'Поверните направо.', tm: 'Saga öwrül.', situation: 'Ýol görkezme' },
      { ru: 'Идите прямо.', tm: 'Göni git.', situation: 'Ýol görkezme' },
      { ru: 'Это слева.', tm: 'Çep tarapda.', situation: 'Ýol görkezme' },
      { ru: 'Это справа.', tm: 'Sag tarapda.', situation: 'Ýol görkezme' },
      { ru: 'Я заблудился.', tm: 'Men ýoldan azaşdym.', situation: 'Azmak' },
      { ru: 'Можете показать на карте?', tm: 'Kartada görkezip bilersiňizmi?', situation: 'Sormak' }
    ]
  },

  restaurant: {
    id: 'restaurant', name: 'Ресторан', nameNative: 'Restoran', icon: '🍽️',
    phrases: [
      { ru: 'Столик на двоих, пожалуйста.', tm: 'Iki adamlyk stol, haýyş.', situation: 'Müşderi garşylama' },
      { ru: 'Можно посмотреть меню?', tm: 'Menýuny görüp bilerinmi?', situation: 'Menýu sormak' },
      { ru: 'Что вы порекомендуете?', tm: 'Näme maslahat berýärsiňiz?', situation: 'Maslahat' },
      { ru: 'Я буду это.', tm: 'Buny isleýärin.', situation: 'Sargyt' },
      { ru: 'Кофе, пожалуйста.', tm: 'Bir kofe, haýyş.', situation: 'Sargyt' },
      { ru: 'Это острое?', tm: 'Ajylymy?', situation: 'Sormak' },
      { ru: 'Счёт, пожалуйста.', tm: 'Hasap, haýyş.', situation: 'Hasap sormak' },
      { ru: 'Можно оплатить картой?', tm: 'Kart bilen töläp bilerinmi?', situation: 'Töleg' },
      { ru: 'Очень вкусно!', tm: 'Örän tagamly!', situation: 'Öwgi' },
      { ru: 'Сдачи не надо.', tm: 'Üstüni goýberiň.', situation: 'Bahşiş' }
    ]
  },

  shopping: {
    id: 'shopping', name: 'Покупки', nameNative: 'Söwda', icon: '🛒',
    phrases: [
      { ru: 'Сколько это стоит?', tm: 'Bunyň bahasy näçe?', situation: 'Bahany sormak' },
      { ru: 'Это слишком дорого.', tm: 'Bu örän gymmat.', situation: 'Baha' },
      { ru: 'Есть что-нибудь подешевле?', tm: 'Arzanrak barmy?', situation: 'Baha' },
      { ru: 'Можно это примерить?', tm: 'Geýip görüp bilerinmi?', situation: 'Eşik' },
      { ru: 'Какой это размер?', tm: 'Bu haýsy ölçeg?', situation: 'Ölçeg' },
      { ru: 'Я просто смотрю.', tm: 'Diňe seredýärin.', situation: 'Müşderi' },
      { ru: 'Я беру это.', tm: 'Buny alýaryn.', situation: 'Satyn almak' },
      { ru: 'Вы принимаете карты?', tm: 'Kart kabul edýärsiňizmi?', situation: 'Töleg' },
      { ru: 'Можно пакет?', tm: 'Halta berip bilersiňizmi?', situation: 'Halta' },
      { ru: 'Спасибо, приходите ещё!', tm: 'Sag boluň, ýene geliň!', situation: 'Satjy' }
    ]
  },

  phone: {
    id: 'phone', name: 'Телефон', nameNative: 'Telefon', icon: '☎️',
    phrases: [
      { ru: 'Алло, кто это?', tm: 'Salam, kim?', situation: 'Jaň kabul etmek' },
      { ru: 'Это [имя].', tm: 'Bu [ad].', situation: 'Özüňi tanatmak' },
      { ru: 'Можно поговорить с...?', tm: '... bilen gepleşip bilerinmi?', situation: 'Birini soramak' },
      { ru: 'Подождите, пожалуйста.', tm: 'Garaşyň, haýyş.', situation: 'Garaşdyrmak' },
      { ru: 'Линия занята.', tm: 'Setir meşgul.', situation: 'Habar' },
      { ru: 'Я перезвоню вам.', tm: 'Soň jaň ederin.', situation: 'Söz' },
      { ru: 'Вы меня слышите?', tm: 'Eşidýärsiňizmi?', situation: 'Ses barlamak' },
      { ru: 'Извините, неверный номер.', tm: 'Bagyşlaň, nädogry nomer.', situation: 'Ýalňyşlyk' },
      { ru: 'Оставьте сообщение, пожалуйста.', tm: 'Habar galdyryň, haýyş.', situation: 'Sesli habar' },
      { ru: 'До свидания.', tm: 'Hoş gal.', situation: 'Jaň gutarmak' }
    ]
  },

  time: {
    id: 'time', name: 'Время и дни', nameNative: 'Wagt & Günler', icon: '⏰',
    phrases: [
      { ru: 'Который час?', tm: 'Sagat näçe?', situation: 'Wagt sormak' },
      { ru: 'Сейчас три часа.', tm: 'Sagat üç.', situation: 'Wagt aýtmak' },
      { ru: 'Какой сегодня день?', tm: 'Bu gün haýsy gün?', situation: 'Gün sormak' },
      { ru: 'Сегодня понедельник.', tm: 'Duşenbe.', situation: 'Gün aýtmak' },
      { ru: 'Я занят сегодня.', tm: 'Men bu gün meşgul.', situation: 'Meşgullyk' },
      { ru: 'Вы свободны завтра?', tm: 'Ertir boşmy?', situation: 'Sormak' },
      { ru: 'Давайте встретимся в 5.', tm: 'Sagat 5-de duşuşalyň.', situation: 'Duşuşyk' },
      { ru: 'Я опоздал.', tm: 'Men gijä galdym.', situation: 'Gijä galmak' },
      { ru: 'Увидимся на следующей неделе.', tm: 'Indiki hepde görüşeris.', situation: 'Aýrylyşma' },
      { ru: 'Хороших выходных!', tm: 'Dynç günüňiz gowy geçsin!', situation: 'Dileg' }
    ]
  },

  smalltalk: {
    id: 'smalltalk', name: 'Разговор', nameNative: 'Söhbet', icon: '💬',
    phrases: [
      { ru: 'Сегодня прекрасная погода!', tm: 'Bu gün howa gowy!', situation: 'Howa hakynda' },
      { ru: 'Вам здесь нравится?', tm: 'Bu ýer haladyňyzmy?', situation: 'Söhbet' },
      { ru: 'Где вы живёте?', tm: 'Nirede ýaşaýarsyňyz?', situation: 'Söhbet' },
      { ru: 'Чем вы любите заниматься?', tm: 'Näme etmegi halaýarsyňyz?', situation: 'Gyzyklanma' },
      { ru: 'Я люблю читать книги.', tm: 'Kitap okamagy halaýaryn.', situation: 'Cevap' },
      { ru: 'Звучит интересно!', tm: 'Bu gyzykly eşidilýär!', situation: 'Reaksiýa' },
      { ru: 'Я тоже!', tm: 'Menem!', situation: 'Razylaşmak' },
      { ru: 'Правда?', tm: 'Hakykatdanmy?', situation: 'Gyzyklanma' },
      { ru: 'Расскажите подробнее.', tm: 'Has köp gürrüň ber.', situation: 'Dowam' },
      { ru: 'Было приятно пообщаться.', tm: 'Siziň bilen gürrüňdeş bolmak ýakymly boldy.', situation: 'Söhbet gutarmak' }
    ]
  },

  emergencies: {
    id: 'emergencies', name: 'Экстренные случаи', nameNative: 'Acil ýagdaýlar', icon: '🆘',
    phrases: [
      { ru: 'Помогите!', tm: 'Kömek ediň!', situation: 'Kömek çagyrmak' },
      { ru: 'Вызовите полицию!', tm: 'Polisiýa jaň ediň!', situation: 'Polisiýa' },
      { ru: 'Вызовите скорую!', tm: 'Tiz kömek jaň ediň!', situation: 'Tiz kömek' },
      { ru: 'Мне нужен врач.', tm: 'Maňa lukman gerek.', situation: 'Lukman' },
      { ru: 'Произошла авария.', tm: 'Bir hadysa boldy.', situation: 'Bildirmek' },
      { ru: 'Мне плохо.', tm: 'Men özümi syrkaw duýýaryn.', situation: 'Saglyk' },
      { ru: 'Где находится больница?', tm: 'Hassahana nirede?', situation: 'Sormak' },
      { ru: 'Я потерял паспорт.', tm: 'Passportymy ýitirdim.', situation: 'Ýitirmek' },
      { ru: 'Вызовите пожарных!', tm: 'Ýangyn söndürijileri çagyryň!', situation: 'Ýangyn' },
      { ru: 'Это экстренный случай!', tm: 'Bu acil ýagdaý!', situation: 'Acil' }
    ]
  }

});