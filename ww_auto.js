// Auto-tracking WWR : le pont lit la mémoire du jeu dans Dolphin (ww_dolphin.py).
(() => {
  const PREF = "willxtracker.ww.auto", btn = document.getElementById("auto");
  const WHY = {
    dolphin: "lance Dolphin", game: "lance Wind Waker (GameCube US) dans Dolphin",
    title: "charge ta partie", windows: "Windows seulement",
  };
  let on = false, timer = null, busy = false, place = null;
  function status(text, level) {   // level : off | ok | wait | err
    btn.textContent = text;
    btn.classList.toggle("active", level === "ok");
    btn.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
  }
  // On ne fait qu'ajouter : ce qui a été noté à la main (ou une clé déjà utilisée) n'est jamais retiré
  function apply(s) {
    let changed = false;
    Object.entries(s.items).forEach(([id, v]) => {
      const d = ITEMS[id];
      if (!d) return;
      const value = Math.min(v, maxOf(d));
      if (get(id) >= value) return;
      state[id] = value;
      (CELLS[id] || []).forEach(update => update());
      changed = true;
    });
    const done = state.ww_done || (state.ww_done = {});
    const counts = Object.fromEntries(WWDATA.nodes.filter(n => n.k).map(n => [n.k, n.c]));
    s.checks.forEach(key => {
      if (counts[key] && !done[key]) { done[key] = counts[key]; changed = true; }
    });
    if (changed) save();   // la carte se redessine d'elle-même
    // la carte suit le joueur : seulement quand il change de lieu, un onglet choisi à la main reste
    if (s.map !== place) { place = s.map; window.wwMap?.follow(place); }
  }
  async function tick() {
    if (busy) return;
    busy = true;
    try {
      const s = await (await fetch("/ww", { cache: "no-store" })).json();
      if (!on) return;
      if (s.fresh) { apply(s); status("Auto-tracking : ON · jeu connecté", "ok"); }
      else status("Auto-tracking : ON · " + (WHY[s.why] || "en attente"), "wait");
    } catch {
      if (on) status("Auto-tracking : ON · WillxTracker.exe requis", "err");
    } finally { busy = false; }
  }
  function toggle(value) {
    on = value;
    place = null;
    localStorage.setItem(PREF, on ? "1" : "0");
    clearInterval(timer);
    if (on) { status("Auto-tracking : ON · connexion…", "wait"); tick(); timer = setInterval(tick, 1000); }
    else status("Auto-tracking : OFF", "off");
    fitToWindow();
  }
  btn.addEventListener("click", () => toggle(!on));
  toggle(localStorage.getItem(PREF) === "1");
})();
