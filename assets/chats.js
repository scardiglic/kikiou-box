// ============================================================
//  Kikiou-Box — personnages et dessin des chats
//  Fichier partage entre la page de jeu et la galerie.
// ============================================================

const EXPRESSIONS = [
  { nom: "Curieux",   robe: "#fff4e6", yeux: "ouverts",     bouche: "w",       extra: "" },
  { nom: "Content",   robe: "#ffe8d6", yeux: "heureux",     bouche: "sourire", extra: "" },
  { nom: "Endormi",   robe: "#e8e4f0", yeux: "fermes",      bouche: "ron",     extra: "zzz" },
  { nom: "Amoureux",  robe: "#ffe0ec", yeux: "coeurs",      bouche: "w",       extra: "coeurs" },
  { nom: "Fâché",     robe: "#f5d0c5", yeux: "faches",      bouche: "fronce",  extra: "fumee" },
  { nom: "Satisfait", robe: "#d9f0e0", yeux: "heureux",     bouche: "sourire", extra: "" },
  { nom: "Triste",    robe: "#d6e4ff", yeux: "tristes",     bouche: "moue",    extra: "larme" },
  { nom: "Roi",       robe: "#fff0c2", yeux: "ouverts",     bouche: "sourire", extra: "couronne" },
  { nom: "Savant",    robe: "#e4dcff", yeux: "ouverts",     bouche: "plat",    extra: "lunettes" },
  { nom: "Riche",     robe: "#d4f5dc", yeux: "dollars",     bouche: "sourire", extra: "" },
  { nom: "Effrayé",   robe: "#efe0ff", yeux: "ecarquilles", bouche: "o",       extra: "" },
  { nom: "Noir",      robe: "#3a3a4a", yeux: "ouverts",     bouche: "w",       extra: "" },
  { nom: "Étoilé",    robe: "#fff6cc", yeux: "etoiles",     bouche: "o",       extra: "" },
  { nom: "Fantôme",   robe: "#dcdce4", yeux: "fermes",      bouche: "plat",    extra: "halo" },
  { nom: "Furieux",   robe: "#ffd0c5", yeux: "faches",      bouche: "crocs",   extra: "fumee" },
  { nom: "Zen",       robe: "#d0f0ee", yeux: "fermes",      bouche: "sourire", extra: "" },
  { nom: "Gourmand",  robe: "#ffe0c2", yeux: "heureux",     bouche: "langue",  extra: "poisson" },
  { nom: "Boudeur",   robe: "#d8d8e0", yeux: "tristes",     bouche: "moue",    extra: "" },
  { nom: "Excité",    robe: "#fff0a8", yeux: "etoiles",     bouche: "sourire", extra: "eclair" },
  { nom: "Timide",    robe: "#ffd9e8", yeux: "fermes",      bouche: "w",       extra: "rougeur" },
  { nom: "Sérieux",   robe: "#c8d4e0", yeux: "ouverts",     bouche: "plat",    extra: "lunettes" },
  { nom: "Pirate",    robe: "#e0c8a8", yeux: "faches",      bouche: "crocs",   extra: "bandeau" },
  { nom: "Fatigué",   robe: "#d4dce4", yeux: "fermes",      bouche: "plat",    extra: "larme" },
  { nom: "Fier",      robe: "#d4f0d8", yeux: "heureux",     bouche: "sourire", extra: "" },
  { nom: "Chapeau",   robe: "#ffe0d0", yeux: "ouverts",     bouche: "w",       extra: "chapeau" },
  // --- Édition Noël 2026 ---
  { nom: "Père Noël",   robe: "#e04b4b", yeux: "heureux",     bouche: "sourire", extra: "bonnet" },
  { nom: "Noël",        robe: "#c62828", yeux: "ouverts",     bouche: "sourire", extra: "bonnet" },
  { nom: "Flocon",      robe: "#e8f4ff", yeux: "etoiles",     bouche: "o",       extra: "flocon" },
  { nom: "Neige",       robe: "#f4faff", yeux: "heureux",     bouche: "sourire", extra: "flocon" },
  { nom: "Cadeau",      robe: "#2e9e5b", yeux: "heureux",     bouche: "sourire", extra: "cadeau" },
  { nom: "Sapin",       robe: "#1f7a45", yeux: "ouverts",     bouche: "w",       extra: "sapin" },
  { nom: "Réveillon",   robe: "#8b2f4a", yeux: "coeurs",      bouche: "langue",  extra: "bonnet" },
  { nom: "Lutin",       robe: "#3a8f5f", yeux: "ecarquilles", bouche: "sourire", extra: "bonnet" },
  // --- Spécial Noël 2026 (série 2) ---
  { nom: "Bûche",        robe: "#b06a2c", yeux: "heureux",     bouche: "sourire", extra: "bougie" },
  { nom: "Guirlande",    robe: "#d94f70", yeux: "etoiles",     bouche: "sourire", extra: "guirlande" },
  { nom: "Clochette",    robe: "#ffd700", yeux: "heureux",     bouche: "o",       extra: "clochette" },
  { nom: "Chocolat",     robe: "#5a3a24", yeux: "fermes",      bouche: "langue",  extra: "tasse" },
  { nom: "Traîneau",     robe: "#4a6b8a", yeux: "ouverts",     bouche: "sourire", extra: "traineau" },
  { nom: "Bonhomme",     robe: "#f4faff", yeux: "ouverts",     bouche: "w",       extra: "echarpe" },
  { nom: "Étoile",       robe: "#ffe066", yeux: "etoiles",     bouche: "sourire", extra: "etoile" },
  { nom: "Festin",       robe: "#ffe8d6", yeux: "heureux",     bouche: "langue",  extra: "festin" },
  { nom: "Houx",         robe: "#2e7d32", yeux: "ouverts",     bouche: "sourire", extra: "houx" },
  { nom: "Casse-Noix",   robe: "#e8c9a0", yeux: "faches",      bouche: "crocs",   extra: "chapeau" },
  { nom: "Mère Noël",    robe: "#e04b4b", yeux: "heureux",     bouche: "sourire", extra: "echarpe" },
  { nom: "Renne",        robe: "#8b6b4a", yeux: "ouverts",     bouche: "w",       extra: "bois" },
  { nom: "Cheminée",     robe: "#5a4a42", yeux: "fermes",      bouche: "sourire", extra: "fumee" },
  { nom: "Boule",        robe: "#4dabf7", yeux: "ouverts",     bouche: "o",       extra: "boule" },
  { nom: "Pain d'épice", robe: "#c98a4b", yeux: "heureux",     bouche: "sourire", extra: "boutons" },
  { nom: "Igloo",        robe: "#e8f4ff", yeux: "ouverts",     bouche: "plat",    extra: "flocon" },
  { nom: "Marshmallow",  robe: "#fffaf0", yeux: "heureux",     bouche: "sourire", extra: "tasse" },
  { nom: "Grelots",      robe: "#ffd700", yeux: "heureux",     bouche: "sourire", extra: "clochette" },
  { nom: "Blizzard",     robe: "#cfe6f7", yeux: "ecarquilles", bouche: "o",       extra: "flocon" },
  { nom: "Père Fouettard", robe: "#6b2d3a", yeux: "faches",    bouche: "fronce",  extra: "chapeau" },
  { nom: "Bougie",       robe: "#6b5a8a", yeux: "fermes",      bouche: "sourire", extra: "bougie" },
  { nom: "Emballage",    robe: "#e04b4b", yeux: "ouverts",     bouche: "sourire", extra: "cadeau" },
  { nom: "Sapin doré",   robe: "#1f7a45", yeux: "etoiles",     bouche: "sourire", extra: "sapin" },
  { nom: "Nuit étoilée", robe: "#2a2a4a", yeux: "etoiles",     bouche: "w",       extra: "etoile" },
  { nom: "Nouvel An",    robe: "#c9a227", yeux: "heureux",     bouche: "sourire", extra: "guirlande" },
];

function ombrir(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function estSombre(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (r * 0.299 + g * 0.587 + b * 0.114) < 128;
}

// Luminance relative (WCAG) — sert a mesurer la visibilite d'un decor sur la robe.
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [((n >> 16) & 255), ((n >> 8) & 255), (n & 255)].map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

// Ratio de contraste WCAG entre deux couleurs (1 = identiques, 21 = noir/blanc).
function ratioContraste(a, b) {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Choisit, parmi des variantes, celle qui se detache le mieux de la robe.
// Les decors a couleur fixe (sapin vert, boule bleue...) devenaient invisibles
// sur une robe de teinte proche : cette fonction garantit un contraste minimum.
// Si aucune variante n'atteint le seuil, on en FABRIQUE une (eclaircie ou
// assombrie) plutot que de se rabattre sur la moins pire.
function visibleSur(robe, variantes, minimum) {
  const seuil = minimum || 2.5;
  let meilleure = variantes[0], meilleurRatio = -1;
  for (const v of variantes) {
    const r = ratioContraste(v, robe);
    if (r >= seuil) return v;              // la premiere qui suffit
    if (r > meilleurRatio) { meilleurRatio = r; meilleure = v; }
  }
  // Aucune ne convient : eclaircir ou assombrir la meilleure candidate.
  let c = meilleure;
  for (let i = 0; i < 8; i++) {
    const clair = eclaircir(c, 1.35);
    const fonce = ombrir(c, 0.72);
    if (ratioContraste(clair, robe) >= seuil) return clair;
    if (ratioContraste(fonce, robe) >= seuil) return fonce;
    c = ratioContraste(clair, robe) > ratioContraste(fonce, robe) ? clair : fonce;
  }
  return c;
}

function eclaircir(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Variantes claires / moyennes / foncees d'un decor, selon la robe.
// Renvoie une couleur de trait ET de remplissage qui tranchent sur la robe.
function tons(robe, clair, moyen, fonce) {
  const c = visibleSur(robe, [clair, moyen, fonce]);
  const f = visibleSur(robe, [fonce, moyen, clair]);
  return { trait: c, fond: f };
}

// viewBox 140 x 145
function dessinerChat(e) {
  const robe = e.robe;
  const robeOmbre = ombrir(robe, 0.88);
  const sombre = estSombre(robe);
  const trait = sombre ? "#e8e8f0" : "#4a4a55";
  const museau = sombre ? "#5a5a6a" : "#fffaf5";
  let s = "";

  if (e.extra === "halo") {
    s += '<ellipse cx="70" cy="18" rx="26" ry="7" fill="none" stroke="#ffe066" stroke-width="3.5" opacity=".9"/>';
  }
  if (e.extra === "fumee") {
    s += '<path d="M40 32 q-7 -11 2 -17 q-5 -9 4 -13" stroke="#ff9f43" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>';
    s += '<path d="M100 32 q7 -11 -2 -17 q5 -9 -4 -13" stroke="#ff9f43" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>';
  }
  if (e.extra === "eclair") {
    s += '<path d="M114 24 l-13 19 h9 l-8 17 17 -21 h-9z" fill="#ffe066"/>';
  }
  if (e.extra === "zzz") {
    s += '<text x="108" y="34" font-size="17" font-weight="bold" fill="#8ab4f8" opacity=".9">z</text>';
    s += '<text x="120" y="21" font-size="12" font-weight="bold" fill="#8ab4f8" opacity=".65">z</text>';
  }

  // queue
  s += '<path d="M102 116 q24 -4 22 -26 q-1 -11 -10 -13" stroke="' + robe + '" stroke-width="14" fill="none" stroke-linecap="round"/>';
  s += '<path d="M102 116 q24 -4 22 -26 q-1 -11 -10 -13" stroke="' + robeOmbre + '" stroke-width="4" fill="none" stroke-linecap="round" opacity=".3"/>';

  // corps
  s += '<ellipse cx="70" cy="114" rx="35" ry="27" fill="' + robe + '"/>';
  s += '<ellipse cx="53" cy="133" rx="11" ry="8" fill="' + robeOmbre + '"/>';
  s += '<ellipse cx="87" cy="133" rx="11" ry="8" fill="' + robeOmbre + '"/>';
  s += '<ellipse cx="53" cy="135" rx="4" ry="2.5" fill="#ffb8c8" opacity=".6"/>';
  s += '<ellipse cx="87" cy="135" rx="4" ry="2.5" fill="#ffb8c8" opacity=".6"/>';

  // oreilles
  s += '<path d="M31 48 L26 14 L59 37 Z" fill="' + robe + '"/>';
  s += '<path d="M36 46 L33 22 L53 38 Z" fill="#ffb8c8" opacity=".7"/>';
  s += '<path d="M109 48 L114 14 L81 37 Z" fill="' + robe + '"/>';
  s += '<path d="M104 46 L107 22 L87 38 Z" fill="#ffb8c8" opacity=".7"/>';

  // tete
  s += '<ellipse cx="70" cy="78" rx="43" ry="39" fill="' + robe + '"/>';
  s += '<ellipse cx="51" cy="59" rx="13" ry="9" fill="#ffffff" opacity="' + (sombre ? ".1" : ".4") + '"/>';

  // museau
  s += '<ellipse cx="70" cy="92" rx="25" ry="17" fill="' + museau + '"/>';

  // joues
  s += '<ellipse cx="35" cy="88" rx="10" ry="6" fill="#ff9eb5" opacity=".5"/>';
  s += '<ellipse cx="105" cy="88" rx="10" ry="6" fill="#ff9eb5" opacity=".5"/>';

  // moustaches
  s += '<path d="M45 89 h-15 M45 94 h-14 M45 99 h-13" stroke="' + trait + '" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>';
  s += '<path d="M95 89 h15 M95 94 h14 M95 99 h13" stroke="' + trait + '" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>';

  // yeux
  const xg = 52, xd = 88, yg = 73, yd = 73;
  if (e.yeux === "ouverts") {
    s += '<ellipse cx="' + xg + '" cy="' + yg + '" rx="8" ry="10.5" fill="#2a2a35"/>';
    s += '<ellipse cx="' + xd + '" cy="' + yd + '" rx="8" ry="10.5" fill="#2a2a35"/>';
    s += '<circle cx="' + (xg+2.5) + '" cy="' + (yg-4) + '" r="3.2" fill="#fff"/>';
    s += '<circle cx="' + (xd+2.5) + '" cy="' + (yd-4) + '" r="3.2" fill="#fff"/>';
    s += '<circle cx="' + (xg-2) + '" cy="' + (yg+3.5) + '" r="1.7" fill="#fff" opacity=".65"/>';
    s += '<circle cx="' + (xd-2) + '" cy="' + (yd+3.5) + '" r="1.7" fill="#fff" opacity=".65"/>';
  } else if (e.yeux === "heureux") {
    s += '<path d="M' + (xg-9) + ' ' + (yg+4) + ' q9 -12 18 0" stroke="#2a2a35" stroke-width="3.8" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + (xd-9) + ' ' + (yd+4) + ' q9 -12 18 0" stroke="#2a2a35" stroke-width="3.8" fill="none" stroke-linecap="round"/>';
  } else if (e.yeux === "fermes") {
    s += '<path d="M' + (xg-9) + ' ' + yg + ' q9 8 18 0" stroke="#2a2a35" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + (xd-9) + ' ' + yd + ' q9 8 18 0" stroke="#2a2a35" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  } else if (e.yeux === "ecarquilles") {
    s += '<circle cx="' + xg + '" cy="' + yg + '" r="11.5" fill="#fff"/>';
    s += '<circle cx="' + xd + '" cy="' + yd + '" r="11.5" fill="#fff"/>';
    s += '<circle cx="' + xg + '" cy="' + yg + '" r="5.5" fill="#2a2a35"/>';
    s += '<circle cx="' + xd + '" cy="' + yd + '" r="5.5" fill="#2a2a35"/>';
    s += '<circle cx="' + (xg+2) + '" cy="' + (yg-2) + '" r="2.2" fill="#fff"/>';
    s += '<circle cx="' + (xd+2) + '" cy="' + (yd-2) + '" r="2.2" fill="#fff"/>';
  } else if (e.yeux === "faches") {
    s += '<ellipse cx="' + xg + '" cy="' + (yg+3) + '" rx="7" ry="8" fill="#2a2a35"/>';
    s += '<ellipse cx="' + xd + '" cy="' + (yd+3) + '" rx="7" ry="8" fill="#2a2a35"/>';
    s += '<circle cx="' + (xg+2) + '" cy="' + (yg-0.5) + '" r="2.3" fill="#fff"/>';
    s += '<circle cx="' + (xd+2) + '" cy="' + (yd-0.5) + '" r="2.3" fill="#fff"/>';
    s += '<path d="M' + (xg-10) + ' ' + (yg-15) + ' l19 7" stroke="#2a2a35" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<path d="M' + (xd+10) + ' ' + (yd-15) + ' l-19 7" stroke="#2a2a35" stroke-width="3.5" stroke-linecap="round"/>';
  } else if (e.yeux === "tristes") {
    s += '<ellipse cx="' + xg + '" cy="' + (yg+2) + '" rx="7" ry="9" fill="#2a2a35"/>';
    s += '<ellipse cx="' + xd + '" cy="' + (yd+2) + '" rx="7" ry="9" fill="#2a2a35"/>';
    s += '<circle cx="' + (xg+2) + '" cy="' + (yg-1) + '" r="2.5" fill="#fff"/>';
    s += '<circle cx="' + (xd+2) + '" cy="' + (yd-1) + '" r="2.5" fill="#fff"/>';
    s += '<path d="M' + (xg-9) + ' ' + (yg-17) + ' l17 8" stroke="#2a2a35" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M' + (xd+9) + ' ' + (yd-17) + ' l-17 8" stroke="#2a2a35" stroke-width="3" stroke-linecap="round"/>';
  } else if (e.yeux === "coeurs") {
    s += '<path d="M' + xg + ' ' + (yg+5) + ' c-7.5 -7.5 -15 -1 -7.5 6.5 l7.5 7.5 7.5 -7.5 c7.5 -7.5 0 -14 -7.5 -6.5z" fill="#ff4d6d"/>';
    s += '<path d="M' + xd + ' ' + (yd+5) + ' c-7.5 -7.5 -15 -1 -7.5 6.5 l7.5 7.5 7.5 -7.5 c7.5 -7.5 0 -14 -7.5 -6.5z" fill="#ff4d6d"/>';
  } else if (e.yeux === "etoiles") {
    const etoile = (cx, cy) => 'M' + cx + ' ' + (cy-11) + ' l3.2 7.5 8 .7 -5.9 5.4 1.9 7.9 -7.2 -4.5 -7.2 4.5 1.9 -7.9 -5.9 -5.4 8 -.7z';
    s += '<path d="' + etoile(xg, yg) + '" fill="#ffd700"/>';
    s += '<path d="' + etoile(xd, yd) + '" fill="#ffd700"/>';
  } else if (e.yeux === "dollars") {
    s += '<text x="' + xg + '" y="' + (yg+9) + '" font-size="23" font-weight="bold" fill="#2e7d32" text-anchor="middle">$</text>';
    s += '<text x="' + xd + '" y="' + (yd+9) + '" font-size="23" font-weight="bold" fill="#2e7d32" text-anchor="middle">$</text>';
  }

  // nez
  s += '<path d="M70 86 l-5.5 5.5 h11 z" fill="#ff9eb5"/>';

  // bouche
  const yb = 99;
  if (e.bouche === "w") {
    s += '<path d="M62 ' + yb + ' q4 6 8 0 q4 6 8 0" stroke="#2a2a35" stroke-width="2.9" fill="none" stroke-linecap="round"/>';
  } else if (e.bouche === "sourire") {
    s += '<path d="M60 ' + yb + ' q10 9 20 0" stroke="#2a2a35" stroke-width="3" fill="none" stroke-linecap="round"/>';
  } else if (e.bouche === "ron") {
    s += '<ellipse cx="70" cy="' + (yb+2) + '" rx="5" ry="6" fill="#8b4a5a"/>';
  } else if (e.bouche === "o") {
    s += '<ellipse cx="70" cy="' + (yb+2) + '" rx="6" ry="7" fill="#8b4a5a"/>';
  } else if (e.bouche === "plat") {
    s += '<path d="M62 ' + (yb+2) + ' h16" stroke="#2a2a35" stroke-width="3" stroke-linecap="round"/>';
  } else if (e.bouche === "fronce") {
    s += '<path d="M60 ' + (yb+5) + ' q10 -8 20 0" stroke="#2a2a35" stroke-width="3" fill="none" stroke-linecap="round"/>';
  } else if (e.bouche === "moue") {
    s += '<path d="M63 ' + (yb+4) + ' q7 -6 14 0" stroke="#2a2a35" stroke-width="3" fill="none" stroke-linecap="round"/>';
  } else if (e.bouche === "crocs") {
    s += '<path d="M58 ' + (yb-2) + ' q12 14 24 0z" fill="#8b4a5a"/>';
    s += '<path d="M62 ' + (yb-2) + ' l4 6 4 -6z" fill="#fff"/>';
    s += '<path d="M74 ' + (yb-2) + ' l4 6 4 -6z" fill="#fff"/>';
  } else if (e.bouche === "langue") {
    s += '<path d="M60 ' + yb + ' q10 8 20 0" stroke="#2a2a35" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<ellipse cx="70" cy="' + (yb+7) + '" rx="7" ry="5" fill="#ff8fa3"/>';
  }

  if (e.extra === "lunettes") {
    s += '<circle cx="' + xg + '" cy="' + yg + '" r="13.5" fill="none" stroke="#3a4a5a" stroke-width="3.4"/>';
    s += '<circle cx="' + xd + '" cy="' + yd + '" r="13.5" fill="none" stroke="#3a4a5a" stroke-width="3.4"/>';
    s += '<path d="M' + (xg+13.5) + ' ' + yg + ' h' + (xd-xg-27) + '" stroke="#3a4a5a" stroke-width="3.4"/>';
    s += '<path d="M' + (xg-13.5) + ' ' + yg + ' l-11 -4" stroke="#3a4a5a" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M' + (xd+13.5) + ' ' + yd + ' l11 -4" stroke="#3a4a5a" stroke-width="3" stroke-linecap="round"/>';
    s += '<ellipse cx="' + (xg-3) + '" cy="' + (yg-5) + '" rx="4.5" ry="2.8" fill="#fff" opacity=".4"/>';
    s += '<ellipse cx="' + (xd-3) + '" cy="' + (yd-5) + '" rx="4.5" ry="2.8" fill="#fff" opacity=".4"/>';
  }
  if (e.extra === "couronne") {
    s += '<path d="M42 36 l8 17 8 -14 12 14 8 -14 8 17 8 -17 -7 30 h-38z" fill="#ffd700" stroke="#d4a017" stroke-width="1.8"/>';
    s += '<circle cx="70" cy="40" r="3.5" fill="#ff4d6d"/>';
    s += '<circle cx="52" cy="44" r="2.5" fill="#4dabf7"/>';
    s += '<circle cx="88" cy="44" r="2.5" fill="#51cf66"/>';
  }
  if (e.extra === "chapeau") {
    const feutre = visibleSur(robe, ["#3a3a4a", "#4a4a5a", "#d8d8e0"], 2.2);
    const feutreF = visibleSur(robe, ["#4a4a5a", "#5a5a6a", "#ffffff"], 2.2);
    s += '<ellipse cx="70" cy="44" rx="41" ry="8" fill="' + feutre + '"/>';
    s += '<path d="M48 44 q0 -31 22 -31 q22 0 22 31z" fill="' + feutreF + '"/>';
    s += '<rect x="48" y="36" width="44" height="7" fill="' + visibleSur(robe, ["#ff6b35", "#ffd700", "#ffffff"], 2.2) + '"/>';
  }
  if (e.extra === "bandeau") {
    s += '<path d="M27 64 q43 -13 86 0 l0 9 q-43 -13 -86 0z" fill="#2a2a35"/>';
    s += '<circle cx="33" cy="70" r="3.5" fill="#ffd700"/>';
  }
  if (e.extra === "larme") {
    s += '<path d="M36 93 q5 12 0 17 q-6 -5 0 -17z" fill="#58a6ff"/>';
  }
  if (e.extra === "coeurs") {
    s += '<path d="M114 42 c-5.5 -5.5 -12 -1 -5.5 5.5 l5.5 5.5 5.5 -5.5 c6.5 -6.5 0 -11 -5.5 -5.5z" fill="#ff4d6d" opacity=".9"/>';
    s += '<path d="M25 48 c-4.5 -4.5 -10 -1 -4.5 4.5 l4.5 4.5 4.5 -4.5 c5.5 -5.5 0 -9 -4.5 -4.5z" fill="#ff4d6d" opacity=".6"/>';
  }
  if (e.extra === "poisson") {
    s += '<path d="M104 108 q11 -9 20 0 q-11 9 -20 0z" fill="#7fb8e8"/>';
    s += '<path d="M124 108 l9 -7 v14z" fill="#5a98d0"/>';
    s += '<circle cx="110" cy="106" r="1.7" fill="#1a1a1a"/>';
  }
  if (e.extra === "rougeur") {
    s += '<ellipse cx="33" cy="86" rx="14" ry="9" fill="#ff6b8a" opacity=".32"/>';
    s += '<ellipse cx="107" cy="86" rx="14" ry="9" fill="#ff6b8a" opacity=".32"/>';
  }

  // --- Édition Noël 2026 ---
  if (e.extra === "bonnet") {
    // Bonnet de père Noël : dôme rouge + bandeau blanc + pompon.
    // Le rouge est adapte si la robe est rouge (sinon le bonnet disparait).
    const rouge = visibleSur(robe, ["#d32f2f", "#8b0000", "#ff6b6b"], 2.2);
    const bande = visibleSur(rouge, ["#ffffff", "#fff4e6", "#2a2a35"], 2.2);
    s += '<path d="M28 48 q0 -44 42 -44 q42 0 42 44z" fill="' + rouge + '"/>';
    s += '<path d="M28 48 q42 -12 84 0 l0 -9 q-42 -12 -84 0z" fill="' + bande + '"/>';
    s += '<circle cx="112" cy="6" r="11" fill="' + bande + '"/>';
    s += '<path d="M40 22 q30 -14 60 0" stroke="' + bande + '" stroke-width="3" fill="none" opacity=".55"/>';
  }
  if (e.extra === "flocon") {
    // Flocon de neige : 3 axes croisés. Bleu clair, assombri si la robe est claire.
    const flC = visibleSur(robe, ["#8ecdf5", "#2c7fb8", "#0b3d5c"], 2.2);
    const fl = (cx, cy, r) =>
      '<g stroke="' + flC + '" stroke-width="2.6" stroke-linecap="round" opacity=".95">' +
      '<path d="M' + cx + ' ' + (cy - r) + ' V' + (cy + r) + '"/>' +
      '<path d="M' + (cx - r * 0.87) + ' ' + (cy - r * 0.5) + ' L' + (cx + r * 0.87) + ' ' + (cy + r * 0.5) + '"/>' +
      '<path d="M' + (cx + r * 0.87) + ' ' + (cy - r * 0.5) + ' L' + (cx - r * 0.87) + ' ' + (cy + r * 0.5) + '"/>' +
      '</g>';
    s += fl(26, 32, 11);
    s += fl(114, 30, 9);
  }
  if (e.extra === "cadeau") {
    // Petit paquet cadeau tenu sur le côté. Rouge adapte + ruban dore.
    const rouge = visibleSur(robe, ["#e04b4b", "#8b0000", "#ff7b7b"], 2.2);
    const ruban = visibleSur(rouge, ["#ffd700", "#fff4e6"], 2.0);
    s += '<rect x="99" y="103" width="30" height="26" rx="3" fill="' + rouge + '"/>';
    s += '<rect x="110" y="103" width="8" height="26" fill="' + ruban + '"/>';
    s += '<rect x="99" y="113" width="30" height="7" fill="' + ruban + '"/>';
    s += '<path d="M114 103 q-9 -11 -2 -13 q5 -1 2 13z" fill="' + ruban + '"/>';
    s += '<path d="M114 103 q9 -11 2 -13 q-5 -1 -2 13z" fill="' + ruban + '"/>';
  }
  if (e.extra === "sapin") {
    // Sapin miniature : vert adapte (invisible sur une robe verte sinon).
    const v1 = visibleSur(robe, ["#2e7d32", "#0b3d1c", "#7ed957"], 2.2);
    const v2 = visibleSur(robe, ["#388e3c", "#124a24", "#9be36b"], 2.2);
    const v3 = visibleSur(robe, ["#43a047", "#1b5e20", "#b4f08a"], 2.2);
    const etoileC = visibleSur(robe, ["#ffd700", "#fff4e6"], 2.0);
    const bouleC = visibleSur(robe, ["#e04b4b", "#ffffff"], 2.0);
    const tronc = visibleSur(robe, ["#8b5a2b", "#d8b48a", "#3a2a1a"], 2.2);
    s += '<rect x="116" y="126" width="8" height="7" fill="' + tronc + '"/>';
    s += '<path d="M120 96 l13 17 h-26z" fill="' + v1 + '"/>';
    s += '<path d="M120 107 l15 19 h-30z" fill="' + v2 + '"/>';
    s += '<path d="M120 118 l17 21 h-34z" fill="' + v3 + '"/>';
    s += '<circle cx="120" cy="94" r="3.4" fill="' + etoileC + '"/>';
    s += '<circle cx="112" cy="114" r="2.2" fill="' + bouleC + '"/>';
    s += '<circle cx="128" cy="120" r="2.2" fill="' + bouleC + '"/>';
  }
  if (e.extra === "bougie") {
    // Bougie allumée : corps + flamme + halo. Corps et flamme adaptes a la robe.
    const corps = visibleSur(robe, ["#fff4e6", "#c9b8a0", "#2a2a35"], 2.2);
    const flamme = visibleSur(robe, ["#ff9f43", "#d62828", "#ffe066"], 2.2);
    s += '<rect x="106" y="106" width="13" height="26" rx="2" fill="' + corps + '"/>';
    s += '<rect x="106" y="106" width="13" height="5" fill="' + visibleSur(robe, ["#e8dcc8", "#8b5a3c", "#2a2a35", "#ffffff"], 2.2) + '"/>';
    s += '<ellipse cx="112.5" cy="99" rx="5" ry="9" fill="' + flamme + '"/>';
    s += '<ellipse cx="112.5" cy="101" rx="2.6" ry="5" fill="' + visibleSur(flamme, ["#ffe066", "#fff4e6", "#2a2a35"], 2.2) + '"/>';
    s += '<ellipse cx="112.5" cy="97" rx="10" ry="14" fill="' + flamme + '" opacity=".22"/>';
  }
  if (e.extra === "guirlande") {
    // Guirlande d'ampoules : couleurs choisies pour trancher sur la robe.
    const fil = visibleSur(robe, ["#2e7d32", "#0b3d1c", "#d8d8e0"], 2.0);
    s += '<path d="M24 34 q46 22 92 0" stroke="' + fil + '" stroke-width="2.6" fill="none"/>';
    const palettes = [
      ["#ff4d6d", "#8b0000", "#ff9eb5"],
      ["#ffd700", "#8b6b00", "#fff4e6"],
      ["#4dabf7", "#0b3d5c", "#a8d8ff"],
      ["#51cf66", "#0b3d1c", "#b4f08a"],
    ];
    const pos = [[38, 40], [57, 46], [76, 46], [95, 40]];
    pos.forEach((p, i) => {
      const c = visibleSur(robe, palettes[i], 2.2);
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.6" fill="' + c + '"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7.5" fill="' + c + '" opacity=".25"/>';
    });
  }
  if (e.extra === "clochette") {
    // Clochette dorée : or adapte (devient cuivre si la robe est jaune).
    const or = visibleSur(robe, ["#ffd700", "#b8860b", "#8b6b00"], 2.2);
    const orF = visibleSur(robe, ["#d4a017", "#6b4f00", "#ffe066"], 2.0);
    s += '<path d="M104 96 q0 -16 10 -16 q10 0 10 16 q0 4 4 6 h-28 q4 -2 4 -6z" fill="' + or + '" stroke="' + orF + '" stroke-width="1.6"/>';
    s += '<circle cx="114" cy="105" r="3" fill="' + orF + '"/>';
    s += '<rect x="111" y="76" width="6" height="5" rx="1.5" fill="' + orF + '"/>';
  }
  if (e.extra === "tasse") {
    // Tasse fumante : blanche, grise si la robe est claire.
    const tasse = visibleSur(robe, ["#ffffff", "#b8b8c4", "#2a2a35"], 2.2);
    s += '<path d="M100 110 h26 v16 q0 6 -6 6 h-14 q-6 0 -6 -6z" fill="' + tasse + '"/>';
    s += '<path d="M126 114 q8 0 8 6 q0 6 -8 6" stroke="' + tasse + '" stroke-width="3" fill="none"/>';
    s += '<ellipse cx="113" cy="110" rx="13" ry="3.4" fill="' + visibleSur(robe, ["#8b5a3c", "#3a2a1a", "#ffffff"], 2.2) + '"/>';
    const vapeur = visibleSur(robe, ["#d8d8e0", "#6e7681", "#ffffff"], 2.0);
    s += '<path d="M108 104 q-3 -6 1 -9 M118 104 q3 -6 -1 -9" stroke="' + vapeur + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>';
  }
  if (e.extra === "traineau") {
    // Traîneau : rouge adapte + patins bruns.
    const rouge = visibleSur(robe, ["#c62828", "#7a0f0f", "#ff7b7b"], 2.2);
    const rougeF = visibleSur(robe, ["#a01f1f", "#ffffff", "#ffd700", "#2a2a35"], 2.2);
    const patin = visibleSur(robe, ["#8b5a2b", "#3a2a1a", "#d8b48a"], 2.0);
    s += '<path d="M96 116 h34 v12 h-34z" fill="' + rouge + '"/>';
    s += '<path d="M96 128 q0 7 8 7 h30" stroke="' + patin + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
    s += '<path d="M102 116 v-9 h22 v9" fill="' + rougeF + '"/>';
    s += '<path d="M100 109 q16 -11 28 0" stroke="' + visibleSur(rouge, ["#ffd700", "#fff4e6"], 1.8) + '" stroke-width="2.4" fill="none"/>';
  }
  if (e.extra === "echarpe") {
    // Écharpe rayée : rouge adapte + rayures qui tranchent dessus.
    const ech = visibleSur(robe, ["#e04b4b", "#7a0f0f", "#ff9eb5"], 2.2);
    const ray = visibleSur(ech, ["#ffffff", "#fff4e6", "#2a2a35"], 2.2);
    s += '<path d="M42 110 q28 11 56 0 l0 11 q-28 11 -56 0z" fill="' + ech + '"/>';
    s += '<rect x="52" y="113" width="7" height="7" fill="' + ray + '" opacity=".9"/>';
    s += '<rect x="72" y="116" width="7" height="7" fill="' + ray + '" opacity=".9"/>';
    s += '<path d="M96 118 q7 12 2 22 l-9 -2 q4 -10 0 -18z" fill="' + ech + '"/>';
  }
  if (e.extra === "etoile") {
    // Grande étoile scintillante : jaune adapte (cuivre/orange si robe jaune).
    const or = visibleSur(robe, ["#ffd700", "#b8860b", "#8b6b00"], 2.2);
    const orB = visibleSur(robe, ["#e6b800", "#6b4f00", "#fff4e6"], 2.0);
    const et = (cx, cy, r) => {
      let p = "";
      for (let i = 0; i < 5; i++) {
        const a1 = -Math.PI / 2 + i * 2 * Math.PI / 5;
        const a2 = a1 + Math.PI / 5;
        p += (i === 0 ? "M" : "L") + (cx + r * Math.cos(a1)).toFixed(1) + " " + (cy + r * Math.sin(a1)).toFixed(1);
        p += " L" + (cx + r * 0.45 * Math.cos(a2)).toFixed(1) + " " + (cy + r * 0.45 * Math.sin(a2)).toFixed(1);
      }
      return p + "Z";
    };
    s += '<path d="' + et(114, 30, 15) + '" fill="' + or + '" stroke="' + orB + '" stroke-width="1.4"/>';
    s += '<path d="' + et(24, 40, 9) + '" fill="' + or + '" opacity=".85"/>';
  }
  if (e.extra === "festin") {
    // Cuisse de dinde : dorée, assombrie si la robe est claire.
    const dinde = visibleSur(robe, ["#c98a4b", "#7a4a1a", "#e8b878"], 2.2);
    const os = visibleSur(dinde, ["#fffaf0", "#2a2a35"], 2.2);
    s += '<path d="M100 106 q14 -8 22 2 q7 9 -3 15 q-12 7 -20 -3 q-5 -9 1 -14z" fill="' + dinde + '"/>';
    s += '<path d="M120 106 l8 -5 M122 111 l9 -3" stroke="' + os + '" stroke-width="3.4" stroke-linecap="round"/>';
  }
  if (e.extra === "houx") {
    // Feuilles de houx : vert adapte (invisible sur une robe verte sinon).
    const h1 = visibleSur(robe, ["#2e7d32", "#0b3d1c", "#7ed957"], 2.2);
    const h2 = visibleSur(robe, ["#388e3c", "#124a24", "#9be36b"], 2.2);
    const baie = visibleSur(robe, ["#e04b4b", "#8b0000", "#ff9eb5"], 2.2);
    s += '<path d="M100 100 q14 -9 22 0 q-9 12 -22 0z" fill="' + h1 + '"/>';
    s += '<path d="M112 112 q14 -9 22 0 q-9 12 -22 0z" fill="' + h2 + '"/>';
    s += '<circle cx="112" cy="104" r="3.2" fill="' + baie + '"/>';
    s += '<circle cx="118" cy="112" r="3.2" fill="' + baie + '"/>';
    s += '<circle cx="106" cy="110" r="2.6" fill="' + baie + '"/>';
  }
  if (e.extra === "bois") {
    // Bois de renne : bruns, clairs si la robe est sombre.
    const bois = visibleSur(robe, ["#8b6b4a", "#3a2a1a", "#d8b48a"], 2.2);
    s += '<path d="M36 40 q-9 -13 0 -20 M36 40 q-2 -15 7 -18 M36 40 q-13 -6 -15 -14" stroke="' + bois + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    s += '<path d="M104 40 q9 -13 0 -20 M104 40 q2 -15 -7 -18 M104 40 q13 -6 15 -14" stroke="' + bois + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  }
  if (e.extra === "boule") {
    // Boule de Noël : bleu adapte (invisible sur une robe bleue sinon).
    const b = visibleSur(robe, ["#4dabf7", "#0b3d5c", "#a8d8ff"], 2.2);
    const att = visibleSur(robe, ["#d4a017", "#6b4f00", "#fff4e6"], 2.0);
    s += '<rect x="111" y="72" width="6" height="6" rx="2" fill="' + att + '"/>';
    s += '<circle cx="114" cy="96" r="17" fill="' + b + '"/>';
    s += '<path d="M104 88 q10 -6 20 0" stroke="' + visibleSur(b, ["#ffffff", "#2a2a35"], 1.8) + '" stroke-width="2.6" fill="none" opacity=".65"/>';
    s += '<circle cx="108" cy="90" r="3" fill="' + visibleSur(b, ["#ffffff", "#2a2a35"], 1.8) + '" opacity=".6"/>';
  }
  if (e.extra === "boutons") {
    // Boutons de pain d'épice : bruns adaptes.
    const btn = visibleSur(robe, ["#8b5a2b", "#3a2a1a", "#d8b48a"], 2.2);
    s += '<circle cx="56" cy="122" r="3.4" fill="' + btn + '"/>';
    s += '<circle cx="70" cy="128" r="3.4" fill="' + btn + '"/>';
    s += '<circle cx="84" cy="122" r="3.4" fill="' + btn + '"/>';
  }

  return s;
}
