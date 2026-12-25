// Race mode (OOTR, MMR et OOTxMM) : aucun auto-tracking (ni script BizHawk, ni Archipelago) tant qu'il est allumé.
// Les pages lisent window.raceMode avant de démarrer un auto-tracking ; leurs réglages ne sont pas touchés,
// donc tout repart comme avant quand on l'éteint.
(() => {
  const page = location.pathname.split("/").pop().replace(/\.html$/i, "");
  const KEY = `willxtracker.${page}.race`;
  window.raceMode = localStorage.getItem(KEY) === "1";

  document.addEventListener("DOMContentLoaded", () => {
    const auto = document.getElementById("auto") || document.getElementById("apslot");   // #apslot : Archipelago seul (TTYD)
    if (!auto) return;
    const button = document.createElement("button");
    button.id = "racebtn";
    button.type = "button";
    button.textContent = window.raceMode ? "🏁 Race mode : ON" : "🏁 Race mode : OFF";
    button.title = window.raceMode ? "Race mode activé : l'auto-tracking est bloqué" : "Race mode : bloque l'auto-tracking";
    button.classList.toggle("on", window.raceMode);
    const style = document.createElement("style");
    style.textContent = `
      #racebtn { opacity: .55; }
      #racebtn.on { opacity: 1; background: #d62828; border-color: #ff8080; color: #fff; font-weight: bold; box-shadow: 0 0 9px 2px #ff4040; }
      body.racing #auto, body.racing #apbtn { opacity: .35 !important; cursor: not-allowed; }`;
    document.head.appendChild(style);
    auto.before(button, " ");
    document.body.classList.toggle("racing", window.raceMode);
    if (window.raceMode) for (const b of [auto, document.getElementById("apbtn")]) {
      if (!b) continue;
      b.disabled = true;
      b.title = "Race mode activé : l'auto-tracking est bloqué";
    }
    button.addEventListener("click", async e => {
      e.stopPropagation();
      if (window.raceMode && !await askConfirm("Êtes-vous sûr de vouloir enlever le Race mode ?")) return;
      localStorage.setItem(KEY, window.raceMode ? "0" : "1");
      location.reload();   // coupe (ou relance) proprement tout l'auto-tracking
    });
  });
})();
