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
    settings: { dark: false, sound: true, daily: 50, exam: "General" },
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
    save();
  }
  function reward(n) {
    S.xp += n;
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
    if (!w || !w.es) return;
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
    (
      ({
        home,
        learn,
        play,
        progress,
        settings,
        adventure,
        challenge,
        quiz,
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
  function home() {
    let h = document.createElement("div");
    h.className = "hero";
    h.innerHTML =
      '<div class="flag" style="width:54px;height:36px"></div><h1>¡Hola, Harry!</h1><p>Year ' +
      S.year +
      " · " +
      levels.find((x) => x[0] === S.year)[1] +
      " · " +
      S.outfit +
      "</p><p>Your next Spanish adventure awaits!</p>";
    app.append(h);
    let p = panel(
      "Your next move",
      "Four simple choices. All the extras are under Play or Settings.",
    );
    tiles(p, [
      [
        "🗺️",
        "Continue adventure",
        "Explore destinations, earn passport stamps and meet characters.",
        () => go("adventure"),
      ],
      [
        "🎯",
        "Daily mission",
        "Review, learn and play in a short balanced session.",
        startDaily,
      ],
      [
        "🧠",
        "Memory review",
        due().length + " words due for practice.",
        () => startQuiz("Review", due().length ? due() : pool().slice(0, 8), 8),
      ],
      [
        "🎮",
        "Play a game",
        "Five mini-games, boss battles, rhythm and stories.",
        () => go("play"),
      ],
    ]);
    let q = panel("Today");
    q.innerHTML +=
      '<div class="grid three"><div class="metric">⭐<b>' +
      S.xp +
      '</b>total XP</div><div class="metric">🧠<b>' +
      Object.values(S.review).filter((v) => v.box >= 4).length +
      '</b>mastered</div><div class="metric">🏅<b>' +
      Object.keys(S.passport).length +
      "</b>passport stamps</div></div>";
  }
  function learn() {
    let p = panel(
      "Curriculum",
      "Years 7–9: KS3 · Years 10–11: KS4 GCSE · Year 12: KS5 A level.",
    );
    years(p);
    let us = units.filter((u) => u.year === S.year);
    us.forEach((u, i) => {
      let locked =
        i > 0 && !S.completed[us[i - 1].title] && !S.completed[u.title];
      let d = document.createElement("div");
      d.className = "unit" + (locked ? " locked" : "");
      d.innerHTML =
        '<span class="tag">Year ' +
        u.year +
        " · " +
        levels.find((x) => x[0] === u.year)[1] +
        "</span><h3>" +
        u.icon +
        " " +
        (i + 1) +
        ". " +
        u.title +
        '</h3><p class="muted small">' +
        u.words.length +
        " words · " +
        (S.completed[u.title]
          ? "✅ Completed"
          : locked
            ? "🔒 Complete previous unit"
            : "Ready") +
        "</p>";
      let x = b(
        locked
          ? "Locked"
          : S.completed[u.title]
            ? "Practise again"
            : "Start lesson",
        () =>
          startQuiz(
            u.title,
            u.words.map((w) => ({ es: w[0], en: w[1] })),
            8,
            "unit",
            u,
          ),
        "btn small",
      );
      x.disabled = locked;
      d.append(x);
      p.append(d);
    });
    p.append(b("Grammar library", () => go("grammar"), "btn alt"));
  }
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
    let sound = document.createElement("input");
    sound.type = "checkbox";
    sound.checked = S.settings.sound;
    sound.onchange = () => {
      S.settings.sound = sound.checked;
      save();
    };
    line("Spoken Spanish", sound);
    let mode = document.createElement("select");
    [
      ["natural", "Natural device Spanish voice (recommended)"],
      ["recorded", "Bundled offline recordings"],
      ["auto", "Auto: natural voice, then recording"],
    ].forEach(([v, t]) => mode.add(new Option(t, v)));
    mode.value = S.settings.audioMode || "natural";
    mode.onchange = () => {
      S.settings.audioMode = mode.value;
      save();
    };
    line("Audio playback mode", mode);
    let voices = document.createElement("select");
    voices.id = "voiceSelect";
    voices.className = "field";
    function refreshVoices() {
      const all = window.HarryAudio.voices();
      voices.innerHTML = "";
      voices.add(new Option("Automatic Spanish voice", ""));
      all.forEach((v) =>
        voices.add(new Option(v.name + " (" + v.lang + ")", v.voiceURI)),
      );
      voices.value = S.settings.voiceURI || "";
    }
    refreshVoices();
    if (window.speechSynthesis)
      speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    voices.onchange = () => {
      S.settings.voiceURI = voices.value;
      save();
    };
    line("Spanish voice", voices);
    p.append(b("🔊 Test voice", () => speak("¡Hola, Harry! ¿Qué tal?")));
    p.insertAdjacentHTML(
      "beforeend",
      '<p class="muted small">Natural voices depend on the device and may need internet. Bundled recordings always work offline after installation but use the older robotic voice. For natural offline sound, install a high-quality Spanish system voice or replace bundled audio with licensed neural/recorded speech.</p>',
    );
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
      '<p class="muted small">For a phone home-screen shortcut, use your browser’s Add to Home Screen option where supported. Full offline PWA installation requires hosting and a service worker.</p>',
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
  function startQuiz(title, items, n = 8, kind = "practice", unit = null) {
    if (!items.length) {
      toast("No words available yet");
      return;
    }
    A = {
      kind: "quiz",
      title,
      items: shuffle(items).slice(0, n),
      all: items,
      i: 0,
      right: 0,
      unit,
      mode: kind,
    };
    go("quiz");
  }
  function quiz() {
    if (!A) return go("home");
    let a = A,
      p = panel(a.title);
    p.append(b("← Leave", () => go("home"), "btn ghost small"));
    if (a.i >= a.items.length) {
      p.innerHTML =
        "<h2>🎉 Complete!</h2><p>" +
        a.right +
        " / " +
        a.items.length +
        " correct.</p>";
      if (!a.rewarded) {
        reward(a.right * 10);
        if (a.unit) S.completed[a.unit.title] = true;
        S.sessions++;
        a.rewarded = true;
        save();
      }
      p.append(
        b(a.mode === "daily" ? "Next daily stage" : "Continue", () => {
          if (a.mode === "daily") {
            if (a.stage >= 2) {
              toast("🎉 Daily mission complete");
              go("home");
            } else {
              A = { kind: "daily", step: a.stage + 1 };
              go("game");
            }
          } else go(a.unit ? "learn" : "play");
        }),
      );
      return;
    }
    let w = a.items[a.i],
      reverse = a.i % 3 === 1,
      typed = a.i % 3 === 2 || mastery(w) >= 3;
    let box = document.createElement("div");
    box.className = "stage";
    box.innerHTML =
      '<div class="muted small">Question ' +
      (a.i + 1) +
      " / " +
      a.items.length +
      "</div><h2>" +
      esc(reverse ? w.en : w.es) +
      "</h2>";
    p.append(box);
    box.append(b("🔊 Listen", () => speak(w.es), "btn alt small"));
    let area = document.createElement("div");
    p.append(area);
    function finish(ok, ans) {
      mark(w, ok, typed ? "recall" : "recognition");
      if (ok) a.right++;
      area.querySelectorAll("button,input").forEach((x) => (x.disabled = true));
      let f = document.createElement("div");
      f.className = "feedback";
      f.textContent = ok ? "✅ ¡Muy bien!" : "💡 " + w.es + " = " + w.en;
      area.append(f);
      area.append(
        b(
          a.i === a.items.length - 1 ? "Finish" : "Next →",
          () => {
            a.i++;
            render();
          },
          "btn green",
        ),
      );
    }
    if (typed) {
      let inp = document.createElement("input");
      inp.className = "field";
      inp.placeholder = "Type your translation";
      area.append(inp);
      let c = b("Check", () => {
        if (inp.value.trim())
          finish(norm(inp.value) === norm(reverse ? w.es : w.en), inp.value);
      });
      area.append(c);
      inp.onkeydown = (e) => {
        if (e.key === "Enter") c.click();
      };
    } else {
      let opts = document.createElement("div");
      opts.className = "options";
      area.append(opts);
      choose(w, a.all, reverse).forEach((x) =>
        opts.append(
          b(x, () => finish(norm(x) === norm(reverse ? w.es : w.en), x), "opt"),
        ),
      );
    }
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
  function startDaily() {
    A = { kind: "daily", step: 0 };
    go("game");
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
  function dailyGame() {
    let a = A,
      p = panel("🎯 Daily mission", "Stage " + (a.step + 1) + " of 3");
    let names = ["🧠 Review", "📘 Learn", "🎮 Challenge"];
    p.innerHTML += "<h2>" + names[a.step] + "</h2>";
    p.append(
      b(
        "Start stage",
        () => {
          let list =
            a.step === 0
              ? due().length
                ? due()
                : pool().slice(0, 5)
              : a.step === 1
                ? pool().filter((w) => w.year === S.year)
                : pool();
          startQuiz(names[a.step], list, 5, "daily");
          A.stage = a.step;
        },
        "btn green",
      ),
    );
    p.append(
      b(
        "Next stage",
        () => {
          if (a.step === 2) {
            toast("🎉 Mission complete");
            go("home");
          } else {
            a.step++;
            render();
          }
        },
        "btn ghost",
      ),
    );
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
                { es, en },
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
            v[2].map((x, i) => ({ es: pron[i] + " + " + v[0], en: x })),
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
  header();
  go("home");
})();
