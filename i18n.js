// WillxTracker : affichage en anglais. On traduit seulement ce qui est AFFICHÉ (textes et bulles d'aide) :
// les données, la logique et les cases cochées enregistrées ne changent pas.
(function () {
  const D = window.WT_EN;
  if (!D) return;
  const norm = s => s.replace(/\s+/g, " ").trim();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exact = new Map(), templates = [], fragments = [];

  for (const [fr, en] of Object.entries(D)) {
    const k = norm(fr);
    if (!k.includes("${")) {
      exact.set(k, en);
      // morceaux réutilisables dans une phrase composée (« Arc : 2/3 », « Clé du boss – Palais »...)
      if (k.length >= 5 && (/[ ]/.test(k) || /[À-ÿ]/.test(k) || k.length >= 6)) fragments.push(k);
      continue;
    }
    // phrase à trous : "Petites clés – ${d.name}"
    const holes = /\$\{(?:[^{}]|\{[^{}]*\})*\}/g;
    const parts = k.split(holes);
    if (parts.join("").replace(/[^A-Za-zÀ-ÿ]/g, "").length < 3) continue;
    const out = en.split(holes);
    if (out.length !== parts.length) continue;
    templates.push({ re: new RegExp("^" + parts.map(esc).join("([\\s\\S]*?)") + "$"), out, size: parts.join("").length });
  }
  templates.sort((a, b) => b.size - a.size);
  fragments.sort((a, b) => b.length - a.length);
  const fragRe = new RegExp("(?<![A-Za-zÀ-ÿ])(?:" + fragments.map(esc).join("|") + ")(?![A-Za-zÀ-ÿ])", "g");

  // mots des compteurs assemblés par les pages
  const RULES = [
    [/étape (?=\d)/g, "stage "], [/\(pas (?=\d)/g, "(step "], [/(\d) faisables/g, "$1 doable"], [/(\d) restants/g, "$1 remaining"],
    [/sans épée\)/g, "without sword)"], [/(\d) niveaux/g, "$1 levels"], [/(\/ ?\d+) restants/g, "$1 remaining"], [/\(fait\)/g, "(done)"], [/(\d) à faire/g, "$1 to do"],
    [/clés: jusqu'à /g, "keys: up to "], [/récompense: /g, "reward: "], [/reward: inconnue/g, "reward: unknown"], [/Crystal placé/g, "Crystal placed"],
  ];
  const cache = new Map();
  function core(s, depth) {
    if (exact.has(s)) return exact.get(s);
    for (const t of templates) {
      const m = s.match(t.re);
      if (m) return t.out.reduce((r, part, i) => r + (i ? (depth < 3 ? core(m[i], depth + 1) : m[i]) : "") + part, "");
    }
    // texte composé : on traduit chaque morceau
    const pieces = s.split(/( : | · | – | — )/);
    if (pieces.length > 1 && depth < 3)
      return pieces.map((p, i) => i % 2 ? (p === " : " ? ": " : p) : core(p, depth + 1)).join("");
    // « Carte du monde (356) » : le nom, puis le compteur
    const count = s.match(/^(.+?)( \([^()]*\))$/);
    if (count && depth < 3 && exact.has(count[1])) return exact.get(count[1]) + count[2].replace(fragRe, k => exact.get(k));
    return s.replace(fragRe, k => exact.get(k));
  }
  function tr(text) {
    if (typeof text !== "string" || !/[A-Za-zÀ-ÿ]{2}/.test(text)) return text;
    let out = cache.get(text);
    if (out === undefined) {
      // les retours à la ligne des bulles d'aide sont conservés
      out = text.split("\n").map(line => {
        const s = norm(line);
        if (!s) return line;
        const en = RULES.reduce((r, [re, to]) => r.replace(re, to), core(s, 0));
        return line.match(/^\s*/)[0] + en + line.match(/\s*$/)[0];
      }).join("\n");
      if (cache.size > 20000) cache.clear();
      cache.set(text, out);
    }
    return out;
  }
  window.WT_tr = tr;

  const ATTRS = ["title", "alt", "placeholder", "aria-label"];
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;

  function textNode(n) {
    const p = n.parentElement;
    if (!p || SKIP.test(p.tagName) || p.isContentEditable) return;
    const v = tr(n.nodeValue);
    if (v === n.nodeValue) return;
    // une <option> sans value utilise son texte comme valeur : on garde l'originale
    if (p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.text);
    n.nodeValue = v;
  }
  function attrs(el) {
    for (const a of ATTRS) {
      const old = el.getAttribute(a);
      if (old === null) continue;
      const v = tr(old);
      if (v !== old) el.setAttribute(a, v);
    }
  }
  function walk(node) {
    if (node.nodeType === 3) return textNode(node);
    if (node.nodeType !== 1 || SKIP.test(node.tagName)) return;
    attrs(node);
    for (const c of node.childNodes) walk(c);
  }

  for (const f of ["alert", "confirm", "prompt"]) {
    const native = window[f].bind(window);
    window[f] = (msg, ...rest) => native(tr(String(msg)), ...rest);
  }

  document.documentElement.lang = "en";
  document.title = tr(document.title);
  walk(document.body);
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "childList") m.addedNodes.forEach(walk);
      else if (m.type === "characterData") textNode(m.target);
      else attrs(m.target);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
