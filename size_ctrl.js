// WillxTracker : réglages « − 48px + » (taille des cases d'objets) et « Largeur − 100% + » ajoutés à l'en-tête.
// Tant qu'on n'y touche pas (64px, 100%), le tracker reste exactement comme avant.
//
//   SizeCtrl.init("ootr");
//
// Les trackers à carte ont déjà leur réglage de largeur en % (#objsize) : on n'ajoute que la taille des cases.
(function () {
  const BASE = 64, MIN = 32, MAX = 104;

  function init(id) {
    const app = document.getElementById("app");
    const objsize = document.getElementById("objsize");   // réglage de largeur des trackers à carte
    const anchor = objsize || document.getElementById("lock");
    if (!app || !anchor) return;
    const KEY = "willxtracker." + id + ".size";
    let st = { cell: BASE, width: 100 };
    try { Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* sauvegarde illisible : valeurs d'origine */ }

    const style = document.createElement("style");
    style.textContent = `
      .szc { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
      .szc b { min-width: 3.4em; text-align: center; font-weight: normal; }
    `;
    document.head.appendChild(style);

    function group(title, label) {
      const g = document.createElement("span");
      g.className = "szc";
      g.title = title;
      g.innerHTML = `${label}<button type="button">−</button><b></b><button type="button">+</button>`;
      anchor.parentNode.insertBefore(g, anchor);
      return g;
    }
    const cellBox = group("Taille des cases d'objets", "");
    const widthBox = objsize ? null : group("Largeur du tracker dans la fenêtre", "Largeur ");
    if (objsize) {   // le réglage existant « Objets − % + » est une largeur : même nom que partout (seul le mot change)
      const word = [...objsize.childNodes].find(n => n.nodeType === 3 && n.textContent.trim() === "Objets");
      if (word) word.textContent = word.textContent.replace("Objets", "Largeur");
    }

    function draw() {
      cellBox.querySelector("b").textContent = st.cell + "px";
      if (widthBox) widthBox.querySelector("b").textContent = st.width + "%";
      sizeCells();
    }

    // cases redimensionnées : le tracker garde sa largeur, le nombre de cases par rangée s'adapte.
    // Chaque grille part de sa propre largeur de colonne d'origine (certaines ont leur propre nombre de colonnes).
    function sizeCells() {
      const k = st.cell / BASE;
      for (const g of app.querySelectorAll(".grid")) {
        g.style.gridTemplateColumns = ""; g.style.removeProperty("--cell");
        if (k === 1) continue;
        const tracks = getComputedStyle(g).gridTemplateColumns;
        const m = tracks.match(/repeat\((\d+),\s*([\d.]+)px\)/);
        const count = m ? +m[1] : tracks.split(" ").length, width = m ? +m[2] : parseFloat(tracks);
        if (!width) continue;
        const w = width * k, gap = parseFloat(getComputedStyle(g).columnGap) || 0;
        // les petites rangées (3 pierres, 4 médaillons…) gardent leur disposition tant qu'elle tient
        const keep = count <= 4 && g.clientWidth && count * w + (count - 1) * gap <= g.clientWidth + 1;
        g.style.gridTemplateColumns = `repeat(${keep ? count : "auto-fill"}, ${w}px)`;
        g.style.setProperty("--cell", w + "px");
      }
      window.SecSize?.apply();   // réglages propres à chaque onglet, par-dessus la taille commune
    }
    // largeur (trackers sans carte) : le zoom automatique de la page est réduit d'autant, tracker centré
    if (widthBox) {
      const fit = window.fitToWindow;
      const narrow = () => {
        const root = document.documentElement;
        app.style.marginLeft = app.style.marginRight = st.width < 100 ? "auto" : "";
        if (st.width < 100) root.style.zoom = (parseFloat(root.style.zoom) || 1) * st.width / 100;
      };
      window.fitToWindow = () => { fit?.(); narrow(); };
      window.addEventListener("resize", narrow);   // après le zoom automatique de la page
    }

    const change = (key, delta, lo, hi) => {
      st[key] = Math.max(lo, Math.min(hi, st[key] + delta));
      localStorage.setItem(KEY, JSON.stringify(st));
      draw();
      window.fitToWindow?.();
    };
    const [cm, cp] = cellBox.querySelectorAll("button");
    cm.addEventListener("click", () => change("cell", -4, MIN, MAX));
    cp.addEventListener("click", () => change("cell", 4, MIN, MAX));
    if (widthBox) {
      const [wm, wp] = widthBox.querySelectorAll("button");
      wm.addEventListener("click", () => change("width", -5, 20, 100));
      wp.addEventListener("click", () => change("width", 5, 20, 100));
    }
    draw();
    if (st.cell !== BASE || st.width !== 100) window.fitToWindow?.();
  }
  window.SizeCtrl = { init };
})();
