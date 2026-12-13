// WillxTracker : mode « Libre » commun à tous les trackers.
// Un bouton « Libre » (visible quand le verrou est ouvert) permet de poser chaque onglet exactement où l'on veut,
// à la souris, sans qu'ils puissent se chevaucher. Éteint, le tracker garde son rangement automatique habituel.
//
//   FreeMode.init({ id: "ootr", container: "#app", drag: "section" })   // glisser n'importe où sur l'onglet
//   FreeMode.init({ id: "ladxr", container: "main", drag: "grip", secZoom: true })   // glisser par le titre (⠿)
//
// Les positions sont gardées dans localStorage (willxtracker.<id>.free), indépendamment du reste de la sauvegarde.
(function () {
  const CSS = c => `
    body.freeon ${c} { display: block !important; position: relative !important; }
    body.freeon ${c} > section.fm-free { position: absolute !important; box-sizing: border-box; flex: none !important; margin: 0 !important; max-width: none !important; grid-row: auto !important; grid-column: auto !important; align-self: auto !important; }
    body.freeon.unlocked ${c} > section.fm-free { resize: horizontal; overflow: auto; }
    #fm-free.on { background: #2a8a70; color: #fff; }
  `;

  function init(cfg) {
    const cont = document.querySelector(cfg.container);
    const resetBtn = document.getElementById("resetorder");
    if (!cont || !resetBtn) return;
    const KEY = "willxtracker." + cfg.id + ".free";
    let st = { free: false, pos: {} };
    try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* sauvegarde illisible : on repart de zéro */ }
    st.pos = st.pos || {};
    const save = () => localStorage.setItem(KEY, JSON.stringify(st));
    const unlocked = () => document.body.classList.contains("unlocked");
    const secs = () => [...cont.querySelectorAll(":scope > section")];
    const shown = el => getComputedStyle(el).display !== "none";
    const zs = el => parseFloat(el.style.zoom) || 1;   // zoom propre à l'onglet (LADXR / OOSR)
    const G = 2;   // écart laissé entre deux onglets collés
    let zTop = 5, placing = false, dragging = false;

    const style = document.createElement("style");
    style.textContent = CSS(cfg.container);
    document.head.appendChild(style);

    const btn = document.createElement("button");
    btn.id = "fm-free"; btn.textContent = "Libre"; btn.style.display = "none";
    btn.title = "Mode libre : pose chaque onglet exactement où tu veux en le glissant (tire le coin en bas à droite pour changer sa largeur). Éteint = rangement automatique.";
    resetBtn.parentNode.insertBefore(btn, resetBtn);
    const syncBtn = () => { btn.style.display = unlocked() ? "" : "none"; btn.classList.toggle("on", st.free); };
    new MutationObserver(syncBtn).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    // échelle du conteneur (zoom de la page entière quand le tracker s'adapte à la fenêtre)
    function scale() {
      const p = document.createElement("div");
      p.style.cssText = "position:absolute;width:0;height:0;top:0;visibility:hidden";
      cont.appendChild(p);
      p.style.left = "0px"; const a = p.getBoundingClientRect().left;
      p.style.left = "100px"; const b = p.getBoundingClientRect().left;
      p.remove();
      return (b - a) / 100 || 1;
    }
    const size = (el, k) => { const r = el.getBoundingClientRect(); return { w: r.width / k, h: r.height / k }; };

    // ----- anti-chevauchement (unités = pixels CSS du conteneur) -----
    const rect = (id, k, x, y) => { const p = st.pos[id], s = size(document.getElementById(id) || secById(id), k); return { x: x ?? p.x, y: y ?? p.y, w: s.w, h: s.h }; };
    const secById = id => secs().find(s => s.id === id);
    // 1,5 px de tolérance : les positions sont arrondies, deux onglets qui se touchent ne se « chevauchent » pas
    const hit = (a, b) => a.x < b.x + b.w - 1.5 && b.x < a.x + a.w - 1.5 && a.y < b.y + b.h - 1.5 && b.y < a.y + a.h - 1.5;
    const others = id => secs().filter(s => s.id !== id && s.classList.contains("fm-free") && shown(s) && st.pos[s.id]).map(s => s.id);
    const free = (id, k, x, y, o) => { if (x < 0 || y < 0) return false; const r = rect(id, k, x, y); return !o.some(i => hit(r, rect(i, k))); };
    function put(el, k) {
      const p = st.pos[el.id], z = zs(el);
      el.style.left = p.x / z + "px"; el.style.top = p.y / z + "px";
      el.style.width = p.w ? p.w + "px" : "";
    }
    function move(el, k, x, y) { st.pos[el.id].x = x; st.pos[el.id].y = y; put(el, k); }
    function settle(el, k, wx = 1) {   // wx > 1 : on préfère pousser vers le bas plutôt que sauter de côté
      const id = el.id, p = st.pos[id], o = others(id);
      if (free(id, k, p.x, p.y, o)) return;
      const s = size(el, k), c = [];
      const xs = [p.x], ys = [p.y];
      for (const i of o) { const r = rect(i, k); xs.push(r.x + r.w + G, r.x - s.w - G, r.x); ys.push(r.y + r.h + G, r.y - s.h - G, r.y); }
      for (const x of xs) for (const y of ys) c.push([x, y]);
      let best = null;
      for (const [cx, cy] of c) {
        const x = Math.round(cx), y = Math.round(cy);
        if (!free(id, k, x, y, o)) continue;
        const d = ((x - p.x) * wx) ** 2 + (y - p.y) ** 2;
        if (!best || d < best.d) best = { x, y, d };
      }
      if (!best) best = { x: 0, y: Math.round(o.reduce((m, i) => { const r = rect(i, k); return Math.max(m, r.y + r.h); }, 0) + G) };
      move(el, k, best.x, best.y);
    }

    // lâché près d'un bord : l'onglet s'y colle ou s'aligne
    function snap(el, k) {
      const id = el.id, p = st.pos[id], o = others(id), s = size(el, k), NEAR = 14;
      const near = (v, list) => list.reduce((b, c) => Math.abs(c - v) <= NEAR && (b === null || Math.abs(c - v) < Math.abs(b - v)) ? c : b, null);
      const xs = [0], ys = [0];
      for (const i of o) { const r = rect(i, k); xs.push(r.x + r.w + G, r.x - s.w - G, r.x, r.x + r.w - s.w); ys.push(r.y + r.h + G, r.y - s.h - G, r.y, r.y + r.h - s.h); }
      const x = Math.round(near(p.x, xs) ?? p.x), y = Math.round(near(p.y, ys) ?? p.y);
      for (const [cx, cy] of [[x, y], [x, p.y], [p.x, y]]) if (free(id, k, cx, cy, o)) return move(el, k, cx, cy);
    }

    function layout() {
      if (placing || dragging) return; placing = true;
      try {
        document.body.classList.toggle("freeon", !!st.free);
        syncBtn();
        for (const s of secs()) if (cfg.drag === "grip") s.draggable = unlocked() && !st.free;
        if (!st.free) {
          for (const s of secs()) { s.classList.remove("fm-free"); s.style.left = s.style.top = s.style.width = s.style.zIndex = ""; }
          cont.style.minHeight = ""; if (cfg.fitWidth) cont.style.removeProperty("width");
          window.fitToWindow?.();
          return;
        }
        const k = scale(), vis = secs().filter(shown);
        for (const s of vis) if (st.pos[s.id]) { s.classList.add("fm-free"); put(s, k); }
        for (const s of vis) if (!st.pos[s.id]) {   // onglet réaffiché sans position : en dessous des autres
          const bottom = vis.reduce((m, o) => st.pos[o.id] ? Math.max(m, st.pos[o.id].y + size(o, k).h) : m, 0);
          st.pos[s.id] = { x: 0, y: Math.round(bottom + 10), w: 0 }; s.classList.add("fm-free"); put(s, k);
        }
        for (let pass = 0; pass < 3; pass++) for (const s of vis) settle(s, k, 4);
        let right = 0, bottom = 0;
        for (const s of vis) { const r = rect(s.id, k); right = Math.max(right, r.x + r.w); bottom = Math.max(bottom, r.y + r.h); }
        cont.style.minHeight = Math.ceil(bottom + 12) + "px";
        if (cfg.fitWidth) {
          cont.style.setProperty("width", Math.ceil(Math.max(right, st.cw || 0)) + "px", "important");   // jamais plus étroit qu'au départ
        }
        save();
        window.fitToWindow?.();
      } finally { placing = false; }
    }

    function enable() {   // à l'activation chaque onglet garde exactement sa place actuelle
      const k = scale(), cr = cont.getBoundingClientRect();
      for (const s of secs()) {
        if (!shown(s) || st.pos[s.id]) continue;
        const r = s.getBoundingClientRect(), z = zs(s);
        st.pos[s.id] = { x: Math.round((r.left - cr.left) / k), y: Math.round((r.top - cr.top) / k), w: Math.round(r.width / (k * z)) };
      }
      st.cw = st.cw || cont.offsetWidth;   // largeur du tracker au départ : le zoom de la page ne change pas
      st.free = true; save(); layout();
    }
    btn.addEventListener("click", () => { if (st.free) { st.free = false; save(); layout(); } else enable(); });
    resetBtn.addEventListener("click", () => { st.free = false; st.pos = {}; st.cw = 0; save(); layout(); });

    // ▲ ▼ ◀ ▶ : en mode libre, l'onglet et son voisin échangent leur place
    cont.addEventListener("click", e => {
      const b = e.target.closest(".sechandle button.up, .sechandle button.down, .sechandle button.left, .sechandle button.right, .sechandle button.dn2");
      if (!b || !st.free) return;
      const sec = b.closest("section"), dir = b.matches(".up, .left") ? -1 : 1;
      const list = secs().filter(shown); let i = list.indexOf(sec) + dir;
      const o = list[i]; if (!o || !st.pos[sec.id] || !st.pos[o.id]) return;
      [st.pos[sec.id], st.pos[o.id]] = [st.pos[o.id], st.pos[sec.id]];
      setTimeout(layout, 0);   // après que la page ait réordonné ses onglets
    }, true);

    // ----- glisser à la souris -----
    cont.addEventListener("pointerdown", e => {
      if (!st.free || !unlocked() || e.button !== 0) return;
      if (cfg.drag === "section") e.stopPropagation();   // le réordonnancement automatique de la page est suspendu
      let sec = e.target.closest("section");
      while (sec && sec.parentElement !== cont) sec = sec.parentElement.closest("section");
      if (!sec || !st.pos[sec.id]) return;
      const gripMode = cfg.drag === "grip";
      if (gripMode ? !e.target.closest(".grip") : e.target.closest("button, input, textarea, select, a, label")) return;
      e.stopPropagation(); if (gripMode) e.preventDefault();
      const k = scale(), p = st.pos[sec.id], x0 = e.clientX, y0 = e.clientY, px = p.x, py = p.y;
      let moved = gripMode;
      sec.style.zIndex = ++zTop;
      const mv = ev => {
        if (!moved) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; moved = true; document.body.style.cursor = "grabbing"; }
        const nx = Math.max(0, Math.round(px + (ev.clientX - x0) / k)), ny = Math.max(0, Math.round(py + (ev.clientY - y0) / k));
        dragging = true;
        move(sec, k, nx, ny);   // passe par-dessus les autres ; la place est ajustée au relâchement
      };
      const up = () => {
        window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
        document.body.style.cursor = "";
        if (!moved) return;
        const swallow = ev => { ev.stopPropagation(); ev.preventDefault(); };   // le relâchement ne doit rien cocher
        window.addEventListener("click", swallow, true); setTimeout(() => window.removeEventListener("click", swallow, true), 0);
        dragging = false;
        if (p.x !== px || p.y !== py) { settle(sec, k); snap(sec, k); }
        save(); layout();
      };
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    }, true);

    // largeur changée en tirant le coin d'un onglet
    document.addEventListener("mouseup", () => {
      if (!st.free || !unlocked()) return;
      let ch = false;
      for (const s of secs()) { const w = parseFloat(s.style.width); if (s.classList.contains("fm-free") && w && st.pos[s.id] && Math.abs(w - (st.pos[s.id].w || 0)) > 1) { st.pos[s.id].w = Math.round(w); ch = true; } }
      if (ch) { save(); layout(); }
    });
    // un onglet qui change de taille (contenu, cartes affichées/masquées) : on revérifie
    let t = 0;
    const ro = new ResizeObserver(() => { if (!st.free || placing) return; cancelAnimationFrame(t); t = requestAnimationFrame(layout); });
    secs().forEach(s => ro.observe(s));
    layout();
  }
  window.FreeMode = { init };
})();
