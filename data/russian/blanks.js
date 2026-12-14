/* =========================================================
   data/russian/blanks.js
   3 seviye, 48 gramer alıştırması — boşluk doldurma
   Her sorunun açıklaması var — yanlışta öğretici
   ========================================================= */
window.ContentRegistry.register('russian', 'blanks', {

  a1: {
    id: 'a1', level: 'A1', name: 'Beginner', icon: '🟢',
    exercises: [
      { q: 'Я ___ студент.', options: ['—', 'есть', 'был', 'быть'], answer: 0, explanation: 'Şimdiki zamanda "olmak" fiili (быть) kullanılmaz.' },
      { q: 'Она ___ моя сестра.', options: ['—', 'есть', 'была', 'быть'], answer: 0, explanation: 'Şimdiki zamanda isim cümlelerinde bağlaç fiil düşer.' },
      { q: 'Они ___ из Ашхабада.', options: ['—', 'есть', 'были', 'быть'], answer: 0, explanation: '"Они из..." yapısında şimdiki zaman fiili yazılmaz.' },
      { q: 'Это ___ яблоко.', options: ['моё', 'мой', 'моя', 'мои'], answer: 0, explanation: '"яблоко" nötr (orta) cins → "моё".' },
      { q: 'У него есть ___ машина.', options: ['новая', 'новый', 'новое', 'новые'], answer: 0, explanation: '"машина" dişil (kadın) cins → "новая".' },
      { q: 'Я ___ кофе каждое утро.', options: ['пью', 'пьёт', 'пьют', 'пьём'], answer: 0, explanation: '"Я" 1. tekil şahıs çekimi → "пью".' },
      { q: 'Она хорошо ___ по-русски.', options: ['говорит', 'говорю', 'говорят', 'говорим'], answer: 0, explanation: '"Она" 3. tekil şahıs çekimi → "говорит".' },
      { q: '___ ты живёшь?', options: ['Где', 'Что', 'Кто', 'Когда'], answer: 0, explanation: '"Где" = nerede. Konum sormak için kullanılır.' },
      { q: 'На столе ___ книга.', options: ['лежит', 'лежат', 'лежу', 'лежать'], answer: 0, explanation: '"книга" tekil olduğu için fiil "лежит" olur.' },
      { q: 'В комнате ___ три стула.', options: ['стоят', 'стоит', 'стою', 'стоять'], answer: 0, explanation: '"три стула" çoğul anlamlıdır → "стоят".' },
      { q: 'Я ___ плавать.', options: ['умею', 'умеет', 'умеют', 'умеем'], answer: 0, explanation: 'Öğrenilmiş becerilerde "уметь" + mastar fiil kullanılır.' },
      { q: 'Посмотри на ___! Он мой друг.', options: ['него', 'он', 'ему', 'им'], answer: 0, explanation: 'Edat ("на") sonrası "он" zamiri "него" şekline dönüşür.' },
      { q: 'Это ___ книга. (книга принадлежит мне)', options: ['моя', 'мой', 'моё', 'мои'], answer: 0, explanation: '"книга" dişil cins olduğu için iyelik sıfatı "моя" olur.' },
      { q: 'Я живу ___ Ашхабаде.', options: ['в', 'на', 'у', 'к'], answer: 0, explanation: 'Şehir ve ülkelerin içinde bulunma → "в" + bulunma hali.' },
      { q: 'Книга лежит ___ столе.', options: ['на', 'в', 'под', 'из'], answer: 0, explanation: 'Bir yüzeyin üstünde bulunma → "на" + bulunma hali.' },
      { q: 'Я обычно встаю ___ 7 часов.', options: ['в', 'на', 'о', 'с'], answer: 0, explanation: 'Saat belirtirken "в" edatı kullanılır.' }
    ]
  },

  a2: {
    id: 'a2', level: 'A2', name: 'Elementary', icon: '🟡',
    exercises: [
      { q: 'Вчера я ___ в кино.', options: ['ходил', 'хожу', 'пойду', 'идти'], answer: 0, explanation: '"Вчера" (dün) geçmiş zaman gerektirir → "ходил".' },
      { q: 'Она ___ своей сестры.', options: ['выше', 'высокий', 'высокая', 'более высокий'], answer: 0, explanation: 'Karşılaştırma derecesi "выше" doğrudan ilgi haliyle kullanılır.' },
      { q: 'Я живу здесь ___ 2015 года.', options: ['с', 'на', 'от', 'в'], answer: 0, explanation: 'Başlangıç noktası belirtirken "с" + ilgi hali kullanılır.' },
      { q: 'Если завтра ___ дождь, мы останемся дома.', options: ['пойдёт', 'шёл', 'идёт', 'пойду'], answer: 0, explanation: 'Gelecek koşul cümlesinde "если" sonrası gelecek zaman kullanılır.' },
      { q: 'Мы ___, когда зазвонил телефон.', options: ['ужинали', 'поужинали', 'ужинаем', 'будем ужинать'], answer: 0, explanation: 'Geçmişte devam eden eylem → bitmemiş fiil (ужинали).' },
      { q: 'В больнице ___ курить.', options: ['нельзя', 'не надо', 'не должен', 'не может'], answer: 0, explanation: 'Kesin yasak bildirirken "нельзя" kullanılır.' },
      { q: 'Сколько ___ ты пьёшь каждый день?', options: ['воды', 'вода', 'воду', 'водой'], answer: 0, explanation: '"Сколько" sonrası sayılamayan isimler ilgi halinde ("воды") gelir.' },
      { q: 'Они ___ не закончили домашнее задание.', options: ['ещё', 'уже', 'никогда', 'всегда'], answer: 0, explanation: 'Olumsuz cümlede "henüz" anlamında "ещё" kullanılır.' },
      { q: 'В следующие выходные я ___ навестить бабушку.', options: ['собираюсь', 'собирался', 'соберусь', 'собираться'], answer: 0, explanation: 'Planlanmış gelecek niyet → "собираюсь" + mastar.' },
      { q: 'Поезд прибывает ___ 8:30.', options: ['в', 'на', 'к', 'по'], answer: 0, explanation: 'Tam saat bildirirken "в" edatı kullanılır.' },
      { q: 'Обычно она ___ кофе, но сегодня пьёт чай.', options: ['пьёт', 'выпила', 'пила', 'выпьет'], answer: 0, explanation: 'Alışkanlık ve tekrarlanan eylemler → şimdiki zaman ("пьёт").' },
      { q: 'Чья это сумка? Она ___.', options: ['моя', 'меня', 'мне', 'мной'], answer: 0, explanation: '"сумка" dişil cins olduğu için iyelik zamiri "моя" olur.' },
      { q: 'Мы знаем друг друга ___ десять лет.', options: ['уже', 'через', 'за', 'после'], answer: 0, explanation: 'Sürenin devam ettiğini vurgulamak için "уже" kullanılır.' },
      { q: 'Он говорит по-русски очень ___.', options: ['хорошо', 'хороший', 'хорошая', 'лучший'], answer: 0, explanation: 'Fiili nitelemek için zarf gerekir → "хорошо".' },
      { q: 'Если бы у меня ___ больше времени, я бы выучил гитару.', options: ['было', 'будет', 'есть', 'быть'], answer: 0, explanation: 'Hayali koşul (Если бы) yapısında geçmiş zaman ("было") kullanılır.' }
    ]
  },

  b1: {
    id: 'b1', level: 'B1', name: 'Intermediate', icon: '🟠',
    exercises: [
      { q: 'Я уже ___ домашнее задание, когда мама пришла домой.', options: ['сделал', 'делал', 'сделаю', 'делать'], answer: 0, explanation: 'Diğer eylemden önce tamamlanmış iş → bitmiş fiil ("сделал").' },
      { q: 'Эта книга ___ известным писателем.', options: ['была написана', 'написала', 'написался', 'пишущая'], answer: 0, explanation: 'Edilgen çatı (Passive) geçmiş zaman → "была написана".' },
      { q: 'Я впервые ___ такое красивое место.', options: ['вижу', 'увидел', 'видевший', 'увижу'], answer: 0, explanation: '"Впервые" (ilk kez) ile anlık deneyim → şimdiki zaman ("вижу").' },
      { q: 'К тому времени как мы пришли, поезд уже ___.', options: ['ушёл', 'уходил', 'уйдёт', 'уходит'], answer: 0, explanation: 'Belirli bir andan önce tamamlanmış hareket → "ушёл".' },
      { q: 'Он спросил меня, откуда я ___.', options: ['приехал', 'приеду', 'приезжающий', 'приехать'], answer: 0, explanation: 'Dolaylı anlatımda (косвенная речь) geçmiş eylem → "приехал".' },
      { q: 'В следующем году в городе ___ новые электробусы.', options: ['будут запущены', 'запустили', 'запускают', 'запустившиеся'], answer: 0, explanation: 'Gelecek zaman edilgen yapı → "будут запущены".' },
      { q: 'Я не привык ___ так рано по выходным.', options: ['вставать', 'встать', 'встал', 'встану'], answer: 0, explanation: '"привык" sonrası alışkanlık bildiren bitmemiş mastar ("вставать") gelir.' },
      { q: 'Вот человек, ___ машина сломалась возле нашего дома.', options: ['чья', 'который', 'кого', 'кому'], answer: 0, explanation: '"машина" dişil cins olduğu için iyelik ilgi zamiri "чья" kullanılır.' },
      { q: 'Если ты не ___ усерднее, ты не сдашь экзамен.', options: ['будешь заниматься', 'занимался', 'занялся', 'занимаешься бы'], answer: 0, explanation: 'Gelecek koşul cümlesinde bitmemiş gelecek zaman → "будешь заниматься".' },
      { q: 'Жаль, что я не ___ выше ростом.', options: ['был', 'буду', 'есть', 'быть'], answer: 0, explanation: 'Gerçekleşmemiş dilek/pişmanlık ifadesinde geçmiş zaman ("был") kullanılır.' },
      { q: 'Она предложила ___ такси вместо ожидания.', options: ['взять', 'брать', 'взяла', 'берёт'], answer: 0, explanation: 'Tek seferlik somut öneride bitmiş mastar ("взять") tercih edilir.' },
      { q: 'Фильм был настолько ___, что половина зала уснула.', options: ['скучным', 'скучающим', 'скучно', 'скучен'], answer: 0, explanation: 'Nesnenin özelliğini bildiren sıfat ("скучным" - sıkıcı) kullanılır.' },
      { q: 'Я позвоню тебе, как только ___ домой.', options: ['приду', 'приходил', 'прихожу', 'прийти'], answer: 0, explanation: '"как только" (olur olmaz) sonrası gelecek zaman ("приду") gelir.' },
      { q: 'Почти никто не ___ ответа на этот сложный вопрос.', options: ['знает', 'знают', 'знали бы', 'знать'], answer: 0, explanation: '"Никто" zamiri her zaman 3. tekil şahıs fiil ("знает") alır.' },
      { q: 'Чем больше ты практикуешься, ___ увереннее ты становишься.', options: ['тем', 'чем', 'так', 'как'], answer: 0, explanation: '"Чем ..., тем ..." (ne kadar ..., o kadar ...) kalıbı kullanılır.' },
      { q: 'Я не видел Даниила с тех пор, как мы ___ из кафе.', options: ['вышли', 'выходили', 'выйдем', 'выходим'], answer: 0, explanation: '"с тех пор, как" sonrası tamamlanmış anı bildiren "вышли" gelir.' },
      { q: 'Их не ___ быть дома: во всех окнах выключен свет.', options: ['может', 'могут', 'должно', 'нужно'], answer: 0, explanation: 'Olumsuz çıkarım kalıbı → "не может быть" (olamaz).' }
    ]
  }

});