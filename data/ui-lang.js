/* =========================================================
   ui-lang.js — Tüm arayüz çevirileri (TAM)
   4 dil: tm / en / ru / tr
   Kapsam: TÜM modüller (quiz, vocab, grammar, phrases,
           dialogues, sentences, blanks, listening, settings)
   ========================================================= */
window.UI_LANG = {

  /* ============================================================
     TÜRKMENÇE
     ============================================================ */
  tm: {
    /* Brand */
    "brand.title": "LexiBets",
    "brand.subtitle": "Öwren we synagdan geç",

    /* Nav */
    "nav.home": "Baş sahypa",
    "nav.dashboard": "Statistika",
    "nav.settings": "Sazlamalar",
    "nav.mistakes": "Ýalňyşlyklar",
    "nav.flashcards": "Kartlar",
    "nav.alphabet": "Elipbiý",

    /* Home */
    "home.hero.title": "Täze dili öwreniň",
    "home.hero.subtitle": "Synaglar, ýalňyşlyklar depderi we söz kartlary bilen.",
    "home.langs.title": "Öwrenmek üçin dil saýlaň",
    "home.status.streak": "Gündelik yzygiderlilik",
    "home.status.goal": "Gündelik maksat",
    "home.status.mistakes": "Ýalňyşlyk",
    "home.action.quickQuiz.title": "Çalt synag",
    "home.action.quickQuiz.desc": "Ähli derejelerden 10 sany tötänleýin sorag.",
    "home.action.flashcards.title": "Söz kartlary",
    "home.action.flashcards.desc": "Sözleri öwreniň.",
    "home.action.mistakes.title": "Ýalňyşlyklar depderi",
    "home.action.mistakes.desc": "Ýalňyş jogaplaryňyzyň üstünde işläň.",
    "home.action.alphabet.title": "Elipbiý",
    "home.action.alphabet.desc": "Harplar — sesli we mysallar bilen.",
    "home.start": "Başla",

    /* Languages */
    "lang.english": "Iňlis dili",
    "lang.russian": "Rus dili",
    "lang.english.desc": "A1–C2 derejeleri we grammatika synaglary.",
    "lang.russian.desc": "Rus dili moduly taýýarlanýar.",
    "lang.english.cta": "Dereje saýla →",
    "lang.russian.cta": "Ýakynda →",
    "badge.soon": "Ýakynda",

    /* Levels */
    "levels.title": "Dereje saýlaň",
    "levels.subtitle": "Her dereje üçin synag taýýar.",
    "levels.desc.a1": "Başlangyç",
    "levels.desc.a2": "Esasy",
    "levels.desc.b1": "Orta",
    "levels.desc.b2": "Ortadan ýokary",
    "levels.desc.c1": "Ýokary",
    "levels.desc.c2": "Örän ýokary",

    /* Alphabet */
    "alphabet.title": "Elipbiý",
    "alphabet.subtitle": "Harplary öwreniň — her harp sesli aýdylýar.",
    "alphabet.play": "Sesi diňle",
    "alphabet.letter": "Harp",
    "alphabet.word": "Söz",
    "alphabet.example": "Mysal",
    "alphabet.speakLetter": "Harpy diňle",
    "alphabet.speakWord": "Sözi diňle",
    "alphabet.notSupported": "Bu brauzerde ses goldanmaýar.",
    "alphabet.next": "Indiki harp",
    "alphabet.prev": "Öňki harp",

    /* Quiz */
    "quiz.progress": "Öňe gidiş",
    "quiz.question": "Sorag",
    "quiz.next": "Indiki",
    "quiz.finish": "Tamamla",
    "quiz.correct": "Dogry!",
    "quiz.wrong": "Ýalňyş jogap",
    "quiz.exit": "Çykyş",
    "quiz.loading": "Ýüklenýär...",
    "quiz.loadError": "Maglumat ýüklenip bilinmedi.",
    "quiz.timed": "Wagtly",
    "quiz.free": "Erkin",
    "quiz.timeUp": "Wagt gutardy!",
    "quiz.result.title": "Synag tamamlandy!",
    "quiz.result.correct": "Dogry",
    "quiz.result.wrong": "Ýalňyş",
    "quiz.result.percent": "Netije",
    "quiz.result.retry": "Täzeden synanyş",
    "quiz.result.levels": "Derejelere",
    "quiz.result.newRecord": "Täze rekord!",

    /* Mistakes */
    "mistakes.title": "Ýalňyşlyklar depderi",
    "mistakes.subtitle": "Ýalňyş jogap beren soraglaryňyz — olary täzeden işläň.",
    "mistakes.empty": "Ýalňyşlyk ýok. Örän gowy!",
    "mistakes.emptyCta": "Synaglara git",
    "mistakes.practice": "Türgenleş",
    "mistakes.clear": "Arassala",
    "mistakes.clearAll": "Ählisini arassala",
    "mistakes.clearConfirm": "Ýalňyşlyklary arassalamak isleýärsiňizmi?",
    "mistakes.count": "ýalňyşlyk",

    /* Flashcards */
    "flashcards.title": "Söz kartlary",
    "flashcards.subtitle": "Karty öwürmek üçin basyň, bilýän ýa-da bilemok saýlaň.",
    "flashcards.know": "✅ Bilýärin",
    "flashcards.dontKnow": "❌ Bilemok",
    "flashcards.flipHint": "Öwürmek üçin basyň",
    "flashcards.completeTitle": "Gutlaýarys!",
    "flashcards.known": "bildiňiz",
    "flashcards.restart": "Täzeden başla",

    /* Dashboard */
    "dash.title": "Statistika",
    "dash.subtitle": "Öňe gidişiňizi yzarlaň.",
    "dash.totalQuizzes": "Synaglar",
    "dash.avgScore": "Ortaça netije",
    "dash.correctAnswers": "Dogry jogaplar",
    "dash.wrongAnswers": "Ýalňyş jogaplar",
    "dash.byLevel": "Derejeler boýunça üstünlik",
    "dash.byLevelDesc": "Her dereje üçin iň gowy netije (%)",
    "dash.distribution": "Dogry / ýalňyş",
    "dash.distributionDesc": "Jemi jogaplaryň paýlanyşy",
    "dash.legend.correct": "Dogry",
    "dash.legend.wrong": "Ýalňyş",

    /* History */
    "history.title": "Synag taryhy",
    "history.subtitle": "Soňky 20 synagyňyz.",
    "history.empty": "Häzirlikçe synag ýok.",
    "history.date": "Sene",
    "history.level": "Dereje",
    "history.mode": "Tertip",
    "history.score": "Netije",
    "history.modeNormal": "Adaty",
    "history.modeQuick": "Çalt",
    "history.modeMistakes": "Ýalňyşlyklar",

    /* Settings */
    "settings.title": "Sazlamalar",
    "settings.subtitle": "Programmany özüňize görä sazlaň.",
    "settings.appearance": "Daşky görnüş",
    "settings.theme": "Tema",
    "settings.dark": "Garaňky",
    "settings.light": "Ýagty",
    "settings.accent": "Reňk",
    "settings.accentDesc": "Halaýan reňkiňizi saýlaň.",
    "settings.language": "Interfeýs dili",
    "settings.langDesc": "Saýlanan dil dessine üýtgeýär.",
    "settings.data": "Maglumatlar",
    "settings.reset": "Ählisini arassala",
    "settings.resetDesc": "Ähli netijeler, ýalňyşlyklar we statistika öçüriler.",
    "settings.social": "Habarlaşmak",
    "settings.socialDesc": "Bizi yzarlaň.",
    "settings.github": "GitHub",
    "settings.tiktok": "TikTok",

    /* Modal */
    "modal.reset.title": "Ynamyňyz barmy?",
    "modal.reset.text": "Bu hereketi yzyna gaýtaryp bolmaz.",
    "modal.cancel": "Ýatyr",
    "modal.confirm": "Hawa, öçür",

    /* Toast */
    "toast.soon": "Ýakynda goşular!",
    "toast.themeDark": "Garaňky tema",
    "toast.themeLight": "Ýagty tema",
    "toast.langChanged": "Dil üýtgedildi",
    "toast.resetDone": "Arassalandy",
    "toast.goalReached": "🎯 Gündelik maksat ýerine ýetirildi!",
    "toast.speechNotSupported": "Bu brauzerde ses goldanmaýar.",

    /* Common */
    "common.back": "← Yza",
    "common.close": "Ýap",
    "common.start": "Başla",
    "common.confirm": "Tassykla",
    "common.cancel": "Ýatyr",
    "common.correct": "Dogry",
    "common.wrong": "Ýalňyş",
    "common.retry": "Täzeden",
    "common.levels": "Derejeler",
    "common.tapToFlip": "Basyň → öwür",
    "common.today": "Bu gün",
    "common.choose": "Saýla",
    "common.practice": "Türgenleş",

    /* Result (shared) */
    "result.title": "Netije",
    "result.correct": "Dogry",
    "result.wrong": "Ýalňyş",
    "result.retry": "Täzeden",
    "result.levels": "Derejeler",
    "result.back": "Yza",

    /* Vocabulary */
    "vocab.title": "Söz baýlygy",
    "vocab.subtitle": "Kategoriýalar",
    "vocab.learn": "Söz baýlygy",
    "vocab.learnDesc": "180+ söz · kategoriýalar",
    "vocab.mode.cards": "Kartlar",
    "vocab.mode.matching": "Eşleşdir",
    "vocab.mode.quiz": "Synag",
    "vocab.moves": "Hereket",
    "vocab.completed": "Tamamlandy!",
    "vocab.pairsMatched": "jübüt tapyldy",
    "vocab.whatInEnglish": "Iňlisçesi nähili?",
    "vocab.words": "söz",
    "vocab.categories": "kategoriýa",

    /* Grammar */
    "grammar.title": "Grammatika",
    "grammar.learn": "Grammatika",
    "grammar.learnDesc": "26 sapak · A1–B1",
    "grammar.lessons": "sapak",
    "grammar.formula": "Formul",
    "grammar.examples": "Mysallar",
    "grammar.notes": "Bellikler",
    "grammar.test": "Test et",
    "grammar.questions": "sorag",
    "grammar.backToLessons": "Sapaklara dolan",

    /* Phrases */
    "phrases.title": "Gündelik sözlemler",
    "phrases.learn": "Sözlemler",
    "phrases.learnDesc": "100 gündelik sözlem · 10 kategoriýa",
    "phrases.categories": "kategoriýa",
    "phrases.count": "sözlem",
    "phrases.practice": "Türgenleş",
    "phrases.whatInEnglish": "Iňlisçesi nähili?",

    /* Dialogues */
    "dialogues.title": "Dialoglar",
    "dialogues.learn": "Dialoglar",
    "dialogues.learnDesc": "10 ssenariý · interaktiw",
    "dialogues.scenarios": "ssenariý",
    "dialogues.you": "Sen",
    "dialogues.practiceAgain": "Täzeden türgenleş",
    "dialogues.hintsUsed": "kömek ulanyldy",
    "dialogues.completed": "tamamlandy",

    /* Sentences */
    "sentences.title": "Sözlem gurmak",
    "sentences.learn": "Sözlemler",
    "sentences.learnDesc": "40 sözlem · A1–B1",
    "sentences.subtitle": "Sözleri dogry tertipde goýuň",
    "sentences.levels": "dereje",
    "sentences.turkmen": "Türkmençe",
    "sentences.empty": "Sözlere basyň → hatara düzüň",
    "sentences.skip": "Geç",
    "sentences.hint": "Kömek",
    "sentences.count": "sözlem",

    /* Blanks */
    "blanks.title": "Boş ýer doldurmak",
    "blanks.learn": "Boşluk doldurmak",
    "blanks.learnDesc": "48 grammatika maşgy",
    "blanks.exercises": "maşk",
    "blanks.levels": "dereje",
    "blanks.correct": "Dogry!",
    "blanks.wrong": "Ýalňyş — dogrusy:",

    /* Listening */
    "listening.title": "Diňlemek",
    "listening.learn": "Diňlemek",
    "listening.learnDesc": "30 diňleme maşgy",
    "listening.exercises": "maşk",
    "listening.levels": "dereje",
    "listening.tapToListen": "Basyň → diňläň",
    "listening.tapHint": "Basyň → diňläň · dogry jogaby saýlaň",
    "listening.replayHint": "Ýene diňläň? Ýene X gezek → görkezme",

    /* Footer */
    "footer.rights": "Ähli hukuklar goralandyr."
  },
  /* ============================================================
     ENGLISH
     ============================================================ */
  en: {
    /* Brand */
    "brand.title": "LexiBets",
    "brand.subtitle": "Learn & Test",

    /* Nav */
    "nav.home": "Home",
    "nav.dashboard": "Dashboard",
    "nav.settings": "Settings",
    "nav.mistakes": "Mistakes",
    "nav.flashcards": "Cards",
    "nav.alphabet": "Alphabet",

    /* Home */
    "home.hero.title": "Learn a new language",
    "home.hero.subtitle": "With quizzes, a mistake notebook and flashcards.",
    "home.langs.title": "Choose a language",
    "home.status.streak": "Daily streak",
    "home.status.goal": "Daily goal",
    "home.status.mistakes": "Mistakes",
    "home.action.quickQuiz.title": "Quick quiz",
    "home.action.quickQuiz.desc": "10 random questions from all levels.",
    "home.action.flashcards.title": "Flashcards",
    "home.action.flashcards.desc": "Learn words.",
    "home.action.mistakes.title": "Mistakes notebook",
    "home.action.mistakes.desc": "Work on your wrong answers.",
    "home.action.alphabet.title": "Alphabet",
    "home.action.alphabet.desc": "Letters — audio & examples.",
    "home.start": "Start",

    /* Languages */
    "lang.english": "English",
    "lang.russian": "Russian",
    "lang.english.desc": "A1–C2 levels, grammar quizzes.",
    "lang.russian.desc": "Russian module coming soon.",
    "lang.english.cta": "Choose level →",
    "lang.russian.cta": "Coming soon →",
    "badge.soon": "Soon",

    /* Levels */
    "levels.title": "Select a level",
    "levels.subtitle": "A quiz for every level.",
    "levels.desc.a1": "Beginner",
    "levels.desc.a2": "Elementary",
    "levels.desc.b1": "Intermediate",
    "levels.desc.b2": "Upper-Intermediate",
    "levels.desc.c1": "Advanced",
    "levels.desc.c2": "Proficiency",

    /* Alphabet */
    "alphabet.title": "Alphabet",
    "alphabet.subtitle": "Learn letters — every letter with audio.",
    "alphabet.play": "Play sound",
    "alphabet.letter": "Letter",
    "alphabet.word": "Word",
    "alphabet.example": "Example",
    "alphabet.speakLetter": "Hear the letter",
    "alphabet.speakWord": "Hear the word",
    "alphabet.notSupported": "Speech is not supported in this browser.",
    "alphabet.next": "Next letter",
    "alphabet.prev": "Previous letter",

    /* Quiz */
    "quiz.progress": "Progress",
    "quiz.question": "Question",
    "quiz.next": "Next",
    "quiz.finish": "Finish",
    "quiz.correct": "Correct!",
    "quiz.wrong": "Wrong answer",
    "quiz.exit": "Exit",
    "quiz.loading": "Loading...",
    "quiz.loadError": "Could not load data.",
    "quiz.timed": "Timed",
    "quiz.free": "Free",
    "quiz.timeUp": "Time's up!",
    "quiz.result.title": "Quiz completed!",
    "quiz.result.correct": "Correct",
    "quiz.result.wrong": "Wrong",
    "quiz.result.percent": "Score",
    "quiz.result.retry": "Retry",
    "quiz.result.levels": "Levels",
    "quiz.result.newRecord": "New record!",

    /* Mistakes */
    "mistakes.title": "Mistakes notebook",
    "mistakes.subtitle": "Wrong answers — practice them again.",
    "mistakes.empty": "No mistakes. Great!",
    "mistakes.emptyCta": "Go to quizzes",
    "mistakes.practice": "Practice",
    "mistakes.clear": "Clear",
    "mistakes.clearAll": "Clear all",
    "mistakes.clearConfirm": "Clear mistakes?",
    "mistakes.count": "mistakes",

    /* Flashcards */
    "flashcards.title": "Flashcards",
    "flashcards.subtitle": "Click to flip, then mark as known or not.",
    "flashcards.know": "✅ I know",
    "flashcards.dontKnow": "❌ Don't know",
    "flashcards.flipHint": "Click to flip",
    "flashcards.completeTitle": "Well done!",
    "flashcards.known": "known",
    "flashcards.restart": "Restart",

    /* Dashboard */
    "dash.title": "Dashboard",
    "dash.subtitle": "Track your progress.",
    "dash.totalQuizzes": "Quizzes",
    "dash.avgScore": "Average",
    "dash.correctAnswers": "Correct",
    "dash.wrongAnswers": "Wrong",
    "dash.byLevel": "Progress by level",
    "dash.byLevelDesc": "Best result per level (%)",
    "dash.distribution": "Correct / wrong",
    "dash.distributionDesc": "Distribution of answers",
    "dash.legend.correct": "Correct",
    "dash.legend.wrong": "Wrong",

    /* History */
    "history.title": "Quiz history",
    "history.subtitle": "Your last 20 quizzes.",
    "history.empty": "No quizzes yet.",
    "history.date": "Date",
    "history.level": "Level",
    "history.mode": "Mode",
    "history.score": "Score",
    "history.modeNormal": "Normal",
    "history.modeQuick": "Quick",
    "history.modeMistakes": "Mistakes",

    /* Settings */
    "settings.title": "Settings",
    "settings.subtitle": "Customize the platform.",
    "settings.appearance": "Appearance",
    "settings.theme": "Theme",
    "settings.dark": "Dark",
    "settings.light": "Light",
    "settings.accent": "Accent color",
    "settings.accentDesc": "Pick your favorite color.",
    "settings.language": "Interface language",
    "settings.langDesc": "Applies instantly.",
    "settings.data": "Data",
    "settings.reset": "Reset everything",
    "settings.resetDesc": "All progress, mistakes, and stats will be deleted.",
    "settings.social": "Connect",
    "settings.socialDesc": "Follow us.",
    "settings.github": "GitHub",
    "settings.tiktok": "TikTok",

    /* Modal */
    "modal.reset.title": "Are you sure?",
    "modal.reset.text": "This action cannot be undone.",
    "modal.cancel": "Cancel",
    "modal.confirm": "Yes, reset",

    /* Toast */
    "toast.soon": "Coming soon!",
    "toast.themeDark": "Dark theme",
    "toast.themeLight": "Light theme",
    "toast.langChanged": "Language changed",
    "toast.resetDone": "Reset",
    "toast.goalReached": "🎯 Daily goal reached!",
    "toast.speechNotSupported": "Speech is not supported in this browser.",

    /* Common */
    "common.back": "← Back",
    "common.close": "Close",
    "common.start": "Start",
    "common.confirm": "Confirm",
    "common.cancel": "Cancel",
    "common.correct": "Correct",
    "common.wrong": "Wrong",
    "common.retry": "Retry",
    "common.levels": "Levels",
    "common.tapToFlip": "Tap to flip",
    "common.today": "Today",
    "common.choose": "Choose",
    "common.practice": "Practice",

    /* Result (shared) */
    "result.title": "Result",
    "result.correct": "Correct",
    "result.wrong": "Wrong",
    "result.retry": "Retry",
    "result.levels": "Levels",
    "result.back": "Back",

    /* Vocabulary */
    "vocab.title": "Vocabulary",
    "vocab.subtitle": "Categories",
    "vocab.learn": "Vocabulary",
    "vocab.learnDesc": "180+ words · categories",
    "vocab.mode.cards": "Cards",
    "vocab.mode.matching": "Matching",
    "vocab.mode.quiz": "Quiz",
    "vocab.moves": "Moves",
    "vocab.completed": "Completed!",
    "vocab.pairsMatched": "pairs matched",
    "vocab.whatInEnglish": "What is it in English?",
    "vocab.words": "words",
    "vocab.categories": "categories",

    /* Grammar */
    "grammar.title": "Grammar",
    "grammar.learn": "Grammar",
    "grammar.learnDesc": "26 lessons · A1–B1",
    "grammar.lessons": "lessons",
    "grammar.formula": "Formula",
    "grammar.examples": "Examples",
    "grammar.notes": "Notes",
    "grammar.test": "Test",
    "grammar.questions": "questions",
    "grammar.backToLessons": "Back to lessons",

    /* Phrases */
    "phrases.title": "Daily phrases",
    "phrases.learn": "Phrases",
    "phrases.learnDesc": "100 daily phrases · 10 categories",
    "phrases.categories": "categories",
    "phrases.count": "phrases",
    "phrases.practice": "Practice",
    "phrases.whatInEnglish": "What is it in English?",

    /* Dialogues */
    "dialogues.title": "Dialogues",
    "dialogues.learn": "Dialogues",
    "dialogues.learnDesc": "10 scenarios · interactive",
    "dialogues.scenarios": "scenarios",
    "dialogues.you": "You",
    "dialogues.practiceAgain": "Practice again",
    "dialogues.hintsUsed": "hints used",
    "dialogues.completed": "completed",

    /* Sentences */
    "sentences.title": "Sentence building",
    "sentences.learn": "Sentences",
    "sentences.learnDesc": "40 sentences · A1–B1",
    "sentences.subtitle": "Put the words in the right order",
    "sentences.levels": "levels",
    "sentences.turkmen": "Turkmen",
    "sentences.empty": "Tap words → arrange in order",
    "sentences.skip": "Skip",
    "sentences.hint": "Hint",
    "sentences.count": "sentences",

    /* Blanks */
    "blanks.title": "Fill in the blanks",
    "blanks.learn": "Fill in blanks",
    "blanks.learnDesc": "48 grammar exercises",
    "blanks.exercises": "exercises",
    "blanks.levels": "levels",
    "blanks.correct": "Correct!",
    "blanks.wrong": "Wrong — correct:",

    /* Listening */
    "listening.title": "Listening",
    "listening.learn": "Listening",
    "listening.learnDesc": "30 listening exercises",
    "listening.exercises": "exercises",
    "listening.levels": "levels",
    "listening.tapToListen": "Tap to listen",
    "listening.tapHint": "Tap → listen · choose the correct answer",
    "listening.replayHint": "Replay? X more for hint",

    /* Footer */
    "footer.rights": "All rights reserved."
  },

  /* ============================================================
     РУССКИЙ
     ============================================================ */
  ru: {
    /* Brand */
    "brand.title": "LexiBets",
    "brand.subtitle": "Учись и проверяй",

    /* Nav */
    "nav.home": "Главная",
    "nav.dashboard": "Статистика",
    "nav.settings": "Настройки",
    "nav.mistakes": "Ошибки",
    "nav.flashcards": "Карточки",
    "nav.alphabet": "Алфавит",

    /* Home */
    "home.hero.title": "Учите новый язык",
    "home.hero.subtitle": "Тесты, тетрадь ошибок и карточки слов.",
    "home.langs.title": "Выберите язык",
    "home.status.streak": "Серия дней",
    "home.status.goal": "Дневная цель",
    "home.status.mistakes": "Ошибки",
    "home.action.quickQuiz.title": "Быстрый тест",
    "home.action.quickQuiz.desc": "10 случайных вопросов из всех уровней.",
    "home.action.flashcards.title": "Карточки",
    "home.action.flashcards.desc": "Учите слова.",
    "home.action.mistakes.title": "Тетрадь ошибок",
    "home.action.mistakes.desc": "Работайте над неверными ответами.",
    "home.action.alphabet.title": "Алфавит",
    "home.action.alphabet.desc": "Буквы — со звуком и примерами.",
    "home.start": "Начать",

    /* Languages */
    "lang.english": "Английский",
    "lang.russian": "Русский",
    "lang.english.desc": "Уровни A1–C2, тесты по грамматике.",
    "lang.russian.desc": "Модуль русского языка готовится.",
    "lang.english.cta": "Выбрать уровень →",
    "lang.russian.cta": "Скоро →",
    "badge.soon": "Скоро",

    /* Levels */
    "levels.title": "Выберите уровень",
    "levels.subtitle": "Тест для каждого уровня.",
    "levels.desc.a1": "Начальный",
    "levels.desc.a2": "Элементарный",
    "levels.desc.b1": "Средний",
    "levels.desc.b2": "Выше среднего",
    "levels.desc.c1": "Продвинутый",
    "levels.desc.c2": "Профессиональный",

    /* Alphabet */
    "alphabet.title": "Алфавит",
    "alphabet.subtitle": "Изучите буквы — каждая со звуком.",
    "alphabet.play": "Слушать",
    "alphabet.letter": "Буква",
    "alphabet.word": "Слово",
    "alphabet.example": "Пример",
    "alphabet.speakLetter": "Слушать букву",
    "alphabet.speakWord": "Слушать слово",
    "alphabet.notSupported": "Синтез речи не поддерживается в этом браузере.",
    "alphabet.next": "Следующая буква",
    "alphabet.prev": "Предыдущая буква",

    /* Quiz */
    "quiz.progress": "Прогресс",
    "quiz.question": "Вопрос",
    "quiz.next": "Далее",
    "quiz.finish": "Завершить",
    "quiz.correct": "Правильно!",
    "quiz.wrong": "Неверный ответ",
    "quiz.exit": "Выход",
    "quiz.loading": "Загрузка...",
    "quiz.loadError": "Не удалось загрузить данные.",
    "quiz.timed": "С таймером",
    "quiz.free": "Свободно",
    "quiz.timeUp": "Время вышло!",
    "quiz.result.title": "Тест завершён!",
    "quiz.result.correct": "Правильно",
    "quiz.result.wrong": "Ошибки",
    "quiz.result.percent": "Результат",
    "quiz.result.retry": "Заново",
    "quiz.result.levels": "К уровням",
    "quiz.result.newRecord": "Новый рекорд!",

    /* Mistakes */
    "mistakes.title": "Тетрадь ошибок",
    "mistakes.subtitle": "Неверные ответы — отработайте их снова.",
    "mistakes.empty": "Ошибок нет. Отлично!",
    "mistakes.emptyCta": "К тестам",
    "mistakes.practice": "Отработать",
    "mistakes.clear": "Очистить",
    "mistakes.clearAll": "Очистить всё",
    "mistakes.clearConfirm": "Очистить ошибки?",
    "mistakes.count": "ошибок",

    /* Flashcards */
    "flashcards.title": "Карточки слов",
    "flashcards.subtitle": "Нажмите чтобы перевернуть, затем отметьте.",
    "flashcards.know": "✅ Знаю",
    "flashcards.dontKnow": "❌ Не знаю",
    "flashcards.flipHint": "Нажмите чтобы перевернуть",
    "flashcards.completeTitle": "Молодец!",
    "flashcards.known": "известно",
    "flashcards.restart": "Заново",

    /* Dashboard */
    "dash.title": "Статистика",
    "dash.subtitle": "Следите за прогрессом.",
    "dash.totalQuizzes": "Тестов",
    "dash.avgScore": "Среднее",
    "dash.correctAnswers": "Верно",
    "dash.wrongAnswers": "Неверно",
    "dash.byLevel": "Успеваемость по уровням",
    "dash.byLevelDesc": "Лучший результат для каждого (%)",
    "dash.distribution": "Верно / неверно",
    "dash.distributionDesc": "Распределение ответов",
    "dash.legend.correct": "Верно",
    "dash.legend.wrong": "Неверно",

    /* History */
    "history.title": "История тестов",
    "history.subtitle": "Последние 20 тестов.",
    "history.empty": "Пока нет тестов.",
    "history.date": "Дата",
    "history.level": "Уровень",
    "history.mode": "Режим",
    "history.score": "Результат",
    "history.modeNormal": "Обычный",
    "history.modeQuick": "Быстрый",
    "history.modeMistakes": "Ошибки",

    /* Settings */
    "settings.title": "Настройки",
    "settings.subtitle": "Настройте платформу.",
    "settings.appearance": "Внешний вид",
    "settings.theme": "Тема",
    "settings.dark": "Тёмная",
    "settings.light": "Светлая",
    "settings.accent": "Цвет акцента",
    "settings.accentDesc": "Выберите любимый цвет.",
    "settings.language": "Язык интерфейса",
    "settings.langDesc": "Применяется сразу.",
    "settings.data": "Данные",
    "settings.reset": "Сбросить всё",
    "settings.resetDesc": "Все результаты, ошибки и статистика удалятся.",
    "settings.social": "Связаться",
    "settings.socialDesc": "Подписывайтесь.",
    "settings.github": "GitHub",
    "settings.tiktok": "TikTok",

    /* Modal */
    "modal.reset.title": "Вы уверены?",
    "modal.reset.text": "Это действие необратимо.",
    "modal.cancel": "Отмена",
    "modal.confirm": "Да, сбросить",

    /* Toast */
    "toast.soon": "Скоро будет!",
    "toast.themeDark": "Тёмная тема",
    "toast.themeLight": "Светлая тема",
    "toast.langChanged": "Язык изменён",
    "toast.resetDone": "Сброшено",
    "toast.goalReached": "🎯 Дневная цель достигнута!",
    "toast.speechNotSupported": "Синтез речи не поддерживается в этом браузере.",

    /* Common */
    "common.back": "← Назад",
    "common.close": "Закрыть",
    "common.start": "Начать",
    "common.confirm": "Подтвердить",
    "common.cancel": "Отмена",
    "common.correct": "Верно",
    "common.wrong": "Неверно",
    "common.retry": "Заново",
    "common.levels": "Уровни",
    "common.tapToFlip": "Нажмите → перевернуть",
    "common.today": "Сегодня",
    "common.choose": "Выбрать",
    "common.practice": "Отработать",

    /* Result (shared) */
    "result.title": "Результат",
    "result.correct": "Верно",
    "result.wrong": "Неверно",
    "result.retry": "Заново",
    "result.levels": "Уровни",
    "result.back": "Назад",

    /* Vocabulary */
    "vocab.title": "Словарный запас",
    "vocab.subtitle": "Категории",
    "vocab.learn": "Словарный запас",
    "vocab.learnDesc": "180+ слов · категории",
    "vocab.mode.cards": "Карточки",
    "vocab.mode.matching": "Сопоставление",
    "vocab.mode.quiz": "Тест",
    "vocab.moves": "Ходы",
    "vocab.completed": "Завершено!",
    "vocab.pairsMatched": "пар найдено",
    "vocab.whatInEnglish": "Как это по-английски?",
    "vocab.words": "слов",
    "vocab.categories": "категорий",

    /* Grammar */
    "grammar.title": "Грамматика",
    "grammar.learn": "Грамматика",
    "grammar.learnDesc": "26 уроков · A1–B1",
    "grammar.lessons": "уроков",
    "grammar.formula": "Формула",
    "grammar.examples": "Примеры",
    "grammar.notes": "Заметки",
    "grammar.test": "Тест",
    "grammar.questions": "вопросов",
    "grammar.backToLessons": "К урокам",

    /* Phrases */
    "phrases.title": "Повседневные фразы",
    "phrases.learn": "Фразы",
    "phrases.learnDesc": "100 фраз · 10 категорий",
    "phrases.categories": "категорий",
    "phrases.count": "фраз",
    "phrases.practice": "Отработать",
    "phrases.whatInEnglish": "Как это по-английски?",

    /* Dialogues */
    "dialogues.title": "Диалоги",
    "dialogues.learn": "Диалоги",
    "dialogues.learnDesc": "10 сценариев · интерактив",
    "dialogues.scenarios": "сценариев",
    "dialogues.you": "Ты",
    "dialogues.practiceAgain": "Отработать снова",
    "dialogues.hintsUsed": "подсказок",
    "dialogues.completed": "завершено",

    /* Sentences */
    "sentences.title": "Построение предложений",
    "sentences.learn": "Предложения",
    "sentences.learnDesc": "40 предложений · A1–B1",
    "sentences.subtitle": "Поставьте слова в правильном порядке",
    "sentences.levels": "уровней",
    "sentences.turkmen": "Туркменский",
    "sentences.empty": "Нажмите слова → расставьте по порядку",
    "sentences.skip": "Пропустить",
    "sentences.hint": "Подсказка",
    "sentences.count": "предложений",

    /* Blanks */
    "blanks.title": "Заполнить пропуски",
    "blanks.learn": "Пропуски",
    "blanks.learnDesc": "48 упражнений по грамматике",
    "blanks.exercises": "упражнений",
    "blanks.levels": "уровней",
    "blanks.correct": "Правильно!",
    "blanks.wrong": "Неверно — верно:",

    /* Listening */
    "listening.title": "Аудирование",
    "listening.learn": "Аудирование",
    "listening.learnDesc": "30 упражнений на слух",
    "listening.exercises": "упражнений",
    "listening.levels": "уровней",
    "listening.tapToListen": "Нажмите → слушать",
    "listening.tapHint": "Нажмите → слушайте · выберите правильный ответ",
    "listening.replayHint": "Повторить? Ещё X для подсказки",

    /* Footer */
    "footer.rights": "Все права защищены."
  },

  /* ============================================================
     TÜRKÇE
     ============================================================ */
  tr: {
    /* Brand */
    "brand.title": "LexiBets",
    "brand.subtitle": "Öğren & Sına",

    /* Nav */
    "nav.home": "Ana Sayfa",
    "nav.dashboard": "İstatistik",
    "nav.settings": "Ayarlar",
    "nav.mistakes": "Yanlışlar",
    "nav.flashcards": "Kartlar",
    "nav.alphabet": "Alfabe",

    /* Home */
    "home.hero.title": "Yeni bir dil öğren",
    "home.hero.subtitle": "Sınavlar, yanlışlar defteri ve kelime kartları ile.",
    "home.langs.title": "Öğrenmek için dil seçin",
    "home.status.streak": "Günlük seri",
    "home.status.goal": "Günlük hedef",
    "home.status.mistakes": "Yanlışlar",
    "home.action.quickQuiz.title": "Hızlı sınav",
    "home.action.quickQuiz.desc": "Tüm seviyelerden 10 rastgele soru.",
    "home.action.flashcards.title": "Kelime kartları",
    "home.action.flashcards.desc": "Kelimeler öğren.",
    "home.action.mistakes.title": "Yanlışlar defteri",
    "home.action.mistakes.desc": "Yanlış cevapların üzerinde çalış.",
    "home.action.alphabet.title": "Alfabe",
    "home.action.alphabet.desc": "Harfler — sesli ve örneklerle.",
    "home.start": "Başla",

    /* Languages */
    "lang.english": "İngilizce",
    "lang.russian": "Rusça",
    "lang.english.desc": "A1–C2 seviyeleri, gramer sınavları.",
    "lang.russian.desc": "Rusça modülü hazırlanıyor.",
    "lang.english.cta": "Seviye seç →",
    "lang.russian.cta": "Yakında →",
    "badge.soon": "Yakında",

    /* Levels */
    "levels.title": "Seviye seçin",
    "levels.subtitle": "Her seviye için sınav hazır.",
    "levels.desc.a1": "Başlangıç",
    "levels.desc.a2": "Temel",
    "levels.desc.b1": "Orta",
    "levels.desc.b2": "Orta İleri",
    "levels.desc.c1": "İleri",
    "levels.desc.c2": "Ustalık",

    /* Alphabet */
    "alphabet.title": "Alfabe",
    "alphabet.subtitle": "Harfleri öğren — her harf sesli.",
    "alphabet.play": "Sesi dinle",
    "alphabet.letter": "Harf",
    "alphabet.word": "Kelime",
    "alphabet.example": "Örnek",
    "alphabet.speakLetter": "Harfi dinle",
    "alphabet.speakWord": "Kelimeyi dinle",
    "alphabet.notSupported": "Bu tarayıcıda ses desteklenmiyor.",
    "alphabet.next": "Sonraki harf",
    "alphabet.prev": "Önceki harf",

    /* Quiz */
    "quiz.progress": "İlerleme",
    "quiz.question": "Soru",
    "quiz.next": "Sonraki",
    "quiz.finish": "Bitir",
    "quiz.correct": "Doğru!",
    "quiz.wrong": "Yanlış cevap",
    "quiz.exit": "Çıkış",
    "quiz.loading": "Yükleniyor...",
    "quiz.loadError": "Veriler yüklenemedi.",
    "quiz.timed": "Zamanlı",
    "quiz.free": "Serbest",
    "quiz.timeUp": "Süre doldu!",
    "quiz.result.title": "Sınav tamamlandı!",
    "quiz.result.correct": "Doğru",
    "quiz.result.wrong": "Yanlış",
    "quiz.result.percent": "Başarı",
    "quiz.result.retry": "Tekrar",
    "quiz.result.levels": "Seviyeler",
    "quiz.result.newRecord": "Yeni rekor!",

    /* Mistakes */
    "mistakes.title": "Yanlışlar defteri",
    "mistakes.subtitle": "Yanlış cevaplar — tekrar çalış.",
    "mistakes.empty": "Yanlış yok. Harika!",
    "mistakes.emptyCta": "Sınavlara git",
    "mistakes.practice": "Çalış",
    "mistakes.clear": "Temizle",
    "mistakes.clearAll": "Hepsini temizle",
    "mistakes.clearConfirm": "Yanlışlar temizlensin mi?",
    "mistakes.count": "yanlış",

    /* Flashcards */
    "flashcards.title": "Kelime kartları",
    "flashcards.subtitle": "Çevirmek için tıkla, bil/bilme olarak işaretle.",
    "flashcards.know": "✅ Biliyorum",
    "flashcards.dontKnow": "❌ Bilmiyorum",
    "flashcards.flipHint": "Çevirmek için tıkla",
    "flashcards.completeTitle": "Tebrikler!",
    "flashcards.known": "bilinen",
    "flashcards.restart": "Tekrar",

    /* Dashboard */
    "dash.title": "İstatistik",
    "dash.subtitle": "İlerlemeni takip et.",
    "dash.totalQuizzes": "Sınav",
    "dash.avgScore": "Ortalama",
    "dash.correctAnswers": "Doğru",
    "dash.wrongAnswers": "Yanlış",
    "dash.byLevel": "Seviye bazlı başarı",
    "dash.byLevelDesc": "Her seviye için en iyi (%)",
    "dash.distribution": "Doğru / yanlış",
    "dash.distributionDesc": "Cevapların dağılımı",
    "dash.legend.correct": "Doğru",
    "dash.legend.wrong": "Yanlış",

    /* History */
    "history.title": "Sınav geçmişi",
    "history.subtitle": "Son 20 sınavın.",
    "history.empty": "Henüz sınav yok.",
    "history.date": "Tarih",
    "history.level": "Seviye",
    "history.mode": "Mod",
    "history.score": "Sonuç",
    "history.modeNormal": "Normal",
    "history.modeQuick": "Hızlı",
    "history.modeMistakes": "Yanlışlar",

    /* Settings */
    "settings.title": "Ayarlar",
    "settings.subtitle": "Platformu kişiselleştir.",
    "settings.appearance": "Görünüm",
    "settings.theme": "Tema",
    "settings.dark": "Karanlık",
    "settings.light": "Aydınlık",
    "settings.accent": "Vurgu rengi",
    "settings.accentDesc": "Favori rengini seç.",
    "settings.language": "Arayüz dili",
    "settings.langDesc": "Anında uygulanır.",
    "settings.data": "Veriler",
    "settings.reset": "Her şeyi sıfırla",
    "settings.resetDesc": "Tüm ilerleme, yanlışlar ve istatistikler silinir.",
    "settings.social": "Bağlantılar",
    "settings.socialDesc": "Bizi takip et.",
    "settings.github": "GitHub",
    "settings.tiktok": "TikTok",

    /* Modal */
    "modal.reset.title": "Emin misiniz?",
    "modal.reset.text": "Bu işlem geri alınamaz.",
    "modal.cancel": "Vazgeç",
    "modal.confirm": "Evet, sıfırla",

    /* Toast */
    "toast.soon": "Yakında!",
    "toast.themeDark": "Karanlık tema",
    "toast.themeLight": "Aydınlık tema",
    "toast.langChanged": "Dil değiştirildi",
    "toast.resetDone": "Sıfırlandı",
    "toast.goalReached": "🎯 Günlük hedefe ulaşıldı!",
    "toast.speechNotSupported": "Bu tarayıcıda ses desteklenmiyor.",

    /* Common */
    "common.back": "← Geri",
    "common.close": "Kapat",
    "common.start": "Başla",
    "common.confirm": "Onayla",
    "common.cancel": "İptal",
    "common.correct": "Doğru",
    "common.wrong": "Yanlış",
    "common.retry": "Tekrar",
    "common.levels": "Seviyeler",
    "common.tapToFlip": "Çevirmek için tıkla",
    "common.today": "Bugün",
    "common.choose": "Seç",
    "common.practice": "Çalış",

    /* Result (shared) */
    "result.title": "Sonuç",
    "result.correct": "Doğru",
    "result.wrong": "Yanlış",
    "result.retry": "Tekrar",
    "result.levels": "Seviyeler",
    "result.back": "Geri",

    /* Vocabulary */
    "vocab.title": "Kelime hazinesi",
    "vocab.subtitle": "Kategoriler",
    "vocab.learn": "Kelime hazinesi",
    "vocab.learnDesc": "180+ kelime · kategoriler",
    "vocab.mode.cards": "Kartlar",
    "vocab.mode.matching": "Eşleştir",
    "vocab.mode.quiz": "Sınav",
    "vocab.moves": "Hamle",
    "vocab.completed": "Tamamlandı!",
    "vocab.pairsMatched": "çift eşleşti",
    "vocab.whatInEnglish": "İngilizcesi nedir?",
    "vocab.words": "kelime",
    "vocab.categories": "kategori",

    /* Grammar */
    "grammar.title": "Gramer",
    "grammar.learn": "Gramer",
    "grammar.learnDesc": "26 ders · A1–B1",
    "grammar.lessons": "ders",
    "grammar.formula": "Formül",
    "grammar.examples": "Örnekler",
    "grammar.notes": "Notlar",
    "grammar.test": "Test et",
    "grammar.questions": "soru",
    "grammar.backToLessons": "Derslere dön",

    /* Phrases */
    "phrases.title": "Günlük ifadeler",
    "phrases.learn": "İfadeler",
    "phrases.learnDesc": "100 günlük ifade · 10 kategori",
    "phrases.categories": "kategori",
    "phrases.count": "ifade",
    "phrases.practice": "Çalış",
    "phrases.whatInEnglish": "İngilizcesi nedir?",

    /* Dialogues */
    "dialogues.title": "Diyaloglar",
    "dialogues.learn": "Diyaloglar",
    "dialogues.learnDesc": "10 senaryo · interaktif",
    "dialogues.scenarios": "senaryo",
    "dialogues.you": "Sen",
    "dialogues.practiceAgain": "Tekrar çalış",
    "dialogues.hintsUsed": "ipucu kullanıldı",
    "dialogues.completed": "tamamlandı",

    /* Sentences */
    "sentences.title": "Cümle kurma",
    "sentences.learn": "Cümleler",
    "sentences.learnDesc": "40 cümle · A1–B1",
    "sentences.subtitle": "Kelimeleri doğru sıraya diz",
    "sentences.levels": "seviye",
    "sentences.turkmen": "Türkmence",
    "sentences.empty": "Kelimelere bas → sıraya diz",
    "sentences.skip": "Geç",
    "sentences.hint": "İpucu",
    "sentences.count": "cümle",

    /* Blanks */
    "blanks.title": "Boşluk doldurma",
    "blanks.learn": "Boşluk doldur",
    "blanks.learnDesc": "48 gramer alıştırması",
    "blanks.exercises": "alıştırma",
    "blanks.levels": "seviye",
    "blanks.correct": "Doğru!",
    "blanks.wrong": "Yanlış — doğrusu:",

    /* Listening */
    "listening.title": "Dinleme",
    "listening.learn": "Dinleme",
    "listening.learnDesc": "30 dinleme alıştırması",
    "listening.exercises": "alıştırma",
    "listening.levels": "seviye",
    "listening.tapToListen": "Bas → dinle",
    "listening.tapHint": "Bas → dinle · doğru cevabı seç",
    "listening.replayHint": "Tekrar? X kez daha → ipucu",

    /* Footer */
    "footer.rights": "Tüm hakları saklıdır."
  }
};