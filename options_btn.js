// WillxTracker : bouton « ⚙ » pour cacher / remettre les boutons d'options de l'en-tête (gain de place).
// Le choix est gardé pour tous les trackers.
(function () {
  const header = document.querySelector("header");
  if (!header || !header.firstElementChild) return;
  const KEY = "willxtracker.options.hidden";

  const style = document.createElement("style");
  style.textContent = "header.noopt > :not(:first-child) { display: none !important; } #optbtn { margin-left: 6px; }";
  document.head.appendChild(style);

  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "optbtn";
  header.firstElementChild.appendChild(btn);

  function apply(hidden) {
    header.classList.toggle("noopt", hidden);
    btn.textContent = hidden ? "⚙ ▾" : "⚙ ▴";
    btn.title = hidden ? "Afficher les options" : "Cacher les options";
    window.dispatchEvent(new Event("resize"));   // la page se réajuste à la nouvelle hauteur de l'en-tête
  }
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const hidden = !header.classList.contains("noopt");
    localStorage.setItem(KEY, hidden ? "1" : "");
    apply(hidden);
  });
  apply(localStorage.getItem(KEY) === "1");
})();
