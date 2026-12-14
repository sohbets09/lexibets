/* =========================================================
   data/english/dialogues.js
   10 senaryo — interaktif konuşma pratiği
   Kullanıcı "Sen" rolünü oynar, seçeneklerden doğru cevabı seçer
   ========================================================= */
window.ContentRegistry.register('english', 'dialogues', {

  cafe: {
    id: 'cafe', name: 'At the Café', nameNative: 'Kafede', icon: '☕',
    level: 'A1',
    description: 'Sipariş ver, hesabı öde',
    turns: [
      { speaker: 'Barista', text: 'Hi! What would you like?', tm: 'Salam! Näme isleýärsiňiz?', icon: '☕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'd like a coffee, please.", tm: 'Bir kofe, haýyş.', correct: true },
          { text: 'Yes, I am a student.', tm: 'Hawa, men okuwçy.', correct: false },
          { text: 'Goodbye!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Barista', text: 'Small or large?', tm: 'Kiçimi ýa-da uly?', icon: '☕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Small, please.', tm: 'Kiçisi, haýyş.', correct: true },
          { text: 'Yes, please.', tm: 'Hawa, haýyş.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Barista', text: "That's $3.50.", tm: '3.50 dollar.', icon: '☕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Here you are.', tm: 'Ine, al.', correct: true },
          { text: "I'm sorry.", tm: 'Bagyşlaň.', correct: false },
          { text: 'See you later.', tm: 'Soň görüşeris.', correct: false }
        ]
      },
      { speaker: 'Barista', text: 'Thank you! Have a nice day!', tm: 'Sag boluň! Günüňiz gowy geçsin!', icon: '☕' }
    ]
  },

  restaurant: {
    id: 'restaurant', name: 'At the Restaurant', nameNative: 'Restoranda', icon: '🍽️',
    level: 'A1',
    description: 'Masa iste, yemek söyle, hesabı öde',
    turns: [
      { speaker: 'Waiter', text: 'Good evening! A table for how many?', tm: 'Agşamyňyz haýyrly! Näçe adam?', icon: '🍽️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'A table for two, please.', tm: 'Iki adamlyk stol, haýyş.', correct: true },
          { text: "I'm from Turkey.", tm: 'Men Türkiýeden.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Waiter', text: 'Here is the menu.', tm: 'Ine menýu.', icon: '🍽️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Thank you. Can I see the menu?', tm: 'Sag bol. Menýuny görüp bilerinmi?', correct: true },
          { text: 'Good night!', tm: 'Agşamyňyz rahat bolsun!', correct: false },
          { text: "I'm lost.", tm: 'Men ýoldan azaşdym.', correct: false }
        ]
      },
      { speaker: 'Waiter', text: 'Are you ready to order?', tm: 'Sargyt etmäge taýynmy?', icon: '🍽️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "Yes, I'd like a salad, please.", tm: 'Hawa, salat isleýärin.', correct: true },
          { text: 'No, I am a teacher.', tm: 'Ýok, men mugallym.', correct: false },
          { text: 'Where is the bank?', tm: 'Bank nirede?', correct: false }
        ]
      },
      { speaker: 'Waiter', text: 'Anything to drink?', tm: 'Içmäge näme?', icon: '🍽️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Water, please.', tm: 'Suw, haýyş.', correct: true },
          { text: "I'm fine.", tm: 'Ýagşy.', correct: false },
          { text: 'Good morning.', tm: 'Ertiriňiz haýyrly bolsun.', correct: false }
        ]
      },
      { speaker: 'Waiter', text: 'Here is your food. Enjoy!', tm: 'Ine iýmitiňiz. Iýip görüň!', icon: '🍽️' },
      { speaker: 'You', icon: '👤', text: 'Thank you!', tm: 'Sag boluň!', autoNext: true },
      { speaker: 'Waiter', text: 'Would you like the bill?', tm: 'Hasap gerekmi?', icon: '🍽️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Yes, the bill please.', tm: 'Hawa, hasap haýyş.', correct: true },
          { text: 'No, I am not hungry.', tm: 'Ýok, men aç däl.', correct: false },
          { text: 'See you tomorrow.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  hotel: {
    id: 'hotel', name: 'At the Hotel', nameNative: 'Otelde', icon: '🏨',
    level: 'A2',
    description: 'Odaya yerleş, kahvaltıyı sor',
    turns: [
      { speaker: 'Receptionist', text: 'Good afternoon! Welcome to our hotel.', tm: 'Haýyrly gün! Myhmanhanamyza hoş geldiňiz.', icon: '🏨' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Hello. I have a reservation.', tm: 'Salam. Meniň öňünden bellän otagym bar.', correct: true },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false },
          { text: "I'm hungry.", tm: 'Men aç.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: "What's your name, please?", tm: 'Adyňyz näme?', icon: '🏨' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'My name is Ayna.', tm: 'Meniň adym Aýna.', correct: true },
          { text: "I'm from Ashgabat.", tm: 'Men Aşgabatdan.', correct: false },
          { text: "It's 5 o'clock.", tm: 'Sagat 5.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'Yes, here is your room key. Room 305.', tm: 'Hawa, ine açar. 305-nji otag.', icon: '🏨' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Thank you. What time is breakfast?', tm: 'Sag bol. ertirlik haçan?', correct: true },
          { text: 'Where is the airport?', tm: 'Howa menzili nirede?', correct: false },
          { text: 'I am a doctor.', tm: 'Men lukman.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'Breakfast is from 7 to 10 am.', tm: 'Ertirlik 7-den 10-a çenli.', icon: '🏨' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Great, thank you!', tm: 'Ajaýyp, sag boluň!', correct: true },
          { text: 'Goodbye!', tm: 'Hoş gal!', correct: false },
          { text: "I don't like it.", tm: 'Men muny halamok.', correct: false }
        ]
      }
    ]
  },

  airport: {
    id: 'airport', name: 'At the Airport', nameNative: 'Howa menzilinde', icon: '✈️',
    level: 'A2',
    description: 'Check-in yap, kapıyı sor',
    turns: [
      { speaker: 'Staff', text: 'Good morning! May I see your passport?', tm: 'Ertiriňiz haýyrly! Pasportyňyzy görüp bilerinmi?', icon: '✈️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Here you are.', tm: 'Ine, al.', correct: true },
          { text: 'Yes, please.', tm: 'Hawa, haýyş.', correct: false },
          { text: 'Good night.', tm: 'Agşamyňyz rahat bolsun.', correct: false }
        ]
      },
      { speaker: 'Staff', text: 'Where are you flying today?', tm: 'Bu gün nirä uçýarsyňyz?', icon: '✈️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm flying to London.", tm: 'Men Londra uçýaryn.', correct: true },
          { text: "I'm fine, thanks.", tm: 'Ýagşy, sag bol.', correct: false },
          { text: "I'm a student.", tm: 'Men okuwçy.', correct: false }
        ]
      },
      { speaker: 'Staff', text: 'How many bags do you have?', tm: 'Näçe sumkaňyz bar?', icon: '✈️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Just one bag.', tm: 'Diňe bir sumka.', correct: true },
          { text: 'Yes, I do.', tm: 'Hawa.', correct: false },
          { text: "It's 3 dollars.", tm: '3 dollar.', correct: false }
        ]
      },
      { speaker: 'Staff', text: 'Here is your boarding pass. Gate 12.', tm: 'Ine uçuş haty. 12-nji gapy.', icon: '✈️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Thank you. What time does boarding start?', tm: 'Sag bol. Müner ýaly haçan başlanýar?', correct: true },
          { text: "I'm hungry.", tm: 'Men aç.', correct: false },
          { text: 'Nice to meet you.', tm: 'Tanşanyma şat.', correct: false }
        ]
      },
      { speaker: 'Staff', text: 'Boarding starts at 10:30.', tm: 'Müner ýaly 10:30-da başlanýar.', icon: '✈️' },
      { speaker: 'You', icon: '👤', text: 'Great, thank you!', tm: 'Ajaýyp, sag boluň!', autoNext: true }
    ]
  },

  shopping: {
    id: 'shopping', name: 'Shopping', nameNative: 'Söwdada', icon: '🛍️',
    level: 'A1',
    description: 'Fiyat sor, denemek iste, satın al',
    turns: [
      { speaker: 'Shop Assistant', text: 'Hello! Can I help you?', tm: 'Salam! Kömek edip bilerinmi?', icon: '🛍️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm just looking, thank you.", tm: 'Diňe seredýärin, sag bol.', correct: true },
          { text: 'Goodbye!', tm: 'Hoş gal!', correct: false },
          { text: "I'm 20 years old.", tm: 'Men 20 ýaşda.', correct: false }
        ]
      },
      { speaker: 'Shop Assistant', text: 'These jackets are on sale.', tm: 'Bu penjekler arzanladyşda.', icon: '🛍️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'How much is this one?', tm: 'Bunyň bahasy näçe?', correct: true },
          { text: "I'm sorry.", tm: 'Bagyşlaň.', correct: false },
          { text: "It's Monday.", tm: 'Duşenbe.', correct: false }
        ]
      },
      { speaker: 'Shop Assistant', text: "It's $45.", tm: '45 dollar.', icon: '🛍️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Can I try it on?', tm: 'Geýip görüp bilerinmi?', correct: true },
          { text: "I'm from Turkmenistan.", tm: 'Men Türkmenistandan.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Shop Assistant', text: 'Of course! The fitting room is over there.', tm: 'Elbetde! Geýim otagy ol ýerde.', icon: '🛍️' },
      { speaker: 'You', icon: '👤', text: "I'll take it.", tm: 'Buny alýaryn.', autoNext: true },
      { speaker: 'Shop Assistant', text: 'Great! How would you like to pay?', tm: 'Ajaýyp! Nähili tölärisiňiz?', icon: '🛍️' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'By card, please.', tm: 'Kart bilen, haýyş.', correct: true },
          { text: 'Yes, please.', tm: 'Hawa, haýyş.', correct: false },
          { text: "It's cold today.", tm: 'Bu gün sowuk.', correct: false }
        ]
      }
    ]
  },

  doctor: {
    id: 'doctor', name: "At the Doctor's", nameNative: 'Lukmanda', icon: '🏥',
    level: 'A2',
    description: 'Şikayetini anlat, tavsiye al',
    turns: [
      { speaker: 'Doctor', text: "Hello! What's the problem?", tm: 'Salam! Näme mesele?', icon: '🏥' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I have a headache.", tm: 'Kelläm agyrýar.', correct: true },
          { text: "I'm from Ashgabat.", tm: 'Men Aşgabatdan.', correct: false },
          { text: 'I like coffee.', tm: 'Kofe halaýaryn.', correct: false }
        ]
      },
      { speaker: 'Doctor', text: 'How long have you had it?', tm: 'Näçe wagtdan bäri?', icon: '🏥' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'For two days.', tm: 'Iki günden bäri.', correct: true },
          { text: "It's Monday.", tm: 'Duşenbe.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Doctor', text: 'Do you have a fever?', tm: 'Gyzzyrmaňyz barmy?', icon: '🏥' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Yes, a little bit.', tm: 'Hawa, azajyk.', correct: true },
          { text: "I'm a student.", tm: 'Men okuwçy.', correct: false },
          { text: 'Good night.', tm: 'Agşamyňyz rahat bolsun.', correct: false }
        ]
      },
      { speaker: 'Doctor', text: 'Take this medicine twice a day.', tm: 'Bu dermany günde iki gezek iç.', icon: '🏥' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Thank you, doctor.', tm: 'Sag boluň, lukman.', correct: true },
          { text: 'Where is the bank?', tm: 'Bank nirede?', correct: false },
          { text: 'See you tomorrow.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  meeting: {
    id: 'meeting', name: 'Meeting a Friend', nameNative: 'Dostuň bilen duşuşmak', icon: '👋',
    level: 'A1',
    description: 'Selamlaş, hal-ahwal sor, ayrıl',
    turns: [
      { speaker: 'Anna', text: 'Hi! How are you?', tm: 'Salam! Nähili?', icon: '👩' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm fine, thanks. And you?", tm: 'Ýagşy, sag bol. Sen nähili?', correct: true },
          { text: "I'm from London.", tm: 'Men Londondan.', correct: false },
          { text: "It's $3.", tm: '3 dollar.', correct: false }
        ]
      },
      { speaker: 'Anna', text: "I'm good! What are you doing?", tm: 'Ýagşy! Näme edýärsiň?', icon: '👩' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm going to the cinema.", tm: 'Kinoteatra barýaryn.', correct: true },
          { text: "I'm 15 years old.", tm: '15 ýaşda.', correct: false },
          { text: 'Thank you very much.', tm: 'Köp sag bol.', correct: false }
        ]
      },
      { speaker: 'Anna', text: 'Sounds fun! Can I come too?', tm: 'Gyzykly! Menem baryp bilerinmi?', icon: '👩' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Of course! Let\'s go together.', tm: 'Elbetde! Bile gideliň.', correct: true },
          { text: "I'm sorry.", tm: 'Bagyşlaň.', correct: false },
          { text: 'Good night!', tm: 'Agşamyňyz rahat bolsun!', correct: false }
        ]
      },
      { speaker: 'Anna', text: 'Great! See you later!', tm: 'Ajaýyp! Soň görüşeris!', icon: '👩' },
      { speaker: 'You', icon: '👤', text: 'See you!', tm: 'Görüşeris!', autoNext: true }
    ]
  },

  taxi: {
    id: 'taxi', name: 'Taking a Taxi', nameNative: 'Taksida', icon: '🚕',
    level: 'A1',
    description: 'Nereye, ne kadar, ödeme',
    turns: [
      { speaker: 'Driver', text: 'Where to?', tm: 'Nirä?', icon: '🚕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'To the airport, please.', tm: 'Howa menziline, haýyş.', correct: true },
          { text: "I'm a student.", tm: 'Men okuwçy.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Driver', text: 'Okay. It\'s about 20 minutes.', tm: 'Bolýar. Takmynan 20 minut.', icon: '🚕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'How much will it cost?', tm: 'Näçe bolar?', correct: true },
          { text: "I'm fine.", tm: 'Ýagşy.', correct: false },
          { text: 'Good morning!', tm: 'Ertiriňiz haýyrly bolsun!', correct: false }
        ]
      },
      { speaker: 'Driver', text: 'About $15.', tm: 'Takmynan 15 dollar.', icon: '🚕' },
      { speaker: 'You', icon: '👤', text: "That's fine.", tm: 'Bolýar.', autoNext: true },
      { speaker: 'Driver', text: "Here we are. That's $15.", tm: 'Ine geldik. 15 dollar.', icon: '🚕' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Here you are. Keep the change.', tm: 'Ine, al. Üstüni goýber.', correct: true },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false },
          { text: 'See you tomorrow.', tm: 'Ertir görüşeris.', correct: false }
        ]
      }
    ]
  },

  party: {
    id: 'party', name: 'At a Party', nameNative: 'Partide', icon: '🎉',
    level: 'A2',
    description: 'Yeni biriyle tanış, sohbet et',
    turns: [
      { speaker: 'Tom', text: 'Hi! I don\'t think we\'ve met. I\'m Tom.', tm: 'Salam! Tanşan däl ekenik. Men Tom.', icon: '🧑' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "Nice to meet you, Tom. I'm Ayna.", tm: 'Tanşanyma şat, Tom. Men Aýna.', correct: true },
          { text: "I'm fine, thanks.", tm: 'Ýagşy, sag bol.', correct: false },
          { text: 'Good night!', tm: 'Agşamyňyz rahat bolsun!', correct: false }
        ]
      },
      { speaker: 'Tom', text: 'Nice to meet you too! Where are you from?', tm: 'Menem şat! Nireli?', icon: '🧑' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm from Turkmenistan.", tm: 'Men Türkmenistandan.', correct: true },
          { text: "I'm 25 years old.", tm: '25 ýaşda.', correct: false },
          { text: 'It\'s very cold.', tm: 'Örän sowuk.', correct: false }
        ]
      },
      { speaker: 'Tom', text: 'Cool! What do you do?', tm: 'Ajaýyp! Näme iş edýärsiň?', icon: '🧑' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: "I'm a teacher.", tm: 'Men mugallym.', correct: true },
          { text: "I'm fine, thanks.", tm: 'Ýagşy, sag bol.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Tom', text: 'That\'s great! Do you like music?', tm: 'Ajaýyp! Saz halaýarsyňmy?', icon: '🧑' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Yes, I love music!', tm: 'Hawa, sazy halaýaryn!', correct: true },
          { text: "I'm from Ashgabat.", tm: 'Men Aşgabatdan.', correct: false },
          { text: 'Goodbye!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Tom', text: 'Me too! Let\'s dance!', tm: 'Menem! Tans edeliň!', icon: '🧑' }
    ]
  },

  phone_call: {
    id: 'phone_call', name: 'Phone Call', nameNative: 'Telefon jaňy', icon: '📞',
    level: 'A2',
    description: 'Telefonla randevu al',
    turns: [
      { speaker: 'Receptionist', text: 'Hello, City Hospital. How can I help you?', tm: 'Salam, Şäher hassahanasy. Nähili kömek edip bilerin?', icon: '📞' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Hello. I would like to make an appointment.', tm: 'Salam. Men duşuşyk bellemek isleýärin.', correct: true },
          { text: 'Good night!', tm: 'Agşamyňyz rahat bolsun!', correct: false },
          { text: "It's $5.", tm: '5 dollar.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'Sure. What day would you like?', tm: 'Elbetde. Haýsy gün?', icon: '📞' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'Tuesday, please.', tm: 'Sişenbe, haýyş.', correct: true },
          { text: "I'm fine.", tm: 'Ýagşy.', correct: false },
          { text: 'See you later.', tm: 'Soň görüşeris.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'What time?', tm: 'Sagat näçe?', icon: '📞' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'At 3 pm, please.', tm: 'Sagat 3-de, haýyş.', correct: true },
          { text: "I'm from Turkmenistan.", tm: 'Men Türkmenistandan.', correct: false },
          { text: 'No, thank you.', tm: 'Ýok, sag bol.', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'What\'s your name?', tm: 'Adyňyz näme?', icon: '📞' },
      {
        speaker: 'You', icon: '👤',
        options: [
          { text: 'My name is Ayna.', tm: 'Meniň adym Aýna.', correct: true },
          { text: "It's Monday.", tm: 'Duşenbe.', correct: false },
          { text: 'Goodbye!', tm: 'Hoş gal!', correct: false }
        ]
      },
      { speaker: 'Receptionist', text: 'Perfect. See you on Tuesday at 3 pm.', tm: 'Ajaýyp. Sişenbe sagat 3-de görüşeris.', icon: '📞' },
      { speaker: 'You', icon: '👤', text: 'Thank you, goodbye!', tm: 'Sag boluň, hoş galyň!', autoNext: true }
    ]
  }

});