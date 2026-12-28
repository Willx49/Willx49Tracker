// WillxTracker : langue choisie sur l'écran d'accueil (anglais : on charge le dictionnaire puis le traducteur).
(function () {
  if (localStorage.getItem("willxtracker.lang") !== "en") return;
  for (const src of ["i18n_en.js", "i18n.js"]) {
    const s = document.createElement("script");
    s.src = src; s.async = false;
    document.body.appendChild(s);
  }
})();

// WillxTracker : confirmations et messages dans la page. La boîte native garde sa taille et se retrouve coupée
// quand la fenêtre est petite ; celle-ci rétrécit avec la fenêtre.
//   if (!await askConfirm("…")) return;      tell("…");
(function () {
  const style = document.createElement("style");
  style.textContent = `
    dialog.wxt-ask { box-sizing: border-box; width: 320px; max-width: none; max-height: none; margin: auto; padding: 14px;
      border: 1px solid #666; border-radius: 8px; background: #1d1d1f; color: #eee; font: 14px/1.4 "Segoe UI", sans-serif; text-align: left; }
    dialog.wxt-ask::backdrop { background: rgba(0,0,0,.6); }
    dialog.wxt-ask p { margin: 0 0 14px; white-space: pre-line; overflow-wrap: anywhere; }
    dialog.wxt-ask div { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
    dialog.wxt-ask button { min-width: 80px; padding: 6px 14px; border: 1px solid #666; border-radius: 5px; background: #333; color: #eee; font: inherit; cursor: pointer; }
    dialog.wxt-ask button.ok { background: #2f6fdb; border-color: #2f6fdb; color: #fff; }`;
  document.head.appendChild(style);

  function open(message, cancel) {
    return new Promise(done => {
      const box = document.createElement("dialog");
      box.className = "wxt-ask";
      box.innerHTML = `<p></p><div>${cancel ? '<button type="button" class="no">Annuler</button>' : ""}<button type="button" class="ok">OK</button></div>`;
      box.querySelector("p").textContent = message;
      // taille lisible quel que soit le zoom de la page, puis réduite jusqu'à tenir dans la fenêtre
      const fit = () => {
        const base = 1 / (parseFloat(document.documentElement.style.zoom) || 1) / (parseFloat(document.body.style.zoom) || 1);
        box.style.zoom = base;
        box.style.width = Math.min(320, innerWidth - 8) + "px";   // fenêtre étroite : le texte passe à la ligne
        const r = box.getBoundingClientRect();
        box.style.zoom = base * Math.min(1, (innerWidth - 8) / r.width, (innerHeight - 8) / r.height);
      };
      const close = answer => { removeEventListener("resize", fit); box.remove(); done(answer); };
      box.addEventListener("click", e => { e.stopPropagation(); if (e.target.tagName === "BUTTON") close(e.target.className === "ok"); });
      box.addEventListener("cancel", e => { e.preventDefault(); close(false); });   // touche Échap
      box.addEventListener("contextmenu", e => { e.preventDefault(); e.stopPropagation(); });
      document.body.appendChild(box);
      box.showModal();
      fit();
      addEventListener("resize", fit);
      box.querySelector(".ok").focus();
    });
  }
  window.askConfirm = message => open(message, true);
  window.tell = message => { open(message, false); };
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
// L'accueil (choix du jeu) retient aussi sa taille : on la retrouve en revenant d'un tracker (sans cadenas).
(function () {
  const PAGE = location.pathname.split("/").pop() || "index.html";
  const KEY = "willxtracker.winsize." + PAGE;
  const isTracker = !!document.querySelector("header") && PAGE !== "index.html" && PAGE !== "credits.html";
  const keeps = isTracker || PAGE === "index.html";      // pages qui retiennent leur taille
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const store = o => localStorage.setItem(KEY, JSON.stringify(o));

  function whenApi(cb) {
    if (window.pywebview && window.pywebview.api) return cb(window.pywebview.api);
    window.addEventListener("pywebviewready", () => cb(window.pywebview.api), { once: true });
  }

  whenApi(async api => {
    let saved = keeps ? load() : {};
    let ready = false;                                   // on n'enregistre pas pendant la restauration
    if (saved.w && saved.h) await api.set_size(saved.w, saved.h);
    await api.set_lock(!!(isTracker && saved.locked));    // pages sans cadenas (choix du jeu...) : jamais verrouillées
    setTimeout(() => { ready = true; }, 1200);
    if (!keeps) return;

    let timer;
    window.addEventListener("resize", () => {            // déverrouillé : la nouvelle taille est retenue
      if (!ready || saved.locked) return;
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const [w, h] = await api.get_size();
        saved = { ...saved, w, h }; store(saved);
      }, 500);
    });

    if (!isTracker) {
      // jamais réglée : la taille du démarrage sert de taille de l'accueil
      if (!saved.w) { const [w, h] = await api.get_size(); saved = { w, h }; store(saved); }
      return;
    }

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
  });
})();
