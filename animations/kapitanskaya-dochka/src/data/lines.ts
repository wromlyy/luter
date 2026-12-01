/**
 * Machine-readable script (SCRIPT.md v2). One Line = one TTS request.
 * Markup inside text:
 *   *слово*            key word (yellow in subtitles), may span several words
 *   {как сказать|как показать}  spoken text differs from the on-screen text (mat, brands, numbers)
 */
export type Speaker = "author" | "grinev" | "pugachev" | "savelich" | "masha" | "ekaterina";

export type Line = {
  readonly id: string;
  readonly shot: string;
  readonly speaker: Speaker;
  readonly text: string;
  readonly shout?: boolean;
  /** minimum shot length in seconds */
  readonly minDur?: number;
  /** silence after the line, seconds (default 0.18) */
  readonly padAfter?: number;
};

export const LINES: Line[] = [
  { id: "01", shot: "01", speaker: "author", text: "Пацана чуть не повесили. А спас его… *тулуп*." },
  { id: "02", shot: "02", speaker: "author", text: "И это, {блять|бл*ть}, *школьная программа*." },
  { id: "03", shot: "03", speaker: "author", text: "«Капитанская дочка». *Пушкин*.", minDur: 1.6 },
  { id: "04", shot: "04", speaker: "author", text: "Петю Гринёва батя ссылает служить в самую *задницу* империи." },
  { id: "05", shot: "05", speaker: "author", text: "По дороге *буран*. И из снега выходит мутный мужик." },
  { id: "06", shot: "06", speaker: "author", text: "Выводит к людям, а Петя дарит ему *заячий тулуп*." },
  { id: "07", shot: "07", speaker: "savelich", text: "Барин, ты {ебанулся|е**нулся}?! Новый тулуп!", shout: true },
  { id: "08", shot: "08", speaker: "author", text: "Спойлер: мужик — это *Пугачёв*.", padAfter: 0.3 },
  { id: "09", shot: "09", speaker: "author", text: "Белогорская крепость. Забор, пушка, три деда. Зато — *Маша*." },
  { id: "10", shot: "10", speaker: "author", text: "Петя *поплыл*.", minDur: 1.3 },
  { id: "11", shot: "11", speaker: "author", text: "Швабрин тоже запал. *Дуэль* — и шпагой в плечо." },
  { id: "12", shot: "12", speaker: "grinev", text: "{Сука|С*ка}, в спину?!", shout: true, minDur: 1.2 },
  { id: "13", shot: "13", speaker: "author", text: "Казалось бы, живи спокойно. Но *хрен там*!", padAfter: 0.25 },
  { id: "14", shot: "14", speaker: "author", text: "Пугачёв берёт крепость. Капитана Миронова — в петлю." },
  { id: "15", shot: "15", speaker: "author", text: "Следующий — Гринёв. И тут…", padAfter: 0.3 },
  { id: "16a", shot: "16a", speaker: "pugachev", text: "Погодь, холопы! {Тик Ток|TikTok} *замедляется*, Ютуб тоже, Телеграм *не грузит*?" },
  { id: "16b", shot: "16b", speaker: "pugachev", text: "{Лютер ви-пи-эн|Luter VPN} — *белые списки* за {70 рублей|70₽} в месяц!" },
  { id: "16c", shot: "16c", speaker: "pugachev", text: "Переходи по ссылке в *шапке профиля* — {лютер ви-пи-эн бот|@lutervpn_bot}. Царь велел!", shout: true, padAfter: 0.4 },
  { id: "17", shot: "17", speaker: "author", text: "Итак, на чём мы… Петя перед *Пугачёвым*. Всё, приехали." },
  { id: "18", shot: "18", speaker: "grinev", text: "Ну всё, {пиздец|пи*дец}…", minDur: 1.3 },
  { id: "19", shot: "19", speaker: "author", text: "Но Пугачёв щурится… и узнаёт пацана с *тулупом*." },
  { id: "20", shot: "20", speaker: "pugachev", text: "Тулуп, {блять|бл*ть}, помню! *Отпустить*!", shout: true },
  { id: "21", shot: "21", speaker: "author", text: "Шуба спасла жизнь. *Лучший подарок* в истории." },
  { id: "22", shot: "22", speaker: "author", text: "Но тут Петю арестовывают за *измену*. Дружил с Пугачёвым!" },
  { id: "23", shot: "23", speaker: "author", text: "Вот же *дерьмо*.", minDur: 1.3 },
  { id: "24", shot: "24", speaker: "author", text: "А оправдаться — значит впутать Машу. *Честь* не позволяет." },
  { id: "25", shot: "25", speaker: "author", text: "И тогда Маша сама едет к *императрице*." },
  { id: "26", shot: "26", speaker: "masha", text: "Он *не предатель*!", minDur: 1.3 },
  { id: "27", shot: "27", speaker: "author", text: "Екатерина Вторая лично его *милует*." },
  { id: "28", shot: "28", speaker: "ekaterina", text: "Свободен. И *женись* уже.", padAfter: 0.3 },
  { id: "29", shot: "29", speaker: "author", text: "Мораль: честь и доброта сильнее страха. Как говорил батя: *береги честь смолоду*.", padAfter: 0.4 },
  { id: "30", shot: "30", speaker: "author", text: "Кого дальше? «Мёртвые души» или «Преступление и наказание»? *Пиши в комментах*.", padAfter: 0.6 },
];
