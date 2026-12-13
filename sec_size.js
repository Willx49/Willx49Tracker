// WillxTracker : taille et largeur de CHAQUE onglet, dans sa barre de titre (verrou ouvert).
//   « Taille − % + » : grandeur du contenu de l'onglet (les trackers LADXR, OOSR, OOAR et Z2R l'ont déjà).
//   « ↔ − % + »      : largeur de l'onglet.
// À charger en dernier, après size_ctrl.js / free_layout.js. Les réglages de l'en-tête, eux, restent communs à tous les onglets.
(function () {
  const page = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const KEY = "willxtracker." + page + ".secsize";
  const addSize = !!window.SizeCtrl;   // les autres trackers ont leur propre réglage de taille par onglet
  let st = {};
  try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* sauvegarde illisible : valeurs d'origine */ }
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));
  const secs = [...document.querySelectorAll("section")].filter(s => s.id && s.querySelector(":scope > .sechandle"));
  if (!secs.length) return;
  const val = id => ({ z: 100, w: 100, ...st[id] });
  const isFree = () => document.body.classList.contains("freeon");

  const style = document.createElement("style");
  style.textContent = `
    .sechandle { flex-wrap: wrap; }
    .ssz { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }
    .ssz b { min-width: 3.1em; text-align: center; font-weight: normal; }
    body.freeon section.free, body.freeon section.fm-free { max-width: none !important; }
  `;
  document.head.appendChild(style);

  // une grille qui ne tient plus dans son onglet passe ses cases à la ligne
  function wrapGrids(sec) {
    for (const g of sec.querySelectorAll(".grid")) {
      if (g.dataset.ssz !== undefined) { g.style.gridTemplateColumns = g.dataset.ssz; delete g.dataset.ssz; }
      const v = val(sec.id);
      if ((v.z === 100 && v.w === 100) || !g.clientWidth) continue;
      const tracks = getComputedStyle(g).gridTemplateColumns;
      const m = tracks.match(/repeat\((\d+),\s*([\d.]+)px\)/);
      const count = m ? +m[1] : tracks.split(" ").length, width = m ? +m[2] : parseFloat(tracks);
      const gap = parseFloat(getComputedStyle(g).columnGap) || 0;
      if (!width || count * width + (count - 1) * gap <= g.clientWidth + 1) continue;
      g.dataset.ssz = g.style.gridTemplateColumns;
      g.style.gridTemplateColumns = `repeat(auto-fill, ${width}px)`;
    }
  }

  function apply() {
    for (const sec of secs) {
      const v = val(sec.id);
      if (addSize) sec.style.zoom = v.z === 100 ? "" : v.z / 100;
      const touched = v.z !== 100 || v.w !== 100;   // réglé : l'onglet ne déborde pas de sa place, ses cases passent à la ligne
      sec.style.maxWidth = touched && !isFree() ? Math.min(100, v.w) + "%" : "";
      sec.style.minWidth = touched ? "0" : "";
      sec.style.marginInline = v.w < 100 && !isFree() ? "auto" : "";
      wrapGrids(sec);
      for (const b of sec.querySelectorAll(":scope > .sechandle .ssz b")) b.textContent = v[b.dataset.k] + "%";
    }
  }
  const refresh = () => { apply(); window.freeLayout?.(); window.fitToWindow?.(); };

  function change(sec, k, delta) {
    const v = val(sec.id), old = v[k];
    const next = Math.max(k === "z" ? 40 : 30, Math.min(k === "z" ? 250 : isFree() ? 200 : 100, old + delta));
    if (next === old) return;
    st[sec.id] = { ...v, [k]: next }; save();
    if (k === "w" && isFree()) {   // placement libre : la largeur est celle que le mode libre a gardée
      const zoom = parseFloat(sec.style.zoom) || 1;
      const width = parseFloat(sec.style.width) || sec.offsetWidth || sec.getBoundingClientRect().width / zoom;
      sec.style.width = Math.round(width * next / old) + "px";
      document.dispatchEvent(new MouseEvent("mouseup"));   // le mode libre enregistre la nouvelle largeur
    }
    refresh();
  }

  for (const sec of secs) {
    const bar = sec.querySelector(":scope > .sechandle"), before = bar.querySelector("button.up, button.down, button.sidebtn");
    const group = (k, label, title) => {
      const g = document.createElement("span");
      g.className = "ssz"; g.title = title;
      g.innerHTML = `${label}<button type="button">−</button><b data-k="${k}"></b><button type="button">+</button>`;
      const [m, p] = g.querySelectorAll("button");
      m.addEventListener("click", e => { e.stopPropagation(); change(sec, k, -5); });
      p.addEventListener("click", e => { e.stopPropagation(); change(sec, k, 5); });
      bar.insertBefore(g, before);
    };
    if (addSize) group("z", "Taille", "Taille du contenu de cet onglet");
    group("w", "↔", "Largeur de cet onglet");
  }

  document.getElementById("resetorder")?.addEventListener("click", () => { st = {}; save(); refresh(); });
  window.SecSize = { apply };
  refresh();
})();
