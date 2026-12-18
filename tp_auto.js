// Auto-tracking TPR : le pont lit la mémoire du jeu dans Dolphin (tp_dolphin.py) ou dans la Wii (tp_wii.py : câble ou Wi-Fi).
(() => {
  const PREF = "willxtracker.tp.auto", SRC_PREF = "willxtracker.tp.src", btn = document.getElementById("auto");
  const sel = document.getElementById("autosrc");
  const WHY = {
    dolphin: "lance Dolphin", game: "lance Twilight Princess (GameCube US ou EU)",
    title: "charge ta partie", windows: "Windows seulement",
    wii: "Wii introuvable (câble USB Gecko + module TPR)", wifi: "aucune Wii trouvée sur le réseau",
  };
  let source = localStorage.getItem(SRC_PREF);
  if (!["dolphin", "wii", "wifi"].includes(source)) source = "dolphin";
  sel.value = source;
  sel.addEventListener("change", () => { source = sel.value; localStorage.setItem(SRC_PREF, source); if (on) { status("Auto-tracking : ON · connexion…", "wait"); tick(); } });
  let on = false, timer = null, busy = false;
  function status(text, level) {   // level : off | ok | wait | err
    btn.textContent = text;
    btn.classList.toggle("active", level === "ok");
    btn.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
  }
  // On ne fait qu'ajouter : ce qui a été noté à la main (ou une clé déjà utilisée) n'est jamais retiré
  function apply(s) {
    let changed = false;
    Object.entries(s.items).forEach(([id, v]) => {
      const cell = CELLS[id];
      if (!cell) return;
      const value = Math.min(v, cell.max);
      if ((Number(state[id]) || 0) >= value) return;
      state[id] = value;
      cell.update();
      changed = true;
    });
    const done = state.tp_done || (state.tp_done = {});
    (s.checks || []).forEach(key => {
      if (!done[key]) { done[key] = 1; changed = true; }
    });
    if (!changed) return;
    save();
    window.tpApi?.refresh();
  }
  async function tick() {
    if (busy) return;
    busy = true;
    try {
      const s = await (await fetch("/tp?src=" + source, { cache: "no-store" })).json();
      if (!on) return;
      if (s.fresh) { apply(s); status("Auto-tracking : ON · jeu connecté", "ok"); }
      else status("Auto-tracking : ON · " + (WHY[s.why] || "en attente"), "wait");
    } catch {
      if (on) status("Auto-tracking : ON · WillxTracker.exe requis", "err");
    } finally { busy = false; }
  }
  function toggle(value) {
    on = value;
    localStorage.setItem(PREF, on ? "1" : "0");
    clearInterval(timer);
    if (on) { status("Auto-tracking : ON · connexion…", "wait"); tick(); timer = setInterval(tick, 1000); }
    else status("Auto-tracking : OFF", "off");
    fitToWindow();
  }
  btn.addEventListener("click", () => toggle(!on));
  toggle(localStorage.getItem(PREF) === "1");
})();
