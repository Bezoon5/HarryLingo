// French language pack. Internal field names say "es" for the language being learned.
// Same 30 themes as the Spanish course so both courses line up Year by Year.
window.LANGS = window.LANGS || {};
window.LANGS.fr = {
  code: "fr",
  name: "French",
  native: "Français",
  key: "harrylingo_fr_v1",
  hello: "Bonjour, Harry !",
  npc: "Léa",
  placeholder: "Écris en français",
  praise: ["Très bien !", "Excellent !", "Parfait !", "Génial !", "Nice!"],
  art: /^(le|la|les|un|une|des|du) /,
  accentRe: /[àâäçéèêëîïôöùûüÿœæ]/i,
  accents: "éèêàâçîïôùûëœ«»",
  testPhrase: "Bonjour, Harry ! Ça va ? On va apprendre le français.",
  samplePhrase: "Bonjour ! Je m'appelle Harry. Ça va ?",
  customPh: "le sac = bag\nle pull = jumper",
  voice: {
    re: /^fr([-_]|$)/i,
    prefer: /^fr[-_]fr/i,
    alt: /^fr[-_](ca|be|ch)/i,
    names:
      /(thomas|amélie|amelie|audrey|aurélie|aurelie|denise|henri|eloise|hortense|julie|paul|claude|vivienne|rémy|remy)/,
    help: {
      ios: "On iPhone/iPad: open <b>Settings → Accessibility → Spoken Content → Voices → French</b>, choose <b>Thomas</b> or <b>Audrey</b> (France) and download the <b>Enhanced</b> or <b>Premium</b> version. It works offline afterwards. Then close and reopen HarryLingo and pick it below.",
      android:
        "On Android: open <b>Settings → System → Languages &amp; input → Text-to-speech</b>, choose <b>Speech Services by Google</b>, tap ⚙️ → <b>Install voice data → French (France)</b> and download a voice. It works offline afterwards. Then reopen HarryLingo.",
      mac: "On a Mac: open <b>System Settings → Accessibility → Spoken Content → System voice → Manage Voices</b>, tick a French <b>Enhanced/Premium</b> voice such as <b>Thomas</b> or <b>Audrey</b>, then reload HarryLingo. In Chrome, “Google français” is also available.",
      windows:
        "On Windows: in <b>Microsoft Edge</b> the “Microsoft Denise/Henri Online (Natural)” voices sound the most human (need internet). For offline use, open <b>Settings → Time &amp; language → Speech → Add voices → French (France)</b>. In Chrome, “Google français” also sounds natural (needs internet).",
      other:
        "Install a French text-to-speech voice for your device, then reload HarryLingo. In Chrome, “Google français” sounds natural; in Edge, the “Natural” voices are best.",
    },
  },
  units: [
    // ---------- Year 7 ----------
    [
      7,
      "Greetings",
      "👋",
      "bonjour|hello;au revoir|goodbye;merci|thank you;s'il vous plaît|please;je m'appelle|my name is;Ça va ?|How are you?;bonsoir|good evening;très bien|very well",
    ],
    [
      7,
      "Numbers",
      "🔢",
      "un|one;deux|two;trois|three;quatre|four;cinq|five;dix|ten;onze|eleven;douze|twelve",
    ],
    [
      7,
      "School & family",
      "🎒",
      "l'école|school;le livre|book;le sac à dos|backpack;ma mère|my mother;mon père|my father;ma sœur|my sister;mon frère|my brother;le professeur|teacher",
    ],
    [
      7,
      "Food & opinions",
      "🍎",
      "l'eau|water;le pain|bread;la pomme|apple;le fromage|cheese;j'aime|I like;j'adore|I love;je n'aime pas|I do not like;parce que|because",
    ],
    [
      7,
      "Hobbies & colours",
      "🎨",
      "rouge|red;bleu|blue;vert|green;jaune|yellow;le football|football;la musique|music;jouer|to play;danser|to dance",
    ],
    // ---------- Year 8 ----------
    [
      8,
      "Shopping",
      "👕",
      "le t-shirt|t-shirt;les chaussures|shoes;la robe|dress;la veste|jacket;cher|expensive;bon marché|cheap;je porte|I wear;ça coûte|it costs",
    ],
    [
      8,
      "Town",
      "🗺️",
      "la gare|station;le cinéma|cinema;le parc|park;la piscine|swimming pool;à droite|on the right;à gauche|on the left;tout droit|straight on;il y a|there is",
    ],
    [
      8,
      "Daily routine",
      "⏰",
      "je me lève|I get up;je me douche|I shower;je m'habille|I get dressed;je prends le petit-déjeuner|I have breakfast;je dîne|I have dinner;je me couche|I go to bed;ensuite|then;d'abord|first",
    ],
    [
      8,
      "Health",
      "🥗",
      "la tête|head;la jambe|leg;ça fait mal|it hurts;le fruit|fruit;les légumes|vegetables;je fais de l'exercice|I exercise;je dois|I must;en bonne santé|healthy",
    ],
    [
      8,
      "Holidays",
      "✈️",
      "je suis allé|I went;nous sommes allés|we went;j'ai visité|I visited;j'ai mangé|I ate;j'ai bu|I drank;j'ai nagé|I swam;l'été dernier|last summer;c'était génial|it was great",
    ],
    // ---------- Year 9 ----------
    [
      9,
      "Past tense",
      "📆",
      "j'ai joué|I played;j'ai vu|I saw;j'ai fait|I did;j'ai acheté|I bought;hier|yesterday;hier soir|last night;je suis sorti|I went out;je me suis bien amusé|I had a good time",
    ],
    [
      9,
      "Future plans",
      "🔮",
      "je vais|I am going to;nous allons|we are going to;je veux|I want;j'espère|I hope;voyager|to travel;étudier|to study;travailler|to work;demain|tomorrow",
    ],
    [
      9,
      "Technology",
      "📱",
      "le portable|mobile phone;l'ordinateur|computer;les réseaux sociaux|social media;j'envoie des messages|I send messages;je poste des photos|I upload photos;dangereux|dangerous;utile|useful;le cyberharcèlement|cyberbullying",
    ],
    [
      9,
      "Jobs",
      "👷",
      "le médecin|doctor;le professeur|teacher;l'ingénieur|engineer;le cuisinier|cook;je voudrais être|I would like to be;gagner de l'argent|to earn money;aider|to help;le salaire|salary",
    ],
    [
      9,
      "Culture",
      "🎉",
      "Noël|Christmas;la Saint-Sylvestre|New Year’s Eve;la galette des Rois|Epiphany cake;Pâques|Easter;fêter|to celebrate;le défilé|parade;la tradition|tradition;le feu d'artifice|fireworks",
    ],
    // ---------- Year 10 ----------
    [
      10,
      "Relationships",
      "❤️",
      "s'entendre bien|to get on well;se disputer|to argue;la confiance|trust;le soutien|support;compréhensif|understanding;jaloux|jealous;l'amitié|friendship;le mariage|marriage",
    ],
    [
      10,
      "Wellbeing",
      "🧘",
      "la malbouffe|junk food;le stress|stress;dormir|to sleep;rester en forme|to keep fit;éviter|to avoid;nocif|harmful;la santé|health;faire du sport|to do sport",
    ],
    [
      10,
      "Media",
      "🎬",
      "la série|TV series;la comédie|comedy;le concert|concert;le billet|ticket;passionnant|exciting;l'intrigue|plot;le chanteur|singer;le film|film",
    ],
    [
      10,
      "School rules",
      "🏫",
      "l'uniforme|uniform;les règles|rules;c'est interdit|it is forbidden;il faut|one must;réussir|to pass;échouer|to fail;l'examen|exam;la matière|subject",
    ],
    [
      10,
      "Imperfect",
      "🧸",
      "je jouais|I used to play;j'habitais|I used to live;j'avais|I used to have;j'allais|I used to go;je voyais|I used to see;j'étais|I used to be;toujours|always;avant|before",
    ],
    // ---------- Year 11 ----------
    [
      11,
      "Tourism",
      "🧳",
      "l'hébergement|accommodation;réserver|to book;le vol|flight;la valise|suitcase;le retard|delay;se plaindre|to complain;le paysage|landscape;inoubliable|unforgettable",
    ],
    [
      11,
      "Environment",
      "🌍",
      "l'environnement|environment;le changement climatique|climate change;la pollution|pollution;recycler|to recycle;économiser l'énergie|to save energy;protéger|to protect;les déchets|rubbish;on devrait|one should",
    ],
    [
      11,
      "Social issues",
      "🤲",
      "la pauvreté|poverty;le bénévolat|volunteering;l'égalité|equality;le racisme|racism;donner|to donate;collecter de l'argent|to raise money;l'inégalité|inequality;l'association caritative|charity",
    ],
    [
      11,
      "Future work",
      "🎓",
      "l'université|university;l'année sabbatique|gap year;le stage|work experience;postuler|to apply;la carrière|career;je travaillerai|I will work;j'étudierai|I will study;le bac|French A levels",
    ],
    [
      11,
      "Higher grammar",
      "🚀",
      "si j'avais|if I had;je voyagerais|I would travel;ce serait|it would be;j'aimerais|I would like;quand je serai grand|when I am older;j'espère que|I hope that;si seulement|if only;pour que|so that",
    ],
    // ---------- Year 12 ----------
    [
      12,
      "Changing family",
      "👪",
      "la famille monoparentale|single-parent family;le divorce|divorce;la natalité|birth rate;le vieillissement|ageing;l'équilibre vie privée-vie professionnelle|work-life balance;les valeurs|values;le fossé des générations|generation gap;le mariage|marriage",
    ],
    [
      12,
      "Digital world",
      "🌐",
      "la fracture numérique|digital divide;la vie privée|privacy;les données personnelles|personal data;les fausses informations|fake news;la dépendance|addiction;le télétravail|remote working;diffuser|to spread;cependant|however",
    ],
    [
      12,
      "Equal rights",
      "⚖️",
      "l'égalité des sexes|gender equality;l'écart salarial|pay gap;les droits de l'homme|human rights;la discrimination|discrimination;lutter pour|to fight for;atteindre|to achieve;malgré|in spite of;la loi|law",
    ],
    [
      12,
      "Culture",
      "🏛️",
      "le patrimoine|heritage;la francophonie|the French-speaking world;l'architecture|architecture;les peuples autochtones|indigenous peoples;préserver|to preserve;le tourisme de masse|mass tourism;l'héritage|legacy;la culture populaire|popular culture",
    ],
    [
      12,
      "Advanced grammar",
      "🧠",
      "je ne pense pas que|I do not think that;il est possible que|it is possible that;bien que|although;par conséquent|therefore;en revanche|on the other hand;il faut noter que|it is worth noting that;j'aurais|I would have;en conclusion|in conclusion",
    ],
  ],
  verbs: [
    [
      "parler",
      "to speak",
      ["parle", "parles", "parle", "parlons", "parlez", "parlent"],
    ],
    [
      "finir",
      "to finish",
      ["finis", "finis", "finit", "finissons", "finissez", "finissent"],
    ],
    [
      "vendre",
      "to sell",
      ["vends", "vends", "vend", "vendons", "vendez", "vendent"],
    ],
    ["être", "to be", ["suis", "es", "est", "sommes", "êtes", "sont"]],
    ["avoir", "to have", ["ai", "as", "a", "avons", "avez", "ont"]],
    ["aller", "to go", ["vais", "vas", "va", "allons", "allez", "vont"]],
  ],
  pron: ["je", "tu", "il / elle", "nous", "vous", "ils / elles"],
  places: [
    ["Paris", "🗼", "Find the Eiffel Tower"],
    ["Nice", "🏖️", "Order food by the beach"],
    ["Lyon", "🚲", "Find the cycle route"],
    ["Marrakech", "🧺", "Shop at the market"],
    ["Guadeloupe", "🌿", "Protect the rainforest"],
    ["Dakar", "🎭", "Meet a musician"],
    ["Carcassonne", "🏰", "Complete the GCSE challenge"],
  ],
  storyLines: [
    [
      "Comment tu t'appelles ?",
      "What is your name?",
      ["Je m'appelle Harry", "J'ai faim"],
      "Je m'appelle Harry",
    ],
    [
      "Qu'est-ce que tu aimes faire ?",
      "What do you like doing?",
      ["J'aime jouer au football", "Le sac est rouge"],
      "J'aime jouer au football",
    ],
    [
      "Qu'est-ce que tu as fait hier ?",
      "What did you do yesterday?",
      ["J'ai joué au football", "Je vais jouer"],
      "J'ai joué au football",
    ],
    [
      "Qu'est-ce que tu vas faire demain ?",
      "What are you going to do tomorrow?",
      ["Je vais étudier", "J'ai étudié hier"],
      "Je vais étudier",
    ],
  ],
  stories: [
    ["🏫", "First day at school", "Meet a new friend."],
    ["🍽️", "At the café", "Order lunch."],
    ["🎟️", "Lost in Paris", "Ask for directions."],
  ],
  sentences: [
    ["J'aime jouer au football", "I like playing football"],
    [
      "Je vais étudier le français demain",
      "I am going to study French tomorrow",
    ],
    [
      "Hier je suis allé au cinéma avec mon frère",
      "Yesterday I went to the cinema with my brother",
    ],
    ["Je veux acheter un t-shirt rouge", "I want to buy a red t-shirt"],
    ["L'année prochaine je vais voyager", "Next year I am going to travel"],
  ],
  grammar: {
    7: [
      ["le / la", "masculine / feminine articles"],
      ["j'aime + le / la / les", "saying what you like"],
      ["vert / verte", "adjective agreement"],
    ],
    8: [
      ["je parle / tu parles", "present -er endings"],
      ["je me lève / tu te lèves", "reflexive verbs"],
      ["j'ai visité / je suis allé", "perfect tense"],
    ],
    9: [
      ["j'ai joué / j'ai acheté", "perfect tense with avoir"],
      ["je vais + infinitive", "near future"],
      ["parce que / cependant", "connectives"],
    ],
    10: [
      ["je jouais / j'habitais", "imperfect"],
      ["il faut / c'est interdit", "rules"],
      ["avant / maintenant", "past versus present"],
    ],
    11: [
      ["je voyagerais / ce serait", "conditional"],
      ["j'étudierai / je travaillerai", "future"],
      ["si j'avais / je voyagerais", "hypothetical sentences"],
    ],
    12: [
      ["je ne pense pas que ce soit", "subjunctive"],
      ["donc / bien que", "advanced linking"],
      ["j'aurais / j'aurais pu", "complex conditional"],
    ],
  },
  hints: (w) => [
    "C'est un mot français.",
    "Il commence par " + w.es[0].toUpperCase() + ".",
    "Il a " + w.es.length + " lettres.",
    "En anglais : " + w.en,
  ],
};
