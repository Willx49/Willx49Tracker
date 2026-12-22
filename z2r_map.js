// Map-tracker Z2R : cartes et lieux du paquet PopTracker Zelda II, logique de z2r_logic.js.
// Utilise les globales de z2r.html : D, S, E, IMG, $, save, changed, refreshAll.
(() => {
  const MAPS = Object.fromEntries(D.maps.map(m => [m.id, m]));
  let cur = MAPS[S.tab] ? S.tab : D.tabs[0].maps[0].id;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const tabOf = id => Math.max(0, D.tabs.findIndex(t => t.maps.some(f => f.id === id)));
  const box = $("mapbox"), pop = $("pop");
  let open = null;

  // ----- Onglets et étages -----
  const floorsOf = tab => tab.maps;
  function drawTabs() {
    const ti = tabOf(cur), tab = { maps: floorsOf(D.tabs[ti]) };
    $("tabs").innerHTML = D.tabs.map((t, i) => `<button data-tab="${i}" class="${i === ti ? "act" : ""}">${t.icon ? `<img src="${IMG(t.icon)}" alt="">` : ""}${esc(t.title)}</button>`).join("");
    $("floors").classList.toggle("hide", tab.maps.length < 2);
    $("floors").innerHTML = tab.maps.length < 2 ? "" : tab.maps.map(f => `<button data-map="${f.id}" class="${f.id === cur ? "act" : ""}">${esc(f.title)}</button>`).join("");
  }
  function go(id) { cur = id; S.tab = id; save(); closePop(); $("mapimg").src = IMG(MAPS[id].img); drawTabs(); paint(); }
  $("tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) go(floorsOf(D.tabs[+b.dataset.tab])[0].id); });
  $("floors").addEventListener("click", e => { const b = e.target.closest("[data-map]"); if (b) go(b.dataset.map); });

  // ----- Points -----
  const els = [];
  D.points.forEach(p => p.spots.forEach(sp => {
    if (!MAPS[sp.map]) return;
    const el = document.createElement("button");
    el.className = "pt"; el.hidden = true;
    const m = MAPS[sp.map];
    el.style.left = `${sp.x / m.w * 100}%`; el.style.top = `${sp.y / m.h * 100}%`;
    el.addEventListener("click", e => {
      e.stopPropagation();
      const list = shownSections(p);
      if (list.length > 1) { open = { p, x: e.clientX, y: e.clientY }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });
    box.appendChild(el);
    els.push({ p, sp, el, m });
  }));
  const shownSections = p => p.sections.filter(s => window.apSeed?.has(s.key) ?? E.visible(s));
  // un check de la seed reste visible même si les options du tracker cachent son point
  const spotShown = (p, sp) => E.spotShown(sp) || (!p.spots.some(E.spotShown) && p.sections.some(s => window.apSeed?.has(s.key)));
  const COLOR = ["no", "look", "seq", "yes"];
  function pointColor(list) {
    const rest = list.filter(E.left).map(E.levelOf);
    if (!rest.length) return "done";
    const yes = rest.filter(v => v === 3).length;
    return yes === rest.length ? "yes" : yes ? "maybe" : COLOR[Math.max(...rest)];
  }
  function toggleAll(p) {
    const list = shownSections(p), all = list.every(s => !E.left(s));
    list.forEach(s => E.setTaken(s, all ? 0 : 1));
    changed();
  }
  const shapeClass = sp => (sp.shape === "concave_kite" ? "kite-" + (sp.dir || "east") : sp.shape || "");

  function drawPop() {
    if (!open) return;
    const { p } = open, list = shownSections(p), scroll = pop.scrollTop;
    pop.classList.remove("hide");
    pop.innerHTML = `<h5>${esc(p.name)}<span data-close style="cursor:pointer">✕</span></h5>` + list.map((s, i) => {
      const left = E.left(s), c = left ? COLOR[E.levelOf(s)] : "done";
      const dot = { yes: "#17d417", seq: "#f5d018", look: "#3b8cff", no: "#e02a2a", done: "#1b2a22" }[c];
      return `<div class="it ${left ? "" : "done"}" data-i="${i}"><span class="d" style="background:${dot}"></span>${s.img ? `<img src="${IMG(left ? s.img : s.done || s.img)}" alt="">` : ""}<span>${esc(s.name || p.name)}${E.keys(s) ? ` <small>· ${E.keys(s)} clé${E.keys(s) > 1 ? "s" : ""}</small>` : ""}</span></div>`;
    }).join("") + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".it"); if (!row) return;
      const s = list[+row.dataset.i];
      E.setTaken(s, E.left(s) ? 1 : 0); changed();
    };
    pop.oncontextmenu = e => { e.preventDefault(); };
    const w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = `${Math.max(4, Math.min(innerWidth - w - 4, open.x + 6))}px`;
    pop.style.top = `${Math.max(4, Math.min(innerHeight - h - 4, open.y + 6))}px`;
    pop.scrollTop = scroll;
  }
  function closePop() { open = null; pop.classList.add("hide"); }
  document.addEventListener("click", e => { if (!pop.contains(e.target)) closePop(); });

  $("mapwrap").addEventListener("wheel", e => {
    const w = $("mapwrap");
    if (!MAPS[cur].wide || !e.deltaY || w.scrollWidth <= w.clientWidth) return;
    e.preventDefault(); w.scrollLeft += e.deltaY;
  }, { passive: false });

  // ----- Dessin -----
  function paint() {
    const floors = floorsOf(D.tabs[tabOf(cur)]);
    if (!floors.some(f => f.id === cur)) return go(floors[0].id);
    const f = S.dot / 52;
    let can = 0, rest = 0;
    const counted = new Set();
    els.forEach(({ p, sp, el, m }) => {
      const shown = spotShown(p, sp), list = shown ? shownSections(p) : [];
      list.forEach(s => {
        if (counted.has(s.key)) return;
        counted.add(s.key);
        if (E.left(s)) { rest++; if (E.levelOf(s) === 3) can++; }
      });
      const allDone = list.length > 0 && list.every(s => !E.left(s));
      el.hidden = !list.length || m.id !== cur || (S.hidedone && allDone);
      if (el.hidden) return;
      const size = (sp.size || m.size) * f;
      el.style.width = el.style.height = `${size / m.w * 100}cqw`;
      el.style.borderWidth = `${m.border * f / m.w * 100}cqw`;
      el.style.fontSize = `${size / m.w * 100 * .75}cqw`;   // le ✓ tient dans le carré
      const col = pointColor(list);
      el.className = `pt ${shapeClass(sp)} ${col}`;
      const nk = m.wide ? E.keys(list[0]) : 0;
      el.textContent = col === "done" && !sp.shape ? "✓" : nk || "";
      const names = list.map(s => (s.name || p.name)).join(", ");
      el.title = list.length > 1 ? `${p.name} : ${list.filter(E.left).length}/${list.length} à faire` : `${p.name}${list[0].name && list[0].name !== p.name ? " — " + list[0].name : ""}`;
      const k = Math.max(0, ...list.map(E.keys));
      if (k) el.title += ` · clés : ${list.length > 1 ? "jusqu'à " : ""}${k} (ou Magical Key)`;
    });
    $("mapcount").textContent = `${can} faisables / ${rest} restants`;
    $("mapbox").style.width = MAPS[cur].wide ? (S.zoom * MAPS[cur].w) + "px" : (S.zoom * 100) + "%";
    $("mzv").textContent = Math.round(S.zoom * 100) + "%";
    drawPop();
  }
  window.paintMap = paint;
  window.apRepaint = () => { closePop(); paint(); };

  // ----- Contrôles de la carte -----
  $("mz").onclick = () => { S.zoom = Math.max(.4, S.zoom - .15); save(); paint(); };
  $("mp").onclick = () => { S.zoom = Math.min(3, S.zoom + .15); save(); paint(); };
  $("np").onclick = () => { S.dot = Math.max(10, S.dot - 4); save(); paint(); };
  $("nm").onclick = () => { S.dot = Math.min(120, S.dot + 4); save(); paint(); };
  $("showdone").checked = !!S.hidedone;
  $("showdone").onchange = () => { S.hidedone = $("showdone").checked; save(); paint(); };

  $("mapimg").src = IMG(MAPS[cur].img);
  drawTabs();
  paint();
})();
