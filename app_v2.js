/* Mellow test prototype v2. Screens are laid out on a 390 x 844 canvas with the exact
   positions of the Figma frames ("Opal library (Dark)" + "Mellow v2" pages).
   Plain JS, no build step, no data leaves the device. */
(() => {
  "use strict";

  // ---------- Logos ----------
  const DODO = !new URLSearchParams(location.search).has("m");   // dodo mascot by default; ?m=1 shows the old M
  const LG = (n, cls = "") => `<img class="lg ${cls}${["netflix", "spotify", "acrobat", "rbc", "scotiabank", "td", "bmo", "desjardins"].includes(n) && !cls ? " sym" : ""}" src="logos/v2/${n}${["netflix", "spotify", "acrobat", "rbc", "scotiabank", "td", "bmo", "desjardins"].includes(n) ? "-icon" : ""}.png" alt="">`;
  const ACROBAT = LG("acrobat", "bleed");
  const PRIME = LG("prime");
  const tile = (txt, bg, fg = "#fff", size) => `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${bg}"/><text x="24" y="24" dy=".35em" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="${size || (txt.length > 2 ? 13 : txt.length > 1 ? 16 : 22)}" fill="${fg}">${txt}</text></svg>`;
  const NETFLIX = LG("netflix");
  const SPOTIFY = LG("spotify");
  const PLAID = LG("plaid");
  const ico = (inner, c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const slash = (c) => `<path d="M4 4L20 20" stroke="#0f0f10" stroke-width="5"/><path d="M4 4L20 20" stroke="${c}"/>`;
  const MINT = "#7fe8c8", CORAL = "#f2607a";
  const ICO = {
    pay: ico('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>', MINT),
    keyok: ico('<circle cx="8" cy="15" r="4"/><path d="M11 12L20 3M17 6l3 3M14 9l2 2"/>', MINT),
    power: ico('<path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>', MINT),
    shield: ico('<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>', MINT),
    user: ico('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>', MINT),
    userx: ico('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>' + slash(CORAL), CORAL),
    money: ico('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>' + slash(CORAL), CORAL),
    key: ico('<circle cx="8" cy="15" r="4"/><path d="M11 12L20 3M17 6l3 3M14 9l2 2"/>' + slash(CORAL), CORAL),
    data: ico('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>' + slash(CORAL), CORAL),
  };
  const feat = (y, icon, tone, title, sub) => `<li class="row feat" data-t style="top:${y}px"><span class="disc ${tone}" aria-hidden="true">${icon}</span><span class="txt"><span class="t">${title}</span><span class="s">${sub}</span></span></li>`;
  const CHECK = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 25l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- Data ----------
  const money = (n) => n.toFixed(2).replace(".", ",") + " $";
  const SUBS = [
    { id: "netflix", name: "Netflix", price: 16.49, per: "mois", next: "4 déc.", logo: NETFLIX },
    { id: "adobe", name: "Adobe Acrobat", short: "Adobe", price: 14.99, per: "mois", next: "4 déc.", logo: ACROBAT },
    { id: "spotify", name: "Spotify", price: 11.99, per: "mois", next: "12 déc.", logo: SPOTIFY },
    { id: "prime", name: "Amazon Prime", short: "Amazon", price: 99.0, per: "an", next: "12 janv.", yearly: true, logo: PRIME },
  ];
  const sub = (id) => SUBS.find((s) => s.id === id);
  const BL_ICO = {
    lock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    face: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v1.5M15 9.5v1.5M12 9.5v3.5h-1M9 16c1.7 1.2 4.3 1.2 6 0"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`,
    down: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
  };
  const BANKS = [
    { id: "rbc", name: "RBC Banque Royale", short: "RBC", logo: LG("rbc"), theme: { hero: "#06336b", hero2: "#0a55b0", acc: "#0a55b0", svc: "Services bancaires aux particuliers", user: "Carte client ou nom d’utilisateur", reg: "S’inscrire", forgot: "Mot de passe oublié ?", prev: "Aperçu des comptes", prevs: "Soldes sans te connecter" } },
    { id: "scotia", name: "Banque Scotia", short: "Scotia", logo: LG("scotiabank"), theme: { hero: "#0b1f3f", hero2: "#17346a", acc: "#0a62c9", svc: "Particuliers et entreprises", user: "Carte client ou nom d’utilisateur", reg: "S’inscrire", forgot: "Mot de passe oublié ?", prev: "Aperçu des comptes", prevs: "Soldes sans te connecter" } },
    { id: "desj", name: "Desjardins", short: "Desjardins", logo: LG("desjardins"), theme: { hero: "#00452b", hero2: "#007a49", acc: "#007a49", svc: "AccèsD Particuliers", user: "Numéro de carte ou code d’utilisateur", reg: "Devenir membre", forgot: "Mot de passe oublié ?", prev: "Aperçu des comptes", prevs: "Soldes sans te connecter" } },
    { id: "td", name: "Banque TD", short: "TD", logo: LG("td"), theme: { hero: "#0f4a1c", hero2: "#2a9a3a", acc: "#238a32", svc: "Services bancaires EasyWeb", user: "Numéro d’accès ou nom d’utilisateur", reg: "S’inscrire à EasyWeb", forgot: "Mot de passe oublié ?", prev: "Aperçu des comptes", prevs: "Soldes sans te connecter" } },
    { id: "bmo", name: "BMO", short: "BMO", logo: LG("bmo"), theme: { hero: "#00396b", hero2: "#0079c1", acc: "#0075be", svc: "Services bancaires aux particuliers", user: "Numéro de carte ou nom d’utilisateur", reg: "S’inscrire", forgot: "Mot de passe oublié ?", prev: "Aperçu des comptes", prevs: "Soldes sans te connecter" } },
  ];
  const REVIEW = [
    { id: "r1", raw: "DRI*ADOBE 8004", guess: "Adobe Acrobat", price: 14.99 },
    { id: "r2", raw: "DRI*XYZ 8004", guess: null, price: 9.0 },
    { id: "r3", raw: "SPOTIFY P1A2B3", guess: "Spotify", price: 11.99 },
  ];

  // ---------- State ----------
  const S = { screen: "welcome", bank: BANKS[0], detail: null, review: {}, adobe: "active", toggles: { push: true, alerts: true, holder: false, routing: false }, accts: ["chq"], manual: [], filter: { cat: "", cyc: "" }, cal: { y: 2026, m: 11, sel: 0 }, importSrc: "email", fresh: false };
  const ACCTS = [
    { id: "chq", name: "Compte chèques", kind: "Chèques", mask: "4821" },
    { id: "sav", name: "Compte épargne", kind: "Épargne", mask: "3365" },
    { id: "visa", name: "Carte de crédit Visa", kind: "Carte de crédit", mask: "7712" },
    { id: "mc", name: "Carte de crédit Mastercard", kind: "Carte de crédit", mask: "0441" },
  ];
  const STREAM = ["Vidéo", "Musique", "Vidéo et musique", "Livraison et vidéo", "Télé"], SOFT = ["Stockage", "Actualités", "Sécurité", "Logiciel"];
  const myAccts = () => { const m = ACCTS.filter((c) => S.accts.includes(c.id)); return m.length ? m : [ACCTS[0]]; };
  const accOf = (x) => { const id = STREAM.includes(x.cat) ? "visa" : SOFT.includes(x.cat) ? "mc" : "chq", m = myAccts(); return m.find((c) => c.id === id) || m.find((c) => c.kind === "Chèques") || m[0]; };
  const DOMAIN = { rbc: "rbcroyalbank.com", scotia: "scotiabank.com", desj: "desjardins.com", td: "td.com", bmo: "bmo.com" };
  const navLogo = (back) => `<header class="nav navlogo"><button class="back" data-go="${back}" aria-label="Retour">${BACK_ICO}</button><span class="logo" role="img" aria-label="${esc(S.bank.name)}">${S.bank.logo}</span></header>`;
  const nAcc = () => S.accts.length;
  const authLabel = () => nAcc() ? `Autoriser · ${nAcc()} compte${nAcc() > 1 ? "s" : ""}` : "Choisis au moins un compte";

  // ---------- Test harness state ----------
  const TASKS = [
    { id: "T1", short: "Connecter ta banque", goal: "Connecte ta banque", logo: "bank",
      text: "Tu viens de télécharger Mellow. Connecte ta banque (choisis celle que tu veux) et vérifie les frais que l’app a trouvés." },
    { id: "T2", short: "Arrêter un abonnement", goal: "Annule Adobe Acrobat", logo: "acrobat",
      text: "Tu ne te sers plus d’Adobe Acrobat. Fais en sorte de ne plus payer pour cet abonnement." },
    { id: "T3", short: "Trouver le paiement annuel", goal: "Trouve ton paiement annuel", logo: "prime",
      text: "Tu veux savoir quand ton prochain gros paiement annuel va arriver. Trouve-le et ouvre-le." },
  ];
  const H = { idx: -1, running: false, start: 0, taps: 0, results: [], marks: {}, notifUsed: false };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Position helpers (Figma coordinates) ----------
  const T = (y) => `data-t style="top:${y}px"`;              // anchored to the top
  const B = (y, h) => `data-b style="bottom:${844 - y - h}px"`; // anchored to the bottom (buttons)

  // ---------- Building blocks ----------
  const BACK_ICO = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>`;
  const nav = (title, back) => `<header class="nav">${back ? `<button class="back" data-go="${back}" aria-label="Retour">${BACK_ICO}</button>` : ""}<h1>${esc(title)}</h1></header>`;
  const btn = (y, label, attrs, cls = "") => `<button class="btn ${cls}" ${B(y, 56)} ${attrs}>${label}</button>`;
  const link = (y, label, attrs, cls = "") => `<button class="link ${cls}" ${B(y, 28)} ${attrs}>${label}</button>`;
  const metricVal = (val) => { const m = /^([\d\s\u00a0,.]+?)\s*\$(?:\/(\w+))?$/.exec(val); if (m && window.LANG === "en") return `<b>$${m[1].trim().replace(",", ".")}</b><small>CAD${m[2] ? " /" + ({ mois: "mo", an: "yr" }[m[2]] || m[2]) : ""}</small>`; return m ? `<b>${m[1].trim()}</b><small>$ CAD${m[2] ? " /" + m[2] : ""}</small>` : esc(val); };
  const metric = (y, cap, val) => `<div class="metric a" ${T(y)}><div class="cap">${cap}</div><div class="val">${metricVal(val)}</div></div>`;
  const plaid = (y, bottom) => `<div class="plaid" ${bottom ? B(y, 32) : T(y)}>Sécurisé par <img class="plaidlogo" src="logos/v2/plaid.png" alt="Plaid"></div>`;
  const success = (y, confetti) => `<div class="success" ${T(y)} aria-hidden="true"><div class="g"></div><div class="ring"></div><div class="disc">${CHECK}</div>${confetti ? [["#b8f27c", 104, 4, 4, 12], ["#7fe8c8", 158, 40, 6, 6], ["#f6c76b", 170, 110, 4, 10], ["#f2607a", 30, 120, 6, 6], ["#4f9fb8", 36, 50, 4, 12], ["#fff", 58, 26, 6, 6], ["#f6c76b", 104, 182, 4, 10]].map(([c, x, yy, w, h]) => `<i class="c" style="background:${c};left:${x}px;top:${yy}px;width:${w}px;height:${h}px"></i>`).join("") : ""}</div>`;
  const glowStatus = (strong) => `<div class="glow${strong === "calm" ? " calm" : strong ? " strong" : ""}"></div><div class="sb" aria-hidden="true"><span class="time">9:41</span><span class="icons"><span class="bars"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:11px"></i></span><span class="bat"><i></i></span></span></div>`;

  function subRow(s, y, subtitle, opts = {}) {
    return `<li class="row" ${T(y)}><button class="row-hit" ${s.id ? `data-open="${s.id}"` : `data-ev="${esc(s.name)}"`} style="position:absolute;inset:0;border-radius:30px" aria-label="${esc(s.name)}, ${money(s.price)} par ${s.per}, ${esc(subtitle)}"></button>
      <span class="logo${/currentColor|class="lt"/.test(s.logo) ? " gic" : ""}" aria-hidden="true">${s.logo}</span><span class="t" aria-hidden="true">${esc(s.name)}</span><span class="s${opts.warn ? " warn" : ""}" aria-hidden="true">${esc(subtitle)}</span>
      <span class="p" aria-hidden="true">${money(s.price)}</span><span class="pp" aria-hidden="true">par ${s.per}</span><span class="chev" aria-hidden="true">›</span></li>`;
  }
  const TABICO = {
    dash: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>'
  };
  const tabbar = (cur) => `<nav class="tabbar" aria-label="Navigation principale">${[["dash", "Abonnements"], ["calendar", "Calendrier"], ["settings", "Réglages"]].map(([id, l], i) => `<button data-tab="${id}" style="left:${6 + i * 85}px" ${cur === id ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TABICO[id]}</svg><span>${l}</span></button>`).join("")}</nav>${cur !== "settings" ? `<button class="tabadd" data-go="addpick" aria-label="Ajouter un abonnement">${ADD_ICO}</button>` : ""}`;
  const sectionWithCount = (y, label, n) => `<div class="a" data-t style="top:${y}px;left:28px;display:flex;align-items:center;gap:12px"><h2 class="sect">${label}</h2><span class="count" aria-label="${n} au total">${n}</span></div>`;

  // ---------- Screens ----------
  const ICOP = {"bank": "<path d=\"M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"M4 7l8 6 8-6\"/>", "cloud": "<path d=\"M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4 4 0 0 1 17.5 18z\"/>", "photos": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><circle cx=\"9\" cy=\"10.5\" r=\"1.6\"/><path d=\"M4 17l5-4.5 3.5 3L16 12l4 4\"/>", "doc": "<path d=\"M7 3h7l5 5v13H7z\"/><path d=\"M14 3v5h5M10 13h6M10 17h6\"/>", "copy": "<rect x=\"8\" y=\"8\" width=\"11\" height=\"12\" rx=\"2.5\"/><path d=\"M5 15V6.5A2.5 2.5 0 0 1 7.5 4H14\"/>", "ext": "<path d=\"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4\"/>"};
  const GIP = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICO2 = { bank: GIP(ICOP.bank), email: GIP(ICOP.mail), icloud: GIP(ICOP.cloud), doc: GIP(ICOP.doc) };
  // Demo results of an import (placeholders): what the "scan" of a screenshot would find.
  const FOUND = {
    email: [{ name: "Spotify", l: "spotify", price: 11.99, next: "28 nov.", cat: "Streaming" }, { name: "Disney+", price: 13.99, next: "2 déc.", cat: "Streaming" }, { name: "Audible", price: 14.95, next: "9 déc.", cat: "Streaming" }, { name: "Dropbox", price: 12.0, next: "17 déc.", cat: "Logiciel et stockage" }],
    statement: [{ name: "Netflix", l: "netflix", price: 16.49, next: "4 déc.", cat: "Streaming" }, { name: "Crave", price: 19.99, next: "8 déc.", cat: "Streaming" }, { name: "Éconofitness", price: 24.99, next: "13 déc.", cat: "Vie de tous les jours" }, { name: "ChatGPT Plus", price: 28.0, next: "19 déc.", cat: "Logiciel et stockage" }, { name: "Le Devoir", price: 9.99, next: "21 déc.", cat: "Vie de tous les jours" }],
    icloud: [{ name: "Apple One", price: 24.95, next: "24 déc.", cat: "Streaming" }, { name: "iCloud+ 200 Go", price: 3.99, next: "24 déc.", cat: "Logiciel et stockage" }, { name: "Apple TV+", price: 12.99, next: "5 janv.", cat: "Streaming" }],
  };
  // One layout for every import method: small icon, title, short steps, ONE primary button at the bottom.
  const impScreen = ({ icon, title, sub, steps, src, cta, note }) => ({ html: `<header class="nav"><button class="back" data-go="start" aria-label="Retour">${BACK_ICO}</button><h1 class="sr">${esc(title)}</h1></header>
      <h1 class="hd pt a imp-h" data-t style="top:132px;left:24px"><span class="imp-i" aria-hidden="true">${icon}</span>${esc(title)}</h1>
      <p class="body a" data-t style="top:184px;left:24px;width:342px">${esc(sub)}</p>
      <ol class="stp a" data-t style="top:280px">${steps.map((h, i) => `<li><i aria-hidden="true">${i + 1}</i><div>${h}</div></li>`).join("")}</ol>
      ${note ? `<p class="trust a" data-t style="top:640px;left:24px;width:342px"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>${esc(note)}</p>` : ""}
      <div class="cta-fade" ${B(716, 188)}></div>
      <button class="btn" ${B(756, 56)} data-import="${src}">${esc(cta)}</button>` });
  // The "add a subscription" button: same spot (top right, level with the page title) on every tab screen.
  const ADD_ICO = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const addBtn = () => `<button class="addbtn a" data-t style="top:72px" data-go="addpick" aria-label="Ajouter un abonnement">${ADD_ICO}</button>`;
  const SCREENS = {
    welcome: () => ({ strong: true, html: `
      <div class="orbit a${DODO ? " solo" : ""}" data-t style="top:50px;left:0" aria-hidden="true"><i class="ring" style="left:125px;top:76px;width:140px;height:140px"></i><i class="ring" style="left:81px;top:32px;width:228px;height:228px"></i><i class="sphere-glow"></i>${DODO ? '<img class="wordmark" src="dodo/mellow-wordmark.png" alt="Mellow">' : ""}<i class="orb" style="--a:-90.0;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:22px"><img src="logos/v2/netflix-icon.png" alt="" style="height:22px"></i></i><i class="orb" style="--a:-38.6;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:84px;height:34px;margin:-17px 0 0 -42px;border-radius:17px"><img src="logos/v2/hbo.png" alt="" style="height:12px"></i></i><i class="orb" style="--a:64.3;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:92px;height:34px;margin:-17px 0 0 -46px;border-radius:17px"><img src="logos/v2/youtube.png" alt="" style="height:14px"></i></i><i class="orb" style="--a:115.7;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:22px"><img src="logos/v2/prime.png" alt="" style="height:20px"></i></i><i class="orb" style="--a:218.6;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:22px"><img src="logos/v2/adobe.png" alt="" style="height:24px"></i></i><i class="orb" style="--a:167.1;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:90px;height:34px;margin:-17px 0 0 -45px;border-radius:17px"><img src="logos/v2/bell.png" alt="" style="height:14px"></i></i><i class="orb" style="--a:12.9;--r:114px;--dir:1;--sp:var(--orbit-t)"><i class="chip" style="width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:20px"><img src="logos/v2/spotify-icon.png" alt="" style="width:100%;height:100%;padding:6px;object-fit:contain"></i></i><i class="sphere${DODO ? " dodo" : ""}">${DODO ? `<img src="${reduceMotion() ? "dodo/dodo-wave-still.png" : "dodo/dodo-wave.webp"}" alt="">` : "<b>M</b>"}</i></div>
      <h1 class="hd pt a wi w1" data-t style="top:492px;left:24px">Annule tes abonnements.</h1>
      <p class="body a wi w2" data-t style="top:544px;left:24px;width:342px">Connecte ta banque. Mellow trouve les paiements qui reviennent et t’aide à les annuler.</p>
      ${btn(660, "Commencer", 'data-go="start"')}
      ${link(740, "J’ai déjà un compte", 'data-go="bank"')}` }),

    start: () => ({ html: `${nav("Commencer", "welcome")}
      <h1 class="hd pt a" data-t style="top:116px;left:24px">Par où commencer ?</h1>
      <p class="body a" data-t style="top:196px;left:24px;width:342px">Choisis la façon la plus simple de retrouver tes abonnements.</p>
      <ul class="stl">
        ${[["bank", "Connecter ma banque", "Le plus rapide et complet", "bank", "Recommandé"], ["statement", "Importer un relevé", "Un fichier PDF ou CSV de ta banque", "doc", ""], ["email", "Chercher dans mes courriels", "Repère les confirmations et reçus", "email", ""], ["icloud", "Importer depuis iCloud", "Tes abonnements Apple", "icloud", ""]].map(([go, t, sub, ic, tag], i) => `<li class="opt a" ${T(260 + i * 112)}><button data-go="${go}" aria-label="${esc(t)}. ${esc(sub)}"></button><span class="opt-i" aria-hidden="true">${ICO2[ic]}</span><span class="opt-t"><b>${esc(t)}</b><small>${esc(sub)}</small></span>${tag ? `<em>${esc(tag)}</em>` : ""}<span class="chev" aria-hidden="true">›</span></li>`).join("")}
      </ul>
      ${link(716, "Je le ferai plus tard", 'data-skip')}` }),

    email: () => impScreen({ icon: ICO2.email, title: "Courriels", sub: "Cherche ces mots dans ta boîte courriel pour retrouver des abonnements cachés.", src: "email", cta: "Importer ma capture", steps: [
      `<p>Copie un mot</p><div class="terms" role="list">${["Renouvellement", "Confirmation d’abonnement", "Facture", "Reçu", "Essai gratuit", "Prélèvement"].map((t) => `<button type="button" role="listitem" data-copy="${esc(t)}" aria-label="Copier ${esc(t)}">${esc(t)}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICOP.copy}</svg></button>`).join("")}</div>`,
      "<p>Colle-le dans la recherche de ton application de courriels</p>",
      "<p>Fais une capture d’écran des résultats</p>"] }),

    statement: () => impScreen({ icon: ICO2.doc, title: "Relevé bancaire", sub: "On repère les paiements récurrents dans ton relevé.", src: "statement", cta: "Choisir un fichier", note: "Lecture seule. Ton fichier sert à trouver les paiements, puis il est supprimé.", steps: [
      "<p>Télécharge un relevé <b>PDF</b> ou <b>CSV</b> depuis ta banque</p>",
      "<p>Choisis-le ici</p>"] }),

    icloud: () => impScreen({ icon: ICO2.icloud, title: "iCloud", sub: "Importe tes abonnements Apple dans Mellow.", src: "icloud", cta: "Importer ma capture", steps: [
      `<p>Ouvre tes abonnements iCloud</p><a class="qlink" href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener noreferrer">Ouvrir sur Apple <span aria-hidden="true">↗</span></a>`,
      "<p>Fais une capture d’écran de tes abonnements actifs</p>"] }),

    finding: () => ({ bare: true, html: `<header class="nav"><button class="back" data-go="back" aria-label="Retour">${BACK_ICO}</button><button class="navr" data-go="dash">Annuler</button></header>
      <div class="fnd-o a" data-t style="top:250px" aria-hidden="true"><i></i><i></i><img src="dodo/dodo-wave-still.png" alt=""></div>
      <h1 class="hd pt a center w342" data-t style="top:470px;left:24px" aria-live="polite">Recherche en cours…</h1>
      <p class="body a center w342" data-t style="top:518px;left:24px">Ça prend quelques secondes.</p>` }),

    found: () => { const L = FOUND[S.importSrc || "email"]; return { html: `<header class="nav"><button class="back" data-go="${S.importSrc || "email"}" aria-label="Retour">${BACK_ICO}</button><button class="navr" data-go="dash">Annuler</button></header>
      <h1 class="hd pt a" data-t style="top:116px;left:24px">${L.length} abonnements trouvés</h1>
      <p class="body a" data-t style="top:168px;left:24px;width:342px">Garde ceux qui sont à toi. Tu pourras modifier les détails ensuite.</p>
      <ul class="fl">${L.map((x, i) => `<li class="fli a" ${T(236 + i * 96)}><button type="button" class="fck" role="checkbox" aria-checked="true" aria-label="${esc(x.name)}" data-fnd="${i}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><div class="fcard"><span class="logo${x.l ? "" : " gic"}" aria-hidden="true">${x.l ? LG(x.l) : `<b class="lt">${esc(x.name[0])}</b>`}</span><span class="t">${esc(x.name)}</span><span class="s">Renouvelle le ${x.next}</span><span class="p">${money(x.price)}</span></div></li>`).join("")}</ul>
      <div class="cta-fade" ${B(716, 188)}></div>
      <button class="btn" id="fnd-go" ${B(756, 56)}>Ajouter (${L.length})</button>` }; },

    bank: () => ({ html: `${nav("Choisis ta banque", "start")}
      <form class="srch a" data-t style="top:128px" role="search" id="bqform" novalidate><label class="sr" for="bq">Rechercher une banque</label>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
        <input id="bq" type="search" placeholder="Rechercher une banque" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" class="srch-x" id="bq-x" aria-label="Effacer la recherche" hidden>×</button></form>
      <h2 class="sect a" data-t style="top:200px;left:28px" id="bq-h">Banques populaires</h2>
      <ul>${BANKS.map((b, i) => `<li class="row bank" ${T(244 + i * 96)} data-key="${esc(b.name + " " + b.short + " " + (b.alias || ""))}"><button data-bank="${b.id}" style="position:absolute;inset:0;border-radius:30px" aria-label="${esc(b.name)}"></button><span class="logo" aria-hidden="true">${b.logo}</span><span class="t" aria-hidden="true">${esc(b.name)}</span><span class="s" aria-hidden="true">Particuliers et entreprises</span><span class="chev" aria-hidden="true">›</span></li>`).join("")}</ul>
      <p class="a bq-empty" id="bq-empty" data-t style="top:260px;left:24px;width:342px" hidden role="status"></p>` }),

    consent: () => ({ html: `<header class="nav"><button class="back" data-go="bank" aria-label="Retour">${BACK_ICO}</button><h1 class="sr">Connecter ta banque</h1></header>
      <div class="plaidtop a" data-t style="top:116px"><img src="logos/v2/plaid-icon.png" alt=""><b>PLAID</b><span>Connexion sécurisée</span></div>
      <h1 class="hd pt a" data-t style="top:244px;left:24px">Tu gardes le contrôle.</h1>
      <ul>${feat(304, ICO.shield, "mint", "Lecture seule", "On ne peut rien payer ni déplacer.")}${feat(396, ICO.keyok, "mint", "Ton mot de passe reste privé", "Tu te connectes chez ta banque.")}${feat(488, ICO.power, "mint", "Tu peux couper en tout temps", "Tes données ne sont jamais vendues.")}${feat(580, ICO.pay, "mint", "Seulement tes paiements", "Les récurrents, sur 12 mois.")}</ul>
      ${btn(716, "Connecter ma banque", 'data-go="banklogin"')}
      ${link(782, "Pas maintenant", 'data-go="bank"')}` }),

    consent2: () => ({ html: `${nav("Connecter ta banque", "consent")}
      <h1 class="hd pt a" data-t style="top:184px;left:24px">Ce qu’on ne fera jamais.</h1>
      <ul>${feat(272, ICO.money, "coral", "On ne déplace jamais ton argent", "On ne peut ni l’envoyer, ni le retirer.")}${feat(380, ICO.key, "coral", "On ne voit jamais ton mot de passe", "Tu te connectes sur le site de ta banque.")}${feat(488, ICO.data, "coral", "On ne vend jamais tes données", "Elles ne sont ni vendues, ni partagées.")}</ul>
      <p class="body a center" data-t style="top:612px;left:24px;width:342px">Ensuite, tu te connectes à ta banque.</p>
      ${plaid(668, true)}
      ${btn(716, "Connecter ma banque", 'data-go="banklogin"')}
      ${link(782, "Pas maintenant", 'data-go="bank"')}` }),

    banklogin: () => { const b = S.bank, th = b.theme; return { bare: true, light: true, html: `
      <div class="bl" style="--bh:${th.hero};--bh2:${th.hero2};--ba:${th.acc}">
        <div class="bl-hero" aria-hidden="true"></div>
        <button class="bl-back" data-go="consent" aria-label="Retour">${BACK_ICO}</button>
        <span class="bl-logo" aria-hidden="true">${b.logo}</span>
        <h1 class="bl-name">${esc(b.name)}</h1>
        <p class="bl-sub">${esc(th.svc)}</p>
        <button class="bl-in" data-sheet="banklogin">Se connecter</button>
        <div class="bl-card" aria-label="${esc(th.prev)}"><span class="ic" aria-hidden="true">${BL_ICO.lock}</span><span class="tx"><b>${esc(th.prev)}</b><i>${esc(th.prevs)}</i></span><span class="ch" aria-hidden="true">${BL_ICO.chev}</span></div>
        <p class="bl-note">Page simulée pour la démo. Mellow n’affiche jamais la vraie page de ta banque.</p>
      </div>` }; },

    signin: () => ({ html: `${nav("Connexion à " + S.bank.short, "consent")}
      <div class="handoff" ${T(180)} aria-hidden="true">
        <span class="logo" style="left:63px">${PLAID}</span>
        <span class="dots">${[0, 1, 2, 3, 4].map((i) => `<i class="${i === 2 ? "on" : ""}"></i>`).join("")}</span>
        <span class="logo" style="left:207px">${S.bank.logo}</span>
        <span class="lb" style="left:63px">Plaid</span><span class="lb" style="left:207px">Banque</span>
      </div>
      <form id="signin" novalidate>
        <label class="sr" for="u">Identifiant</label>
        <input id="u" class="field" ${T(340)} placeholder="Identifiant" value="demo.mellow" autocomplete="off" autocapitalize="off">
        <label class="sr" for="p">Mot de passe</label>
        <input id="p" class="field" type="password" ${T(424)} placeholder="Mot de passe" value="demo1234" autocomplete="off">
        <p class="body a" data-t style="top:512px;left:24px;width:342px">Tes identifiants vont à ta banque, pas à Mellow. (Ici, ce sont de faux identifiants de démo.)</p>
        ${plaid(608, true)}
        <button class="btn" type="submit" ${B(716, 56)}>Se connecter</button>
      </form>` }),

    accounts: () => ({ strong: "calm", html: `${navLogo("banklogin")}
      <h1 class="hd pt a" data-t style="top:128px;left:24px">Quels comptes partager ?</h1>
      <p class="body a" data-t style="top:172px;left:24px;width:342px;font-size:14px;line-height:20px">Lecture seule · Révocable en tout temps · Via Plaid</p>
      <ul class="acctlist" aria-label="Comptes de ${esc(S.bank.short)}">${ACCTS.map((x, i) => `<li><button class="row acct" ${T(228 + i * 88)} role="checkbox" aria-checked="${S.accts.includes(x.id)}" data-acct="${x.id}"><span class="ack" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="t">${esc(x.name)}</span><span class="s">${esc(x.kind)} · ····${x.mask}</span></button></li>`).join("")}</ul>
      <button class="btn authz" id="authz" ${B(716, 56)} data-go="access"${nAcc() ? "" : " disabled"}>${authLabel()}</button>
      ${link(782, "Refuser", 'data-go="bank"')}` }),

    access: () => ({ strong: "calm", html: `${navLogo("accounts")}
      <p class="secdom a" data-t style="top:120px"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Zone sécurisée · ${DOMAIN[S.bank.id]}</p>
      <h2 class="hd a" data-t style="top:156px;left:24px">Ce que Mellow lit</h2>
      <p class="body a" data-t style="top:200px;left:24px;width:342px;font-size:15px;line-height:22px">Solde, transactions, dates des relevés et détails des paiements.</p>
      <h2 class="sect a" data-t style="top:290px;left:28px">Ce que Mellow ne lit pas</h2>
      <ul>${feat(334, ICO.userx, "coral", "Ton nom et n° de compte", "Mellow n’en a pas besoin.")}${feat(422, ICO.money, "coral", "Aucun pouvoir sur ton argent", "On ne peut rien payer ni déplacer.")}</ul>
      <p class="fine legal" data-t style="top:526px">En touchant Autoriser, je demande à ${esc(S.bank.short)} de partager les informations de mes comptes avec Mellow, via Plaid, jusqu’à l’expiration de l’accès ou jusqu’à ce que je demande l’arrêt.</p>
      <p class="fine legal" data-t style="top:612px">Révoque en tout temps dans l’app ${esc(S.bank.short)}, sur ${DOMAIN[S.bank.id]} ou dans Mellow, sous Réglages.</p>
      ${btn(716, authLabel(), 'data-go="connected"', "authz")}` }),

    connecting: () => ({ html: `${nav("Connexion", "banklogin")}
      <div class="handoff" ${T(230)} role="img" aria-label="Plaid transmet les données de ${esc(S.bank.short)} à Mellow">
        <span class="logo" style="left:63px">${PLAID}</span>
        <span class="dots">${[0, 1, 2, 3, 4].map(() => "<i></i>").join("")}</span>
        <span class="logo" style="left:207px">${S.bank.logo}</span>
        <span class="lb" style="left:63px">Plaid</span><span class="lb" style="left:207px">${esc(S.bank.short)}</span>
      </div>
      <h2 class="hd a center w342" data-t style="top:372px">Connexion à ${esc(S.bank.short)}</h2>
      <p class="body a center" data-t style="top:424px;left:40px;width:310px">On relie ton compte de façon sécurisée. Ça prend environ 30 secondes.</p>
      ${link(740, "Annuler", 'data-go="bank"')}` }),

    connected: () => { const sel = ACCTS.filter((x) => S.accts.includes(x.id)), n = sel.length, y0 = 262, endY = y0 + n * 72;
      const AI = { Chèques: GI('<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>'), Épargne: GI('<path d="M5 11c0-3.3 3.1-6 7-6s7 2.7 7 6c0 2-1 3.7-2.5 4.8V19h-3v-1.5h-3V19h-3v-3.2C6 14.7 5 13 5 11z"/><path d="M9.5 10.5v.01M19 10.5h2"/>'), "Carte de crédit": GI('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 14.5h3"/>') };
      const row = (x, i) => `<li class="row acc" data-t style="top:${y0 + i * 72}px;--d:${(0.35 + i * 0.8).toFixed(2)}s"><span class="logo gic" aria-hidden="true">${AI[x.kind]}</span><span class="t">${esc(x.name)}</span><span class="s">${esc(x.kind)} · ····${x.mask}</span><i class="spin" aria-hidden="true"></i><span class="ok" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></li>`;
      return { strong: "calm", html: `
      <span class="logo l56" data-t style="top:84px;left:167px" aria-hidden="true">${S.bank.logo}</span>
      <h1 class="hd pt a center w342" id="lk-t" data-t style="top:158px;left:24px">${reduceMotion() ? n + " compte" + (n > 1 ? "s" : "") + " lié" + (n > 1 ? "s" : "") : "Connexion…"}</h1>
      <p class="body a center w342" id="lk-s" data-t style="top:202px;left:24px" aria-live="polite">${esc(S.bank.name)}</p>
      <ul aria-label="Comptes liés">${sel.map(row).join("")}</ul>
      <section class="okcard a late" data-t style="top:${endY + 12}px;--od:${(0.35 + n * 0.8).toFixed(2)}s" aria-label="Banque connectée">
        <span class="okck" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
        <h2>Banque connectée</h2>
        <p>Mellow peut lire tes paiements des 12 derniers mois. Il ne peut rien payer ni déplacer.</p>
      </section>
      ${btn(716, n > 1 ? "Analyser mes comptes" : "Analyser mon compte", `id="lk-b" data-go="scanning"${reduceMotion() ? "" : " disabled"}`)}` }; },

    scanning: () => ({ strong: "calm", html: `
      <div class="scanbank a" data-t style="top:60px;left:151px" aria-hidden="true"><i></i><i></i><span class="logo l88">${S.bank.logo}</span><b class="sweep"></b></div>
      <h1 class="hd pt a center w342" data-t style="top:184px;left:24px">On analyse 12 mois…</h1>
      <div class="pbar a" data-t style="top:252px" role="progressbar" aria-label="Progression de l’analyse" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="pb"></i></div>
      <div class="cnt a" data-t style="top:274px"><span id="sc-n" aria-live="polite">0 trouvé</span><b id="sc-m">0 $/mois</b></div>
      <ul id="sc-list" class="sclist" aria-label="Abonnements trouvés"></ul>
      ${btn(716, "Voir les résultats pour l’instant", 'data-go="scanned"', "sec")}` }),

    slow: () => ({ strong: "calm", html: `
      <button class="bl-back2" data-go="connected" aria-label="Retour">${BACK_ICO}<span>Retour</span></button>
      <h1 class="hd pt a center w342" data-t style="top:266px;left:24px;white-space:normal;line-height:34px">Ça prend plus de temps que prévu</h1>
      <div class="pbar a" data-t style="top:350px" aria-hidden="true"><i style="width:65%"></i></div>
      <p class="body a center w342" data-t style="top:380px">Certaines banques mettent quelques minutes. Tu peux quitter cet écran : Mellow continue et te prévient quand c’est prêt.</p>
      <div class="set a" data-t style="top:486px;left:24px;width:342px"><span id="l-ready">Me prévenir quand c’est prêt</span><button class="switch" role="switch" aria-labelledby="l-ready" aria-checked="${S.toggles.push}" data-toggle="push"></button></div>
      ${btn(716, "Continuer en arrière-plan", 'data-go="scanned"')}
      ${link(782, "Annuler l’analyse", 'data-go="connected"')}` }),

    empty: () => ({ strong: "calm", html: `
      <button class="bl-back2" data-go="connected" aria-label="Retour">${BACK_ICO}<span>Retour</span></button>
      <h1 class="hd pt a center w342" data-t style="top:316px;left:24px;white-space:normal">Aucun paiement récurrent</h1>
      <p class="body a center w342" data-t style="top:372px">On a vérifié 12 mois de transactions sur ce compte. Essaie un autre compte, ou ajoute un abonnement toi-même.</p>
      ${btn(716 - 68, "Ajouter un abonnement", 'data-go="dash"')}
      ${btn(716, "Connecter un autre compte", 'data-go="bank"', "sec")}` }),

    scanned: () => {
      const toCheck = ["Adobe Acrobat", "Inconnu", "Spotify"], RID = { "Adobe Acrobat": "r1", "Inconnu": "r2", "Spotify": "r3" };
      const left = toCheck.filter((n) => { const v = S.review[RID[n]]; return !(v && v !== "later"); }).length, n = SCAN_POOL.length;
      return { strong: "calm", pin: `<div class="pin"><div class="cta-fade pinfade" aria-hidden="true"></div><button class="btn pinbtn" data-go="${left ? "review" : "wallet"}">${left ? "Continuer" : "Voir mes abonnements"}</button><p class="fine pintxt">Rien n’est annulé sans ton accord.</p></div>`, html: `
      <span class="tck a" data-t style="top:84px;left:28px" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      <h1 class="title a" data-t style="top:76px;left:68px;line-height:40px">Analyse terminée</h1>
      <section class="metric mvc a" ${T(132)} aria-label="Total mensuel"><h2 class="fnd"><span>Abonnements</span><b>${n}</b></h2><div class="cost"><span>Par mois</span><b>${window.LANG === "en" ? `<small class="pre">$</small>${SCAN_TOTAL}` : `${SCAN_TOTAL}<small>$</small>`}</b></div><i class="vdiv" aria-hidden="true"></i></section>
      ${left ? `<div class="row todo a" ${T(276)} role="status"><span class="logo gic" aria-hidden="true">${QMARK}</span><span class="t">${left} paiement${left > 1 ? "s" : ""} à confirmer</span><span class="s warn">On n’est pas sûr de leur nom</span></div>` : `<p class="a hintline" data-t style="top:300px;left:28px">Tout est vérifié.</p>`}
      <div class="pinspace" data-t style="top:420px;height:150px" aria-hidden="true"></div>` }; },

    wallet: () => {
      const AC = myAccts(), i = Math.min(S.walletIdx || 0, AC.length - 1);
      return { html: `${nav("Par compte", "scanned")}
      <div class="wdots" data-t style="top:112px" id="wdots" role="tablist" aria-label="Comptes">${AC.map((c, k) => `<button class="wd${k === i ? " on" : ""}" role="tab" data-wi="${k}" aria-selected="${k === i}" aria-label="${esc(c.name)}"></button>`).join("")}</div>
      <div class="wcar" data-t style="top:136px" id="wcar" tabindex="0" aria-label="Tes comptes, fais glisser">${AC.map((c, k) => `<article class="wcard c-${c.id}" aria-label="${esc(c.name)} ····${c.mask}"><span class="logo" aria-hidden="true">${S.bank.logo}</span><span class="wk">${esc(c.kind)}</span><div class="wb"><b>${esc(c.name.replace("Carte de crédit ", "").replace("Compte ", "Compte "))}</b><span class="wm">···· ${c.mask}</span></div></article>`).join("")}</div>
      <div class="wl" data-t style="top:352px" id="wlist" aria-live="polite"></div>
      <div class="pinspace" data-t style="top:900px;height:150px" aria-hidden="true"></div>`, pin: `<div class="pin"><div class="cta-fade pinfade" aria-hidden="true"></div><button class="btn pinbtn" data-go="dash">Continuer</button><p class="fine pintxt">Rien n’est annulé sans ton accord.</p></div>` }; },

    review: () => {
      const cur = REVIEW.find((r) => !S.review[r.id]), total = REVIEW.length, doneN = REVIEW.filter((r) => S.review[r.id]).length;
      const bars = `<div class="rvbars" data-t style="top:116px" aria-hidden="true">${REVIEW.map((r, i) => `<i class="${S.review[r.id] ? "on" : i === doneN ? "cur" : ""}"></i>`).join("")}</div>`;
      if (!cur) { const ok = REVIEW.filter((r) => S.review[r.id] !== "later").length, later = total - ok, n = SCAN_POOL.length;
        const burst = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<i style="--a:${i * 45}deg;--bd:${(0.55 + (i % 3) * 0.06).toFixed(2)}s"></i>`).join("");
        return { html: `${nav("Vérification", "scanned")}${bars}
        <div class="rwd a" data-t style="top:170px" aria-hidden="true"><span class="rwd-r"></span><span class="rwd-r r2"></span><div class="rwd-b">${burst}</div><div class="rwd-c"><svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div></div>
        <h1 class="hd pt a center w342" data-t style="top:336px;left:24px">Tout est en ordre</h1>
        <p class="body a center w342" data-t style="top:384px;left:24px">${ok} paiement${ok > 1 ? "s" : ""} confirmé${ok > 1 ? "s" : ""}${later ? ", " + later + " pour plus tard" : ""}.</p>
        <section class="rwd-l a late" data-t style="top:456px;--od:.9s" aria-label="Ce qui est en place">
          <p><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>${n} abonnements</b> suivis · <b>${SCAN_TOTAL} $</b>/mois</span></p>
          <p><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span>Alerte <b>avant chaque paiement</b></span></p>
          <p><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span>Rien n’est annulé <b>sans ton accord</b></span></p>
        </section>
        <div class="cta-fade" ${B(716, 128)}></div>${btn(756, "Voir mes abonnements", 'data-go="wallet"')}` }; }
      const k = doneN + 1, pool = SCAN_POOL.find((x) => x.raw === cur.raw), ac = accOf(pool), stDay = 5 + ([...pool.name].reduce((n, c) => n + c.charCodeAt(0), 0) % 18);
      return { html: `${nav("Vérification", "scanned")}${bars}
      <p class="eyebrow-s a" data-t style="top:144px;left:28px">${k} sur ${total} · prélevé sur ce compte</p>
      <article class="wcard rvacct a c-${ac.id}" ${T(172)} aria-label="Prélevé sur ${esc(ac.name)} ····${ac.mask}"><span class="logo" aria-hidden="true">${S.bank.logo}</span><span class="wk">${esc(ac.kind)}</span><div class="wb"><b>${esc(ac.name.replace("Carte de crédit ", ""))}</b><span class="wm">···· ${ac.mask}</span></div></article>
      <section class="rvst a" ${T(322)} aria-label="Ligne de ton relevé bancaire">
        <p class="rvst-r dim" aria-hidden="true"><span>${stDay - 2} nov.</span><span>PHARMAPRIX #482</span><span>−18,25</span></p>
        <h1 class="rvst-r hit"><span>${stDay} nov.</span><span>${esc(cur.raw)}</span><span>−${money(cur.price).replace(/\s?\$/, "")}</span></h1>
        <p class="rvst-r dim" aria-hidden="true"><span>${stDay + 1} nov.</span><span>STM OPUS RECHARGE</span><span>−97,00</span></p>
      </section>
      <section class="rvcard a" ${T(472)} aria-label="Paiement à confirmer">
        ${cur.guess ? `<p class="rvg">On pense que c’est <b>${esc(cur.guess)}</b> ?</p>` : `<p class="rvg">On ne reconnaît pas ce nom</p>`}
        <button class="rvproof" data-evq="${esc(SCAN_POOL.find((x) => x.raw === cur.raw).name)}">Voir la preuve dans ta banque <span aria-hidden="true">›</span></button></section>
      <div class="cta-fade" ${B(716, 188)}></div>
      ${cur.guess ? `${btn(584, "Oui, c’est " + esc(cur.guess), `data-rv="yes" data-id="${cur.id}"`)}${btn(652, "Non, c’est autre chose", `data-rv="no" data-id="${cur.id}"`, "sec")}` : btn(652, "Nommer ce paiement", `data-rv="no" data-id="${cur.id}"`)}
      ${link(722, "Pas sûr, plus tard", `data-rv="later" data-id="${cur.id}"`)}` };
    },

    dash: () => {
      if (S.fresh && !S.manual.length) return { tabs: "dash", html: `
      <h1 class="title a" data-t style="top:76px;left:28px;line-height:40px">Abonnements</h1>
      ${metric(132, "Tu dépenses", "0 $/mois")}
      <section class="emp a" data-t style="top:276px" aria-label="Aucun abonnement">
        <img src="dodo/dodo-front.png" alt="">
        <h2>Aucun abonnement pour l’instant</h2>
        <p>Ajoute-les à ta façon, quand tu veux.</p>
        <button class="btn" data-go="addpick">Ajouter un abonnement</button>
        <p class="emp-or">Ou retrouve-les automatiquement</p>
        <div class="chips2">${[["bank", "Ma banque", "bank"], ["statement", "Un relevé", "doc"], ["email", "Courriels", "email"], ["icloud", "iCloud", "icloud"]].map(([g, l, ic]) => `<button type="button" class="tile" data-go="${g}"><span aria-hidden="true">${ICO2[ic]}</span>${l}</button>`).join("")}</div>
      </section>` };
      // All 14 finds: the four with a detail page keep it; the others open their proof sheet.
      const idOf = { "Netflix": "netflix", "Adobe Acrobat": "adobe", "Spotify": "spotify", "Amazon Prime": "prime" };
      const nextOf = (x) => { const h = [...x.name].reduce((n, c) => n + c.charCodeAt(0), 0); return x.per === "an" ? "12 janv." : (3 + (h % 22)) + " déc."; };
      const rows = (S.fresh ? [] : SCAN_POOL).filter((x) => !(x.name === "Adobe Acrobat" && S.adobe === "cancelled")).map((x) => {
        const id = idOf[x.name], base = id ? sub(id) : null, raw = x.unknown && S.review.r2 && S.review.r2 !== "later" ? S.review.r2 : null;
        return { orig: x.name, ...(base || { name: raw || (x.unknown ? "À nommer" : x.name), short: x.name, price: x.price, per: x.per, logo: x.logo, id: null, next: nextOf(x) }), review: x.unknown && !raw };
      });
      const cancelled = S.adobe === "cancelled";
      const extra = S.manual.reduce((a, m) => a + (m.per === "an" ? m.price / 12 : m.price), 0), tot = (S.fresh ? 0 : cancelled ? 397 : 412) + extra;
      return { tabs: "dash", html: `
      <h1 class="title a" data-t style="top:76px;left:28px;line-height:40px">Abonnements</h1>
      ${metric(132, "Tu dépenses", (extra ? tot.toFixed(2).replace(".", ",") : tot) + " $/mois")}
      ${S.fresh ? "" : `<p class="a" data-t style="top:264px;left:28px;font:400 14px/18px Inter;color:var(--grey)">${cancelled ? "2 que tu n’utilises peut-être pas · 26 $/mois" : "3 que tu n’utilises peut-être pas · 41 $/mois"}</p>`}
      ${sectionWithCount(308, "Actifs", (S.fresh ? 0 : cancelled ? 13 : 14) + S.manual.length)}
      <button class="fchip a${S.filter.cat || S.filter.cyc ? " on" : ""}" data-t style="top:304px" data-filter aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg><span>${S.filter.cat || S.filter.cyc ? "Filtré" : "Filtrer"}</span>${S.filter.cat || S.filter.cyc ? `<i>${(S.filter.cat ? 1 : 0) + (S.filter.cyc ? 1 : 0)}</i>` : ""}</button>
      ${(() => {
        // Grouped by type, like a store's category list: a small caps header, then that group's rows.
        const GROUPS = [["Streaming", ["Netflix", "Spotify", "YouTube", "Amazon Prime", "HBO Max", "Bell Média"]], ["Logiciel et stockage", ["Adobe Acrobat", "Stockage cloud", "VPN"]], ["Vie de tous les jours", ["Salle de sport", "Boîte repas", "Forfait mobile", "Journal"]], ["Autre", []], ["À vérifier", ["Inconnu"]]];
        const F = S.filter, on = !!(F.cat || F.cyc);
        const pass = (r) => !F.cyc || (F.cyc === "an" ? r.per === "an" : r.per !== "an");
        let y = on ? 392 : 356, out = "", shown = 0, sum = 0;
        GROUPS.forEach(([label, names]) => {
          if (F.cat && F.cat !== label) return;
          const list = [...names.map((nm) => rows.find((r) => r.orig === nm)).filter(Boolean), ...S.manual.filter((m) => m.cat === label).map((m) => ({ ...m, id: null, short: m.name, manual: true }))].filter(pass); if (!list.length) return;
          shown += list.length; list.forEach((r) => { sum += r.per === "an" ? r.price / 12 : r.price; });
          out += `<h3 class="grp a" data-t style="top:${y}px;left:28px">${label}<span>${list.length}</span></h3>`; y += 36;
          out += `<ul>${list.map((s) => { const r = subRow(s, y, s.review ? "À vérifier" : s.manual ? (s.trial ? "Essai gratuit" : s.next ? "Renouvelle le " + s.next : "Ajouté par toi") : s.id === "adobe" && S.adobe === "pending" ? "Annulation en cours" : "Renouvelle le " + s.next, { warn: s.review || (s.id === "adobe" && S.adobe === "pending") }); y += 108; return r; }).join("")}</ul>`; y += 14;
        });
        if (!shown) out = `<div class="fnone a" data-t style="top:${y}px" role="status"><p>Aucun abonnement ne correspond à ce filtre.</p><button type="button" data-fclear>Tout afficher</button></div>`;
        return (on ? `<p class="fsum a" data-t style="top:352px;left:28px"><b>${shown}</b> abonnement${shown > 1 ? "s" : ""} · <b>${sum.toFixed(2).replace(".", ",")} $</b>/mois</p>` : "") + out;
      })()}` };
    },

    addpick: () => ({ html: `${nav("Ajouter un abonnement", "dash")}
      <div class="pk a" data-t style="top:112px" id="pk-list" aria-live="polite"></div>`,
      pin: `<div class="pin pkpin"><div class="cta-fade pinfade" aria-hidden="true"></div><form class="srch pkq" id="pk-form" role="search" novalidate><label class="sr" for="pk-q">Rechercher un abonnement</label>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
        <input id="pk-q" type="search" placeholder="Rechercher un abonnement" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" class="srch-x" id="pk-x" aria-label="Effacer la recherche" hidden>×</button></form><button type="button" class="pkplus" id="pk-plus" aria-label="Créer un abonnement personnalisé">${ADD_ICO}</button></div>` }),

    add: () => {
      const accts = myAccts(), CATS = ["Streaming", "Logiciel et stockage", "Vie de tous les jours", "Autre"];
      const sel = (id, opts, cur) => `<select id="${id}" class="fsel">${opts.map(([v, l]) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
      return { html: `${nav("Ajouter un abonnement", "addpick")}
      <form id="addform" novalidate>
      <section class="addtop a" data-t style="top:116px" aria-label="Nom et prix">
        <span class="addlogo" id="ad-logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>
        <label class="sr" for="ad-name">Nom de l’abonnement</label><input id="ad-name" class="adname" placeholder="Nom" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ad-sg" aria-autocomplete="list">
        <label class="sr" for="ad-price">Prix en dollars</label><span class="adprice"><i aria-hidden="true">$</i><input id="ad-price" inputmode="decimal" placeholder="0,00" autocomplete="off"></span>
      </section>
      <ul id="ad-sg" class="sgl adsg" role="listbox" aria-label="Suggestions" hidden></ul>
      <section class="frm a" data-t style="top:244px" aria-label="Paiement">
        <label class="frow" for="ad-date"><span>Prochain paiement</span><input id="ad-date" type="date" class="fdate"></label>
        <label class="frow" for="ad-cyc"><span>Fréquence</span>${sel("ad-cyc", [["mois", "Chaque mois"], ["an", "Chaque année"]], "mois")}</label>
        <div class="frow"><span id="l-trial">Essai gratuit</span><button type="button" class="switch" role="switch" aria-labelledby="l-trial" aria-checked="false" id="ad-trial"></button></div>
      </section>
      <section class="frm a" data-t style="top:446px" aria-label="Classement">
        <label class="frow" for="ad-cat"><span>Catégorie</span>${sel("ad-cat", CATS.map((c) => [c, c]), "Autre")}</label>
        <label class="frow" for="ad-acct"><span>Payé avec</span>${sel("ad-acct", accts.map((c) => [c.id, (c.kind === "Carte de crédit" ? c.name.replace("Carte de crédit ", "") : c.kind) + " ···· " + c.mask]), accts[0].id)}</label>
      </section>
      <section class="frm a" data-t style="top:594px" aria-label="Rappel">
        <label class="frow" for="ad-rem"><span>Rappel</span>${sel("ad-rem", [["1", "1 jour avant"], ["3", "3 jours avant"], ["7", "1 semaine avant"], ["0", "Aucun"]], "1")}</label>
      </section>
      <div class="cta-fade" ${B(716, 188)}></div>
      <button class="btn" type="submit" id="ad-save" ${B(756, 56)} disabled>Enregistrer</button>
      </form>` };
    },

    calendar: () => {
      // Every active subscription lands on its renewal day: monthly ones every month, yearly ones only in their month.
      const idOf = { "Netflix": "netflix", "Adobe Acrobat": "adobe", "Spotify": "spotify", "Amazon Prime": "prime" };
      const h = (x) => [...x.name].reduce((n, c) => n + c.charCodeAt(0), 0);
      const items = [
        ...(S.fresh ? [] : SCAN_POOL).filter((x) => !x.unknown && !(x.name === "Adobe Acrobat" && S.adobe === "cancelled")).map((x) => { const id = idOf[x.name], base = id ? sub(id) : null; return base ? { ...base } : { name: x.name, short: x.name, price: x.price, per: x.per, logo: x.logo, id: null, next: x.per === "an" ? "12 janv." : (3 + (h(x) % 22)) + " déc." }; }),
        ...S.manual.filter((m) => m.next).map((m) => ({ ...m, id: null, short: m.name, manual: true }))
      ];
      const { y, m } = S.cal, MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
      const dim = new Date(y, m + 1, 0).getDate(), first = (new Date(y, m, 1).getDay() + 6) % 7;
      const byDay = {};
      items.forEach((it) => { const q = /^(\d+)\s+(\S+)/.exec(it.next || ""); if (!q) return; const mo = MONTHS.indexOf(q[2]); if (mo < 0 || (it.per === "an" && mo !== m)) return; const d = Math.min(+q[1], dim); (byDay[d] = byDay[d] || []).push(it); });
      const days = Object.keys(byDay).map(Number).sort((a, b) => a - b);
      const sel = byDay[S.cal.sel] ? S.cal.sel : 0;
      const yearly = items.filter((it) => it.per === "an");
      const list = sel ? byDay[sel] : days.flatMap((d) => byDay[d].filter((it) => it.per !== "an").map((it) => ({ ...it, _d: d })));
      const total = days.reduce((a, d) => a + byDay[d].reduce((t, it) => t + it.price, 0), 0), count = days.reduce((a, d) => a + byDay[d].length, 0);
      const f = (n) => n.toFixed(2).replace(".", ",");
      let cells = "";
      for (let i = 0; i < first; i++) cells += `<span class="cd empty" aria-hidden="true"></span>`;
      for (let d = 1; d <= dim; d++) {
        const it = byDay[d] || [], lg = it.slice(0, it.length > 2 ? 1 : 2).map((x) => `<span class="logo cl${/currentColor|class="lt"/.test(x.logo) ? " gic" : ""}" aria-hidden="true">${x.logo}</span>`).join("") + (it.length > 2 ? `<span class="cl more" aria-hidden="true">+${it.length - 1}</span>` : "");
        cells += it.length ? `<button type="button" class="cd has${sel === d ? " on" : ""}" data-cald="${d}" aria-pressed="${sel === d}" aria-label="${d} ${MN[m]} : ${it.map((x) => x.name).join(", ")}"><b>${d}</b><span class="cls">${lg}</span></button>` : `<span class="cd" aria-label="${d} ${MN[m]}"><b>${d}</b></span>`;
      }
      const sub2 = (it) => it.id === "adobe" && S.adobe === "pending" ? "Annulation en cours" : it.trial ? "Essai gratuit" : it.per === "an" ? "Une fois par an" : "Chaque mois";
      const hd = sel ? sel + " " + MN[m] : "Ce mois-ci";
      return { tabs: "calendar", html: `
      <h1 class="title a" data-t style="top:76px;left:28px;line-height:40px">Calendrier</h1>
      <div class="calhd a" data-t style="top:132px"><h2 class="sect">${MN[m]} ${y}</h2><span class="calnav"><button type="button" data-calm="-1" aria-label="Mois précédent"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-calm="1" aria-label="Mois suivant"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></span></div>
      <p class="caltot a" data-t style="top:184px;left:28px"><b>${f(total)} $</b> à payer · <b>${count}</b> paiement${(window.LANG === "en" ? count !== 1 : count > 1) ? "s" : ""}</p>
      <div class="calgrid a" data-t style="top:222px" role="group" aria-label="Calendrier de ${MN[m]} ${y}"><div class="cw" aria-hidden="true">${(window.LANG === "en" ? ["M", "T", "W", "T", "F", "S", "S"] : ["L", "M", "M", "J", "V", "S", "D"]).map((x) => `<span>${x}</span>`).join("")}</div><div class="cdays">${cells}</div></div>
      ${(() => {
        const rows = Math.ceil((first + dim) / 7), ay = 222 + 24 + rows * 58 + 24, hasY = yearly.length > 0;
        const gy = hasY ? ay + 46 + yearly.length * 108 + 14 : ay;
        const yr = (it) => { const q = /^(\d+)\s+(\S+)/.exec(it.next || ""), mo = q ? MONTHS.indexOf(q[2]) : -1; return it.next + " " + (mo >= 0 && mo < 6 ? 2027 : 2026) + " · annuel"; };
        return `${hasY ? `${sectionWithCount(ay, "Paiements annuels", yearly.length)}<ul>${yearly.map((it, i) => subRow(it, ay + 46 + i * 108, yr(it))).join("")}</ul>` : ""}
      ${sectionWithCount(gy, hd, list.length)}
      ${list.length ? "" : `<p class="fnone a" data-t style="top:${gy + 48}px;left:24px;width:342px;padding:0;text-align:center" role="status">${sel ? "Rien à payer ce jour-là." : "Rien d’autre à payer ce mois-ci."}</p>`}
      <ul>${list.map((it, i) => subRow(it, gy + 46 + i * 108, (sel ? "" : (it._d || "") + " " + MONTHS[m] + " · ") + sub2(it), { warn: it.id === "adobe" && S.adobe === "pending" })).join("")}</ul>`; })() }` };
    },

    settings: () => ({ tabs: "settings", html: `${nav("Réglages", "dash")}
      <h2 class="sect a" data-t style="top:140px;left:28px">Notifications</h2>
      <div class="set" ${T(184)}><span id="l-push">Notifications push</span><button class="switch" role="switch" aria-labelledby="l-push" aria-checked="${S.toggles.push}" data-toggle="push"></button></div>
      <div class="set" ${T(264)}><span id="l-alerts">Alertes d’essai et de frais</span><button class="switch" role="switch" aria-labelledby="l-alerts" aria-checked="${S.toggles.alerts}" data-toggle="alerts"></button></div>
      <p class="small a" data-t style="top:336px;left:30px;width:330px;line-height:16px">Activé par défaut. On te prévient 1 jour avant la fin d’un essai ou un paiement.</p>
      <h2 class="sect a" data-t style="top:388px;left:28px">Compte</h2>
      <button class="set" ${T(432)}>Banques connectées<span class="chev" aria-hidden="true">›</span></button>
      <button class="set" ${T(512)}>Aide<span class="chev" aria-hidden="true">›</span></button>
      <button class="link coral" data-t style="top:628px;left:115px;width:160px">Se déconnecter</button>` }),

    detail: () => {
      const s = sub(S.detail);
      const pending = s.id === "adobe" && S.adobe === "pending";
      const actions = pending ? `
        <section class="status" ${T(372)} role="status" aria-labelledby="st-h">
          <h2 id="st-h">On l’annule pour toi</h2>
          <p>On a écrit à Adobe aujourd’hui. Ça prend souvent 1 à 3 jours. Tu n’as rien à faire.</p>
          <ol>
            <li class="done" style="top:105px"><i></i><b>Demande envoyée à Adobe</b><span>Aujourd’hui</span></li>
            <li style="top:155px"><i></i><b>Adobe confirme</b><span>Souvent 1 à 3 jours</span></li>
            <li style="top:205px"><i></i><b>Tu reçois une notification</b><span>Quand c’est fait</span></li>
          </ol>
        </section>
        <button class="link" data-t style="top:666px;left:115px;width:160px" data-stop>Arrêter la demande</button>
        <button class="link" data-t style="top:716px;font-size:13px" data-go="cancelled">(Pour le test : simuler la réponse d’Adobe)</button>` : `
        <button class="action" ${T(380)} data-go="dash">Garder cet abonnement<span class="chev" aria-hidden="true">›</span></button>
        <button class="action coral" ${T(460)} data-cancel="${s.id}">Annule-le pour moi<span class="chev" aria-hidden="true">›</span></button>`;
      return { html: `${nav("Détails", "back")}
      <span class="logo l72" data-t style="top:140px;left:159px" aria-hidden="true">${s.logo}</span>
      <h2 class="title a center w342" data-t style="top:228px">${esc(s.name)}</h2>
      <p class="body a center w342" data-t style="top:272px">${money(s.price)} par ${s.per} · renouvelle le ${s.next}</p>
      ${actions}` };
    },

    cancelled: () => ({ strong: true, html: `${success(150)}
      <h1 class="title a center w342" data-t style="top:366px;line-height:48px">Adobe est annulé</h1>
      ${metric(440, "Tu viens d’économiser", "179,88 $/an")}
      <p class="body a center" data-t style="top:584px;left:40px;width:310px">Plus aucun paiement de 14,99 $. On te prévient si Adobe te facture encore.</p>
      ${btn(716, "Retour aux abonnements", 'data-go="dash"')}` }),
  };

  // ---------- Scaling: the 390 px Figma frame fills the phone width ----------
  const device = $("device");
  const framedMQ = window.matchMedia("(min-width:600px)");
  let scale = 1, viewH = 844;
  function fit() {
    const framed = framedMQ.matches;
    device.classList.toggle("framed", framed);
    const w = framed ? 390 : device.clientWidth, h = framed ? 844 : device.clientHeight;
    if (framed) scale = Math.min(1, (window.innerHeight - 48) / 844);
    else {
      const s0 = Math.min(w / 390, 1.2);
      // Short screens (browser bars showing): shrink a little so most screens fit without scrolling.
      scale = h / s0 < 760 ? Math.max(h / 760, s0 * 0.86) : s0;
    }
    device.style.setProperty("--s", scale);
    viewH = framed ? 844 : h / scale;
    device.style.setProperty("--s", scale);
    device.style.setProperty("--h", viewH);
    layout();
  }
  // Grow the canvas when the phone is shorter than the content, so nothing overlaps; the screen scrolls instead.
  function layout() {
    const c = document.querySelector("#screen .canvas");
    if (!c) return;
    c.style.height = Math.max(viewH, 400) + "px";
    const cr = c.getBoundingClientRect(), k = cr.width / 390;
    let topMax = 0, botExt = 0;
    c.querySelectorAll("[data-t]").forEach((el) => { const r = el.getBoundingClientRect(); topMax = Math.max(topMax, (r.bottom - cr.top) / k); });
    c.querySelectorAll("[data-b]").forEach((el) => { const r = el.getBoundingClientRect(); botExt = Math.max(botExt, (cr.bottom - r.top) / k); });
    if (c.dataset.tabs) botExt = Math.max(botExt, 116);
    const need = topMax + (botExt ? 20 + botExt : 24);
    c.style.height = Math.max(viewH, need) + "px";
  }

  function wireWallet() {
    const car = $("wcar"), list = $("wlist"), AC = myAccts(); if (!car || !list) return;
    const draw = (i) => {
      S.walletIdx = i; const c = AC[i];
      const mine = SCAN_POOL.filter((x) => accOf(x).id === c.id).sort((a, b) => monthly(b) - monthly(a));
      const tot = mine.reduce((t, x) => t + monthly(x), 0);
      document.querySelectorAll(".wd").forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-selected", k === i); });
      list.innerHTML = `<h2 class="wt">${esc(c.name)}</h2><p class="ws">${mine.length ? `${mine.length} paiements récurrents · <b>${money(tot)}</b> /mois` : "Aucun paiement récurrent trouvé"}</p>` +
        (mine.length ? `<ul class="wrows">${mine.map((x) => { const u = x.uncertain; return `<li><button class="wrow" data-${u ? "evq" : "ev"}="${esc(x.name)}"><span class="logo${u || /currentColor|class="fit"/.test(x.logo) ? " gic" : ""}" aria-hidden="true">${u ? QMARK : x.logo}</span><span class="wn"><b>${esc(u ? x.raw : x.name)}</b><small>${u ? (x.guess ? x.guess + " ?" : "Non reconnu") : esc(x.cat)}</small></span><span class="wp">${money(x.price)}<small>/${x.per === "an" ? "an" : "mois"}</small></span></button></li>`; }).join("")}</ul>` : `<p class="wempty">Ce compte sert surtout à épargner. Rien à annuler ici.</p>`);
      layout();
    };
    const step = () => { const a = car.querySelector(".wcard"); return a.offsetWidth + 14; };
    let t; car.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => { const i = Math.max(0, Math.min(AC.length - 1, Math.round(car.scrollLeft / step()))); if (i !== S.walletIdx) draw(i); }, 60); });
    document.querySelectorAll(".wd").forEach((d) => d.addEventListener("click", () => { const i = +d.dataset.wi; car.scrollTo({ left: i * step(), behavior: reduceMotion() ? "auto" : "smooth" }); draw(i); }));
    // mouse / trackpad drag (touch already swipes natively) + arrow keys + big forgiving drag zone
    const k = () => car.getBoundingClientRect().width / car.offsetWidth || 1;
    let down = false, x0 = 0, s0 = 0, moved = false;
    car.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") return; down = true; moved = false; x0 = e.clientX; s0 = car.scrollLeft; car.classList.add("drag"); });
    window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; car.scrollLeft = s0 - dx / k(); });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; const d = (car.scrollLeft - s0); car.classList.remove("drag"); const b = Math.round(s0 / step()), i = Math.max(0, Math.min(AC.length - 1, Math.abs(d) > 40 ? b + Math.sign(d) : b)); car.scrollTo({ left: i * step(), behavior: reduceMotion() ? "auto" : "smooth" }); });
    car.addEventListener("dragstart", (e) => e.preventDefault());
    car.addEventListener("keydown", (e) => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; e.preventDefault(); const i = Math.max(0, Math.min(AC.length - 1, (S.walletIdx || 0) + (e.key === "ArrowRight" ? 1 : -1))); car.scrollTo({ left: i * step(), behavior: "smooth" }); });
    car.scrollLeft = (S.walletIdx || 0) * step(); draw(S.walletIdx || 0);
  }
  let lkTimers = [];
  function wireConnected() {
    lkTimers.forEach(clearTimeout); lkTimers = [];
    if (reduceMotion()) return;
    const sel = ACCTS.filter((x) => S.accts.includes(x.id)), n = sel.length, t = $("lk-t"), sub = $("lk-s"), b = $("lk-b");
    const at = (ms, f) => lkTimers.push(setTimeout(() => { if (S.screen === "connected" && $("lk-t")) f(); }, ms));
    sel.forEach((x, i) => at((0.35 + i * 0.8 + 0.8) * 1000, () => { sub.textContent = `${S.bank.name} · ${i + 1} sur ${n} connecté${i ? "s" : ""}`; }));
    at((0.35 + (n - 1) * 0.8 + 1.25) * 1000, () => { t.textContent = `${n} compte${n > 1 ? "s" : ""} lié${n > 1 ? "s" : ""}`; sub.textContent = S.bank.name; b.disabled = false; });
  }
  function wireBankSearch() {
    const inp = $("bq"); if (!inp) return;
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const rows = [...document.querySelectorAll(".row.bank")], head = $("bq-h"), empty = $("bq-empty"), x = $("bq-x");
    const run = () => {
      const q = norm(inp.value.trim()); let n = 0;
      rows.forEach((li) => { const hit = !q || norm(li.dataset.key).includes(q); li.hidden = !hit; if (hit) { li.style.top = 244 + n * 96 + "px"; n++; } });
      head.textContent = q ? (n ? (n === 1 ? "1 résultat" : n + " résultats") : "Aucun résultat") : "Banques populaires";
      empty.hidden = n > 0; if (!n) empty.innerHTML = `On n’a pas trouvé « ${esc(inp.value.trim())} ».<br>Vérifie l’orthographe ou essaie un autre nom.`;
      x.hidden = !inp.value; layout();
    };
    inp.addEventListener("input", run);
    x.addEventListener("click", (e) => { e.stopPropagation(); inp.value = ""; run(); inp.focus(); });
    $("bqform").addEventListener("submit", (e) => { e.preventDefault(); const v = rows.filter((li) => !li.hidden); if (v.length === 1) v[0].querySelector("button").click(); else inp.blur(); });
  }

  // Step 1 of adding by hand: search or browse well-known subscriptions, or create a custom one.
  let addDraft = { name: "" };
  const PKGROUP = { "Vidéo": "Streaming", "Vidéo et musique": "Streaming", "Livraison et vidéo": "Streaming", "Musique": "Musique", "Livres audio": "Musique", "Télécom": "Télécom", "Stockage": "Logiciel et stockage", "Logiciel": "Logiciel et stockage", "Jeux": "Jeux", "Sport": "Sport", "Actualités": "Actualités", "Apprentissage": "Autres", "Livraison": "Autres" };
  const FORMCAT = { "Streaming": "Streaming", "Musique": "Streaming", "Logiciel et stockage": "Logiciel et stockage", "Télécom": "Vie de tous les jours", "Sport": "Vie de tous les jours", "Actualités": "Vie de tous les jours", "Jeux": "Autre", "Autres": "Autre" };
  function toast(msg) {
    let t = document.getElementById("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.querySelector(".device").appendChild(t); }
    t.textContent = msg; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
  }
  function wireImport() {
    const sc = $("screen");
    sc.addEventListener("click", (e) => {
      const c = e.target.closest("[data-copy]");
      if (c) { e.stopPropagation(); try { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copy).catch(() => {}); } catch (_) {} toast("Copié : " + c.dataset.copy); return; }
      const i = e.target.closest("[data-import]");
      if (i) { e.stopPropagation(); S.importSrc = i.dataset.import; go("finding"); }
    });
  }
  function wireFinding() { setTimeout(() => { if (S.screen === "finding") go("found"); }, reduceMotion() ? 1400 : 2800); }
  function wireFound() {
    const L = FOUND[S.importSrc || "email"], go2 = $("fnd-go"), boxes = [...document.querySelectorAll(".fck")];
    const upd = () => { const n = boxes.filter((b) => b.getAttribute("aria-checked") === "true").length; go2.textContent = n ? `Ajouter (${n})` : "Choisis au moins un abonnement"; go2.disabled = !n; };
    boxes.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true")); upd(); }));
    go2.addEventListener("click", (e) => {
      e.stopPropagation();
      boxes.forEach((b) => { if (b.getAttribute("aria-checked") !== "true") return; const x = L[+b.dataset.fnd]; if (S.manual.some((m) => m.name === x.name)) return; S.manual.push({ name: x.name, price: x.price, per: "mois", cat: x.cat, acct: myAccts()[0].id, trial: false, next: x.next, logo: x.l ? LG(x.l) : `<b class="lt" aria-hidden="true">${esc(x.name[0])}</b>` }); });
      const n = boxes.filter((b) => b.getAttribute("aria-checked") === "true").length; go("dash"); toast(n + " abonnement" + (n > 1 ? "s" : "") + " ajouté" + (n > 1 ? "s" : ""));
    });
  }
  function wireAddPick() {
    const box = $("pk-list"), q = $("pk-q"), x = $("pk-x");
    const fold = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const ORDER = ["Streaming", "Musique", "Logiciel et stockage", "Jeux", "Sport", "Actualités", "Télécom", "Autres"];
    const plus = `<span class="pk-ic plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>`;
    const row = ([n, c, l]) => `<li><button type="button" data-pick="${esc(n)}" data-cat="${esc(PKGROUP[c] || "Autres")}"><span class="pk-ic">${l ? `<img src="logos/v2/${l}-icon.png" alt="">` : `<b>${esc(n[0])}</b>`}</span><span class="pk-n">${esc(n)}</span><span class="pk-ch" aria-hidden="true">›</span></button></li>`;
    const run = () => {
      const t = q.value.trim(), f = fold(t), hits = f ? POPULAR.filter(([n]) => fold(n).includes(f)) : POPULAR;
      const exact = f && POPULAR.some(([n]) => fold(n) === f);
      let h = !t ? `<ul class="pk-top pk-cust"><li><button type="button" data-pick="" data-cat="Autres">${plus}<span class="pk-n">Abonnement personnalisé</span></button></li></ul>` : "";
      h += t && !exact ? `<ul class="pk-top"><li><button type="button" data-pick="${esc(t)}" data-cat="Autres">${plus}<span class="pk-n">Créer « ${esc(t)} »</span></button></li></ul>` : "";
      if (f) { h += hits.length ? `<ul class="pk-g">${hits.map(row).join("")}</ul>` : `<p class="pk-none" role="status">Aucun résultat. Crée-le toi-même ci-dessus.</p>`; }
      else ORDER.forEach((g) => { const L = hits.filter(([, c]) => (PKGROUP[c] || "Autres") === g); if (L.length) h += `<h3 class="pk-h">${g}</h3><ul class="pk-g">${L.map(row).join("")}</ul>`; });
      box.innerHTML = h + '<div class="pk-end" aria-hidden="true"></div>'; x.hidden = !q.value; layout();
    };
    q.addEventListener("input", run);
    x.addEventListener("click", (e) => { e.stopPropagation(); q.value = ""; run(); q.focus(); });
    $("pk-form").addEventListener("submit", (e) => { e.preventDefault(); const b = box.querySelector(".pk-g [data-pick]"); (q.value.trim() && b ? b : box.querySelector(".pk-top [data-pick]")).click(); });
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (!b) return; e.stopPropagation(); addDraft = { name: b.dataset.pick, cat: FORMCAT[b.dataset.cat] || "Autre" }; go("add"); });
    $("pk-plus").addEventListener("click", (e) => { e.stopPropagation(); addDraft = { name: q.value.trim(), cat: "Autre" }; go("add"); });
    run();
  }
  function wireAdd() {
    const nm = $("ad-name"), pr = $("ad-price"), sg = $("ad-sg"), logo = $("ad-logo"), save = $("ad-save"), tr = $("ad-trial");
    const today = new Date(); $("ad-date").value = new Date(today.getTime() - today.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    const fold = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const price = () => parseFloat(pr.value.replace(/\s/g, "").replace(",", "."));
    const find = () => POPULAR.find(([n]) => fold(n) === fold(nm.value.trim()));
    const ok = () => { save.disabled = !(nm.value.trim() && price() > 0); };
    const setLogo = () => { const f = find(), v = nm.value.trim(); logo.innerHTML = f && f[2] ? `<img src="logos/v2/${f[2]}-icon.png" alt="">` : v ? `<b>${esc(v[0].toUpperCase())}</b>` : logo.dataset.plus; logo.classList.toggle("has", !!v); };
    logo.dataset.plus = logo.innerHTML;
    if (addDraft.name) { nm.value = addDraft.name; setLogo(); }
    if (addDraft.cat) $("ad-cat").value = addDraft.cat;
    addDraft = { name: "" };
    setTimeout(() => { (nm.value ? pr : nm).focus({ preventScroll: true }); }, 350);
    const mark = (name, q) => { const i = fold(name).indexOf(q); return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.length)) + "</b>" + esc(name.slice(i + q.length)); };
    const suggest = () => {
      const q = fold(nm.value.trim());
      const rank = (n) => { const f = fold(n); return f.startsWith(q) ? 0 : f.split(/[\s+]+/).some((w) => w.startsWith(q)) ? 1 : f.includes(q) ? 2 : 9; };
      const ranked = q ? POPULAR.map((x) => [rank(x[0]), x]).filter(([r, x]) => r < 9 && fold(x[0]) !== q).sort((a, b) => a[0] - b[0]) : [];
      const hits = (ranked.filter(([r]) => r < 2).length ? ranked.filter(([r]) => r < 2) : ranked).map((x) => x[1]).slice(0, 4);
      sg.innerHTML = hits.map(([n, c, l]) => `<li role="option"><button type="button" data-sg="${esc(n)}"><span class="sgl-t">${l ? `<img src="logos/v2/${l}-icon.png" alt="">` : esc(n[0])}</span><span class="sgl-n"><span>${mark(n, q)}</span><small>${esc(c)}</small></span></button></li>`).join("");
      sg.hidden = !hits.length; nm.setAttribute("aria-expanded", String(!!hits.length));
    };
    nm.addEventListener("input", () => { suggest(); setLogo(); ok(); });
    pr.addEventListener("input", ok);
    sg.addEventListener("click", (e) => { const b = e.target.closest("[data-sg]"); if (!b) return; e.stopPropagation(); nm.value = b.dataset.sg; sg.hidden = true; nm.setAttribute("aria-expanded", "false"); setLogo(); ok(); pr.focus(); });
    tr.addEventListener("click", (e) => { e.stopPropagation(); tr.setAttribute("aria-checked", String(tr.getAttribute("aria-checked") !== "true")); });
    $("addform").addEventListener("submit", (e) => {
      e.preventDefault(); if (save.disabled) return;
      const f = find(), d = new Date($("ad-date").value + "T12:00:00"), name = nm.value.trim();
      S.manual.push({ name, price: price(), per: $("ad-cyc").value, cat: $("ad-cat").value, acct: $("ad-acct").value, trial: tr.getAttribute("aria-checked") === "true", next: isNaN(d) ? "" : d.getDate() + " " + MONTHS[d.getMonth()], logo: f && f[2] ? LG(f[2]) : `<b class="lt" aria-hidden="true">${esc(name[0].toUpperCase())}</b>` });
      go("dash"); confirmSheet(name, price(), { manual: true });
    });
  }

  // ---------- Render ----------
  let prev = [];
  let nextTrans = "fade";
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(screen) {
    const wasBack = screen === "back";
    if (screen === "back") { screen = prev.pop() || "dash"; }
    else if (S.screen !== screen) prev.push(S.screen);
    if (["dash", "calendar", "settings"].includes(screen)) prev = [];
    if (screen === "cancelled") S.adobe = "cancelled";
    const from = S.screen, tabs = ["dash", "calendar", "settings"];
    nextTrans = wasBack ? "back"
      : tabs.includes(from) && tabs.includes(screen) ? "fade"
      : screen === "detail" ? "up"
      : ["connected", "scanned", "cancelled"].includes(screen) ? "pop"
      : screen === "connecting" ? "fade"
      : "fwd";
    S.screen = screen;
    render();
    onScreen(screen);
  }
  function render() {
    const v = SCREENS[S.screen]();
    const el = $("screen");
    const trans = reduceMotion() ? "none" : nextTrans;
    nextTrans = "none";
    // keep the old screen as a non-interactive ghost so it can animate out
    let ghost = null;
    const old = el.querySelector(".canvas");
    if (old && trans !== "none") {
      ghost = old.cloneNode(true);
      ghost.querySelectorAll("*").forEach((n) => { for (const a of [...n.attributes]) if (a.name.startsWith("data-") || a.name === "id" || a.name === "tabindex" || a.name === "for" || a.name === "href") n.removeAttribute(a.name); });
      ghost.setAttribute("aria-hidden", "true"); ghost.inert = true;
      ghost.className = "canvas ghost out-" + trans;
      ghost.style.top = el.scrollTop + "px";
    }
    el.innerHTML = `<div class="canvas${v.light ? " light" : ""}${trans !== "none" ? " in-" + trans : ""}"${v.tabs ? ' data-tabs="1"' : ""}>${v.bare ? glowStatus(false).replace(/<div class="glow[^>]*><\/div>/, "") : glowStatus(v.strong)}${v.html}<div class="home"></div></div>`;
    if (ghost) { el.appendChild(ghost); setTimeout(() => ghost.remove(), 340); }
    if (trans === "fwd" || trans === "up" || trans === "pop") el.querySelectorAll(".canvas > ul > li, .canvas .metric, .canvas .btn, .canvas .link").forEach((n, i) => { n.classList.add("stg"); n.style.setProperty("--i", Math.min(i, 8)); });
    $("tab-layer").innerHTML = v.tabs ? `<div class="ov">${tabbar(v.tabs)}</div>` : v.pin ? `<div class="ov">${v.pin}</div>` : "";
    el.scrollTop = 0;
    layout();
    if (window.syncDev) window.syncDev();
    const h = el.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    if (S.screen === "signin") $("signin").addEventListener("submit", (e) => { e.preventDefault(); go("connecting"); });
    if (S.screen === "bank") wireBankSearch();
    if (S.screen === "email" || S.screen === "icloud" || S.screen === "statement") wireImport();
    if (S.screen === "finding") wireFinding();
    if (S.screen === "found") wireFound();
    if (S.screen === "addpick") wireAddPick();
    if (S.screen === "add") wireAdd();
    if (S.screen === "wallet") wireWallet();
    if (S.screen === "connected") wireConnected();
    if (S.screen === "scanning") { S.fresh = false; runScan(); }
    if (S.screen === "connecting") setTimeout(() => { if (S.screen === "connecting") go("accounts"); }, 2200);
  }

  // ---------- Scan progress (counts tick up, newest finds rise in) ----------
  const SCAN_MODE = new URLSearchParams(location.search).get("scan") || "";   // "", "slow", "empty" (demo links)
  // 14 different charges the scan "finds" (brands we have logos for + generic categories with cryptic bank names).
  const GI = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PNGLOGO = (n) => LG(n);
  const SCAN_POOL = [
    { name: "Netflix", cat: "Vidéo", price: 16.49, per: "mois", logo: NETFLIX },
    { name: "Spotify", cat: "Musique", price: 11.99, per: "mois", logo: SPOTIFY, uncertain: true, raw: "SPOTIFY P1A2B3", guess: "Spotify" },
    { name: "Adobe Acrobat", cat: "Logiciel", price: 14.99, per: "mois", logo: ACROBAT, uncertain: true, raw: "DRI*ADOBE 8004", guess: "Adobe Acrobat" },
    { name: "Amazon Prime", cat: "Livraison et vidéo", price: 99.0, per: "an", logo: PRIME },
    { name: "HBO Max", cat: "Vidéo", price: 12.99, per: "mois", logo: PNGLOGO("hbo") },
    { name: "YouTube", cat: "Vidéo et musique", price: 15.99, per: "mois", logo: PNGLOGO("youtube") },
    { name: "Bell Média", cat: "Télé", price: 24.99, per: "mois", logo: PNGLOGO("bell") },
    { name: "Salle de sport", cat: "Sport", price: 64.99, per: "mois", logo: GI('<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>') },
    { name: "Stockage cloud", cat: "Stockage", price: 9.99, per: "mois", logo: GI('<path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4 4 0 0 1 17.5 18z"/>') },
    { name: "Journal", cat: "Actualités", price: 14.99, per: "mois", logo: GI('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 12.5h8M8 16h5"/>') },
    { name: "Inconnu", cat: "Non reconnu", price: 9.0, per: "mois", unknown: true, uncertain: true, raw: "DRI*XYZ 8004", logo: GI('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>') },
    { name: "VPN", cat: "Sécurité", price: 11.99, per: "mois", logo: GI('<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/>') },
    { name: "Boîte repas", cat: "Repas", price: 110.0, per: "mois", logo: GI('<path d="M6 8h12l-1 11H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>') },
    { name: "Forfait mobile", cat: "Téléphonie", price: 55.0, per: "mois", logo: GI('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>') },
  ];
  const QMARK = GI('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>');
  const monthly = (x) => (x.per === "an" ? x.price / 12 : x.price);
  const SCAN_TOTAL = 412;   // same total as the dashboard; the last find is sized so the 14 finds add up to it
  SCAN_POOL[SCAN_POOL.length - 1].price = Math.round((SCAN_TOTAL - SCAN_POOL.slice(0, -1).reduce((t, x) => t + monthly(x), 0)) * 100) / 100;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);

  // One continuous timeline (requestAnimationFrame): the bar, the counts and the finds all follow the same progress p.
  function runScan() {
    const bar = $("pb"), list = $("sc-list"); if (!bar || !list) return;
    const items = shuffle([...SCAN_POOL]), total = items.length;
    const endP = SCAN_MODE === "slow" ? 0.62 : 1, DUR = 8400;
    const t0 = performance.now(); let shown = 0, shownSum = 0, cur = 0, rows = [];
    const rowEl = (x, slot) => { const li = document.createElement("li"); li.className = "row scan"; li.setAttribute("aria-hidden", "false");
      li.style.setProperty("--s", slot + 0.7); li.style.opacity = 0;
      const unsure = x.uncertain; li.innerHTML = `<span class="logo gic" aria-hidden="true">${unsure ? QMARK : x.logo}</span><span class="t">${esc(unsure ? x.raw : x.name)}</span><span class="s">${esc(unsure ? "À confirmer" : x.cat)}</span><span class="p">${money(x.price)}</span><span class="pp">par ${x.per}</span>`;
      list.appendChild(li); return li; };
    const addRow = (x) => {
      if (rows.length === 3) { const old = rows.shift(); old.el.style.setProperty("--s", -1); old.el.style.opacity = 0; setTimeout(() => old.el.remove(), 650); }
      rows.forEach((r, i) => { r.slot = i; r.el.style.setProperty("--s", i); });
      const slot = rows.length, el = rowEl(x, slot); rows.push({ el, slot });
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.setProperty("--s", slot); el.style.opacity = 1; }));
    };
    const frame = (now) => {
      if (S.screen !== "scanning" || !$("pb")) return;
      const x = Math.min((now - t0) / DUR, 1), p = easeIO(x) * endP;
      bar.style.transform = `scaleX(${p})`; bar.parentNode.setAttribute("aria-valuenow", Math.round(p * 100));
      const n = SCAN_MODE === "empty" ? 0 : Math.min(total, Math.floor(p * total + 1e-6));
      while (shown < n) { const it = items[shown]; addRow(it); shownSum += monthly(it); shown++; $("sc-n").textContent = shown + (shown > 1 ? " trouvés" : " trouvé"); }
      cur += (shownSum - cur) * 0.14; if (Math.abs(shownSum - cur) < 0.5) cur = shownSum;
      $("sc-m").textContent = Math.round(cur) + " $/mois";
      if (x < 1) return requestAnimationFrame(frame);
      setTimeout(() => { if (S.screen === "scanning") go(SCAN_MODE === "slow" ? "slow" : SCAN_MODE === "empty" ? "empty" : "scanned"); }, SCAN_MODE ? 1400 : 900);
    };
    setTimeout(() => requestAnimationFrame(frame), 500);
  }

  // ---------- Sheets ----------
  function sheet(html, opts = {}) {
    $("sheet-layer").innerHTML = `<div class="ov"><div class="scrim" data-close></div><div class="sheet${opts.red ? " red" : ""}${opts.tall ? " tall" : ""}${opts.cfs ? " cfs" : ""}${opts.filt ? " filt" : ""}" role="dialog" aria-modal="true" aria-labelledby="sh-t"><div class="grab"></div>${html}</div></div>`;
    const b = $("sheet-layer").querySelector(".sheet input,.sheet button");
    if (b) b.focus({ preventScroll: true });
  }
  function bankSheet() {
    const b = S.bank, th = b.theme;
    $("sheet-layer").innerHTML = `<div class="ov"><div class="scrim" data-close></div><div class="bsheet" style="--ba:${th.acc}" role="dialog" aria-modal="true" aria-labelledby="sh-t">
      <button class="x" data-close aria-label="Fermer">${BL_ICO.x}</button><h2 id="sh-t">Se connecter</h2><span class="lk" aria-hidden="true">${BL_ICO.lock}</span>
      <form id="signin" novalidate>
        <label class="fl" for="u">${esc(th.user)}</label>
        <input id="u" class="bf" value="demo.mellow" autocomplete="off" autocapitalize="off">
        <label class="sr" for="p">Mot de passe</label>
        <input id="p" class="bf" type="password" value="demo1234" autocomplete="off" aria-label="Mot de passe">
        <button class="bb" type="submit">Se connecter</button>
      </form></div></div>`;
    $("signin").addEventListener("submit", (e) => { e.preventDefault(); $("sheet-layer").innerHTML = ""; S.accts = ["chq"]; go("connecting"); });
    $("u").focus({ preventScroll: true });
  }
  let afterClose = null;   // runs once when the current sheet closes (used to hold back the "all verified" screen)
  const closeSheet = () => {
    if (afterClose) { const f = afterClose; afterClose = null; f(); }
    const layer = $("sheet-layer"), node = layer.firstElementChild;
    if (!node || reduceMotion()) { layer.innerHTML = ""; return; }
    node.classList.add("closing");
    setTimeout(() => { if (layer.firstElementChild === node) layer.innerHTML = ""; }, 200);
  };
  const sb = (y, h) => `style="top:${y}px"`;

  const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const DESC = { "Netflix": "NETFLIX.COM", "Adobe Acrobat": "DRI*ADOBE 8004", "Inconnu": "DRI*XYZ 8004", "Spotify": "SPOTIFY P1A2B3", "Amazon Prime": "AMZN PRIME CA", "HBO Max": "MAX.COM HBO", "YouTube": "GOOGLE YOUTUBE PREMIUM", "Bell Média": "BELL MEDIA CRAVE", "Salle de sport": "GYM FITNESS PLUS", "Stockage cloud": "CLOUD STORAGE PLAN", "Journal": "JOURNAL NUMERIQUE", "VPN": "VPN SECURE SERVICE", "Boîte repas": "MEAL BOX LIVRAISON", "Forfait mobile": "FORFAIT MOBILE PREAUTH" };
  function evSheet(name, rv) {
    const x = SCAN_POOL.find((s) => s.name === name); if (!x) return;
    const rid = rv ? { "Adobe Acrobat": "r1", "Inconnu": "r2", "Spotify": "r3" }[name] : null, open = rid && !(S.review[rid] && S.review[rid] !== "later");
    const h = [...name].reduce((n, c) => n + c.charCodeAt(0), 0), day = 3 + (h % 22), yearly = x.per === "an";
    const sel = ACCTS.filter((c) => S.accts.includes(c.id)), card = sel.find((c) => c.kind === "Carte de crédit");
    const acc = accOf(x);
    const pays = yearly ? [{ d: `12 janv. 2026`, p: x.price }] : [0, 1, 2, 3].map((i) => ({ d: `${day} ${MONTHS[(10 - i + 12) % 12]} 2026`, p: x.price }));
    $("sheet-layer").innerHTML = `<div class="ov"><div class="scrim" data-close></div><div class="sheet ev" role="dialog" aria-modal="true" aria-labelledby="sh-t"><div class="grab"></div>
      <div class="evbody">
        <div class="evhead"><span class="logo${rid || /currentColor|class="fit"/.test(x.logo) ? " gic" : ""}" aria-hidden="true">${rid ? QMARK : x.logo}</span>
          <div><p class="eyebrow${rid ? " warn" : ""}">${rid ? "À vérifier" : "Reconnu"}</p><h2 id="sh-t">${esc(rid ? x.raw : x.name)}</h2></div></div>
        <p class="evprice"><em><b>${money(x.price)}</b> /${yearly ? "an" : "mois"}</em>${rid ? `<span class="warnp">${x.guess ? "On pense que c’est " + esc(x.guess) + " ?" : "On ne reconnaît pas ce nom"}</span>` : `<span>${esc(x.cat)}</span>`}</p>
        <div class="evgroup">
          <article class="wcard evcardacc c-${acc.id}" aria-label="Payé avec ${esc(acc.name)} ····${acc.mask}"><span class="logo" aria-hidden="true">${S.bank.logo}</span><span class="wk">${esc(acc.kind)}</span><div class="wb"><b>${esc(acc.name.replace("Carte de crédit ", ""))}</b><span class="wm">···· ${acc.mask}</span></div></article>
          <div class="evrow"><span class="evic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></svg></span><div><span>Écrit sur ton relevé</span><b class="mono">${esc(DESC[x.name] || x.name.toUpperCase())}</b></div></div>
          <div class="evrow"><span class="evic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4"/></svg></span><div><b>${yearly ? "Chaque année, le 12 janv." : "Chaque mois, vers le " + day}</b><span>${yearly ? "1 paiement" : "12 paiements identiques"} sur 12 mois</span></div></div>
        </div>
        <h3>${yearly ? "Dernier paiement" : "Derniers paiements"}</h3>
        <ul class="evlist">${pays.map((q) => `<li><span>${q.d}</span><b>${money(q.p)}</b></li>`).join("")}</ul>
        ${yearly ? "" : '<p class="evmore">+ 8 paiements plus anciens, même montant</p>'}
      </div>
      ${open ? (x.guess ? `<div class="evfoot"><button class="btn evbtn" data-rv="yes" data-id="${rid}">Oui, c’est ${esc(x.guess)}</button><button class="btn sec evbtn" data-rv="no" data-id="${rid}">Non, c’est autre chose</button><button class="link" data-rv="later" data-id="${rid}">Pas sûr, plus tard</button></div>` : `<div class="evfoot"><button class="btn evbtn" data-rv="no" data-id="${rid}">Nommer ce paiement</button><button class="link" data-rv="later" data-id="${rid}">Plus tard</button></div>`) : `<div class="evfoot"><button class="btn evbtn" data-close>Fermer</button></div>`}</div></div>`;
    $("sheet-layer").querySelector(".sheet.ev").classList.toggle("act", !!open);
    $("sheet-layer").querySelector(".evbtn").focus({ preventScroll: true });
  }
  function guessSheet(r) {
    sheet(`<div class="tx" ${sb(110)}><h2 id="sh-t">C’est ${esc(r.guess)} ?</h2><p>On a associé ${esc(r.raw)} à ${esc(r.guess)} à ${money(r.price)}.</p></div>
      <button class="btn" ${sb(236)} data-rv="yes" data-id="${r.id}">Oui, c’est ça</button>
      <button class="link" ${sb(304)} style="color:#d1d1d6" data-rv="no" data-id="${r.id}">Non, c’est autre chose</button>
      <button class="link" ${sb(346)} data-rv="later" data-id="${r.id}">Pas sûr, demande-moi plus tard</button>`);
  }
  // Famous subscriptions offered as suggestions when naming an unknown payment. Real logos only where we have the artwork; others get a neutral letter tile.
  const POPULAR = [
    ["Netflix", "Vidéo", "netflix"], ["Spotify", "Musique", "spotify"], ["Amazon Prime", "Livraison et vidéo", "prime"], ["YouTube Premium", "Vidéo et musique", "youtube"],
    ["Adobe Creative Cloud", "Logiciel", "adobe"], ["Adobe Acrobat", "Logiciel", "acrobat"], ["Bell", "Télécom", "bell"], ["HBO Max", "Vidéo", "hbo"],
    ["Apple Music", "Musique"], ["Apple TV+", "Vidéo"], ["iCloud+", "Stockage"], ["Disney+", "Vidéo"], ["Crave", "Vidéo"], ["Paramount+", "Vidéo"],
    ["Audible", "Livres audio"], ["Google One", "Stockage"], ["Dropbox", "Stockage"], ["Microsoft 365", "Logiciel"], ["ChatGPT Plus", "Logiciel"], ["Canva", "Logiciel"],
    ["Xbox Game Pass", "Jeux"], ["PlayStation Plus", "Jeux"], ["Nintendo Switch Online", "Jeux"], ["Duolingo", "Apprentissage"], ["Uber One", "Livraison"],
    ["Abonnement au gym", "Sport"], ["Planet Fitness", "Sport"], ["Éconofitness", "Sport"], ["Sirius XM", "Musique"], ["Sportsnet+", "Sport"], ["Slack", "Logiciel"], ["Shopify", "Logiciel"], ["Strava", "Sport"], ["Substack", "Actualités"], ["Le Devoir", "Actualités"], ["La Presse", "Actualités"],
  ];
  function nameSheet(r) {
    sheet(`<div class="tx" ${sb(40)}><h2 id="sh-t">Nomme ce paiement</h2></div>
      <p class="tx" ${sb(84)} style="font:400 15px/20px Inter;color:var(--grey)">${esc(r.raw)} · ${money(r.price)}/mois</p>
      <form id="nameform"><label class="sr" for="nm">Nom du paiement</label>
      <input id="nm" class="field" ${sb(136)} placeholder="ex. Abonnement au gym" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sg" aria-autocomplete="list">
      <button class="btn" type="submit" ${sb(232)}>Enregistrer</button>
      <ul id="sg" class="sgl" role="listbox" aria-label="Suggestions" hidden></ul></form>
      <button class="link" ${sb(308)} data-rv="later" data-id="${r.id}">Masquer ce paiement</button>`, { tall: true });
    const nm = $("nm"), sg = $("sg");
    const fold = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const mark = (name, q) => { const i = fold(name).indexOf(q); return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.length)) + "</b>" + esc(name.slice(i + q.length)); };
    const suggest = () => {
      const q = fold(nm.value.trim());
      const rank = (n) => { const f = fold(n); return f.startsWith(q) ? 0 : f.split(/[\s+]+/).some((w) => w.startsWith(q)) ? 1 : f.includes(q) ? 2 : 9; };
      const ranked = q ? POPULAR.map((x) => [rank(x[0]), x]).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0]) : [];
      const hits = ranked.filter(([r]) => r < 2).length ? ranked.filter(([r]) => r < 2).map((x) => x[1]).slice(0, 4) : ranked.map((x) => x[1]).slice(0, 4);
      sg.innerHTML = hits.map(([n, c, l]) => `<li role="option"><button type="button" data-sg="${esc(n)}"><span class="sgl-t">${l ? `<img src="logos/v2/${l}-icon.png" alt="">` : esc(n[0])}</span><span class="sgl-n"><span>${mark(n, q)}</span><small>${esc(c)}</small></span></button></li>`).join("");
      sg.hidden = !hits.length; nm.setAttribute("aria-expanded", String(!!hits.length));
    };
    nm.addEventListener("input", suggest);
    sg.addEventListener("click", (e) => { const b = e.target.closest("[data-sg]"); if (!b) return; e.stopPropagation(); nm.value = b.dataset.sg; sg.hidden = true; nm.setAttribute("aria-expanded", "false"); nm.focus(); });
    $("nameform").addEventListener("submit", (e) => { e.preventDefault(); S.review[r.id] = $("nm").value.trim() || "Paiement nommé"; confirmSheet(S.review[r.id], r.price); });
  }
  // Confirmation after a payment is identified: logo tile with a check, the name, the price. Closes itself, or on tap.
  let cfsTimer = 0;
  function filterSheet() {
    const F = S.filter, CATS = ["Streaming", "Logiciel et stockage", "Vie de tous les jours", "Autre", "À vérifier"], CY = [["", "Tous"], ["mois", "Mensuels"], ["an", "Annuels"]];
    const chip = (attr, v, label, cur) => `<button type="button" class="chip${cur === v ? " on" : ""}" aria-pressed="${cur === v}" data-${attr}="${esc(v)}">${esc(label)}</button>`;
    sheet(`<div class="tx" ${sb(36)}><h2 id="sh-t">Filtrer</h2></div>
      <p class="fl-h" ${sb(92)}>Type</p>
      <div class="chips" id="fc-cat" ${sb(120)}>${chip("fcat", "", "Tout", F.cat)}${CATS.map((c) => chip("fcat", c, c, F.cat)).join("")}</div>
      <p class="fl-h" ${sb(326)}>Paiement</p>
      <div class="chips" id="fc-cyc" ${sb(354)}>${CY.map(([v, l]) => chip("fcyc", v, l, F.cyc)).join("")}</div>
      <button class="btn" ${sb(432)} data-close id="fc-go">Voir les abonnements</button>
      <button class="link" ${sb(498)} data-fclear id="fc-reset">Réinitialiser</button>`, { filt: true });
  }
  function confirmSheet(name, price, opts = {}) {
    const pop = POPULAR.find(([n]) => n.toLowerCase() === name.toLowerCase()) || (/acrobat/i.test(name) ? POPULAR.find(([n]) => n === "Adobe Acrobat") : null);
    const tile = pop && pop[2] ? `<img src="logos/v2/${pop[2]}-icon.png" alt="">` : `<span>${esc(name.trim()[0] || "?")}</span>`;
    // Last payment: keep the sheet until the person taps Continuer, then show "Tout est en ordre". Otherwise show the next card behind the sheet.
    const last = !opts.manual && REVIEW.every((x) => S.review[x.id]);
    if (opts.manual) afterClose = null; else if (last) afterClose = render; else { afterClose = null; render(); }
    sheet(`<div class="cfs-t" ${sb(64)}>${tile}<i class="cfs-ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div>
      <div class="tx" ${sb(170)}><h2 id="sh-t" aria-live="polite">${esc(name)} ${opts.manual ? "ajouté" : "confirmé"}</h2><p>${money(price)}${opts.manual ? " · dans ta liste" : "/mois · ajouté à tes abonnements"}</p></div>
      <button class="btn" ${sb(300)} data-close>Continuer</button>`, { cfs: true });
    clearTimeout(cfsTimer); if (!last) cfsTimer = setTimeout(() => { if ($("sheet-layer").querySelector(".sheet.cfs")) closeSheet(); }, reduceMotion() ? 3200 : 2200);
  }
  function cancelSheet(id) {
    const s = sub(id);
    sheet(`<div class="tx" ${sb(150)}><h2 id="sh-t">On annule ${esc(s.short || s.name)} ?</h2><p>On contacte ${esc(s.short || s.name)} et on s’en occupe. Ton prochain paiement de ${money(s.price)} est le ${s.next}</p></div>
      <button class="btn" ${sb(300)} data-confirm-cancel="${id}">Annule-le pour moi</button>
      <button class="link coral" ${sb(368)} data-close>Le garder</button>`, { red: true });
  }

  // ---------- Notification (Figma "18 Trial alert") ----------
  function showNotif() {
    if (S.adobe !== "active" || !S.toggles.alerts) return;
    $("notif-layer").innerHTML = `<div class="ov"><button class="notif" data-notif aria-label="Notification Mellow : l’essai d’Adobe Acrobat se termine demain"><span class="app${DODO ? " dodo" : ""}" aria-hidden="true">${DODO ? '<img src="dodo/dodo-front.png" alt="">' : "M"}</span><span class="meta"><span>Mellow</span><span>maintenant</span></span><b>L’essai d’Adobe Acrobat se termine demain</b><span class="msg">Dès le 4 déc. : 14,99 $/mois.</span><span class="act">Touche pour annuler ou garder</span></button></div>`;
  }

  // ---------- Events ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button,[data-close]");
    if (!t) return;
    const inApp = !t.closest("#harness-layer") && !t.closest("#taskbar");
    if (inApp && H.running) H.taps++;
    const d = t.dataset;
    if ("close" in d) return closeSheet();
    if (d.sheet === "banklogin") return bankSheet();
    if (d.ev) return evSheet(d.ev);
    if ("skip" in d) { S.fresh = true; S.manual = []; return go("dash"); }
    if ("calm" in d) { const n = S.cal.m + (+d.calm); S.cal = { y: S.cal.y + (n < 0 ? -1 : n > 11 ? 1 : 0), m: (n + 12) % 12, sel: 0 }; nextTrans = "none"; return render(); }
    if ("cald" in d) { S.cal.sel = S.cal.sel === +d.cald ? 0 : +d.cald; nextTrans = "none"; return render(); }
    if ("filter" in d) return filterSheet();
    if ("fclear" in d) { S.filter = { cat: "", cyc: "" }; nextTrans = "none"; render(); if ($("sheet-layer").querySelector(".sheet.filt")) filterSheet(); return; }
    if ("fcat" in d || "fcyc" in d) { if ("fcat" in d) S.filter.cat = d.fcat; else S.filter.cyc = d.fcyc; nextTrans = "none"; const sc = $("screen"); const top = sc ? sc.scrollTop : 0; render(); if (sc) sc.scrollTop = top; const lay = $("sheet-layer"); lay.querySelectorAll(".chip").forEach((b) => { const v = "fcat" in b.dataset ? S.filter.cat === b.dataset.fcat : S.filter.cyc === b.dataset.fcyc; const same = ("fcat" in d) === ("fcat" in b.dataset); if (same) { b.classList.toggle("on", v); b.setAttribute("aria-pressed", String(v)); } }); return; }
    if (d.evq) return evSheet(d.evq, true);
    if (d.go) { closeSheet(); return go(d.go); }
    if (d.tab) return go(d.tab);
    if (d.bank) { S.bank = BANKS.find((b) => b.id === d.bank); return go("consent"); }
    if (d.open) { S.detail = d.open; mark("open_" + d.open); return go("detail"); }
    if (d.cancel) return cancelSheet(d.cancel);
    if (d.confirmCancel) { S.adobe = "pending"; closeSheet(); render(); mark("cancel_confirmed"); return; }
    if ("stop" in d) { S.adobe = "active"; return render(); }
    if (d.review) { const r = REVIEW.find((x) => x.id === d.review); return r.guess ? guessSheet(r) : nameSheet(r); }
    if (d.rv) {
      const r = REVIEW.find((x) => x.id === d.id);
      if (d.rv === "yes") { S.review[r.id] = r.guess; return confirmSheet(r.guess, r.price); }
      if (d.rv === "no") return nameSheet(r);
      if (d.rv === "later") { S.review[r.id] = "later"; closeSheet(); return render(); }
    }
    if (d.acct) { const on = !S.accts.includes(d.acct); S.accts = on ? [...S.accts, d.acct] : S.accts.filter((x) => x !== d.acct); t.setAttribute("aria-checked", on); const z = $("authz"); z.textContent = authLabel(); z.disabled = !nAcc(); return; }
    if (d.toggle) { S.toggles[d.toggle] = !S.toggles[d.toggle]; t.setAttribute("aria-checked", S.toggles[d.toggle]); return; }
    if ("notif" in d) { $("notif-layer").innerHTML = ""; H.notifUsed = true; S.detail = "adobe"; mark("open_adobe"); return go("detail"); }
    if (d.h) return harness(d.h, t);
  });

  // ---------- Test harness ----------
  function onScreen(screen) {
    if (screen === "connected") mark("bank_connected");
    if (screen === "dash") mark("dashboard");
  }
  function mark(event) {
    if (!H.running) return;
    const task = TASKS[H.idx].id;
    const t = ((performance.now() - H.start) / 1000).toFixed(1);
    H.marks[task] = H.marks[task] || {};
    if (!H.marks[task][event]) H.marks[task][event] = t;
    const doneOn = { T1: "dashboard", T2: "cancel_confirmed", T3: "open_prime" }[task];
    if (event === doneOn) finishTask(true);
  }
  function taskbar(show) {
    const b = $("taskbar");
    if (!show) { b.innerHTML = ""; return; }
    const task = TASKS[H.idx];
    b.innerHTML = `<div class="ov"><div class="taskbar" role="region" aria-label="Tâche en cours"><button class="tb-chip" data-h="tb" aria-expanded="false" aria-label="Tâche ${H.idx + 1} sur 3 : ${esc(task.short)}">${H.idx + 1}/3</button><span class="lbl">${H.idx + 1}/3 · ${task.short}</span><button data-h="reread">Relire</button><button data-h="giveup">Abandonner</button></div></div>`;
  }
  function overlay(html) { const layer = $("harness-layer"), fresh = !layer.firstElementChild; layer.innerHTML = `<div class="harness${fresh ? "" : " swap"}" role="dialog" aria-modal="true">${html}</div>`; const f = $("harness-layer").querySelector("h1"); if (f) { f.tabIndex = -1; f.focus(); } }
  const closeOverlay = () => { $("harness-layer").innerHTML = ""; };

  const HI = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const HICO = {
    flask: HI('<path d="M9 3h6M10 3v6l-5.2 8.6A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.4L14 9V3"/><path d="M7.5 15h9"/>'),
    tasks: HI('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.3 1.3L7 5M3.5 12l1.3 1.3L7 11M3.5 18l1.3 1.3L7 17"/>'),
    mic: HI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    chat: HI('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h6M9 14h3"/>'),
    copy: HI('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
    lock: HI('<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    info: HI('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    user: HI('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>'),
  };
  const irow = (ico, html) => `<li><span class="hic" aria-hidden="true">${ico}</span><span>${html}</span></li>`;
  const taskLogo = (t) => t.logo === "bank" ? '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>' : t.logo === "acrobat" ? LG("acrobat") : PRIME;
  function langPick() {
    overlay(`<div class="hhead"><span class="hbadge" aria-hidden="true">${HICO.flask}</span><div class="kicker">Mellow · Test · User test</div></div>
      <h1>Choisis ta langue<br><span class="h1en">Choose your language</span></h1>
      <p class="body">Le test et l’app seront dans cette langue.<br><span class="h1en">The test and the app will be in this language.</span></p>
      <div class="langs" role="group" aria-label="Langue / Language"><button class="hbtn lang" data-h="lang" data-lang="fr"><span>Français</span></button><button class="hbtn lang" data-h="lang" data-lang="en"><span>English</span></button></div>`);
  }
  function intro() {
    overlay(`<div class="hhead"><span class="hbadge" aria-hidden="true">${HICO.flask}</span><div class="kicker">Test utilisateur · 10 minutes</div></div>
      <h1>Merci de tester Mellow</h1>
      <p class="lead">Tu vas faire <b>3 petites tâches</b> dans l’app.</p>
      <ol class="mis" aria-label="Les 3 tâches">${TASKS.map((t, i) => `<li><span class="glogo" aria-hidden="true">${taskLogo(t)}</span><div><p class="glab">Tâche ${i + 1}</p><p class="gtxt">${t.goal}</p></div></li>`).join("")}</ol>
      <h2 class="hsub">À savoir</h2>
      <ul class="hlist">${irow(HICO.info, "<b>C’est un prototype.</b> Rien n’est réel. On teste l’app, <b>pas toi</b>.")}${irow(HICO.mic, "Dis à voix haute ce que tu penses, si tu peux.")}${irow(HICO.chat, "<b>Une question rapide</b> après chaque tâche.")}${irow(HICO.copy, "À la fin, copie tes résultats et envoie-les à la personne qui t’a invité.")}</ul>
      <p class="muted hpriv"><span aria-hidden="true">${HICO.lock}</span>Aucune donnée n’est envoyée ni enregistrée par ce site.</p>
      <button class="hbtn" data-h="next">Commencer</button>`);
  }
  function taskCard() {
    const task = TASKS[H.idx];
    overlay(`<div class="kicker">Tâche ${H.idx + 1} sur 3</div><div class="tsegs" role="img" aria-label="Tâche ${H.idx + 1} sur 3">${[0, 1, 2].map((i) => `<i class="${i < H.idx ? "done" : i === H.idx ? "on" : ""}"></i>`).join("")}</div><h1>${task.short}</h1>
      <section class="goal" aria-label="Ta tâche"><span class="glogo" aria-hidden="true">${taskLogo(task)}</span><div><p class="glab">Ta tâche</p><p class="gtxt">${task.goal}</p></div></section>
      <p class="task-text">${task.text}</p>
      <p class="muted tnext">${H.idx < 2 ? `Après celle-ci, il reste ${2 - H.idx} tâche${H.idx === 0 ? "s" : ""}. On te les montre une à la fois.` : "C’est la dernière tâche."}</p>
      <p class="muted">Le chronomètre démarre quand tu touches le bouton. Touche la pastille 1/3 en haut pour relire la consigne.</p>
      <button class="hbtn" data-h="start">Commencer la tâche</button>`);
  }
  function startTask() {
    closeOverlay();
    H.running = true; H.start = performance.now(); H.taps = 0;
    taskbar(true);
    const task = TASKS[H.idx].id;
    if (task === "T1") { S.screen = "welcome"; prev = []; render(); }
    if (task === "T2") { go("dash"); setTimeout(() => { if (H.running && TASKS[H.idx].id === "T2") showNotif(); }, 3000); }
    if (task === "T3") { go("dash"); }
  }
  function finishTask(ok) {
    if (!H.running) return;
    H.running = false;
    const time = ((performance.now() - H.start) / 1000).toFixed(1);
    const task = TASKS[H.idx];
    H.results[H.idx] = { id: task.id, ok, time, taps: H.taps, marks: H.marks[task.id] || {}, notif: task.id === "T2" ? H.notifUsed : undefined, seq: null };
    taskbar(false);
    $("notif-layer").innerHTML = "";
    setTimeout(() => doneCard(ok), ok ? 900 : 0);
  }
  // Between the task and the rating question: tell the tester this task is over and what comes next.
  function doneCard(ok) {
    const n = H.idx + 1, last = n === TASKS.length;
    overlay(`<div class="donebadge" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <div class="kicker">Tâche ${n} sur ${TASKS.length}</div>
      <h1>${ok ? "Tâche " + n + " terminée" : "On passe à la suite"}</h1>
      <p class="body">${ok ? "Bien joué." : "Pas de souci, ça aide quand même."} Une question rapide sur cette tâche, puis ${last ? "c’est fini." : "on passe à la tâche " + (n + 1) + "."}</p>
      <button class="hbtn" data-h="done">Continuer</button>`);
    H.lastOk = ok;
  }
  function seqCard(ok) {
    overlay(`<div class="kicker">Tâche ${H.idx + 1} · ${ok ? "réussie" : "abandonnée"}</div>
      <h1>Dans l’ensemble, cette tâche était…</h1>
      <div class="seq" role="group" aria-label="De 1, très difficile, à 7, très facile">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<button data-h="seq" data-v="${n}" aria-pressed="false">${n}</button>`).join("")}</div>
      <div class="seq-ends"><span>1 · Très difficile</span><span>7 · Très facile</span></div>
      <button class="hbtn" data-h="afterseq" disabled>Continuer</button>`);
  }
  function summary() {
    const rows = H.results.map((r) => `<tr><td>${r.id}</td><td>${r.ok ? "Oui" : "Non"}</td><td>${r.time} s</td><td>${r.taps}</td><td>${r.seq}/7</td></tr>`).join("");
    const code = "MELLOW-TEST (" + (window.LANG || "fr") + ")\n" + H.results.map((r) => `${r.id} | réussi: ${r.ok ? "oui" : "non"} | temps: ${r.time}s | touches: ${r.taps} | facilité: ${r.seq}/7` +
      (r.id === "T1" && r.marks.bank_connected ? ` | banque connectée à ${r.marks.bank_connected}s` : "") +
      (r.id === "T2" ? ` | notification utilisée: ${r.notif ? "oui" : "non"}` : "")).join("\n") + `\nappareil: ${window.innerWidth}x${window.innerHeight}`;
    overlay(`<div class="kicker">C’est terminé</div><h1>Merci, c’est très utile !</h1>
      <table class="results"><thead><tr><th>Tâche</th><th>Réussie</th><th>Temps</th><th>Touches</th><th>Facilité</th></tr></thead><tbody>${rows}</tbody></table>
      <p>Dernière étape : copie ce texte et envoie-le à la personne qui t’a invité (texto ou courriel).</p>
      <label for="out" class="sr">Résultats</label>
      <textarea id="out" class="out" readonly>${esc(code)}</textarea>
      <button class="hbtn" data-h="copy" style="margin-top:0">Copier les résultats</button>
      <button class="hlink" data-h="restart">Recommencer le test</button>`);
  }
  function harness(action, el) {
    if (action === "next") { H.idx = 0; return taskCard(); }
    if (action === "start") return startTask();
    if (action === "tb") {
      const bar = el.closest(".taskbar"), open = bar.classList.toggle("open");
      el.setAttribute("aria-expanded", open); clearTimeout(H.tbT);
      if (open) H.tbT = setTimeout(() => { bar.classList.remove("open"); el.setAttribute("aria-expanded", "false"); }, 6000);
      return;
    }
    if (action === "reread") {
      const task = TASKS[H.idx];
      return sheet(`<div class="tx" style="top:48px"><h2 id="sh-t">Tâche ${H.idx + 1}</h2><p style="color:#fff;font-size:18px;line-height:26px">${task.text}</p></div><button class="btn" style="top:300px" data-close>OK</button>`);
    }
    if (action === "giveup") return finishTask(false);
    if (action === "seq") {
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      el.setAttribute("aria-pressed", "true");
      H.results[H.idx].seq = +el.dataset.v;
      $("harness-layer").querySelector('[data-h="afterseq"]').disabled = false;
      return;
    }
    if (action === "lang") { window.setLang(el.dataset.lang); return intro(); }
    if (action === "done") return seqCard(H.lastOk);
    if (action === "afterseq") { H.idx++; return H.idx < TASKS.length ? taskCard() : summary(); }
    if (action === "copy") {
      const ta = $("out"); ta.select();
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => { el.textContent = "Copié ✓"; }).catch(() => { document.execCommand("copy"); el.textContent = "Copié ✓"; });
      return;
    }
    if (action === "restart") location.reload();
  }

  // ---------- Designer panel (outside the phone, desktop only; ?dev=1 or ?demo=1) ----------
  const DEV_FLOW = [
    ["welcome", "Bienvenue"], ["start", "Choix de départ"], ["bank", "Choisir la banque"], ["consent", "Tu gardes le contrôle"], ["banklogin", "Page de la banque"],
    ["connecting", "Connexion en cours"], ["accounts", "Choix des comptes"], ["access", "Permissions"], ["connected", "Compte lié"],
    ["scanning", "Analyse"], ["scanned", "Résultats"], ["review", "Vérification"], ["wallet", "Par compte (cartes)"], ["dash", "Abonnements"], ["dashempty", "Abonnements (vide)"], ["email", "Départ : courriels"], ["icloud", "Départ : iCloud"], ["statement", "Départ : relevé"], ["finding", "Import : recherche"], ["found", "Import : résultats"], ["addpick", "Ajouter : recherche"], ["add", "Ajouter : formulaire"],
    ["calendar", "Calendrier"], ["settings", "Réglages"], ["detail", "Détail (Adobe)"], ["cancelled", "Annulation confirmée"],
    ["slow", "Analyse lente"], ["empty", "Aucun paiement"],
  ];
  const q = new URLSearchParams(location.search);
  // Remember the designer panel on this browser so it stays on without the ?dev link (?dev=0 turns it off). Testers never get it.
  let devOn = false;
  try { if (q.get("dev") === "0") localStorage.removeItem("mellow-dev"); else if (q.has("dev")) localStorage.setItem("mellow-dev", "1"); devOn = localStorage.getItem("mellow-dev") === "1"; } catch (_) {}
  if (q.has("dev") && q.get("dev") !== "0" || q.has("demo") || devOn) {
    const dv = document.createElement("aside");
    dv.id = "dev"; dv.setAttribute("aria-label", "Panneau de navigation du designer");
    dv.innerHTML = `<h2>Écrans</h2><div class="dv-nav"><button data-dv="prev" aria-label="Écran précédent">←</button><button data-dv="next" class="dv-next">Suivant →</button></div>
      <h3>Banque</h3><div class="dv-banks">${BANKS.map((b) => `<button data-dvbank="${b.id}" aria-pressed="${b.id === S.bank.id}">${esc(b.short)}</button>`).join("")}</div>
      <h3>Parcours</h3><ol>${DEV_FLOW.map(([id, l]) => `<li><button data-dvgo="${id}">${esc(l)}</button></li>`).join("")}</ol>
      <p class="dv-hint">Flèches ← → du clavier. Sur petit écran : bouton « Écrans » en bas à droite.</p>`;
    document.body.appendChild(dv);
    const tg = document.createElement("button"); tg.id = "dvtoggle"; tg.type = "button"; tg.textContent = "Écrans ☰"; tg.setAttribute("aria-controls", "dev");
    tg.addEventListener("click", () => { const o = dv.classList.toggle("open"); tg.setAttribute("aria-expanded", o); });
    document.body.appendChild(tg);
    const jump = (id) => {
      if (id === "dashempty") { S.fresh = true; S.manual = []; id = "dash"; } else if (id === "dash") { S.fresh = false; }
      if (id === "detail") S.detail = S.detail || "adobe";
      if (id === "cancelled") S.adobe = "cancelled";
      if ((id === "connected" || id === "wallet" || id === "scanned") && S.accts.length < 2) S.accts = ["chq", "sav", "visa"];
      if (S.screen === "scanning") clearTimeout(0);
      $("harness-layer").innerHTML = ""; $("sheet-layer").innerHTML = ""; $("notif-layer").innerHTML = "";
      nextTrans = "fade"; prev = []; S.screen = id; render();
    };
    const step = (d) => { const i = DEV_FLOW.findIndex(([id]) => id === S.screen); jump(DEV_FLOW[(Math.max(i, 0) + d + DEV_FLOW.length) % DEV_FLOW.length][0]); };
    dv.addEventListener("click", (e) => {
      const t = e.target.closest("button"); if (!t) return; e.stopPropagation();
      if (t.dataset.dv) return step(t.dataset.dv === "next" ? 1 : -1);
      if (t.dataset.dvgo) return jump(t.dataset.dvgo);
      if (t.dataset.dvbank) { S.bank = BANKS.find((b) => b.id === t.dataset.dvbank); dv.querySelectorAll("[data-dvbank]").forEach((x) => x.setAttribute("aria-pressed", x === t)); render(); }
    });
    document.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "") || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
    });
    window.syncDev = () => dv.querySelectorAll("[data-dvgo]").forEach((x) => x.classList.toggle("on", x.dataset.dvgo === S.screen));
  }

  // ---------- Start ----------
  window.addEventListener("resize", fit);
  if (framedMQ.addEventListener) framedMQ.addEventListener("change", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  const demo = new URLSearchParams(location.search).has("demo");
  if (new URLSearchParams(location.search).has("wallet")) { S.screen = "wallet"; S.accts = ["chq", "sav", "visa", "mc"]; S.bank = S.bank || BANKS[0]; }
  render();
  fit();
  if (!demo) { if (window.LANG) intro(); else langPick(); }
})();
