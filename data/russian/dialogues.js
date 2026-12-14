/* =========================================================
   data/russian/dialogues.js
   10 senaryo — interaktif konuşma pratiği
   Kullanıcı "Sen" rolünü oynar, seçeneklerden doğru cevabı seçer
   ========================================================= */
window.ContentRegistry.register('russian', 'dialogues', {

  cafe: {
    id: 'cafe', name: 'В кафе', nameNative: 'Kafede', icon: '☕',
    level: 'A1',
    description: 'Sipariş ver, hesabı öde',
    turns: [
      { speaker: 'Бариста', text: 'Привет! Что желаете?', tm: 'Salam! Näme isleýärsiňiz?', icon: '☕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Мне, пожалуйста, кофе.', tm: 'Bir kofe, haýyş.', correct: true },
          { text: 'Да, я студент.', tm: 'Hawa, men okuwçy.', correct: false },
          { text: 'До свидания!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Бариста', text: 'Маленький или большой?', tm: 'Kiçimi ýa-da uly?', icon: '☕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Маленький, пожалуйста.', tm: 'Kiçisi, haýyş.', correct: true },
          { text: 'Да, пожалуйста.', tm: 'Hawa, haýyş.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Бариста', text: 'С вас 250 рублей.', tm: '250 rubl.', icon: '☕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Вот, возьмите.', tm: 'Ine, al.', correct: true },
          { text: 'Извините.', tm: 'Bagyşlaň.', correct: false },
          { text: 'Увидимся позже.', tm: 'Soň görüşeris.', correct: false }
        ]
      },
      { speaker: 'Бариста', text: 'Спасибо! Хорошего дня!', tm: 'Sag boluň! Günüňiz gowy geçsin!', icon: '☕' }
    ]
  },

  restaurant: {
    id: 'restaurant', name: 'В ресторане', nameNative: 'Restoranda', icon: '🍽️',
    level: 'A1',
    description: 'Masa iste, yemek söyle, hesabı öde',
    turns: [
      { speaker: 'Официант', text: 'Добрый вечер! Столик на сколько человек?', tm: 'Agşamyňyz haýyrly! Näçe adam?', icon: '🍽️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Столик на двоих, пожалуйста.', tm: 'Iki adamlyk stol, haýyş.', correct: true },
          { text: 'Я из Туркменистана.', tm: 'Men Türkmenistandan.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Официант', text: 'Вот меню.', tm: 'Ine menýu.', icon: '🍽️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Спасибо. Можно посмотреть меню?', tm: 'Sag bol. Menýuny görüp bilerinmi?', correct: true },
          { text: 'Спокойной ночи!', tm: 'Agşamyňyz rahat bolsun!', correct: false },
          { text: 'Я заблудился.', tm: 'Men ýoldan azaşdym.', correct: false }
        ]
      },
      { speaker: 'Официант', text: 'Вы готовы сделать заказ?', tm: 'Sargyt etmäge taýynmy?', icon: '🍽️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Да, я хотел бы салат, пожалуйста.', tm: 'Hawa, salat isleýärin.', correct: true },
          { text: 'Нет, я учитель.', tm: 'Ýok, men mugallym.', correct: false },
          { text: 'Где находится банк?', tm: 'Bank nirede?', correct: false }
        ]
      },
      { speaker: 'Официант', text: 'Что-нибудь попить?', tm: 'Içmäge näme?', icon: '🍽️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Воду, пожалуйста.', tm: 'Suw, haýyş.', correct: true },
          { text: 'У меня всё хорошо.', tm: 'Ýagşy.', correct: false },
          { text: 'Доброе утро.', tm: 'Ertiriňiz haýyrly bolsun.', correct: false }
        ]
      },
      { speaker: 'Официант', text: 'Вот ваш заказ. Приятного аппетита!', tm: 'Ine iýmitiňiz. Işdäňiz açyk bolsun!', icon: '🍽️' },
      { speaker: 'Вы', icon: '👤', text: 'Спасибо!', tm: 'Sag boluň!', autoNext: true },
      { speaker: 'Официант', text: 'Принести вам счёт?', tm: 'Hasap gerekmi?', icon: '🍽️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Да, счёт, пожалуйста.', tm: 'Hawa, hasap haýyş.', correct: true },
          { text: 'Нет, я не голоден.', tm: 'Ýok, men aç däl.', correct: false },
          { text: 'Увидимся завтра.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  hotel: {
    id: 'hotel', name: 'В отеле', nameNative: 'Otelde', icon: '🏨',
    level: 'A2',
    description: 'Odaya yerleş, kahvaltıyı sor',
    turns: [
      { speaker: 'Администратор', text: 'Добрый день! Добро пожаловать в наш отель.', tm: 'Haýyrly gün! Myhmanhanamyza hoş geldiňiz.', icon: '🏨' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Здравствуйте. У меня забронирован номер.', tm: 'Salam. Meniň öňünden bellän otagym bar.', correct: true },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false },
          { text: 'Я голоден.', tm: 'Men aç.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Как ваша фамилия или имя?', tm: 'Adyňyz näme?', icon: '🏨' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Меня зовут Айна.', tm: 'Meniň adym Aýna.', correct: true },
          { text: 'Я из Ашхабада.', tm: 'Men Aşgabatdan.', correct: false },
          { text: 'Сейчас 5 часов.', tm: 'Sagat 5.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Да, вот ваш ключ. Номер 305.', tm: 'Hawa, ine açar. 305-nji otag.', icon: '🏨' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Спасибо. Во сколько завтрак?', tm: 'Sag bol. Ertirlik haçan?', correct: true },
          { text: 'Где находится аэропорт?', tm: 'Howa menzili nirede?', correct: false },
          { text: 'Я врач.', tm: 'Men lukman.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Завтрак с 7 до 10 утра.', tm: 'Ertirlik 7-den 10-a çenli.', icon: '🏨' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Отлично, спасибо!', tm: 'Ajaýyp, sag boluň!', correct: true },
          { text: 'До свидания!', tm: 'Hoş gal!', correct: false },
          { text: 'Мне это не нравится.', tm: 'Men muny halamok.', correct: false }
        ]
      }
    ]
  },

  airport: {
    id: 'airport', name: 'В аэропорту', nameNative: 'Howa menzilinde', icon: '✈️',
    level: 'A2',
    description: 'Check-in yap, kapıyı sor',
    turns: [
      { speaker: 'Сотрудник', text: 'Доброе утро! Можно ваш паспорт?', tm: 'Ertiriňiz haýyrly! Pasportyňyzy görüp bilerinmi?', icon: '✈️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Вот, пожалуйста.', tm: 'Ine, al.', correct: true },
          { text: 'Да, пожалуйста.', tm: 'Hawa, haýyş.', correct: false },
          { text: 'Спокойной ночи.', tm: 'Agşamyňyz rahat bolsun.', correct: false }
        ]
      },
      { speaker: 'Сотрудник', text: 'Куда вы летите сегодня?', tm: 'Bu gün nirä uçýarsyňyz?', icon: '✈️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Я лечу в Москву.', tm: 'Men Moskwa uçýaryn.', correct: true },
          { text: 'Всё хорошо, спасибо.', tm: 'Ýagşy, sag bol.', correct: false },
          { text: 'Я студент.', tm: 'Men okuwçy.', correct: false }
        ]
      },
      { speaker: 'Сотрудник', text: 'Сколько у вас сумок?', tm: 'Näçe sumkaňyz bar?', icon: '✈️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Только одна сумка.', tm: 'Diňe bir sumka.', correct: true },
          { text: 'Да, конечно.', tm: 'Hawa, elbetde.', correct: false },
          { text: 'Это стоит 3 доллара.', tm: '3 dollar.', correct: false }
        ]
      },
      { speaker: 'Сотрудник', text: 'Вот ваш посадочный талон. Выход 12.', tm: 'Ine uçuş haty. 12-nji gapy.', icon: '✈️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Спасибо. Во сколько начинается посадка?', tm: 'Sag bol. Müner ýaly haçan başlanýar?', correct: true },
          { text: 'Я голоден.', tm: 'Men aç.', correct: false },
          { text: 'Приятно познакомиться.', tm: 'Tanşanyma şat.', correct: false }
        ]
      },
      { speaker: 'Сотрудник', text: 'Посадка начинается в 10:30.', tm: 'Müner ýaly 10:30-da başlanýar.', icon: '✈️' },
      { speaker: 'Вы', icon: '👤', text: 'Отлично, спасибо!', tm: 'Ajaýyp, sag boluň!', autoNext: true }
    ]
  },

  shopping: {
    id: 'shopping', name: 'В магазине', nameNative: 'Söwdada', icon: '🛍️',
    level: 'A1',
    description: 'Fiyat sor, denemek iste, satın al',
    turns: [
      { speaker: 'Продавец', text: 'Здравствуйте! Могу я вам помочь?', tm: 'Salam! Kömek edip bilerinmi?', icon: '🛍️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Я просто смотрю, спасибо.', tm: 'Diňe seredýärin, sag bol.', correct: true },
          { text: 'До свидания!', tm: 'Hoş gal!', correct: false },
          { text: 'Мне 20 лет.', tm: 'Men 20 ýaşda.', correct: false }
        ]
      },
      { speaker: 'Продавец', text: 'Эти куртки сейчас со скидкой.', tm: 'Bu penjekler arzanladyşda.', icon: '🛍️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Сколько стоит эта?', tm: 'Bunyň bahasy näçe?', correct: true },
          { text: 'Извините.', tm: 'Bagyşlaň.', correct: false },
          { text: 'Сегодня понедельник.', tm: 'Duşenbe.', correct: false }
        ]
      },
      { speaker: 'Продавец', text: 'Она стоит 3000 рублей.', tm: '3000 rubl.', icon: '🛍️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Можно её примерить?', tm: 'Geýip görüp bilerinmi?', correct: true },
          { text: 'Я из Туркменистана.', tm: 'Men Türkmenistandan.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Продавец', text: 'Конечно! Примерочная вон там.', tm: 'Elbetde! Geýim otagy ol ýerde.', icon: '🛍️' },
      { speaker: 'Вы', icon: '👤', text: 'Я её беру.', tm: 'Buny alýaryn.', autoNext: true },
      { speaker: 'Продавец', text: 'Отлично! Как вы будете оплачивать?', tm: 'Ajaýyp! Nähili tölärisiňiz?', icon: '🛍️' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Картой, пожалуйста.', tm: 'Kart bilen, haýyş.', correct: true },
          { text: 'Да, пожалуйста.', tm: 'Hawa, haýyş.', correct: false },
          { text: 'Сегодня холодно.', tm: 'Bu gün sowuk.', correct: false }
        ]
      }
    ]
  },

  doctor: {
    id: 'doctor', name: 'У врача', nameNative: 'Lukmanda', icon: '🏥',
    level: 'A2',
    description: 'Şikayetini anlat, tavsiye al',
    turns: [
      { speaker: 'Врач', text: 'Здравствуйте! На что жалуетесь?', tm: 'Salam! Näme mesele?', icon: '🏥' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'У меня болит голова.', tm: 'Kelläm agyrýar.', correct: true },
          { text: 'Я из Ашхабада.', tm: 'Men Aşgabatdan.', correct: false },
          { text: 'Я люблю кофе.', tm: 'Kofe halaýaryn.', correct: false }
        ]
      },
      { speaker: 'Врач', text: 'Как давно она болит?', tm: 'Näçe wagtdan bäri?', icon: '🏥' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Уже два дня.', tm: 'Iki günden bäri.', correct: true },
          { text: 'Сегодня понедельник.', tm: 'Duşenbe.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Врач', text: 'У вас есть температура?', tm: 'Gyzzyrmaňyz barmy?', icon: '🏥' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Да, небольшая.', tm: 'Hawa, azajyk.', correct: true },
          { text: 'Я студент.', tm: 'Men okuwçy.', correct: false },
          { text: 'Спокойной ночи.', tm: 'Agşamyňyz rahat bolsun.', correct: false }
        ]
      },
      { speaker: 'Врач', text: 'Принимайте это лекарство два раза в день.', tm: 'Bu dermany günde iki gezek iç.', icon: '🏥' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Спасибо, доктор.', tm: 'Sag boluň, lukman.', correct: true },
          { text: 'Где находится банк?', tm: 'Bank nirede?', correct: false },
          { text: 'Увидимся завтра.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  meeting: {
    id: 'meeting', name: 'Встреча с другом', nameNative: 'Dostuň bilen duşuşmak', icon: '👋',
    level: 'A1',
    description: 'Selamlaş, hal-ahwal sor, ayrıl',
    turns: [
      { speaker: 'Анна', text: 'Привет! Как дела?', tm: 'Salam! Nähili?', icon: '👩' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Хорошо, спасибо. А у тебя?', tm: 'Ýagşy, sag bol. Sen nähili?', correct: true },
          { text: 'Я из Лондона.', tm: 'Men Londondan.', correct: false },
          { text: 'Это стоит 3 доллара.', tm: '3 dollar.', correct: false }
        ]
      },
      { speaker: 'Анна', text: 'Тоже хорошо! Что делаешь?', tm: 'Ýagşy! Näme edýärsiň?', icon: '👩' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Я иду в кинотеатр.', tm: 'Kinoteatra barýaryn.', correct: true },
          { text: 'Мне 15 лет.', tm: '15 ýaşda.', correct: false },
          { text: 'Большое спасибо.', tm: 'Köp sag bol.', correct: false }
        ]
      },
      { speaker: 'Анна', text: 'Звучит здорово! Можно с тобой?', tm: 'Gyzykly! Menem baryp bilerinmi?', icon: '👩' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Конечно! Пойдём вместе.', tm: 'Elbetde! Bile gideliň.', correct: true },
          { text: 'Извини.', tm: 'Bagyşla.', correct: false },
          { text: 'Спокойной ночи!', tm: 'Agşamyňyz rahat bolsun!', correct: false }
        ]
      },
      { speaker: 'Анна', text: 'Отлично! Увидимся позже!', tm: 'Ajaýyp! Soň görüşeris!', icon: '👩' },
      { speaker: 'Вы', icon: '👤', text: 'Увидимся!', tm: 'Görüşeris!', autoNext: true }
    ]
  },

  taxi: {
    id: 'taxi', name: 'В такси', nameNative: 'Taksida', icon: '🚕',
    level: 'A1',
    description: 'Nereye, ne kadar, ödeme',
    turns: [
      { speaker: 'Водитель', text: 'Куда едем?', tm: 'Nirä?', icon: '🚕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'В аэропорт, пожалуйста.', tm: 'Howa menziline, haýyş.', correct: true },
          { text: 'Я студент.', tm: 'Men okuwçy.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Водитель', text: 'Хорошо. Ехать примерно 20 минут.', tm: 'Bolýar. Takmynan 20 minut.', icon: '🚕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Сколько это будет стоить?', tm: 'Näçe bolar?', correct: true },
          { text: 'У меня всё хорошо.', tm: 'Ýagşy.', correct: false },
          { text: 'Доброе утро!', tm: 'Ertiriňiz haýyrly bolsun!', correct: false }
        ]
      },
      { speaker: 'Водитель', text: 'Примерно 500 рублей.', tm: 'Takmynan 500 rubl.', icon: '🚕' },
      { speaker: 'Вы', icon: '👤', text: 'Хорошо, подходит.', tm: 'Bolýar.', autoNext: true },
      { speaker: 'Водитель', text: 'Мы приехали. С вас 500 рублей.', tm: 'Ine geldik. 500 rubl.', icon: '🚕' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Вот, возьмите. Сдачи не надо.', tm: 'Ine, al. Üstüni goýber.', correct: true },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false },
          { text: 'Увидимся завтра.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  party: {
    id: 'party', name: 'На вечеринке', nameNative: 'Partide', icon: '🎉',
    level: 'A2',
    description: 'Yeni biriyle tanış, sohbet et',
    turns: [
      { speaker: 'Том', text: 'Привет! Кажется, мы не знакомы. Я Том.', tm: 'Salam! Tanşan däl ekenik. Men Tom.', icon: '🧑' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Приятно познакомиться, Том. Я Айна.', tm: 'Tanşanyma şat, Tom. Men Aýna.', correct: true },
          { text: 'Всё хорошо, спасибо.', tm: 'Ýagşy, sag bol.', correct: false },
          { text: 'Спокойной ночи!', tm: 'Agşamyňyz rahat bolsun!', correct: false }
        ]
      },
      { speaker: 'Том', text: 'Мне тоже приятно! Откуда ты?', tm: 'Menem şat! Nireli?', icon: '🧑' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Я из Туркменистана.', tm: 'Men Türkmenistandan.', correct: true },
          { text: 'Мне 25 лет.', tm: '25 ýaşda.', correct: false },
          { text: 'Очень холодно.', tm: 'Örän sowuk.', correct: false }
        ]
      },
      { speaker: 'Том', text: 'Круто! Кем ты работаешь?', tm: 'Ajaýyp! Näme iş edýärsiň?', icon: '🧑' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Я учитель.', tm: 'Men mugallym.', correct: true },
          { text: 'Всё хорошо, спасибо.', tm: 'Ýagşy, sag bol.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Том', text: 'Здорово! Ты любишь музыку?', tm: 'Ajaýyp! Saz halaýarsyňmy?', icon: '🧑' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Да, я обожаю музыку!', tm: 'Hawa, sazy halaýaryn!', correct: true },
          { text: 'Я из Ашхабада.', tm: 'Men Aşgabatdan.', correct: false },
          { text: 'До свидания!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Том', text: 'Я тоже! Пойдём танцевать!', tm: 'Menem! Tans edeliň!', icon: '🧑' }
    ]
  },

  phone_call: {
    id: 'phone_call', name: 'Телефонный звонок', nameNative: 'Telefon jaňy', icon: '📞',
    level: 'A2',
    description: 'Telefonla randevu al',
    turns: [
      { speaker: 'Администратор', text: 'Алло, Городская больница. Чем могу помочь?', tm: 'Salam, Şäher hassahanasy. Nähili kömek edip bilerin?', icon: '📞' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Здравствуйте. Я хотел бы записаться на приём.', tm: 'Salam. Men duşuşyk bellemek isleýärin.', correct: true },
          { text: 'Спокойной ночи!', tm: 'Agşamyňyz rahat bolsun!', correct: false },
          { text: 'Это стоит 5 долларов.', tm: '5 dollar.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Конечно. Какой день вам удобен?', tm: 'Elbetde. Haýsy gün?', icon: '📞' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Во вторник, пожалуйста.', tm: 'Sişenbe, haýyş.', correct: true },
          { text: 'У меня всё хорошо.', tm: 'Ýagşy.', correct: false },
          { text: 'Увидимся позже.', tm: 'Soň görüşeris.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'В какое время?', tm: 'Sagat näçe?', icon: '📞' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'В 3 часа дня, пожалуйста.', tm: 'Sagat 3-de, haýyş.', correct: true },
          { text: 'Я из Туркменистана.', tm: 'Men Türkmenistandan.', correct: false },
          { text: 'Нет, спасибо.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Как вас зовут?', tm: 'Adyňyz näme?', icon: '📞' },
      {
        speaker: 'Вы', icon: '👤',
        options: [
          { text: 'Меня зовут Айна.', tm: 'Meniň adym Aýna.', correct: true },
          { text: 'Сегодня понедельник.', tm: 'Duşenbe.', correct: false },
          { text: 'До свидания!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Администратор', text: 'Отлично. Ждём вас во вторник в 3 часа.', tm: 'Ajaýyp. Sişenbe sagat 3-de görüşeris.', icon: '📞' },
      { speaker: 'Вы', icon: '👤', text: 'Спасибо, до свидания!', tm: 'Sag boluň, hoş galyň!', autoNext: true }
    ]
  }

});