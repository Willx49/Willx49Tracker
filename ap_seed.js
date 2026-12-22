// Carte pendant une connexion Archipelago : seulement les checks de la seed, comme dans PopTracker.
// all = les cases de la carte pour toutes les locations du jeu (avec répétitions), seed = pour celles de la seed.
window.apSeedSet = (all, seed) => {
  if (!all) window.apSeed = null;
  else {
    const count = list => list.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map());
    const mapped = count(all), inSeed = count(seed);
    window.apSeed = {
      // true : dans la seed ; false : check Archipelago absent de la seed ; undefined : la carte décide comme d'habitude
      has: key => inSeed.has(key) ? true : mapped.has(key) ? false : undefined,
      // nombre de checks d'une case, réduit seulement si la table couvre toute la case
      total: (key, n) => !mapped.has(key) || (inSeed.has(key) && mapped.get(key) < n) ? n : Math.min(n, inSeed.get(key) || 0),
    };
  }
  window.apRepaint?.();
};
