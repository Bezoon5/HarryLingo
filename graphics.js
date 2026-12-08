/* HarryLingo v14 – illustrated scenes for the home screens (inline SVG, no images to load) */
(function () {
  const bunting = (cols) =>
    '<path d="M0 10 Q80 34 160 10 T320 10" fill="none" stroke="#6b5b4b" stroke-width="1.2" opacity=".6"/>' +
    [20, 60, 100, 140, 180, 220, 260, 300]
      .map((x, i) => {
        const y =
          10 + 12 * Math.sin((x / 160) * Math.PI) * (x < 160 ? 1 : -1) * 0 + 0;
        const dy = Math.round(11 + 9 * Math.sin((x / 80) * Math.PI));
        return (
          '<polygon points="' +
          (x - 9) +
          "," +
          (dy - 3) +
          " " +
          (x + 9) +
          "," +
          (dy - 3) +
          " " +
          x +
          "," +
          (dy + 15) +
          '" fill="' +
          cols[i % cols.length] +
          '"/>'
        );
      })
      .join("");
  const house = (x, y, w, h, roof, door) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="#fffaf0"/>' +
    '<polygon points="' +
    (x - 4) +
    "," +
    y +
    " " +
    (x + w / 2) +
    "," +
    (y - 14) +
    " " +
    (x + w + 4) +
    "," +
    y +
    '" fill="' +
    roof +
    '"/>' +
    '<path d="M' +
    (x + w / 2 - 6) +
    " " +
    (y + h) +
    "v-16a6 6 0 0 1 12 0v16z" +
    '" fill="' +
    door +
    '"/>' +
    '<rect x="' +
    (x + 5) +
    '" y="' +
    (y + 8) +
    '" width="8" height="9" rx="4" fill="#4a86c8"/>';
  const ES =
    '<defs><linearGradient id="gEs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd37a"/><stop offset="1" stop-color="#ffefc9"/></linearGradient></defs>' +
    '<rect width="320" height="140" fill="url(#gEs)"/>' +
    '<g transform="translate(250 44)"><g stroke="#f7a623" stroke-width="3" stroke-linecap="round">' +
    [0, 45, 90, 135, 180, 225, 270, 315]
      .map(
        (a) =>
          '<line x1="0" y1="-26" x2="0" y2="-36" transform="rotate(' +
          a +
          ')"/>',
      )
      .join("") +
    '</g><circle r="21" fill="#ffc83d"/></g>' +
    bunting(["#aa151b", "#f1bf00"]) +
    '<path d="M0 112 Q70 84 140 106 T320 98 V140 H0Z" fill="#e0a56b"/>' +
    house(30, 76, 54, 46, "#c4572f", "#aa151b") +
    house(96, 88, 44, 34, "#d36a3a", "#2f6fb5") +
    house(148, 70, 60, 52, "#b94a28", "#f1bf00") +
    '<rect x="222" y="62" width="14" height="60" fill="#fffaf0"/><polygon points="220,62 229,48 238,62" fill="#c4572f"/><path d="M225 82a4 6 0 0 1 8 0v8h-8z" fill="#3a5f8f"/>' +
    '<rect x="0" y="120" width="320" height="20" fill="#d89a5c"/>' +
    '<g transform="translate(278 98)"><rect x="-2" y="8" width="4" height="16" fill="#7a4a2a"/><circle r="16" cy="0" fill="#3f8f3f"/><circle cx="-6" cy="-3" r="3.2" fill="#ff8a1f"/><circle cx="6" cy="2" r="3.2" fill="#ff8a1f"/><circle cx="0" cy="-9" r="3.2" fill="#ff8a1f"/></g>' +
    '<g transform="translate(18 112) rotate(-18)"><ellipse cx="0" cy="8" rx="11" ry="13" fill="#b5651d"/><circle cx="0" cy="8" r="4" fill="#4a2a10"/><rect x="-2" y="-18" width="4" height="22" fill="#6b3d17"/></g>';
  const FR =
    '<defs><linearGradient id="gFr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc4f2"/><stop offset="1" stop-color="#fbe2d3"/></linearGradient></defs>' +
    '<rect width="320" height="140" fill="url(#gFr)"/>' +
    '<ellipse cx="60" cy="34" rx="26" ry="9" fill="#fff" opacity=".85"/><ellipse cx="78" cy="30" rx="16" ry="8" fill="#fff" opacity=".85"/>' +
    '<ellipse cx="270" cy="52" rx="22" ry="8" fill="#fff" opacity=".8"/>' +
    bunting(["#0055a4", "#ffffff", "#ef4135"]) +
    '<g fill="#3d4b73"><polygon points="132,126 147,84 151,62 155,44 160,16 165,44 169,62 173,84 188,126 178,126 160,98 142,126"/>' +
    '<rect x="146" y="84" width="28" height="4"/><rect x="150" y="62" width="20" height="3.5"/><rect x="154" y="44" width="12" height="3"/></g>' +
    '<path d="M149 126 Q160 100 171 126" fill="none" stroke="#3d4b73" stroke-width="2"/>' +
    '<g stroke="#fbe2d3" stroke-width="1" opacity=".7"><line x1="151" y1="66" x2="169" y2="84"/><line x1="169" y1="66" x2="151" y2="84"/></g>' +
    '<rect x="14" y="70" width="78" height="52" fill="#f1e6d2"/><polygon points="8,70 53,48 98,70" fill="#59647f"/>' +
    [24, 46, 68]
      .map(
        (x) =>
          '<rect x="' +
          x +
          '" y="80" width="10" height="16" rx="1" fill="#6f8fb8"/><rect x="' +
          (x - 2) +
          '" y="96" width="14" height="2" fill="#3d4b73"/>',
      )
      .join("") +
    '<rect x="206" y="84" width="100" height="38" fill="#f1e6d2"/>' +
    '<path d="M200 84 h112 l-8 -16 h-96z" fill="#ef4135"/>' +
    [0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          '<path d="M' +
          (204 + i * 18.6) +
          " 84 l-2 -16 h9.3 l1 16z" +
          '" fill="#fff" opacity=".92"/>',
      )
      .join("") +
    '<rect x="214" y="98" width="30" height="24" fill="#6f8fb8" opacity=".6"/>' +
    '<circle cx="272" cy="106" r="9" fill="#fff" stroke="#8a5a2b" stroke-width="2"/><rect x="271" y="112" width="2" height="10" fill="#8a5a2b"/>' +
    '<rect x="0" y="122" width="320" height="18" fill="#c9bfae"/>' +
    '<g transform="translate(112 126) rotate(-12)"><rect x="0" y="-5" width="34" height="9" rx="4.5" fill="#d9a35a"/><path d="M5 -5 l3 9 M13 -5 l3 9 M21 -5 l3 9" stroke="#b9792b" stroke-width="1.2"/></g>' +
    '<g transform="translate(60 128)"><path d="M0 0 q8 -12 22 -6 q8 4 6 12 q-14 4 -28 -6z" fill="#e8b45a"/><path d="M6 -3 q6 6 14 2" stroke="#c88a2e" stroke-width="1.2" fill="none"/></g>';
  const wrap = (inner, vb, cls) =>
    '<svg class="scene ' +
    (cls || "") +
    '" viewBox="' +
    vb +
    '" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">' +
    inner +
    "</svg>";
  window.SCENES = {
    es: wrap(ES, "0 0 320 140", "scene-es"),
    fr: wrap(FR, "0 0 320 140", "scene-fr"),
    both: wrap(
      "<g>" +
        ES.replace(/gEs/g, "gEs2") +
        '</g><g transform="translate(320)">' +
        FR.replace(/gFr/g, "gFr2") +
        "</g>",
      "0 0 640 140",
      "scene-both",
    ),
  };
})();
