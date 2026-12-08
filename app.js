(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    app = $("#app"),
    KEY = "harrylingo_v9",
    levels = [
      [7, "KS3"],
      [8, "KS3"],
      [9, "KS3"],
      [10, "KS4 · GCSE"],
      [11, "KS4 · GCSE"],
      [12, "KS5 · A level"],
    ];
  const units = [
    [
      7,
      "Greetings",
      "👋",
      "hola|hello;adiós|goodbye;gracias|thank you;por favor|please;me llamo|my name is;¿Qué tal?|How are you?;buenos días|good morning;muy bien|very well",
    ],
    [
      7,
      "Numbers",
      "🔢",
      "uno|one;dos|two;tres|three;cuatro|four;cinco|five;diez|ten;once|eleven;doce|twelve",
    ],
    [
      7,
      "School & family",
      "🎒",
      "el colegio|school;el libro|book;la mochila|backpack;mi madre|my mother;mi padre|my father;mi hermana|my sister;mi hermano|my brother;el profesor|teacher",
    ],
    [
      7,
      "Food & opinions",
      "🍎",
      "el agua|water;el pan|bread;la manzana|apple;el queso|cheese;me gusta|I like;me encanta|I love;no me gusta|I do not like;porque|because",
    ],
    [
      7,
      "Hobbies & colours",
      "🎨",
      "rojo|red;azul|blue;verde|green;amarillo|yellow;el fútbol|football;la música|music;jugar|to play;bailar|to dance",
    ],
    [
      8,
      "Shopping",
      "👕",
      "la camiseta|t-shirt;los zapatos|shoes;el vestido|dress;la chaqueta|jacket;caro|expensive;barato|cheap;llevo|I wear;cuesta|it costs",
    ],
    [
      8,
      "Town",
      "🗺️",
      "la estación|station;el cine|cinema;el parque|park;la piscina|swimming pool;a la derecha|on the right;a la izquierda|on the left;todo recto|straight on;hay|there is",
    ],
    [
      8,
      "Daily routine",
      "⏰",
      "me levanto|I get up;me ducho|I shower;me visto|I get dressed;desayuno|I have breakfast;ceno|I have dinner;me acuesto|I go to bed;luego|then;primero|first",
    ],
    [
      8,
      "Health",
      "🥗",
      "la cabeza|head;la pierna|leg;me duele|it hurts;la fruta|fruit;las verduras|vegetables;hago ejercicio|I exercise;debo|I must;sano|healthy",
    ],
    [
      8,
      "Holidays",
      "✈️",
      "fui|I went;fuimos|we went;visité|I visited;comí|I ate;bebí|I drank;nadé|I swam;el verano pasado|last summer;fue genial|it was great",
    ],
    [
      9,
      "Past tense",
      "📆",
      "jugué|I played;vi|I saw;hice|I did;compré|I bought;ayer|yesterday;anoche|last night;salí|I went out;lo pasé bien|I had a good time",
    ],
    [
      9,
      "Future plans",
      "🔮",
      "voy a|I am going to;vamos a|we are going to;quiero|I want;espero|I hope;viajar|to travel;estudiar|to study;trabajar|to work;mañana|tomorrow",
    ],
    [
      9,
      "Technology",
      "📱",
      "el móvil|mobile phone;el ordenador|computer;las redes sociales|social media;mando mensajes|I send messages;subo fotos|I upload photos;peligroso|dangerous;útil|useful;el ciberacoso|cyberbullying",
    ],
    [
      9,
      "Jobs",
      "👷",
      "el médico|doctor;el profesor|teacher;el ingeniero|engineer;el cocinero|cook;me gustaría ser|I would like to be;ganar dinero|to earn money;ayudar|to help;el sueldo|salary",
    ],
    [
      9,
      "Culture",
      "🎉",
      "la Navidad|Christmas;la Nochevieja|New Year’s Eve;los Reyes Magos|the Three Kings;la Semana Santa|Holy Week;celebrar|to celebrate;el desfile|parade;la tradición|tradition;los fuegos artificiales|fireworks",
    ],
    [
      10,
      "Relationships",
      "❤️",
      "llevarse bien|to get on well;discutir|to argue;la confianza|trust;el apoyo|support;comprensivo|understanding;celoso|jealous;la amistad|friendship;el matrimonio|marriage",
    ],
    [
      10,
      "Wellbeing",
      "🧘",
      "la comida basura|junk food;el estrés|stress;dormir|to sleep;mantenerse en forma|to keep fit;evitar|to avoid;perjudicial|harmful;la salud|health;hacer deporte|to do sport",
    ],
    [
      10,
      "Media",
      "🎬",
      "la serie|TV series;la comedia|comedy;el concierto|concert;la entrada|ticket;emocionante|exciting;la trama|plot;el cantante|singer;la película|film",
    ],
    [
      10,
      "School rules",
      "🏫",
      "el uniforme|uniform;las normas|rules;está prohibido|it is forbidden;hay que|one must;aprobar|to pass;suspender|to fail;el examen|exam;la asignatura|subject",
    ],
    [
      10,
      "Imperfect",
      "🧸",
      "jugaba|I used to play;vivía|I used to live;tenía|I used to have;iba|I used to go;veía|I used to see;era|I used to be;siempre|always;antes|before",
    ],
    [
      11,
      "Tourism",
      "🧳",
      "el alojamiento|accommodation;reservar|to book;el vuelo|flight;la maleta|suitcase;el retraso|delay;quejarse|to complain;el paisaje|landscape;inolvidable|unforgettable",
    ],
    [
      11,
      "Environment",
      "🌍",
      "el medio ambiente|environment;el cambio climático|climate change;la contaminación|pollution;reciclar|to recycle;ahorrar energía|to save energy;proteger|to protect;la basura|rubbish;se debería|one should",
    ],
    [
      11,
      "Social issues",
      "🤲",
      "la pobreza|poverty;el voluntariado|volunteering;la igualdad|equality;el racismo|racism;donar|to donate;recaudar dinero|to raise money;la desigualdad|inequality;la organización benéfica|charity",
    ],
    [
      11,
      "Future work",
      "🎓",
      "la universidad|university;el año sabático|gap year;las prácticas|work experience;solicitar|to apply;la carrera|degree or career;trabajaré|I will work;estudiaré|I will study;el bachillerato|A levels",
    ],
    [
      11,
      "Higher grammar",
      "🚀",
      "si tuviera|if I had;viajaría|I would travel;sería|it would be;me gustaría|I would like;cuando sea mayor|when I am older;espero que|I hope that;ojalá|if only;para que|so that",
    ],
    [
      12,
      "Changing family",
      "👪",
      "la familia monoparental|single-parent family;el divorcio|divorce;la natalidad|birth rate;el envejecimiento|ageing;la conciliación|work-life balance;los valores|values;la brecha generacional|generation gap;el matrimonio|marriage",
    ],
    [
      12,
      "Digital world",
      "🌐",
      "la brecha digital|digital divide;la privacidad|privacy;los datos personales|personal data;las noticias falsas|fake news;la adicción|addiction;el teletrabajo|remote working;difundir|to spread;sin embargo|however",
    ],
    [
      12,
      "Equal rights",
      "⚖️",
      "la igualdad de género|gender equality;la brecha salarial|pay gap;los derechos humanos|human rights;la discriminación|discrimination;luchar por|to fight for;lograr|to achieve;a pesar de|in spite of;la ley|law",
    ],
    [
      12,
      "Culture",
      "🏛️",
      "el patrimonio|heritage;el flamenco|flamenco;la arquitectura|architecture;los pueblos indígenas|indigenous peoples;conservar|to preserve;el turismo de masas|mass tourism;la herencia|legacy;la cultura popular|popular culture",
    ],
    [
      12,
      "Advanced grammar",
      "🧠",
      "no creo que|I do not think that;es posible que|it is possible that;aunque|although;por lo tanto|therefore;en cambio|on the other hand;cabe destacar que|it is worth noting that;habría|would have;en conclusión|in conclusion",
    ],
  ].map(([year, title, icon, raw]) => ({
    year,
    title,
    icon,
    words: raw.split(";").map((s) => s.split("|")),
  }));
  const verbs = [
    [
      "hablar",
      "to speak",
      ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"],
    ],
    [
      "comer",
      "to eat",
      ["como", "comes", "come", "comemos", "coméis", "comen"],
    ],
    [
      "vivir",
      "to live",
      ["vivo", "vives", "vive", "vivimos", "vivís", "viven"],
    ],
    ["ser", "to be", ["soy", "eres", "es", "somos", "sois", "son"]],
    [
      "tener",
      "to have",
      ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
    ],
  ];
  const pron = ["yo", "tú", "él / ella", "nosotros", "vosotros", "ellos"];
  const places = [
    ["Madrid", "🏟️", "Find the football stadium"],
    ["Barcelona", "🏖️", "Order food by the beach"],
    ["Valencia", "🚲", "Find the cycle route"],
    ["Mexico City", "🌮", "Shop at the market"],
    ["Costa Rica", "🌿", "Protect the rainforest"],
    ["Buenos Aires", "🎭", "Meet a musician"],
    ["Granada", "🏰", "Complete the GCSE challenge"],
  ];
  const storyLines = [
    [
      "¿Cómo te llamas?",
      "What is your name?",
      ["Me llamo Harry", "Tengo hambre"],
      "Me llamo Harry",
    ],
    [
      "¿Qué te gusta hacer?",
      "What do you like doing?",
      ["Me gusta jugar al fútbol", "La mochila es roja"],
      "Me gusta jugar al fútbol",
    ],
    [
      "¿Qué hiciste ayer?",
      "What did you do yesterday?",
      ["Jugué al fútbol", "Voy a jugar"],
      "Jugué al fútbol",
    ],
    [
      "¿Qué vas a hacer mañana?",
      "What are you going to do tomorrow?",
      ["Voy a estudiar", "Estudié ayer"],
      "Voy a estudiar",
    ],
  ];
  const defaults = () => ({
    year: 7,
    xp: 0,
    gems: 0,
    streak: 0,
    last: "",
    completed: {},
    review: {},
    mistakes: {},
    gameBest: {},
    missions: {},
    bosses: {},
    passport: {},
    outfits: ["Explorer"],
    outfit: "Explorer",
    settings: {
      dark: false,
      sound: true,
      sfx: true,
      hearts: true,
      rate: 1,
      daily: 50,
      exam: "General",
    },
    hearts: 5,
    heartAt: 0,
    lessons: {},
    day: { date: "", xp: 0 },
    freezes: 0,
    lessonsDone: 0,
    perfect: 0,
    bestCombo: 0,
    custom: [],
    writing: [],
    history: [],
    sessions: 0,
    missionDate: "",
    missionStage: 0,
  });
  let S;
  try {
    S = JSON.parse(localStorage.getItem("harrylingo_v9"));
  } catch {}
  if (!S || typeof S !== "object") S = defaults();
  S = {
    ...defaults(),
    ...S,
    settings: { ...defaults().settings, ...(S.settings || {}) },
  };
  // Carry over core XP and selected year from earlier local builds where available.
  if (!S.migrated) {
    for (const k of ["harrylingo_adventure_v7", "harrylingo_v2"]) {
      try {
        const old = JSON.parse(localStorage.getItem(k));
        if (old) {
          S.xp = Math.max(S.xp, old.xp || 0);
          S.streak = Math.max(S.streak, old.streak || 0);
          S.last = old.last || S.last;
          S.year = old.year || S.year;
          S.migrated = true;
          break;
        }
      } catch {}
    }
  }
  const save = () => {
    try {
      localStorage.setItem("harrylingo_v9", JSON.stringify(S));
    } catch {}
  };
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,']/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
  const date = () => new Date().toLocaleDateString("en-CA");
  const pool = () =>
    units
      .filter((u) => u.year <= S.year)
      .flatMap((u) =>
        u.words.map((w) => ({ es: w[0], en: w[1], year: u.year })),
      )
      .concat(S.custom.map((w) => ({ es: w[0], en: w[1], year: S.year })));
  const mastery = (w) => S.review[w.es]?.box || 0;
  const due = () => pool().filter((w) => S.review[w.es]?.due <= date());
  function toast(s) {
    const n = $("#notice");
    n.textContent = s;
    n.classList.remove("hidden");
    setTimeout(() => n.classList.add("hidden"), 2600);
  }
  function header() {
    document.body.classList.toggle("dark", S.settings.dark);
    $("#xp").textContent = "⭐ " + S.xp;
    $("#streak").textContent = "🔥 " + S.streak;
    $("#gems").textContent = "💎 " + S.gems;
    $("#hearts").textContent = heartsOn() ? "❤️ " + hearts() : "❤️ ∞";
    save();
  }
  function reward(n) {
    S.xp += n;
    if (S.day.date !== date()) S.day = { date: date(), xp: 0 };
    S.day.xp += n;
    S.gems += Math.floor(n / 15);
    const d = date();
    if (S.last !== d) {
      const prev = new Date();
      prev.setDate(prev.getDate() - 1);
      S.streak = S.last === prev.toLocaleDateString("en-CA") ? S.streak + 1 : 1;
      S.last = d;
    }
    header();
  }
  function mark(w, ok, skill = "recognition") {
    if (!w || !w.es || w.noReview || w.es.includes(" + ")) return;
    const old = S.review[w.es] || { box: 0, skills: {} };
    const box = ok ? Math.min(5, old.box + 1) : 0;
    const d = new Date();
    d.setDate(d.getDate() + (ok ? [1, 3, 7, 14, 30][box - 1] : 0));
    S.review[w.es] = {
      box,
      due: d.toLocaleDateString("en-CA"),
      skills: {
        ...old.skills,
        [skill]: (old.skills?.[skill] || 0) + (ok ? 1 : 0),
      },
      en: w.en,
    };
    if (!ok) S.mistakes[w.es] = (S.mistakes[w.es] || 0) + 1;
    save();
  }
  function speak(s, slow = false) {
    return window.HarryAudio.play(s, slow, S.settings);
  }
  function b(text, fn, cls = "btn") {
    let e = document.createElement("button");
    e.className = cls;
    e.textContent = text;
    e.onclick = fn;
    return e;
  }
  function panel(title, desc) {
    let e = document.createElement("section");
    e.className = "panel";
    e.innerHTML =
      "<h2>" +
      title +
      "</h2>" +
      (desc ? '<p class="muted">' + desc + "</p>" : "");
    app.append(e);
    return e;
  }
  function tiles(p, items) {
    let g = document.createElement("div");
    g.className = "grid";
    items.forEach(([icon, title, desc, fn]) => {
      let c = document.createElement("div");
      c.className = "feature";
      c.innerHTML =
        '<div class="emoji">' +
        icon +
        "</div><h3>" +
        title +
        "</h3><p>" +
        desc +
        "</p>";
      c.append(b("Open →", fn, "btn small"));
      g.append(c);
    });
    p.append(g);
  }
  function years(p) {
    let row = document.createElement("div");
    row.className = "years";
    levels.forEach(([y, k]) => {
      let x = b("Year " + y, () => {
        S.year = y;
        save();
        render();
      });
      x.innerHTML = "Year " + y + "<small>" + k + "</small>";
      if (y === S.year) x.classList.add("on");
      row.append(x);
    });
    p.append(row);
  }
  let page = "home",
    A = null,
    timer = null;
  function go(x) {
    clearInterval(timer);
    page = x;
    render();
    scrollTo(0, 0);
  }
  function render() {
    header();
    document
      .querySelectorAll("[data-page]")
      .forEach((x) => x.classList.toggle("active", x.dataset.page === page));
    app.innerHTML = "";
    document.body.classList.toggle("in-lesson", page === "lesson");
    (
      ({
        home,
        learn,
        play,
        progress,
        settings,
        adventure,
        challenge,
        lesson,
        game,
        grammar,
        stories,
        conversation,
        rhythm,
        exam,
        flash,
        report,
        writing,
        listenlab,
        avatar,
        schoolList,
      })[page] || home
    )();
  }
  document
    .querySelectorAll("[data-page]")
    .forEach((x) => (x.onclick = () => go(x.dataset.page)));
  $("#settings").onclick = () => go("settings");
  // ================= HarryLingo v11 · Duolingo-style lessons =================
  const MAX_HEARTS = 5,
    HEART_MS = 30 * 60 * 1000,
    REFILL_COST = 30,
    FREEZE_COST = 50;
  const ukey = (u) => u.year + ":" + u.title;
  const unitWords = (u) =>
    u.words.map((w) => ({ es: w[0], en: w[1], year: u.year }));
  const NODES = [
    { name: "Lesson 1", icon: "★", level: 0 },
    { name: "Lesson 2", icon: "★", level: 1 },
    { name: "Practice", icon: "🎧", level: 2 },
    { name: "Unit test", icon: "🏆", level: 3 },
  ];
  const heartsOn = () => S.settings.hearts !== false;
  const levelName = (y) => levels.find((x) => x[0] === y)[1];
  const parseDay = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const dayGap = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);

  // ---------- hearts ----------
  function hearts() {
    if (S.hearts >= MAX_HEARTS) {
      S.hearts = MAX_HEARTS;
      S.heartAt = 0;
      return S.hearts;
    }
    const now = Date.now();
    if (!S.heartAt) S.heartAt = now;
    const gained = Math.floor((now - S.heartAt) / HEART_MS);
    if (gained > 0) {
      S.hearts = Math.min(MAX_HEARTS, S.hearts + gained);
      S.heartAt = S.hearts >= MAX_HEARTS ? 0 : S.heartAt + gained * HEART_MS;
    }
    return S.hearts;
  }
  function loseHeart() {
    hearts();
    if (S.hearts >= MAX_HEARTS) S.heartAt = Date.now();
    S.hearts = Math.max(0, S.hearts - 1);
    save();
  }
  function gainHeart(n = 1) {
    hearts();
    S.hearts = Math.min(MAX_HEARTS, S.hearts + n);
    if (S.hearts >= MAX_HEARTS) S.heartAt = 0;
    save();
  }
  function nextHeartText() {
    if (hearts() >= MAX_HEARTS || !S.heartAt) return "Full";
    const ms = Math.max(0, HEART_MS - (Date.now() - S.heartAt));
    return "+1 in " + Math.ceil(ms / 60000) + " min";
  }

  // ---------- streak & daily goal ----------
  function checkStreak() {
    if (!S.last || !S.streak) return;
    const gap = dayGap(S.last, date());
    if (gap <= 1) return;
    const missed = gap - 1;
    if (S.freezes >= missed) {
      S.freezes -= missed;
      const y = new Date();
      y.setDate(y.getDate() - 1);
      S.last = y.toLocaleDateString("en-CA");
      setTimeout(
        () =>
          toast(
            "🧊 Streak freeze used – your " + S.streak + "-day streak is safe",
          ),
        600,
      );
    } else {
      setTimeout(
        () =>
          toast(
            "Your " + S.streak + "-day streak ended. Start a new one today!",
          ),
        600,
      );
      S.streak = 0;
    }
    save();
  }
  function dayXp() {
    if (S.day.date !== date()) S.day = { date: date(), xp: 0 };
    return S.day.xp;
  }
  function ring(size = 92) {
    const goal = S.settings.daily,
      xp = dayXp(),
      r = size / 2 - 8,
      c = 2 * Math.PI * r,
      f = Math.min(1, xp / goal);
    return (
      '<svg class="ring" viewBox="0 0 ' +
      size +
      " " +
      size +
      '" width="' +
      size +
      '" height="' +
      size +
      '" aria-label="Daily goal ' +
      xp +
      " of " +
      goal +
      ' XP"><circle cx="' +
      size / 2 +
      '" cy="' +
      size / 2 +
      '" r="' +
      r +
      '" class="ring-bg"/><circle cx="' +
      size / 2 +
      '" cy="' +
      size / 2 +
      '" r="' +
      r +
      '" class="ring-fg" stroke-dasharray="' +
      c +
      '" stroke-dashoffset="' +
      c * (1 - f) +
      '" transform="rotate(-90 ' +
      size / 2 +
      " " +
      size / 2 +
      ')"/><text x="50%" y="47%" class="ring-n">' +
      Math.min(xp, 999) +
      '</text><text x="50%" y="66%" class="ring-l">/ ' +
      goal +
      " XP</text></svg>"
    );
  }

  // ---------- sound effects (synthesised, works offline) ----------
  const SFX = (() => {
    let ctx;
    function tone(freq, at, dur, type = "sine", vol = 0.12) {
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator(),
          g = ctx.createGain(),
          t = ctx.currentTime + at;
        o.type = type;
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.05);
      } catch {}
    }
    const on = () => S.settings.sfx !== false;
    return {
      good() {
        if (!on()) return;
        tone(660, 0, 0.12);
        tone(990, 0.09, 0.2);
      },
      bad() {
        if (!on()) return;
        tone(220, 0, 0.18, "square", 0.05);
        tone(165, 0.12, 0.25, "square", 0.05);
      },
      tap() {
        if (on()) tone(520, 0, 0.05, "triangle", 0.05);
      },
      done() {
        if (!on()) return;
        [523, 659, 784, 1047].forEach((f, i) =>
          tone(f, i * 0.11, 0.3, "triangle", 0.1),
        );
      },
    };
  })();

  // ---------- answer checking ----------
  function normEn(s) {
    return norm(
      String(s)
        .toLowerCase()
        .replace(/\bcan't\b/g, "cannot")
        .replace(/\bwon't\b/g, "will not")
        .replace(/n't\b/g, " not")
        .replace(/\bi'm\b/g, "i am")
        .replace(/\b(it|he|she|that|what|there)'s\b/g, "$1 is")
        .replace(/\b(you|we|they)'re\b/g, "$1 are")
        .replace(/[’]/g, "'"),
    );
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(
          d[i - 1][j] + 1,
          d[i][j - 1] + 1,
          d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
    return d[a.length][b.length];
  }
  const ART = /^(el|la|los|las|un|una|unos|unas) /;
  // Returns {ok, note}
  function checkTyped(input, target, lang) {
    const n = lang === "en" ? normEn : norm;
    const got = n(input);
    if (!got) return { ok: false };
    const parts = String(target).split(/\s*\/\s*|\s+or\s+/);
    const cands = new Set([n(target)]);
    parts.forEach((p) => {
      p = n(p);
      cands.add(p);
      if (lang === "en") cands.add(p.replace(/^(to|the|a|an) /, ""));
    });
    if (cands.has(got)) {
      const raw = input
        .trim()
        .toLowerCase()
        .replace(/[¿?¡!.]/g, "");
      const exact = String(target)
        .toLowerCase()
        .replace(/[¿?¡!.]/g, "");
      if (
        lang === "es" &&
        raw !== exact &&
        n(raw) === n(exact) &&
        /[áéíóúñü]/i.test(exact)
      )
        return { ok: true, note: "Watch the accents: " + target };
      return { ok: true };
    }
    if (
      lang === "es" &&
      ART.test(n(target)) &&
      got === n(target).replace(ART, "")
    )
      return { ok: true, note: "Don't forget the article: " + target };
    for (const c of cands)
      if (c.length >= 5 && lev(got, c) === 1)
        return {
          ok: true,
          note: "Nearly perfect – check the spelling: " + target,
        };
    return { ok: false };
  }

  // ---------- path ----------
  function yearPath(y) {
    const out = [];
    units
      .filter((u) => u.year === y)
      .forEach((u, ui) => NODES.forEach((n, i) => out.push({ u, ui, i, n })));
    return out;
  }
  const done = (u, i) => (S.lessons[ukey(u)] || 0) > i;
  function nextNode(y = S.year) {
    const path = yearPath(y);
    return path.find((p) => !done(p.u, p.i)) || null;
  }
  function nodeStatus(p, path) {
    if (done(p.u, p.i)) return "done";
    const first = path.find((q) => !done(q.u, q.i));
    return first === p ? "current" : "locked";
  }

  function learn() {
    const head = document.createElement("section");
    head.className = "panel path-head";
    head.innerHTML =
      '<div class="row"><div><h2>Year ' +
      S.year +
      " · " +
      levelName(S.year) +
      '</h2><p class="muted small">Tap the glowing circle to start your next lesson. Finish a unit test to earn a trophy.</p></div>' +
      ring(76) +
      "</div>";
    years(head);
    app.append(head);
    const path = yearPath(S.year);
    const offsets = [0, 46, 70, 46, 0, -46, -70, -46];
    let k = 0;
    units
      .filter((u) => u.year === S.year)
      .forEach((u, ui) => {
        const band = document.createElement("section");
        band.className = "unit-band c" + (ui % 5);
        const nDone = Math.min(4, S.lessons[ukey(u)] || 0);
        band.innerHTML =
          '<div><span class="small">Unit ' +
          (ui + 1) +
          " · " +
          nDone +
          "/4</span><h3>" +
          u.icon +
          " " +
          esc(u.title) +
          "</h3></div>";
        band.append(b("📖 Words", () => guide(u), "btn small light"));
        app.append(band);
        const col = document.createElement("div");
        col.className = "path";
        NODES.forEach((n, i) => {
          const p = path.find((q) => q.u === u && q.i === i),
            st = nodeStatus(p, path);
          const wrap = document.createElement("div");
          wrap.className = "node-wrap";
          wrap.style.transform =
            "translateX(" + offsets[k++ % offsets.length] + "px)";
          const btn = document.createElement("button");
          btn.className = "node " + st + (i === 3 ? " test" : "");
          btn.setAttribute(
            "aria-label",
            u.title +
              " " +
              n.name +
              (st === "done"
                ? ", completed"
                : st === "locked"
                  ? ", locked"
                  : ", start"),
          );
          btn.innerHTML =
            "<span>" +
            (st === "done" && i < 3
              ? "✓"
              : st === "locked"
                ? i === 3
                  ? "🏆"
                  : "🔒"
                : n.icon) +
            "</span>";
          btn.onclick = () => {
            if (st === "locked")
              return toast("🔒 Finish the lessons above first");
            startLesson(u, i);
          };
          if (st === "current") {
            const tip = document.createElement("div");
            tip.className = "tip";
            tip.textContent = "Start · " + n.name;
            wrap.append(tip);
          }
          const lab = document.createElement("div");
          lab.className = "node-label small muted";
          lab.textContent = n.name;
          wrap.append(btn, lab);
          col.append(wrap);
        });
        app.append(col);
      });
    const end = panel("More ways to learn");
    end.append(b("🧩 Grammar library", () => go("grammar"), "btn alt"));
    end.append(document.createTextNode(" "));
    end.append(b("📝 School vocabulary", () => go("schoolList"), "btn ghost"));
  }

  function guide(u) {
    const ov = document.createElement("div");
    ov.className = "overlay";
    ov.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true"><h2>' +
      u.icon +
      " " +
      esc(u.title) +
      '</h2><p class="muted small">Year ' +
      u.year +
      " words. Tap a word to hear it.</p><div class='glist'></div></div>";
    const list = ov.querySelector(".glist");
    unitWords(u).forEach((w) => {
      const r = b("", () => speak(w.es), "gword");
      r.innerHTML =
        "<b>" +
        esc(w.es) +
        "</b><span>" +
        esc(w.en) +
        "</span><i>" +
        (mastery(w) >= 4 ? "⭐" : mastery(w) ? "•" : "") +
        "</i>";
      list.append(r);
    });
    ov.querySelector(".sheet").append(b("Close", () => ov.remove(), "btn"));
    ov.onclick = (e) => e.target === ov && ov.remove();
    document.body.append(ov);
  }

  function modal(title, text, actions) {
    const ov = document.createElement("div");
    ov.className = "overlay";
    ov.innerHTML =
      '<div class="sheet small-sheet" role="dialog" aria-modal="true"><h2>' +
      title +
      "</h2><p>" +
      text +
      "</p></div>";
    const s = ov.querySelector(".sheet");
    actions.forEach(([label, fn, cls]) =>
      s.append(
        b(
          label,
          () => {
            ov.remove();
            fn && fn();
          },
          (cls || "btn") + " wide",
        ),
      ),
    );
    document.body.append(ov);
    s.querySelector("button")?.focus();
  }

  // ---------- home ----------
  function home() {
    hearts();
    const nx = nextNode();
    const h = document.createElement("section");
    h.className = "hero2";
    h.innerHTML =
      '<div class="hero-main"><p class="small">¡Hola, Harry! · Year ' +
      S.year +
      " · " +
      levelName(S.year) +
      "</p><h1>" +
      (nx
        ? nx.u.icon + " " + esc(nx.u.title)
        : "🎉 Year " + S.year + " complete!") +
      "</h1><p>" +
      (nx
        ? "Unit " + (nx.ui + 1) + " · " + nx.n.name
        : "Pick another year on the Learn tab, or keep practising.") +
      '</p></div><div class="hero-ring">' +
      ring(104) +
      '<div class="small">Daily goal</div></div>';
    const go1 = b(
      nx ? "Start lesson" : "Practise",
      () =>
        nx ? startLesson(nx.u, nx.i) : startPractice("Practice", pool(), 10),
      "btn big green",
    );
    h.querySelector(".hero-main").append(go1);
    app.append(h);
    const st = document.createElement("div");
    st.className = "grid three statrow";
    st.innerHTML =
      '<div class="metric">🔥<b>' +
      S.streak +
      "</b>day streak" +
      (S.freezes ? " · 🧊" + S.freezes : "") +
      '</div><div class="metric">❤️<b>' +
      (heartsOn() ? S.hearts : "∞") +
      "</b>" +
      (heartsOn() ? nextHeartText() : "hearts off") +
      '</div><div class="metric">🧠<b>' +
      due().length +
      "</b>words to review</div>";
    app.append(st);
    const p = panel("Practise");
    const mist = Object.keys(S.mistakes).length;
    tiles(p, [
      [
        "🎯",
        "Daily mission",
        S.missionDate === date() && S.missionStage >= 3
          ? "Done for today ✅"
          : "Review, a lesson and a speed round. +20 💎",
        startDaily,
      ],
      [
        "🧠",
        "Memory review",
        due().length + " words are due.",
        () =>
          startPractice("Memory review", due().length ? due() : pool(), 10, {
            back: "home",
          }),
      ],
      [
        "🩹",
        "Fix my mistakes",
        mist
          ? mist + " words you've got wrong before."
          : "No mistakes yet – nice!",
        practiseMistakes,
      ],
      [
        "🗺️",
        "Adventure",
        "Explore destinations and earn passport stamps.",
        () => go("adventure"),
      ],
    ]);
    const more = panel("Play");
    more.append(
      b("🎮 Games, stories & exam centre", () => go("play"), "btn alt"),
    );
    voiceCard();
  }
  function practiseMistakes() {
    const ws = pool().filter((w) => S.mistakes[w.es]);
    if (!ws.length) return toast("No mistakes to fix yet");
    startPractice(
      "Fix my mistakes",
      ws.sort((a, b) => S.mistakes[b.es] - S.mistakes[a.es]).slice(0, 12),
      10,
      {
        back: "home",
        fixing: true,
      },
    );
  }

  // ---------- building a lesson ----------
  const TYPES = [
    ["mcq_es", "mcq_en", "listen_pick", "tiles_en"],
    ["mcq_es", "mcq_en", "listen_pick", "tiles_en", "type_es"],
    ["tiles_en", "type_es", "listen_type", "mcq_en", "tiles_es", "type_en"],
    ["type_es", "listen_type", "tiles_es", "type_en", "tiles_en"],
  ];
  function pickType(w, level, simple) {
    const audio = S.settings.sound !== false;
    let opts = simple ? ["mcq_es", "mcq_en"] : TYPES[level].slice();
    opts = opts.filter((t) => {
      if (!audio && t.startsWith("listen")) return false;
      if (t === "tiles_en" && w.en.split(" ").length < 2) return false;
      if (t === "tiles_es" && w.es.split(" ").length < 2) return false;
      if (t === "listen_type" && w.es.length > 22) return false;
      return true;
    });
    if (!opts.length) opts = ["mcq_es"];
    return opts[Math.floor(Math.random() * opts.length)];
  }
  function build(focus, extra, level, count, opts = {}) {
    const ex = [],
      seen = new Set(),
      teach = !opts.practice && level <= 1;
    let q = [];
    while (q.length < count) q = q.concat(shuffle(focus));
    q = q.slice(0, count);
    // put a few review words from earlier units into harder lessons
    if (extra.length && level >= 1) {
      const r = shuffle(extra).slice(0, level >= 3 ? 3 : 2);
      r.forEach((w, i) => (q[q.length - 1 - i * 2] = w));
    }
    q.forEach((w, i) => {
      if (teach && !seen.has(w.es) && !S.review[w.es] && focus.includes(w))
        ex.push({ type: "intro", w });
      seen.add(w.es);
      ex.push({
        type: i === 0 && ex.length ? "mcq_es" : pickType(w, level, w.simple),
        w,
      });
    });
    const distinct = [
      ...new Map(focus.concat(extra).map((w) => [w.es, w])).values(),
    ];
    if (!opts.noMatch && distinct.length >= 4 && !focus.some((w) => w.simple)) {
      const at = Math.min(ex.length, Math.max(3, Math.floor(ex.length * 0.6)));
      ex.splice(at, 0, { type: "match", pairs: shuffle(distinct).slice(0, 5) });
    }
    return ex;
  }

  function startLesson(u, i, extraOpts = {}) {
    hearts();
    if (heartsOn() && S.hearts <= 0) return outOfHearts();
    const ws = unitWords(u),
      half = Math.ceil(ws.length / 2),
      level = NODES[i].level;
    const earlier = units
      .filter(
        (x) =>
          x.year < u.year ||
          (x.year === u.year && units.indexOf(x) < units.indexOf(u)),
      )
      .flatMap(unitWords);
    let focus, extra, count;
    if (i === 0) [focus, extra, count] = [ws.slice(0, half), [], 9];
    else if (i === 1)
      [focus, extra, count] = [ws.slice(half), ws.slice(0, half), 10];
    else if (i === 2)
      [focus, extra, count] = [ws, shuffle(earlier).slice(0, 4), 11];
    else [focus, extra, count] = [ws, shuffle(earlier).slice(0, 6), 14];
    A = {
      kind: "lesson",
      title: u.title + " · " + NODES[i].name,
      unit: u,
      node: i,
      level,
      ex: build(focus, extra, level, count),
      all: ws.concat(earlier.slice(-40)),
      ...lessonState(),
      ...extraOpts,
    };
    go("lesson");
  }
  // Practice sessions use the same engine but never cost hearts.
  function startPractice(title, items, n = 10, opts = {}) {
    items = items.filter((w) => w && w.es && w.en);
    if (!items.length) return toast("No words available yet");
    const focus = shuffle(items).slice(
      0,
      Math.max(4, Math.min(items.length, Math.ceil(n * 0.7))),
    );
    const level = opts.level ?? (focus.every((w) => mastery(w) >= 3) ? 3 : 2);
    A = {
      kind: "lesson",
      practice: true,
      title,
      level,
      ex: build(focus, [], level, Math.min(n, Math.max(focus.length, 6)), {
        practice: true,
        noMatch: opts.noMatch,
      }),
      all: items.length >= 4 ? items : items.concat(pool()),
      back: "home",
      ...lessonState(),
      ...opts,
    };
    go("lesson");
  }
  // Older screens (grammar, exam, flashcards…) call startQuiz – route them into the new engine.
  function startQuiz(title, items, n = 8) {
    startPractice(title, items, n, { back: page === "lesson" ? "home" : page });
  }
  function lessonState() {
    return {
      i: 0,
      right: 0,
      wrong: 0,
      combo: 0,
      best: 0,
      started: Date.now(),
      requeued: new Set(),
      answered: false,
    };
  }

  function outOfHearts(fromLesson) {
    modal(
      "💔 Out of hearts",
      "Hearts refill one every 30 minutes (" +
        nextHeartText() +
        "). Practise your mistakes to earn one back now – practice never costs hearts.",
      [
        [
          "Practise to earn a heart",
          () => {
            const ws = pool().filter((w) => S.mistakes[w.es]);
            startPractice(
              "Earn a heart",
              ws.length >= 4 ? ws : due().length >= 4 ? due() : pool(),
              8,
              { earnHeart: true, back: "learn" },
            );
          },
          "btn green",
        ],
        [
          "Refill for " + REFILL_COST + " 💎 (you have " + S.gems + ")",
          () => {
            if (S.gems < REFILL_COST) return toast("Not enough gems yet");
            S.gems -= REFILL_COST;
            gainHeart(MAX_HEARTS);
            toast("❤️ Hearts refilled");
            render();
          },
          "btn alt",
        ],
        [
          fromLesson ? "End lesson" : "Not now",
          () => go(fromLesson ? "learn" : page === "lesson" ? "learn" : page),
          "btn ghost",
        ],
      ],
    );
  }

  // ---------- running a lesson ----------
  function lesson() {
    const a = A;
    if (!a || a.kind !== "lesson") return go("home");
    if (a.i >= a.ex.length) return lessonDone();
    const e = a.ex[a.i];
    const box = document.createElement("div");
    box.className = "lesson";
    const pct = Math.round((a.i / a.ex.length) * 100);
    box.innerHTML =
      '<div class="ltop"><button class="lx" aria-label="Quit lesson">✕</button><div class="lbar" role="progressbar" aria-valuenow="' +
      pct +
      '" aria-valuemin="0" aria-valuemax="100"><span style="width:' +
      pct +
      '%"></span></div><div class="lhearts">' +
      (a.practice || !heartsOn() ? "∞" : "❤️ " + S.hearts) +
      "</div></div>" +
      (a.combo >= 3
        ? '<div class="combo">🔥 ' + a.combo + " in a row!</div>"
        : "") +
      '<div class="lbody"></div><div class="lfoot"><div class="lmsg" aria-live="polite"></div><div class="lbtns"></div></div>';
    app.append(box);
    box.querySelector(".lx").onclick = () =>
      modal("Quit this lesson?", "You'll lose your progress in this lesson.", [
        ["Keep learning", null, "btn green"],
        ["Quit", () => go(a.back || "learn"), "btn ghost"],
      ]);
    const body = box.querySelector(".lbody"),
      foot = box.querySelector(".lfoot"),
      msg = box.querySelector(".lmsg"),
      btns = box.querySelector(".lbtns");
    a.answered = false;
    let getAnswer = () => null;
    const check = b("Check", () => submit(), "btn big green");
    const skip = b(
      e.type.startsWith("listen") ? "Can't listen now" : "Skip",
      () => submit(true),
      "btn ghost",
    );
    btns.append(skip, check);
    check.disabled = true;
    const ready = (on = true) => (check.disabled = !on);
    a.submit = () => !check.disabled && check.click();

    function submit(skipped) {
      if (a.answered) return;
      if (e.type === "intro") return next();
      if (skipped && e.type.startsWith("listen")) {
        S.settings.sound = S.settings.sound; // no change, just move on
        a.ex[a.i] = { type: "mcq_es", w: e.w };
        return render();
      }
      const ans = skipped ? "" : getAnswer();
      if (!skipped && (ans === null || ans === "")) return;
      const res = e.grade(ans);
      a.answered = true;
      body.querySelectorAll("button,input").forEach((x) => {
        if (!x.classList.contains("keep")) x.disabled = true;
      });
      foot.classList.add(res.ok ? "good" : "bad");
      if (e.w && !e.w.noReview) mark(e.w, res.ok, e.skill || "recognition");
      if (res.ok) {
        a.right++;
        a.combo++;
        a.best = Math.max(a.best, a.combo);
        SFX.good();
        msg.innerHTML =
          "<b>" +
          ["¡Muy bien!", "¡Excelente!", "¡Perfecto!", "¡Genial!", "Nice!"][
            Math.floor(Math.random() * 5)
          ] +
          "</b>" +
          (res.note
            ? "<div>" + esc(res.note) + "</div>"
            : e.meaning
              ? "<div>" + esc(e.meaning) + "</div>"
              : "");
        if (a.fixing && e.w && S.mistakes[e.w.es]) {
          S.mistakes[e.w.es]--;
          if (S.mistakes[e.w.es] <= 0) delete S.mistakes[e.w.es];
        }
      } else {
        a.wrong++;
        a.combo = 0;
        SFX.bad();
        msg.innerHTML =
          "<b>Correct answer:</b><div>" +
          esc(e.correct) +
          "</div>" +
          (e.meaning ? '<div class="small">' + esc(e.meaning) + "</div>" : "");
        if (!a.practice && heartsOn()) loseHeart();
        const id = a.i;
        if (!a.requeued.has(id) && e.type !== "match") {
          a.requeued.add(id);
          a.ex.push({
            type:
              e.type === "match"
                ? "match"
                : pickType(e.w, Math.min(a.level, 1), e.w?.simple),
            w: e.w,
            pairs: e.pairs,
          });
          a.requeued.add(a.ex.length - 1);
        }
        box.querySelector(".lhearts").textContent =
          a.practice || !heartsOn() ? "∞" : "❤️ " + S.hearts;
      }
      if (e.w && res.ok !== undefined) speakAfter(e);
      skip.remove();
      check.textContent = "Continue";
      check.className = "btn big " + (res.ok ? "green" : "red");
      check.disabled = false;
      check.onclick = () => {
        if (!a.practice && heartsOn() && S.hearts <= 0) {
          a.i = a.ex.length + 1;
          return outOfHearts(true);
        }
        next();
      };
      check.focus();
    }
    function next() {
      a.i++;
      render();
    }
    const R = RENDER[e.type];
    getAnswer = R(e, body, ready, a) || getAnswer;
    if (e.type === "intro") {
      skip.remove();
      check.textContent = "Continue";
      ready();
    }
    if (e.type === "match") skip.remove();
    if (e.auto) setTimeout(() => speak(e.auto, false), 250);
    const inp = body.querySelector("input");
    if (inp) setTimeout(() => inp.focus(), 50);
  }
  function speakAfter(e) {
    if (
      [
        "mcq_es",
        "listen_pick",
        "listen_type",
        "type_en",
        "tiles_en",
        "intro",
      ].includes(e.type)
    )
      return;
    if (e.w) speak(e.w.es);
  }

  // distractor helper
  function others(e, a, field, n = 3) {
    const ans = e.w[field];
    const src = a.all.concat(pool());
    const list = [
      ...new Set(
        src.map((x) => x[field]).filter((x) => x && norm(x) !== norm(ans)),
      ),
    ];
    // prefer items of similar length so the answer doesn't stand out
    const sorted = shuffle(list).sort(
      (x, y) =>
        Math.abs(x.length - ans.length) - Math.abs(y.length - ans.length),
    );
    return shuffle(sorted.slice(0, 8)).slice(0, n);
  }
  function speakerBtn(text, slow) {
    const x = b(
      slow ? "🐢" : "🔊",
      () => speak(text, slow),
      "spk keep" + (slow ? " slow" : ""),
    );
    x.setAttribute("aria-label", slow ? "Play slowly" : "Play");
    return x;
  }
  function choices(body, list, ready, onPick) {
    const o = document.createElement("div");
    o.className = "choices";
    let picked = null;
    list.forEach((t, i) => {
      const c = b(
        "",
        () => {
          o.querySelectorAll(".choice").forEach((z) =>
            z.classList.remove("sel"),
          );
          c.classList.add("sel");
          picked = t;
          SFX.tap();
          onPick && onPick(t);
          ready();
        },
        "choice",
      );
      c.innerHTML = '<span class="kbd">' + (i + 1) + "</span>" + esc(t);
      c.dataset.key = i + 1;
      o.append(c);
    });
    body.append(o);
    return () => picked;
  }
  function textInput(body, ready, lang) {
    const inp = document.createElement("input");
    inp.className = "field big-field";
    inp.autocomplete = "off";
    inp.autocapitalize = "off";
    inp.spellcheck = false;
    inp.lang = lang;
    inp.placeholder = lang === "es" ? "Escribe en español" : "Type in English";
    inp.oninput = () => ready(!!inp.value.trim());
    body.append(inp);
    if (lang === "es") {
      const k = document.createElement("div");
      k.className = "accents";
      "áéíóúñü¿¡".split("").forEach((ch) =>
        k.append(
          b(
            ch,
            () => {
              const s = inp.selectionStart ?? inp.value.length;
              inp.value =
                inp.value.slice(0, s) +
                ch +
                inp.value.slice(inp.selectionEnd ?? s);
              inp.focus();
              inp.setSelectionRange(s + 1, s + 1);
              ready(true);
            },
            "acckey",
          ),
        ),
      );
      body.append(k);
    }
    return () => inp.value;
  }
  function title(body, t, sub) {
    body.insertAdjacentHTML(
      "beforeend",
      '<h2 class="ltitle">' +
        t +
        "</h2>" +
        (sub ? '<p class="muted">' + sub + "</p>" : ""),
    );
  }
  function bubble(body, text, audio) {
    const d = document.createElement("div");
    d.className = "bubble";
    if (audio) d.append(speakerBtn(text));
    const s = document.createElement("span");
    s.textContent = text;
    d.append(s);
    body.append(d);
  }

  const RENDER = {
    intro(e, body) {
      title(body, "New word");
      const c = document.createElement("div");
      c.className = "intro-card";
      c.append(speakerBtn(e.w.es));
      c.insertAdjacentHTML(
        "beforeend",
        '<div class="intro-es">' +
          esc(e.w.es) +
          '</div><div class="intro-en">' +
          esc(e.w.en) +
          "</div>",
      );
      body.append(c);
      e.auto = e.w.es;
    },
    mcq_es(e, body, ready, a) {
      title(body, "What does this mean?");
      bubble(body, e.w.es, true);
      e.auto = e.w.es;
      e.correct = e.w.en;
      e.grade = (x) => ({ ok: norm(x) === norm(e.w.en) });
      return choices(body, shuffle([e.w.en, ...others(e, a, "en")]), ready);
    },
    mcq_en(e, body, ready, a) {
      title(body, "How do you say “" + esc(e.w.en) + "”?");
      e.correct = e.w.es;
      e.grade = (x) => ({ ok: norm(x) === norm(e.w.es) });
      return choices(
        body,
        shuffle([e.w.es, ...others(e, a, "es")]),
        ready,
        (t) => speak(t),
      );
    },
    listen_pick(e, body, ready, a) {
      title(body, "What do you hear?");
      const s = document.createElement("div");
      s.className = "listen";
      s.append(speakerBtn(e.w.es), speakerBtn(e.w.es, true));
      body.append(s);
      e.auto = e.w.es;
      e.correct = e.w.es;
      e.meaning = e.w.es + " = " + e.w.en;
      e.skill = "listening";
      e.grade = (x) => ({ ok: norm(x) === norm(e.w.es) });
      return choices(body, shuffle([e.w.es, ...others(e, a, "es")]), ready);
    },
    listen_type(e, body, ready) {
      title(body, "Type what you hear");
      const s = document.createElement("div");
      s.className = "listen";
      s.append(speakerBtn(e.w.es), speakerBtn(e.w.es, true));
      body.append(s);
      e.auto = e.w.es;
      e.correct = e.w.es;
      e.meaning = e.w.es + " = " + e.w.en;
      e.skill = "listening";
      e.grade = (x) => checkTyped(x, e.w.es, "es");
      return textInput(body, ready, "es");
    },
    type_es(e, body, ready) {
      title(body, "Write this in Spanish");
      bubble(body, e.w.en);
      e.correct = e.w.es;
      e.skill = "recall";
      e.grade = (x) => checkTyped(x, e.w.es, "es");
      return textInput(body, ready, "es");
    },
    type_en(e, body, ready) {
      title(body, "Write this in English");
      bubble(body, e.w.es, true);
      e.auto = e.w.es;
      e.correct = e.w.en;
      e.skill = "recall";
      e.grade = (x) => checkTyped(x, e.w.en, "en");
      return textInput(body, ready, "en");
    },
    tiles_en(e, body, ready, a) {
      return tilesEx(e, body, ready, a, "es", "en");
    },
    tiles_es(e, body, ready, a) {
      return tilesEx(e, body, ready, a, "en", "es");
    },
    match(e, body, ready) {
      title(body, "Tap the matching pairs");
      const g = document.createElement("div");
      g.className = "match";
      const left = document.createElement("div"),
        right = document.createElement("div");
      g.append(left, right);
      body.append(g);
      let sel = null,
        found = 0,
        slips = 0;
      const mk = (w, side, col) => {
        const x = b(
          side === "es" ? w.es : w.en,
          () => {
            if (x.classList.contains("gone")) return;
            if (side === "es") speak(w.es);
            if (!sel || sel.side === side) {
              if (sel) sel.el.classList.remove("sel");
              sel = { el: x, side, w };
              x.classList.add("sel");
              return;
            }
            if (sel.w.es === w.es) {
              [sel.el, x].forEach((z) => {
                z.classList.remove("sel");
                z.classList.add("gone");
                z.disabled = true;
              });
              SFX.tap();
              mark(w, true);
              found++;
              if (found === e.pairs.length) {
                e.grade = () => ({
                  ok: slips === 0,
                  note: slips ? null : null,
                });
                e.correct =
                  slips +
                  " mix-up" +
                  (slips === 1 ? "" : "s") +
                  " – you found them all in the end";
                ready();
                A.submit();
              }
            } else {
              slips++;
              SFX.bad();
              mark(sel.w, false);
              const pair = [sel.el, x];
              pair.forEach((z) => z.classList.add("wrongflash"));
              setTimeout(
                () =>
                  pair.forEach((z) => z.classList.remove("wrongflash", "sel")),
                450,
              );
            }
            sel = null;
          },
          "mt",
        );
        col.append(x);
      };
      shuffle(e.pairs).forEach((w) => mk(w, "es", left));
      shuffle(e.pairs).forEach((w) => mk(w, "en", right));
      e.grade = () => ({ ok: true });
      return () => "done";
    },
  };
  function tilesEx(e, body, ready, a, from, to) {
    title(
      body,
      to === "en" ? "Translate this sentence" : "Write this in Spanish",
    );
    bubble(body, e.w[from], from === "es");
    if (from === "es") e.auto = e.w.es;
    const target = e.w[to]
      .replace(/[¿?¡!.,]/g, "")
      .split(/\s+/)
      .filter(Boolean);
    const extras = shuffle(
      [
        ...new Set(
          others(e, a, to, 6)
            .join(" ")
            .replace(/[¿?¡!.,]/g, "")
            .split(/\s+/),
        ),
      ].filter(
        (t) =>
          t && !target.map((x) => x.toLowerCase()).includes(t.toLowerCase()),
      ),
    ).slice(0, Math.min(4, Math.max(2, target.length)));
    const bank = shuffle(target.concat(extras).map((t, i) => ({ t, i })));
    const line = document.createElement("div");
    line.className = "tline";
    const pile = document.createElement("div");
    pile.className = "tbank";
    body.append(line, pile);
    const chosen = [];
    const draw = () => {
      line.innerHTML = "";
      pile.innerHTML = "";
      chosen.forEach((c, k) =>
        line.append(
          b(
            c.t,
            () => {
              chosen.splice(k, 1);
              SFX.tap();
              draw();
            },
            "tile",
          ),
        ),
      );
      bank.forEach((c, k) => {
        const used = chosen.includes(c);
        const x = b(
          c.t,
          () => {
            if (used) return;
            chosen.push(c);
            SFX.tap();
            if (to === "es") speak(c.t);
            draw();
          },
          "tile" + (used ? " used" : ""),
        );
        x.dataset.key = k + 1;
        pile.append(x);
      });
      ready(chosen.length > 0);
    };
    draw();
    e.correct = e.w[to];
    if (to === "en") e.meaning = e.w.es + " = " + e.w.en;
    e.grade = (x) => {
      const ok =
        to === "en" ? normEn(x) === normEn(e.w.en) : norm(x) === norm(e.w.es);
      return ok
        ? { ok }
        : checkTyped(x, e.w[to], to).ok && to === "en"
          ? { ok: true }
          : { ok: false };
    };
    return () => chosen.map((c) => c.t).join(" ");
  }

  function lessonDone() {
    const a = A;
    const total = a.right + a.wrong,
      acc = total ? Math.round((a.right / total) * 100) : 100,
      secs = Math.round((Date.now() - a.started) / 1000),
      perfect = a.wrong === 0;
    if (!a.rewarded) {
      a.rewarded = true;
      let xp = a.practice
        ? 5 + Math.min(10, a.right)
        : 10 + (a.level >= 3 ? 10 : 0);
      if (perfect) xp += 5;
      a.xp = xp;
      const before = dayXp();
      reward(xp);
      if (before < S.settings.daily && dayXp() >= S.settings.daily) {
        S.gems += 5;
        a.goalHit = true;
      }
      S.sessions++;
      if (!a.practice) {
        const k = ukey(a.unit);
        S.lessons[k] = Math.max(S.lessons[k] || 0, a.node + 1);
        S.lessonsDone++;
        if (perfect) S.perfect++;
        if (a.node === 3) {
          S.completed[a.unit.title] = true;
          S.gems += 10;
          a.trophy = true;
        }
      }
      if (a.earnHeart) gainHeart(1);
      S.bestCombo = Math.max(S.bestCombo || 0, a.best);
      S.history.push({ d: date(), t: a.title, xp, acc });
      if (S.history.length > 200) S.history = S.history.slice(-200);
      save();
      SFX.done();
    }
    const p = document.createElement("section");
    p.className = "done";
    p.innerHTML =
      '<div class="done-art">' +
      (a.trophy ? "🏆" : perfect ? "🌟" : "🎉") +
      "</div><h1>" +
      (a.trophy
        ? "Unit complete!"
        : a.practice
          ? "Practice complete!"
          : "Lesson complete!") +
      "</h1>" +
      (a.trophy
        ? "<p>Trophy earned for <b>" + esc(a.unit.title) + "</b> · +10 💎</p>"
        : "") +
      '<div class="done-stats"><div class="ds xp"><small>Total XP</small><b>' +
      a.xp +
      '</b></div><div class="ds acc"><small>' +
      (perfect ? "Perfect" : "Accuracy") +
      "</small><b>" +
      acc +
      '%</b></div><div class="ds time"><small>Time</small><b>' +
      Math.floor(secs / 60) +
      ":" +
      String(secs % 60).padStart(2, "0") +
      "</b></div></div>" +
      (a.best >= 5 ? "<p>🔥 Best run: " + a.best + " in a row</p>" : "") +
      (a.goalHit
        ? '<p class="goal-hit">🎯 Daily goal reached! +5 💎</p>'
        : "") +
      (a.earnHeart ? "<p>❤️ You earned a heart</p>" : "") +
      '<div class="done-ring">' +
      ring(84) +
      "</div>";
    app.append(p);
    p.append(
      b(
        "Continue",
        () => {
          if (a.onDone) return a.onDone();
          go(a.back || "learn");
        },
        "btn big green",
      ),
    );
    p.querySelector("button").focus();
  }

  // keyboard: Enter checks/continues, number keys pick answers
  document.addEventListener("keydown", (ev) => {
    if (page !== "lesson" || document.querySelector(".overlay")) return;
    const inInput = ev.target.tagName === "INPUT";
    if (ev.key === "Enter") {
      const btn = document.querySelector(".lbtns .btn.big");
      if (btn && !btn.disabled) {
        ev.preventDefault();
        btn.click();
      }
      return;
    }
    if (inInput || A?.answered) return;
    if (/^[1-9]$/.test(ev.key)) {
      const t = document.querySelector(
        '.lbody [data-key="' + ev.key + '"]:not(:disabled)',
      );
      if (t) t.click();
    }
  });

  // ---------- daily mission ----------
  function startDaily() {
    if (S.missionDate !== date()) {
      S.missionDate = date();
      S.missionStage = 0;
      save();
    }
    A = { kind: "daily" };
    go("game");
  }
  function advanceDaily() {
    S.missionStage++;
    if (S.missionStage === 3) {
      S.gems += 20;
      toast("🎯 Daily mission complete! +20 💎");
    }
    save();
    startDaily();
  }
  function dailyGame() {
    const p = panel(
      "🎯 Daily mission",
      "Three short stages. Finish all three for 20 💎.",
    );
    const stages = [
      ["🧠", "Review", "Words your memory is ready to practise."],
      ["📘", "Next lesson", "Keep moving along your path."],
      ["⚡", "Speed round", "Hard mode: typing and listening."],
    ];
    const list = document.createElement("div");
    list.className = "stages";
    stages.forEach(([ic, t, d], i) => {
      const st =
        S.missionStage > i
          ? "done"
          : S.missionStage === i
            ? "current"
            : "locked";
      list.insertAdjacentHTML(
        "beforeend",
        '<div class="stage-row ' +
          st +
          '"><span class="stage-ic">' +
          (st === "done" ? "✅" : ic) +
          "</span><div><b>" +
          t +
          '</b><div class="small muted">' +
          d +
          "</div></div></div>",
      );
    });
    p.append(list);
    if (S.missionStage >= 3) {
      p.insertAdjacentHTML(
        "beforeend",
        "<p><b>All done for today.</b> Come back tomorrow for a new mission.</p>",
      );
      p.append(b("Home", () => go("home")));
      return;
    }
    p.append(
      b(
        "Start stage " + (S.missionStage + 1),
        () => {
          const s = S.missionStage;
          if (s === 0)
            startPractice(
              "Daily review",
              due().length >= 4 ? due() : pool(),
              8,
              { onDone: advanceDaily },
            );
          else if (s === 1) {
            const nx = nextNode();
            if (nx) startLesson(nx.u, nx.i, { onDone: advanceDaily });
            else
              startPractice(
                "Daily lesson",
                pool().filter((w) => w.year === S.year),
                10,
                { onDone: advanceDaily },
              );
          } else
            startPractice("Speed round", pool(), 10, {
              level: 3,
              onDone: advanceDaily,
            });
        },
        "btn big green",
      ),
    );
  }
  // ================= end v11 lessons =================

  function play() {
    let p = panel(
      "🎮 Play zone",
      "Choose a game. Every answer feeds vocabulary retention.",
    );
    tiles(p, [
      [
        "🏎️",
        "Spanish Speed Racer",
        "Correct answers move your racer towards the finish.",
        () => startGame("racer"),
      ],
      [
        "👾",
        "Verb Invaders",
        "Defeat ten waves of verb-conjugation questions.",
        () => startGame("invaders"),
      ],
      [
        "🧱",
        "Sentence Factory",
        "Build a correct Spanish sentence from scrambled words.",
        () => startGame("factory"),
      ],
      [
        "🃏",
        "Memory Match",
        "Turn over cards to match Spanish with English.",
        () => startGame("memory"),
      ],
      [
        "🕵️",
        "Mystery Word",
        "Use Spanish clues to identify the answer.",
        () => startGame("mystery"),
      ],
      [
        "⚔️",
        "Boss battles",
        "Mixed challenge rounds and trophies.",
        () => startGame("boss"),
      ],
      [
        "🎵",
        "Rhythm Academy",
        "Listen, complete and perform verb patterns.",
        () => go("rhythm"),
      ],
      [
        "🎭",
        "Guided conversations",
        "Branching dialogues without an AI engine.",
        () => go("conversation"),
      ],
      [
        "📖",
        "Stories",
        "Make choices and discover different endings.",
        () => go("stories"),
      ],
      [
        "🎧",
        "Listening laboratory",
        "Hear and transcribe Spanish at different speeds.",
        () => go("listenlab"),
      ],
      [
        "🎓",
        "Exam centre",
        "Reading, translation, writing and speaking prompts.",
        () => go("exam"),
      ],
      [
        "🃏",
        "Collections",
        "Bronze-to-Diamond vocabulary mastery.",
        () => go("flash"),
      ],
      [
        "🧍",
        "Customise character",
        "Unlock outfits with earned gems.",
        () => go("avatar"),
      ],
      [
        "🧩",
        "Grammar discovery",
        "Patterns and conjugations across Years 7–12.",
        () => go("grammar"),
      ],
    ]);
  }
  function progress() {
    let p = panel(
      "🏆 Progress & achievements",
      "Rewarding demonstrated learning.",
    );
    let data = [
      ["⭐", S.xp, "XP"],
      ["🔥", S.streak, "day streak"],
      ["📘", Object.keys(S.completed).length, "units"],
      [
        "🧠",
        Object.values(S.review).filter((v) => v.box >= 4).length,
        "mastered words",
      ],
      ["🛂", Object.keys(S.passport).length, "stamps"],
      ["⚔️", Object.keys(S.bosses).length, "bosses"],
    ];
    let g = document.createElement("div");
    g.className = "grid three";
    data.forEach(([e, v, l]) => {
      let d = document.createElement("div");
      d.className = "feature metric";
      d.innerHTML = e + "<b>" + v + "</b>" + l;
      g.append(d);
    });
    p.append(g);
    p.append(b("Parent dashboard", () => go("report"), "btn alt"));
    let q = panel("Passport & trophies");
    places.forEach((x) => {
      let d = document.createElement("div");
      d.className = "unit";
      d.textContent = (S.passport[x[0]] ? "🏅 " : "🔒 ") + x[0] + " · " + x[2];
      q.append(d);
    });
    q.append(b("Vocabulary collection", () => go("flash")));
  }
  function settings() {
    let p = panel("⚙️ Settings", "Keep options away from the main screen.");
    function line(label, el) {
      let d = document.createElement("div");
      d.className = "row unit";
      let l = document.createElement("label");
      l.textContent = label;
      d.append(l, el);
      p.append(d);
    }
    let dark = document.createElement("input");
    dark.type = "checkbox";
    dark.checked = S.settings.dark;
    dark.onchange = () => {
      S.settings.dark = dark.checked;
      header();
    };
    line("Dark mode", dark);

    audioSettings(p, line);
    let sfx = document.createElement("input");
    sfx.type = "checkbox";
    sfx.checked = S.settings.sfx !== false;
    sfx.onchange = () => {
      S.settings.sfx = sfx.checked;
      save();
    };
    line("Sound effects (correct / wrong)", sfx);
    let hz = document.createElement("input");
    hz.type = "checkbox";
    hz.checked = S.settings.hearts !== false;
    hz.onchange = () => {
      S.settings.hearts = hz.checked;
      save();
      header();
    };
    line("Hearts (lose one per mistake in lessons)", hz);
    let year = document.createElement("select");
    levels.forEach(([y, k]) =>
      year.add(new Option("Year " + y + " · " + k, y)),
    );
    year.value = S.year;
    year.onchange = () => {
      S.year = +year.value;
      save();
      render();
    };
    line("School year", year);
    let goal = document.createElement("select");
    [20, 50, 80].forEach((n) => goal.add(new Option(n + " XP", n)));
    goal.value = S.settings.daily;
    goal.onchange = () => {
      S.settings.daily = +goal.value;
      save();
    };
    line("Daily goal", goal);
    let board = document.createElement("select");
    ["General", "AQA", "Pearson Edexcel", "Eduqas"].forEach((x) =>
      board.add(new Option(x, x)),
    );
    board.value = S.settings.exam;
    board.onchange = () => {
      S.settings.exam = board.value;
      save();
    };
    line("Exam-board preference (practice not officially mapped)", board);
    p.append(b("Add school vocabulary", () => go("schoolList"), "btn alt"));
    p.insertAdjacentHTML(
      "beforeend",
      '<p class="muted small">To install on iPhone: open this page in Safari, tap Share → Add to Home Screen. On Android/Chrome: menu → Install app. It then works offline.</p>',
    );
    p.append(document.createTextNode(" "));
    p.append(b("Parent dashboard", () => go("report"), "btn ghost"));
    let backup = panel(
      "Progress backup",
      "Data is saved in this browser. Export before switching devices.",
    );
    backup.append(
      b(
        "Export JSON",
        () => {
          let a = document.createElement("a"),
            url = URL.createObjectURL(
              new Blob([JSON.stringify(S, null, 2)], {
                type: "application/json",
              }),
            );
          a.href = url;
          a.download = "HarryLingo_v9_progress.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        },
        "btn alt",
      ),
    );
    let file = document.createElement("input");
    file.type = "file";
    file.accept = ".json";
    file.onchange = async () => {
      try {
        let v = JSON.parse(await file.files[0].text());
        if (typeof v.xp !== "number" || !v.completed || !v.review)
          throw Error();
        if (confirm("Replace progress with this backup?")) {
          S = {
            ...defaults(),
            ...v,
            settings: { ...defaults().settings, ...v.settings },
          };
          save();
          go("home");
        }
      } catch {
        toast("Invalid backup");
      }
    };
    backup.append(file);
    backup.append(
      b(
        "Reset progress",
        () => {
          if (confirm("Delete all progress on this device?")) {
            localStorage.removeItem(KEY);
            S = defaults();
            go("home");
          }
        },
        "btn ghost",
      ),
    );
  }
  function schoolList() {
    let p = panel(
      "📝 School vocabulary",
      "One pair per line: Spanish = English.",
    );
    let t = document.createElement("textarea");
    t.className = "field";
    t.value = S.custom.map((x) => x.join(" = ")).join("\n");
    t.placeholder = "la camiseta = t-shirt\nel jersey = jumper";
    p.append(t);
    p.append(
      b("Save list", () => {
        S.custom = t.value
          .split(/\r?\n/)
          .map((x) => x.split(/\s*=\s*|\s+-\s+/))
          .filter((x) => x.length === 2 && x[0] && x[1])
          .map((x) => x.map((y) => y.trim()));
        save();
        toast(S.custom.length + " words saved");
      }),
    );
    p.append(document.createTextNode(" "));
    p.append(
      b(
        "Practise",
        () =>
          startQuiz(
            "School vocabulary",
            S.custom.map((x) => ({ es: x[0], en: x[1] })),
            8,
          ),
        "btn alt",
      ),
    );
  }
  function choose(w, all, reverse = false) {
    let answer = reverse ? w.es : w.en;
    return shuffle([
      answer,
      ...shuffle([
        ...new Set(
          all.map((x) => (reverse ? x.es : x.en)).filter((x) => x !== answer),
        ),
      ]).slice(0, 3),
    ]);
  }
  function adventure() {
    let p = panel(
      "🗺️ Spanish Adventure World",
      "Choose a destination, complete its missions and collect passport stamps.",
    );
    let g = document.createElement("div");
    g.className = "map";
    places.forEach((x, i) => {
      let d = document.createElement("div");
      d.className = "place";
      d.innerHTML =
        '<div class="emoji">' +
        x[1] +
        "</div><h3>" +
        x[0] +
        '</h3><p class="muted small">' +
        x[2] +
        "</p><p>" +
        (S.passport[x[0]] ? "🏅 Stamped" : "Not yet completed") +
        "</p>";
      d.append(
        b(
          "Explore",
          () => {
            A = { kind: "adventure", place: x[0], idx: i, step: 0, score: 0 };
            go("challenge");
          },
          "btn small",
        ),
      );
      g.append(d);
    });
    p.append(g);
  }
  function challenge() {
    let a = A,
      p = panel("🗺️ " + a.place, "Mission: " + places[a.idx][2]);
    if (a.step >= 5) {
      p.innerHTML =
        "<h2>🏁 Destination complete!</h2><p>" + a.score + " / 5 correct.</p>";
      if (!a.rewarded) {
        if (a.score >= 3) {
          S.passport[a.place] = true;
          reward(35);
        } else reward(a.score * 5);
        a.rewarded = true;
        save();
      }
      p.append(b("Return to map", () => go("adventure")));
      return;
    }
    let u = units[Math.min(units.length - 1, a.idx * 4)],
      w = u.words[a.step % u.words.length],
      word = { es: w[0], en: w[1] };
    p.innerHTML +=
      '<div class="stage"><h3>Mission ' +
      (a.step + 1) +
      " / 5</h3><h2>" +
      esc(word.es) +
      "</h2></div>";
    p.append(b("🔊 Listen", () => speak(word.es), "btn alt small"));
    let o = document.createElement("div");
    o.className = "options";
    p.append(o);
    choose(
      word,
      u.words.map((x) => ({ es: x[0], en: x[1] })),
    ).forEach((x) =>
      o.append(
        b(
          x,
          () => {
            let ok = norm(x) === norm(word.en);
            mark(word, ok);
            if (ok) a.score++;
            o.querySelectorAll("button").forEach((v) => (v.disabled = true));
            p.append(
              Object.assign(document.createElement("div"), {
                className: "feedback",
                textContent: ok ? "✅ Correct" : "💡 " + word.en,
              }),
            );
            p.append(
              b(
                "Next →",
                () => {
                  a.step++;
                  render();
                },
                "btn green",
              ),
            );
          },
          "opt",
        ),
      ),
    );
  }
  function startGame(mode) {
    A = {
      kind: mode,
      step: 0,
      score: 0,
      wrong: 0,
      items: shuffle(pool()).slice(0, 12),
      started: Date.now(),
      revealed: [],
      matches: [],
      selected: null,
    };
    go("game");
  }
  function game() {
    let a = A;
    if (!a) return go("play");
    if (a.kind === "daily") return dailyGame();
    if (a.kind === "memory") return memoryGame();
    if (a.kind === "factory") return factoryGame();
    if (a.kind === "mystery") return mysteryGame();
    return timedGame();
  }
  function timedGame() {
    let a = A,
      mode = a.kind,
      limit = mode === "boss" ? 8 : mode === "invaders" ? 10 : 10,
      p = panel(
        {
          racer: "🏎️ Speed Racer",
          invaders: "👾 Verb Invaders",
          boss: "⚔️ Boss battle",
        }[mode],
      );
    if (a.step >= limit) {
      let won = a.score >= Math.ceil(limit * 0.7);
      p.innerHTML =
        "<h2>" +
        (won ? "🏆 Victory!" : "💪 Try again!") +
        "</h2><p>" +
        a.score +
        " / " +
        limit +
        " correct.</p>";
      if (!a.rewarded) {
        reward(a.score * 6);
        if (mode === "boss" && won) S.bosses["Year " + S.year] = true;
        if (mode === "racer")
          S.gameBest.racer = Math.max(S.gameBest.racer || 0, a.score);
        a.rewarded = true;
        save();
      }
      p.append(b("Play again", () => startGame(mode)));
      p.append(b("Back to Play", () => go("play"), "btn ghost"));
      return;
    }
    let list =
      mode === "invaders"
        ? verbs.flatMap((v) =>
            v[2].map((form, i) => ({ es: pron[i] + " + " + v[0], en: form })),
          )
        : a.items;
    let w = list[a.step % list.length];
    p.innerHTML +=
      '<div class="bar"><span style="width:' +
      (a.step / limit) * 100 +
      '%"></span></div><p>' +
      (mode === "racer"
        ? "🏎️ You: " +
          a.score +
          " · Rival: " +
          Math.floor(a.step * 0.65) +
          " · "
        : "") +
      "Round " +
      (a.step + 1) +
      " / " +
      limit +
      " · " +
      a.score +
      " correct</p><h2>" +
      esc(w.es) +
      "</h2>";
    let opts = document.createElement("div");
    opts.className = "options";
    p.append(opts);
    choose(w, list).forEach((x) =>
      opts.append(
        b(
          x,
          () => {
            let ok = x === w.en;
            mark(w, ok);
            if (ok) a.score++;
            else a.wrong++;
            opts.querySelectorAll("button").forEach((z) => (z.disabled = true));
            p.append(
              Object.assign(document.createElement("div"), {
                className: "feedback",
                textContent: ok ? "✅ Correct!" : "💡 " + w.en,
              }),
            );
            p.append(
              b(
                "Next →",
                () => {
                  a.step++;
                  render();
                },
                "btn green",
              ),
            );
          },
          "opt",
        ),
      ),
    );
  }
  function factoryGame() {
    let a = A,
      p = panel(
        "🧱 Sentence Factory",
        "Build the sentence in the right order.",
      );
    let sentences = [
      ["Me gusta jugar al fútbol", "I like playing football"],
      ["Voy a estudiar español mañana", "I am going to study Spanish tomorrow"],
      [
        "Ayer fui al cine con mi hermano",
        "Yesterday I went to the cinema with my brother",
      ],
      ["Quiero comprar una camiseta roja", "I want to buy a red t-shirt"],
      ["El año que viene voy a viajar", "Next year I am going to travel"],
    ];
    if (a.step >= 5) {
      p.innerHTML =
        "<h2>🏁 Factory complete!</h2><p>" + a.score + " / 5 correct.</p>";
      if (!a.rewarded) {
        reward(a.score * 12);
        a.rewarded = true;
      }
      p.append(b("Back", () => go("play")));
      return;
    }
    let [es, en] = sentences[a.step],
      tokens = es.split(" "),
      chosen = [];
    p.innerHTML += "<h3>" + esc(en) + "</h3><p>Arrange the Spanish words:</p>";
    let answer = document.createElement("div");
    answer.className = "answer";
    p.append(answer);
    let bank = document.createElement("div");
    bank.className = "wordbank";
    p.append(bank);
    function draw() {
      answer.textContent = chosen.map((i) => tokens[i]).join(" ");
      bank.innerHTML = "";
      shuffle(
        tokens.map((t, i) => i).filter((i) => !chosen.includes(i)),
      ).forEach((i) =>
        bank.append(
          b(
            tokens[i],
            () => {
              chosen.push(i);
              draw();
            },
            "btn ghost small",
          ),
        ),
      );
    }
    draw();
    p.append(
      b(
        "Undo",
        () => {
          chosen.pop();
          draw();
        },
        "btn alt",
      ),
    );
    let checked = false;
    p.append(
      b("Check", () => {
        if (checked) return;
        if (chosen.length !== tokens.length) return toast("Use all words");
        checked = true;
        let ok = chosen.every((v, i) => v === i);
        if (ok) a.score++;
        p.append(
          Object.assign(document.createElement("div"), {
            className: "feedback",
            textContent: ok ? "✅ Correct!" : "💡 " + es,
          }),
        );
        p.append(
          b(
            "Next →",
            () => {
              a.step++;
              render();
            },
            "btn green",
          ),
        );
      }),
    );
  }
  function memoryGame() {
    let a = A,
      p = panel("🃏 Memory Match", "Find four Spanish-English pairs.");
    if (!a.deck) {
      a.deck = shuffle(pool())
        .slice(0, 4)
        .flatMap((w, i) => [
          { text: w.es, id: i },
          { text: w.en, id: i },
        ]);
      a.open = [];
      a.done = [];
      a.busy = false;
    }
    let grid = document.createElement("div");
    grid.className = "cards";
    p.append(grid);
    a.deck.forEach((c, i) => {
      let revealed = a.open.includes(i) || a.done.includes(c.id),
        x = b(
          revealed ? c.text : "❔",
          () => {
            if (a.busy || a.open.includes(i) || a.done.includes(c.id)) return;
            a.open.push(i);
            if (a.open.length === 2) {
              let [i1, i2] = a.open;
              if (a.deck[i1].id === a.deck[i2].id) {
                a.done.push(c.id);
                a.open = [];
                a.score++;
              } else {
                a.busy = true;
                setTimeout(() => {
                  a.open = [];
                  a.busy = false;
                  if (page === "game") render();
                }, 850);
              }
            }
            render();
          },
          "memory" + (a.done.includes(c.id) ? " done" : ""),
        );
      grid.append(x);
    });
    if (a.done.length === 4) {
      p.innerHTML = "<h2>🎉 All pairs found!</h2>";
      if (!a.rewarded) {
        reward(35);
        a.rewarded = true;
      }
      p.append(b("Play again", () => startGame("memory")));
    }
  }
  function mysteryGame() {
    let a = A,
      p = panel(
        "🕵️ Mystery Word",
        "Use Spanish clues. Each extra clue reduces the reward.",
      );
    let w = a.items[a.step % a.items.length];
    if (a.step >= 8) {
      p.innerHTML = "<h2>🏁 Mystery solved!</h2><p>" + a.score + " points.</p>";
      if (!a.rewarded) {
        reward(a.score);
        a.rewarded = true;
      }
      p.append(b("Back", () => go("play")));
      return;
    }
    let hints = [
      "Es una palabra española.",
      "Empieza con " + w.es[0].toUpperCase() + ".",
      "Tiene " + w.es.length + " letras.",
      "En inglés: " + w.en,
    ];
    let h = Math.min(a.revealed[a.step] || 0, 3);
    p.innerHTML +=
      "<p>Word " + (a.step + 1) + " / 8</p><h3>" + hints[h] + "</h3>";
    p.append(
      b(
        "Another clue (-2 points)",
        () => {
          a.revealed[a.step] = h + 1;
          render();
        },
        "btn alt",
      ),
    );
    let opts = document.createElement("div");
    opts.className = "options";
    p.append(opts);
    choose(w, a.items, true).forEach((x) =>
      opts.append(
        b(
          x,
          () => {
            let ok = x === w.es;
            if (ok) a.score += Math.max(2, 10 - h * 2);
            mark(w, ok);
            opts.querySelectorAll("button").forEach((y) => (y.disabled = true));
            p.append(
              Object.assign(document.createElement("div"), {
                className: "feedback",
                textContent: ok ? "✅ Solved!" : "💡 " + w.es + " = " + w.en,
              }),
            );
            p.append(
              b(
                "Next →",
                () => {
                  a.step++;
                  render();
                },
                "btn green",
              ),
            );
          },
          "opt",
        ),
      ),
    );
  }
  function rhythm() {
    let p = panel(
      "🎵 Rhythm Academy",
      "Listen to the pattern, fill in the missing form, then say it aloud.",
    );
    let v = verbs[Math.floor(Math.random() * verbs.length)],
      missing = Math.floor(Math.random() * 6);
    p.innerHTML +=
      "<h3>" +
      v[0] +
      " · " +
      v[1] +
      '</h3><div class="stage">' +
      v[2].map((x, i) => (i === missing ? "_____" : x)).join(" · ") +
      "</div>";
    p.append(b("🔊 Hear chant", () => speak(v[2].join(", "), true), "btn alt"));
    let o = document.createElement("div");
    o.className = "options";
    p.append(o);
    shuffle(v[2])
      .slice(0, 5)
      .concat(v[2][missing])
      .filter((x, i, a) => a.indexOf(x) === i)
      .forEach((x) =>
        o.append(
          b(
            x,
            () => {
              o.querySelectorAll("button").forEach((z) => (z.disabled = true));
              p.append(
                Object.assign(document.createElement("div"), {
                  className: "feedback",
                  textContent:
                    x === v[2][missing] ? "✅ Great!" : "💡 " + v[2][missing],
                }),
              );
              p.append(b("Another chant", () => render(), "btn green"));
            },
            "opt",
          ),
        ),
      );
    p.append(
      b(
        "🎤 Listen and repeat",
        () => speak(v[2].join(", "), false),
        "btn ghost",
      ),
    );
  }
  function grammar() {
    let p = panel(
      "🧩 Grammar discovery",
      "Understand a pattern, then practise it.",
    );
    let examples = {
      7: [
        ["el / la", "masculine / feminine articles"],
        ["me gusta / me gustan", "singular / plural liking"],
        ["rojo / roja", "adjective agreement"],
      ],
      8: [
        ["hablo / hablas", "present -ar endings"],
        ["me levanto / te levantas", "reflexive verbs"],
        ["visité / comí", "preterite"],
      ],
      9: [
        ["jugué / compré", "past tense"],
        ["voy a + infinitive", "near future"],
        ["porque / sin embargo", "connectives"],
      ],
      10: [
        ["jugaba / vivía", "imperfect"],
        ["hay que / está prohibido", "rules"],
        ["antes / ahora", "past versus present"],
      ],
      11: [
        ["viajaría / sería", "conditional"],
        ["estudiaré / trabajaré", "future"],
        ["si tuviera / viajaría", "hypothetical sentences"],
      ],
      12: [
        ["no creo que sea", "subjunctive"],
        ["por lo tanto / aunque", "advanced linking"],
        ["habría / hubiera", "complex conditional"],
      ],
    }[S.year];
    examples.forEach(([es, en]) => {
      let d = document.createElement("div");
      d.className = "unit";
      d.innerHTML = "<h3>" + es + "</h3><p>" + en + "</p>";
      d.append(
        b(
          "Practise",
          () =>
            startQuiz(
              "Grammar: " + en,
              [
                { es, en, simple: true, noReview: true },
                ...pool()
                  .filter((w) => w.year === S.year)
                  .slice(0, 6),
              ],
              7,
            ),
          "btn small",
        ),
      );
      p.append(d);
    });
    p.append(
      b(
        "Verb drill",
        () => {
          let v = verbs[Math.floor(Math.random() * verbs.length)];
          startQuiz(
            "Verb: " + v[0],
            v[2].map((x, i) => ({
              es: pron[i] + " + " + v[0],
              en: x,
              simple: true,
              noReview: true,
            })),
            6,
          );
        },
        "btn alt",
      ),
    );
  }
  function stories() {
    let p = panel(
      "📖 Interactive stories",
      "Choose Harry’s reply. Correct choices unlock the best ending.",
    );
    tiles(p, [
      ["🏫", "First day at school", "Meet a new friend.", () => startStory(0)],
      ["🍽️", "At the café", "Order lunch.", () => startStory(1)],
      ["🎟️", "Lost in Madrid", "Ask for directions.", () => startStory(2)],
    ]);
  }
  function startStory(i) {
    A = { kind: "story", i, step: 0, score: 0 };
    go("conversation");
  }
  function conversation() {
    let a = A;
    if (!a || a.kind !== "story") {
      let p = panel(
        "🎭 Guided conversations",
        "Scripted, age-appropriate roleplays. No open-ended AI.",
      );
      [
        "Meeting a friend",
        "Ordering lunch",
        "Asking directions",
        "GCSE roleplay",
      ].forEach((x, i) => p.append(b(x, () => startStory(i % 3), "btn alt")));
      return;
    }
    let p = panel(
      "🎭 " + ["First day at school", "At the café", "Lost in Madrid"][a.i],
    );
    if (a.step >= 4) {
      p.innerHTML =
        "<h2>🎉 Conversation complete!</h2><p>" +
        a.score +
        " / 4 natural responses.</p>";
      if (!a.rewarded) {
        reward(a.score * 10);
        a.rewarded = true;
      }
      p.append(b("More stories", () => go("stories")));
      return;
    }
    let [es, en, choices, correct] = storyLines[a.step];
    p.innerHTML +=
      '<div class="stage"><b>Sofía</b><h3>' +
      es +
      '</h3><p class="muted">' +
      en +
      "</p></div>";
    p.append(b("🔊 Listen", () => speak(es), "btn alt small"));
    let o = document.createElement("div");
    o.className = "options";
    p.append(o);
    choices.forEach((x) =>
      o.append(
        b(
          x,
          () => {
            if (x === correct) a.score++;
            o.querySelectorAll("button").forEach((y) => (y.disabled = true));
            p.append(
              Object.assign(document.createElement("div"), {
                className: "feedback",
                textContent:
                  x === correct
                    ? "✅ Natural reply!"
                    : "💡 Better reply: " + correct,
              }),
            );
            p.append(
              b(
                "Continue",
                () => {
                  a.step++;
                  render();
                },
                "btn green",
              ),
            );
          },
          "opt",
        ),
      ),
    );
  }
  function listenlab() {
    let p = panel(
      "🎧 Listening laboratory",
      "Listen at normal or slow speed, then type what you heard.",
    );
    let w = shuffle(pool())[0];
    p.innerHTML += "<h3>What did you hear?</h3>";
    p.append(b("🔊 Play", () => speak(w.es), "btn alt"));
    p.append(b("🐢 Slow", () => speak(w.es, true), "btn ghost"));
    let inp = document.createElement("input");
    inp.className = "field";
    inp.placeholder = "Type in Spanish";
    p.append(inp);
    let checked = false;
    p.append(
      b("Check", () => {
        if (checked || !inp.value.trim()) return;
        checked = true;
        let ok = norm(inp.value) === norm(w.es);
        mark(w, ok, "listening");
        p.append(
          Object.assign(document.createElement("div"), {
            className: "feedback",
            textContent: ok ? "✅ Correct!" : "💡 " + w.es,
          }),
        );
        p.append(b("Next", () => render(), "btn green"));
      }),
    );
  }
  function flash() {
    let p = panel(
      "🃏 Vocabulary collections",
      "Bronze: 1 recall · Silver: 2–3 · Gold: 4 · Diamond: 5.",
    );
    let all = pool(),
      counts = [0, 0, 0, 0, 0, 0];
    all.forEach((w) => counts[mastery(w)]++);
    p.innerHTML +=
      '<div class="grid three">' +
      [
        ["🟤 Bronze", counts[1]],
        ["⚪ Silver", counts[2] + counts[3]],
        ["🟡 Gold", counts[4]],
        ["💎 Diamond", counts[5]],
      ]
        .map(
          (x) =>
            '<div class="feature metric">' + x[0] + "<b>" + x[1] + "</b></div>",
        )
        .join("") +
      "</div>";
    p.append(
      b("Review due words", () =>
        startQuiz("Memory review", due().length ? due() : all.slice(0, 8), 8),
      ),
    );
    let g = document.createElement("div");
    g.className = "grid";
    shuffle(all)
      .slice(0, 16)
      .forEach((w) => {
        let d = document.createElement("div");
        d.className = "feature";
        d.innerHTML =
          "<b>" +
          esc(w.es) +
          "</b><p>" +
          esc(w.en) +
          '</p><span class="tag">' +
          ["New", "Bronze", "Silver", "Silver", "Gold", "Diamond"][mastery(w)] +
          "</span>";
        g.append(d);
      });
    p.append(g);
  }
  function avatar() {
    let p = panel(
      "🧍 Character customisation",
      "Spend gems earned from learning. No real-money purchases.",
    );
    [
      "Explorer",
      "Football fan",
      "Scientist",
      "Artist",
      "Traveller",
      "Champion",
    ].forEach((x, i) => {
      let cost = i * 25,
        d = document.createElement("div");
      d.className = "unit row";
      d.innerHTML =
        "<div><h3>" +
        ["🧭", "⚽", "🔬", "🎨", "🧳", "🏆"][i] +
        " " +
        x +
        '</h3><p class="muted small">' +
        (S.outfits.includes(x) ? "Unlocked" : cost + " gems") +
        "</p></div>";
      d.append(
        b(
          S.outfits.includes(x) ? "Equip" : "Unlock",
          () => {
            if (!S.outfits.includes(x)) {
              if (S.gems < cost) return toast("Not enough gems");
              S.gems -= cost;
              S.outfits.push(x);
            }
            S.outfit = x;
            save();
            render();
          },
          "btn small",
        ),
      );
      p.append(d);
    });
    const shop = panel("💎 Gem shop", "You have " + S.gems + " gems.");
    [
      [
        "🧊",
        "Streak freeze",
        "Protects your streak if you miss a day. You have " +
          S.freezes +
          " (max 2).",
        FREEZE_COST,
        () => {
          if (S.freezes >= 2)
            return (toast("You already have the maximum"), false);
          S.freezes++;
          return true;
        },
      ],
      [
        "❤️",
        "Heart refill",
        "Fill your hearts back up to " + MAX_HEARTS + ".",
        REFILL_COST,
        () => {
          if (hearts() >= MAX_HEARTS)
            return (toast("Your hearts are already full"), false);
          gainHeart(MAX_HEARTS);
          return true;
        },
      ],
    ].forEach(([ic, name, desc, cost, buy]) => {
      const d = document.createElement("div");
      d.className = "unit row";
      d.innerHTML =
        "<div><h3>" +
        ic +
        " " +
        name +
        '</h3><p class="muted small">' +
        desc +
        "</p></div>";
      d.append(
        b(
          cost + " 💎",
          () => {
            if (S.gems < cost) return toast("Not enough gems yet");
            if (buy()) S.gems -= cost;
            save();
            render();
          },
          "btn small",
        ),
      );
      shop.append(d);
    });
  }
  function exam() {
    let p = panel(
      "🎓 Exam centre",
      "Original practice, not an official exam or automatic grade.",
    );
    p.innerHTML +=
      '<span class="tag">Year ' +
      S.year +
      " · " +
      levels.find((x) => x[0] === S.year)[1] +
      "</span>";
    if (S.year === 10 || S.year === 11) {
      let sel = document.createElement("select");
      sel.className = "field";
      ["Foundation", "Higher"].forEach((x) => sel.add(new Option(x, x)));
      sel.value = S.settings.tier || "Foundation";
      sel.onchange = () => {
        S.settings.tier = sel.value;
        save();
      };
      p.append(sel);
    }
    tiles(p, [
      [
        "📖",
        "Reading",
        "Short reading comprehension.",
        () =>
          startQuiz(
            "Reading practice",
            pool().filter((w) => w.year === S.year),
            8,
          ),
      ],
      [
        "🔄",
        "Translation",
        "Typed recall of Spanish vocabulary.",
        () =>
          startQuiz(
            "Translation",
            pool().filter((w) => w.year === S.year),
            8,
          ),
      ],
      ["🎧", "Listening", "Listen and transcribe.", () => go("listenlab")],
      [
        "🗣️",
        "Roleplay",
        "Guided speaking scenarios.",
        () => go("conversation"),
      ],
      [
        "✍️",
        "Writing",
        "Timed writing prompts and checklist.",
        () => go("writing"),
      ],
    ]);
  }
  function writing() {
    let p = panel(
      "✍️ Writing practice",
      "Write in Spanish. Check your own work against the checklist; this is not AI marking.",
    );
    let sel = document.createElement("select");
    sel.className = "field";
    (S.year >= 12
      ? [
          "Discuss how social media changes society.",
          "Evaluate the importance of cultural traditions.",
        ]
      : S.year >= 10
        ? [
            "Describe a holiday in three time frames.",
            "Describe your school and justify your opinions.",
          ]
        : [
            "Introduce yourself and your family.",
            "Describe your favourite hobbies.",
          ]
    ).forEach((x) => sel.add(new Option(x, x)));
    p.append(sel);
    let t = document.createElement("textarea");
    t.className = "field";
    t.placeholder = "Write your answer in Spanish…";
    p.append(t);
    p.insertAdjacentHTML(
      "beforeend",
      "<p>Self-check: ☐ Opinion ☐ Reason ☐ Time phrases ☐ Verb endings ☐ Adjective agreement</p>",
    );
    p.append(
      b("Save writing", () => {
        S.writing.push({ date: date(), prompt: sel.value, text: t.value });
        save();
        toast("Writing saved locally");
      }),
    );
  }
  function report() {
    let p = panel(
      "📊 Parent dashboard",
      "Evidence of learning and targeted revision suggestions.",
    );
    let entries = Object.values(S.review),
      weak = Object.entries(S.mistakes)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    p.innerHTML +=
      "<p><b>Year:</b> " +
      S.year +
      " · <b>XP:</b> " +
      S.xp +
      " · <b>Sessions:</b> " +
      S.sessions +
      "</p><p><b>Words tracked:</b> " +
      entries.length +
      " · <b>Mastered:</b> " +
      entries.filter((x) => x.box >= 4).length +
      " · <b>Due:</b> " +
      due().length +
      "</p><h3>Words needing attention</h3>";
    weak.forEach(([w, n]) => {
      let d = document.createElement("div");
      d.className = "unit";
      d.textContent = w + " · " + n + " mistakes";
      p.append(d);
    });
    if (!weak.length)
      p.innerHTML += '<p class="muted">No repeated errors recorded yet.</p>';
    p.append(
      b(
        "Targeted review",
        () =>
          startQuiz(
            "Targeted review",
            pool().filter((w) => weak.some((x) => x[0] === w.es)),
            8,
          ),
        "btn alt",
      ),
    );
    p.append(b("Print report", () => print(), "btn ghost"));
  }
  // ================= v11: audio settings, voice help, start-up =================
  const VERSION = "11.0.0";
  function deviceKind() {
    const u = navigator.userAgent;
    if (
      /iPhone|iPad|iPod/.test(u) ||
      (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)
    )
      return "ios";
    if (/Android/.test(u)) return "android";
    if (/Macintosh/.test(u)) return "mac";
    if (/Windows/.test(u)) return "windows";
    return "other";
  }
  const VOICE_HELP = {
    ios: "On iPhone/iPad: open <b>Settings → Accessibility → Spoken Content → Voices → Spanish</b>, choose <b>Mónica</b> (Spain) or <b>Paulina</b> (Mexico) and download the <b>Enhanced</b> or <b>Premium</b> version. It works offline afterwards. Then close and reopen HarryLingo and pick it below.",
    android:
      "On Android: open <b>Settings → System → Languages &amp; input → Text-to-speech</b>, choose <b>Speech Services by Google</b>, tap ⚙️ → <b>Install voice data → Spanish (Spain)</b> and download a voice. It works offline afterwards. Then reopen HarryLingo.",
    mac: "On a Mac: open <b>System Settings → Accessibility → Spoken Content → System voice → Manage Voices</b>, tick a Spanish <b>Enhanced/Premium</b> voice such as <b>Mónica</b>, then reload HarryLingo. In Chrome, “Google español” is also available.",
    windows:
      "On Windows: in <b>Microsoft Edge</b> the “Microsoft Elvira/Álvaro Online (Natural)” voices sound the most human (need internet). For offline use, open <b>Settings → Time &amp; language → Speech → Add voices → Spanish (Spain)</b>. In Chrome, “Google español” also sounds natural (needs internet).",
    other:
      "Install a Spanish text-to-speech voice for your device, then reload HarryLingo. In Chrome, “Google español” sounds natural; in Edge, the “Natural” voices are best.",
  };
  function voiceHelpHtml() {
    return '<p class="small">' + VOICE_HELP[deviceKind()] + "</p>";
  }
  function audioSettings(p, line) {
    const st = window.HarryAudio.status();
    let sound = document.createElement("input");
    sound.type = "checkbox";
    sound.checked = S.settings.sound !== false;
    sound.onchange = () => {
      S.settings.sound = sound.checked;
      save();
    };
    line("Spoken Spanish", sound);
    const sel = document.createElement("select");
    sel.className = "field";
    const label = {
      natural: "★ natural",
      good: "good",
      basic: "basic",
      robotic: "robotic",
    };
    const fill = () => {
      const all = window.HarryAudio.voices();
      sel.innerHTML = "";
      sel.add(
        new Option(
          all.length
            ? "Best available (" + all[0].name + ")"
            : "No Spanish voice found",
          "",
        ),
      );
      all.forEach((v) =>
        sel.add(
          new Option(
            v.name +
              " · " +
              v.lang +
              " · " +
              label[window.HarryAudio.quality(v)],
            v.voiceURI,
          ),
        ),
      );
      sel.value = S.settings.voiceURI || "";
    };
    fill();
    window.HarryAudio.ready().then(fill);
    sel.onchange = () => {
      S.settings.voiceURI = sel.value;
      save();
      speak("¡Hola! Me llamo Harry. ¿Qué tal?");
    };
    line("Spanish voice", sel);
    const rate = document.createElement("select");
    [
      [0.85, "Slower"],
      [1, "Normal"],
      [1.12, "Faster"],
    ].forEach(([v, t]) => rate.add(new Option(t, v)));
    rate.value = String(S.settings.rate || 1);
    rate.onchange = () => {
      S.settings.rate = +rate.value;
      save();
    };
    line("Speaking speed", rate);
    p.append(
      b("🔊 Test voice", () =>
        speak("¡Hola, Harry! ¿Qué tal? Vamos a aprender español."),
      ),
    );
    const help = document.createElement("div");
    help.className = "voice-help";
    help.innerHTML =
      "<b>" +
      (st.quality === "natural"
        ? "✅ You have a natural-sounding voice."
        : "🎙️ Get a more natural voice") +
      "</b>" +
      voiceHelpHtml();
    p.append(help);
  }
  function voiceCard() {
    window.HarryAudio.ready().then(() => {
      const st = window.HarryAudio.status();
      if (
        page !== "home" ||
        S.settings.sound === false ||
        st.quality === "natural" ||
        S.voiceTipHidden === VERSION
      )
        return;
      const c = document.createElement("section");
      c.className = "panel voice-card";
      c.innerHTML =
        "<h2>🎙️ Make the Spanish voice sound natural</h2><p class='muted small'>" +
        (st.count
          ? "This device's best Spanish voice is “" +
            esc(st.best) +
            "”, which can sound a bit flat."
          : "This device has no Spanish voice installed yet, so words can't be read aloud.") +
        " A free, human-sounding voice takes a minute to add:</p>" +
        voiceHelpHtml();
      const row = document.createElement("div");
      row.className = "row";
      row.append(
        b("Choose voice in Settings", () => go("settings"), "btn small"),
        b(
          "Hide",
          () => {
            S.voiceTipHidden = VERSION;
            save();
            c.remove();
          },
          "btn ghost small",
        ),
      );
      c.append(row);
      app.insertBefore(c, app.children[1] || null);
    });
  }
  function newer(a, b) {
    const x = String(a).split(".").map(Number),
      y = String(b).split(".").map(Number);
    for (let i = 0; i < 3; i++)
      if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  }
  async function checkUpdate() {
    try {
      const r = await fetch("version.json?t=" + Date.now(), {
        cache: "no-store",
      });
      const v = await r.json();
      if (!newer(v.version, VERSION)) return;
      const bar = $("#update");
      bar.innerHTML =
        "<span>✨ HarryLingo " +
        esc(v.version) +
        " is ready" +
        (v.notes ? " – " + esc(v.notes) : "") +
        "</span>";
      bar.append(
        b(
          "Update now",
          async () => {
            try {
              const reg = await navigator.serviceWorker?.getRegistration();
              await reg?.update();
            } catch {}
            location.reload();
          },
          "btn small green",
        ),
      );
      bar.classList.remove("hidden");
    } catch {}
  }
  function init() {
    S.settings.sound = S.settings.sound !== false;
    delete S.settings.audioMode;
    if (!S.day || typeof S.day !== "object") S.day = { date: "", xp: 0 };
    if (!S.lessons || typeof S.lessons !== "object") S.lessons = {};
    // v10 → v11: units finished in the old build count as fully completed on the new path
    if (!S.v11) {
      units.forEach((u) => {
        if (S.completed[u.title] && !S.lessons[ukey(u)]) S.lessons[ukey(u)] = 4;
      });
      S.v11 = true;
    }
    checkStreak();
    const ver = $("#ver");
    if (ver) ver.textContent = "v" + VERSION;
    window.addEventListener("harryaudio:novoice", () =>
      toast("🔇 No Spanish voice on this device – see Settings to add one"),
    );
    header();
    go("home");
    if (location.protocol !== "file:") setTimeout(checkUpdate, 1500);
    setInterval(() => page !== "lesson" && header(), 60000);
  }
  init();
})();
