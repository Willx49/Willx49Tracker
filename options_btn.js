// WillxTracker : langue choisie sur l'écran d'accueil (anglais : on charge le dictionnaire puis le traducteur).
(function () {
  if (localStorage.getItem("willxtracker.lang") !== "en") return;
  for (const src of ["i18n_en.js", "i18n.js"]) {
    const s = document.createElement("script");
    s.src = src; s.async = false;
    document.body.appendChild(s);
  }
})();

// WillxTracker : bouton « ⚙ » pour cacher / remettre les boutons d'options de l'en-tête (gain de place).
// Le choix est gardé pour tous les trackers.
(function () {
  const header = document.querySelector("header");
  if (!header || !header.firstElementChild || /(^|\/)(index|credits)\.html$|\/$/.test(location.pathname)) return;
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

// WillxTracker : taille de la fenêtre enregistrée PAR tracker, avec cadenas (seulement dans l'application de bureau).
// Déverrouillé : tu tires les bords comme d'habitude et la taille est retenue. Verrouillé : la taille est fixée.
(function () {
  const PAGE = location.pathname.split("/").pop() || "index.html";
  const KEY = "willxtracker.winsize." + PAGE;
  const isTracker = !!document.querySelector("header") && PAGE !== "index.html" && PAGE !== "credits.html";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const store = o => localStorage.setItem(KEY, JSON.stringify(o));

  function whenApi(cb) {
    if (window.pywebview && window.pywebview.api) return cb(window.pywebview.api);
    window.addEventListener("pywebviewready", () => cb(window.pywebview.api), { once: true });
  }

  whenApi(async api => {
    let saved = isTracker ? load() : {};
    let ready = false;                                   // on n'enregistre pas pendant la restauration
    if (saved.w && saved.h) await api.set_size(saved.w, saved.h);
    await api.set_lock(!!(isTracker && saved.locked));    // pages sans cadenas (choix du jeu...) : jamais verrouillées
    setTimeout(() => { ready = true; }, 1200);
    if (!isTracker) return;

    const btn = document.createElement("button");
    btn.type = "button"; btn.id = "sizelock";
    const header = document.querySelector("header");
    (document.getElementById("optbtn") || header.firstElementChild).after(btn);
    const paint = () => {
      btn.textContent = saved.locked ? "🔒 Taille" : "🔓 Taille";
      btn.title = saved.locked ? "Taille de la fenêtre verrouillée pour ce tracker : clic pour déverrouiller"
                               : "Clic pour verrouiller la taille actuelle de la fenêtre (pour ce tracker)";
    };
    paint();
    btn.addEventListener("click", async e => {
      e.stopPropagation();
      const [w, h] = await api.get_size();
      saved = { w, h, locked: !saved.locked };
      store(saved);
      await api.set_lock(saved.locked);
      paint();
    });

    let timer;
    window.addEventListener("resize", () => {            // déverrouillé : la nouvelle taille est retenue
      if (!ready || saved.locked) return;
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const [w, h] = await api.get_size();
        saved = { ...saved, w, h }; store(saved);
      }, 500);
    });
  });
})();
