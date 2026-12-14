/* =========================================================
   data/english/phrases.js
   10 kategori, 100 günlük ifade
   ========================================================= */
window.ContentRegistry.register('english', 'phrases', {

  greetings: {
    id: 'greetings', name: 'Greetings', nameNative: 'Selamlaşma', icon: '👋',
    phrases: [
      { en: 'Hello!', tm: 'Salam!', situation: 'Genel selamlaşma' },
      { en: 'Hi!', tm: 'Salam!', situation: 'Samimi selamlaşma' },
      { en: 'Good morning!', tm: 'Ertiriňiz haýyrly bolsun!', situation: 'Sabah' },
      { en: 'Good afternoon!', tm: 'Günortanyňyz haýyrly bolsun!', situation: 'Öýlenden soň' },
      { en: 'Good evening!', tm: 'Agşamyňyz haýyrly bolsun!', situation: 'Agşam' },
      { en: 'Good night!', tm: 'Agşamyňyz rahat bolsun!', situation: 'Ýatarken' },
      { en: 'How are you?', tm: 'Nähili?', situation: 'Hal-ahwal sormak' },
      { en: "I'm fine, thanks.", tm: 'Ýagşy, sag bol.', situation: 'Cevap' },
      { en: 'Nice to meet you!', tm: 'Tanşanyma şat!', situation: 'Ilkinji duşuşyk' },
      { en: 'Goodbye!', tm: 'Hoş gal!', situation: 'Aýrylyşma' }
    ]
  },

  politeness: {
    id: 'politeness', name: 'Politeness', nameNative: 'Nezaket', icon: '🙏',
    phrases: [
      { en: 'Please.', tm: 'Haýyş edýärin.', situation: 'Iltimas etmek' },
      { en: 'Thank you very much.', tm: 'Köp sag bol.', situation: 'Minnetdarlyk' },
      { en: "You're welcome.", tm: 'Arzuw edýärin.', situation: 'Cevap' },
      { en: 'Excuse me.', tm: 'Bagyşlaň.', situation: 'Üns çekmek' },
      { en: "I'm sorry.", tm: 'Bagyşlaň.', situation: 'Özür dilemek' },
      { en: 'No problem.', tm: 'Mesele däl.', situation: 'Cevap' },
      { en: "That's very kind of you.", tm: 'Siz örän mähirli.', situation: 'Minnetdarlyk' },
      { en: "I appreciate it.", tm: 'Minnetdar.', situation: 'Minnetdarlyk' },
      { en: 'After you.', tm: 'Siz öň.', situation: 'Geçiş hukugy' },
      { en: 'Have a nice day!', tm: 'Günüňiz gowy geçsin!', situation: 'Dileg' }
    ]
  },

  introductions: {
    id: 'introductions', name: 'Introductions', nameNative: 'Tanışma', icon: '🤝',
    phrases: [
      { en: "What's your name?", tm: 'Adyňyz näme?', situation: 'Adyny sormak' },
      { en: 'My name is...', tm: 'Meniň adym...', situation: 'Adyny aýtmak' },
      { en: 'Where are you from?', tm: 'Nireli?', situation: 'Ýurdy soramak' },
      { en: "I'm from Turkmenistan.", tm: 'Men Türkmenistandan.', situation: 'Ýurt aýtmak' },
      { en: 'How old are you?', tm: 'Näçe ýaşyňyzda?', situation: 'Ýaş sormak' },
      { en: 'What do you do?', tm: 'Näme iş bilen meşgul?', situation: 'Käri soramak' },
      { en: "I'm a student.", tm: 'Men okuwçy.', situation: 'Käri aýtmak' },
      { en: 'Do you speak English?', tm: 'Iňlisçe gepleýärsiňizmi?', situation: 'Dil sormak' },
      { en: 'A little bit.', tm: 'Azajyk.', situation: 'Cevap' },
      { en: 'See you later!', tm: 'Soň görüşeris!', situation: 'Aýrylyşma' }
    ]
  },

  directions: {
    id: 'directions', name: 'Asking Directions', nameNative: 'Ýol sorma', icon: '🗺️',
    phrases: [
      { en: 'Where is the bank?', tm: 'Bank nirede?', situation: 'Yer sormak' },
      { en: 'How do I get to...?', tm: '... nädip baryp bolar?', situation: 'Ýol sormak' },
      { en: 'Is it far?', tm: 'Uzakmy?', situation: 'Aratyklyk' },
      { en: 'Turn left.', tm: 'Çepe öwrül.', situation: 'Ýol görkezme' },
      { en: 'Turn right.', tm: 'Saga öwrül.', situation: 'Ýol görkezme' },
      { en: 'Go straight.', tm: 'Göni git.', situation: 'Ýol görkezme' },
      { en: 'It\'s on the left.', tm: 'Çep tarapda.', situation: 'Ýol görkezme' },
      { en: 'It\'s on the right.', tm: 'Sag tarapda.', situation: 'Ýol görkezme' },
      { en: 'I\'m lost.', tm: 'Men ýoldan azaşdym.', situation: 'Azmak' },
      { en: 'Can you show me on the map?', tm: 'Kartada görkezip bilersiňizmi?', situation: 'Sormak' }
    ]
  },

  restaurant: {
    id: 'restaurant', name: 'Restaurant', nameNative: 'Restoran', icon: '🍽️',
    phrases: [
      { en: 'A table for two, please.', tm: 'Iki adamlyk stol, haýyş.', situation: 'Müşderi garşylama' },
      { en: 'Can I see the menu?', tm: 'Menýuny görüp bilerinmi?', situation: 'Menýu sormak' },
      { en: 'What do you recommend?', tm: 'Näme maslahat berýärsiňiz?', situation: 'Maslahat' },
      { en: "I'd like this one.", tm: 'Buny isleýärin.', situation: 'Sargyt' },
      { en: 'A coffee, please.', tm: 'Bir kofe, haýyş.', situation: 'Sargyt' },
      { en: 'Is it spicy?', tm: 'Ajylymy?', situation: 'Sormak' },
      { en: 'The bill, please.', tm: 'Hasap, haýyş.', situation: 'Hasap sormak' },
      { en: 'Can I pay by card?', tm: 'Kart bilen töläp bilerinmi?', situation: 'Töleg' },
      { en: 'Delicious!', tm: 'Örän tagamly!', situation: 'Öwgi' },
      { en: 'Keep the change.', tm: 'Üstüni goýberiň.', situation: 'Bahşiş' }
    ]
  },

  shopping: {
    id: 'shopping', name: 'Shopping', nameNative: 'Söwda', icon: '🛒',
    phrases: [
      { en: 'How much is this?', tm: 'Bunyň bahasy näçe?', situation: 'Bahany sormak' },
      { en: "That's too expensive.", tm: 'Bu örän gymmat.', situation: 'Baha' },
      { en: 'Do you have a cheaper one?', tm: 'Arzanrak barmy?', situation: 'Baha' },
      { en: 'Can I try this on?', tm: 'Geýip görüp bilerinmi?', situation: 'Eşik' },
      { en: 'What size is this?', tm: 'Bu haýsy ölçeg?', situation: 'Ölçeg' },
      { en: "I'm just looking.", tm: 'Diňe seredýärin.', situation: 'Müşderi' },
      { en: "I'll take it.", tm: 'Buny alýaryn.', situation: 'Satyn almak' },
      { en: 'Do you take cards?', tm: 'Kart kabul edýärsiňizmi?', situation: 'Töleg' },
      { en: 'Can I have a bag?', tm: 'Halta berip bilersiňizmi?', situation: 'Halta' },
      { en: 'Thank you, come again!', tm: 'Sag boluň, ýene geliň!', situation: 'Satjy' }
    ]
  },

  phone: {
    id: 'phone', name: 'Phone', nameNative: 'Telefon', icon: '☎️',
    phrases: [
      { en: 'Hello, who is this?', tm: 'Salam, kim?', situation: 'Jaň kabul etmek' },
      { en: 'This is [name].', tm: 'Bu [ad].', situation: 'Özüňi tanatmak' },
      { en: 'Can I speak to...?', tm: '... bilen gepleşip bilerinmi?', situation: 'Birini soramak' },
      { en: 'Hold on, please.', tm: 'Garaşyň, haýyş.', situation: 'Garaşdyrmak' },
      { en: 'The line is busy.', tm: 'Setir meşgul.', situation: 'Habar' },
      { en: 'I\'ll call you back.', tm: 'Soň jaň ederin.', situation: 'Söz' },
      { en: 'Can you hear me?', tm: 'Eşidýärsiňizmi?', situation: 'Ses barlamak' },
      { en: 'Sorry, wrong number.', tm: 'Bagyşlaň, nädogry nomer.', situation: 'Ýalňyşlyk' },
      { en: 'Please leave a message.', tm: 'Habar galdyryň, haýyş.', situation: 'Sesli habar' },
      { en: 'Goodbye.', tm: 'Hoş gal.', situation: 'Jaň gutarmak' }
    ]
  },

  time: {
    id: 'time', name: 'Time & Days', nameNative: 'Wagt & Günler', icon: '⏰',
    phrases: [
      { en: 'What time is it?', tm: 'Sagat näçe?', situation: 'Wagt sormak' },
      { en: 'It\'s three o\'clock.', tm: 'Sagat üç.', situation: 'Wagt aýtmak' },
      { en: 'What day is it today?', tm: 'Bu gün haýsy gün?', situation: 'Gün sormak' },
      { en: "It's Monday.", tm: 'Duşenbe.', situation: 'Gün aýtmak' },
      { en: 'I\'m busy today.', tm: 'Men bu gün meşgul.', situation: 'Meşgullyk' },
      { en: 'Are you free tomorrow?', tm: 'Ertir boşmy?', situation: 'Sormak' },
      { en: 'Let\'s meet at 5.', tm: 'Sagat 5-de duşuşalyň.', situation: 'Duşuşyk' },
      { en: 'I\'m late.', tm: 'Men gijä galdym.', situation: 'Gijä galmak' },
      { en: 'See you next week.', tm: 'Indiki hepde görüşeris.', situation: 'Aýrylyşma' },
      { en: 'Have a good weekend!', tm: 'Dynç günüňiz gowy geçsin!', situation: 'Dileg' }
    ]
  },

  smalltalk: {
    id: 'smalltalk', name: 'Small Talk', nameNative: 'Söhbet', icon: '💬',
    phrases: [
      { en: 'Nice weather today!', tm: 'Bu gün howa gowy!', situation: 'Howa hakynda' },
      { en: 'Do you like it here?', tm: 'Bu ýer haladyňyzmy?', situation: 'Söhbet' },
      { en: 'Where do you live?', tm: 'Nirede ýaşaýarsyňyz?', situation: 'Söhbet' },
      { en: 'What do you like to do?', tm: 'Näme etmegi halaýarsyňyz?', situation: 'Gyzyklanma' },
      { en: 'I love reading books.', tm: 'Kitap okamagy halaýaryn.', situation: 'Cevap' },
      { en: 'That sounds interesting!', tm: 'Bu gyzykly eşidilýär!', situation: 'Reaksiýa' },
      { en: 'Me too!', tm: 'Menem!', situation: 'Razylaşmak' },
      { en: 'Really?', tm: 'Hakykatdanmy?', situation: 'Gyzyklanma' },
      { en: 'Tell me more.', tm: 'Has köp gürrüň ber.', situation: 'Dowam' },
      { en: 'It was nice talking to you.', tm: 'Siziň bilen gürrüňdeş bolmak ýakymly boldy.', situation: 'Söhbet gutarmak' }
    ]
  },

  emergencies: {
    id: 'emergencies', name: 'Emergencies', nameNative: 'Acil ýagdaýlar', icon: '🆘',
    phrases: [
      { en: 'Help!', tm: 'Kömek ediň!', situation: 'Kömek çagyrmak' },
      { en: 'Call the police!', tm: 'Polisiýa jaň ediň!', situation: 'Polisiýa' },
      { en: 'Call an ambulance!', tm: 'Tiz kömek jaň ediň!', situation: 'Tiz kömek' },
      { en: 'I need a doctor.', tm: 'Maňa lukman gerek.', situation: 'Lukman' },
      { en: 'There\'s been an accident.', tm: 'Bir hadysa boldy.', situation: 'Bildirmek' },
      { en: 'I feel sick.', tm: 'Men özümi syrkaw duýýaryn.', situation: 'Saglyk' },
      { en: 'Where is the hospital?', tm: 'Hassahana nirede?', situation: 'Sormak' },
      { en: 'I lost my passport.', tm: 'Passportymy ýitirdim.', situation: 'Ýitirmek' },
      { en: 'Call the fire brigade!', tm: 'Ýangyn söndürijileri çagyryň!', situation: 'Ýangyn' },
      { en: 'It\'s an emergency!', tm: 'Bu acil ýagdaý!', situation: 'Acil' }
    ]
  }

});