// Logique de TTYD portée de l'apworld d'Archipelago (jamesbrq) : StateLogic.py, Regions.py, Rules.py.
// Les règles des checks sont dans ttyd_data.js ; les réglages viennent de la seed (slot_data).
(() => {
  const STARS = ["Diamond", "Emerald", "Gold", "Ruby", "Sapphire", "Garnet", "Crystal"].map(n => n + " Star");
  const STAR_CHECKS = ["Hooktail's Castle Hooktail's Room: Diamond Star", "Great Tree Entrance: Emerald Star",
    "Glitzville Arena: Gold Star", "Creepy Steeple Upper Room: Ruby Star", "Pirate's Grotto Cortez' Hoard: Sapphire Star",
    "Poshley Heights Sanctum Altar: Garnet Star", "X-Naut Fortress Boss Room: Crystal Star"];
  const PIT_EXCLUSIVE = new Set(["Gloomba", "Paragloomba", "Spiky Gloomba", "Dark Koopa", "Dark Paratroopa", "Badge Bandit", "Dark Boo",
    "Dark Lakitu", "Sky-Blue Spiny", "Wizzerd", "Piranha Plant", "Dark Bristle", "Arantula", "Elite Wizzerd", "Swampire", "Poison Puff",
    "Bob-ulk", "Bonetail"].map(n => "Tattle: " + n));
  const FINAL = "Palace of Shadow Final Staircase: Ultra Shroom";

  // réglages par défaut de l'apworld, utilisés tant qu'aucune seed n'est connue
  const DEFAULTS = { goal: 1, goal_stars: 7, palace_stars: 7, pit_items: 1, palace_skip: 0, westside: 0, tattlesanity: 0,
    blue_pipe_toggle: 1, tattle_rules: {} };

  // count(nom Archipelago) -> exemplaires possédés ; present : identifiants des checks de la seed (ou null)
  function solve(count, seed, present) {
    const D = window.TTYD_DATA, o = { ...DEFAULTS, ...seed };
    const has = (name, n = 1) => count(name) >= n;
    const byName = new Map(D.locations.map(l => [l.n, l])), byId = new Map(D.locations.map(l => [l.i, l]));
    const stars = () => STARS.filter(s => has(s)).length;
    const regions = new Set(), open = new Set();
    const reach = name => open.has(byName.get(name)?.i);

    const F = {
      super_hammer: () => has("Progressive Hammer"), ultra_hammer: () => has("Progressive Hammer", 2),
      super_boots: () => has("Progressive Boots"), ultra_boots: () => has("Progressive Boots", 2),
      tube_curse: () => has("Paper Mode") && has("Tube Mode"),
      westside: () => has("Contact Lens") || has("Bobbery") || F.tube_curse() || F.ultra_hammer(),
      key_any: () => has("Red Key") || has("Blue Key"),
      sewer_westside: () => F.tube_curse() || has("Bobbery") || (has("Paper Mode") && has("Contact Lens"))
        || (F.ultra_hammer() && (has("Paper Mode") || (F.ultra_boots() && has("Yoshi")))),
      sewer_westside_ground: () => (has("Contact Lens") && has("Paper Mode")) || has("Bobbery") || F.tube_curse() || F.ultra_hammer(),
      twilight_town: () => (F.sewer_westside() && has("Yoshi")) || (F.sewer_westside_ground() && F.ultra_boots()),
      twilight_trail: () => F.twilight_town() && F.tube_curse(),
      steeple: () => has("Paper Mode") && has("Flurrie") && F.super_boots(),
      keelhaul_key: () => has("Yoshi") && F.tube_curse() && has("Old Letter"),
      pirates_grotto: () => has("Yoshi") && has("Bobbery") && has("Skull Gem") && F.super_boots(),
      riverside: () => ["Vivian", "Autograph", "Ragged Diary", "Blanket", "Vital Paper", "Train Ticket"].every(n => has(n)),
      poshley_heights: () => has("Station Key 1") && has("Elevator Key (Station)") && F.super_hammer() && F.ultra_boots(),
      fahr_outpost: () => F.ultra_hammer() && F.twilight_town(),
      moon: () => has("Bobbery") && has("Goldbob Guide"),
      hooktails_castle: () => has("Sun Stone") && has("Moon Stone") && (has("Koops") || has("Bobbery")),
      ttyd: () => has("Plane Mode") || F.super_hammer()
        || (has("Flurrie") && (has("Bobbery") || F.tube_curse() || (has("Contact Lens") && has("Paper Mode")))),
      pit: () => has("Paper Mode") && has("Plane Mode"),
      pit_westside_ground: () => has("Flurrie") && ((has("Contact Lens") && has("Paper Mode")) || has("Bobbery") || F.tube_curse() || F.ultra_hammer()),
      riddle_tower: () => F.tube_curse() && has("Palace Key") && has("Bobbery") && has("Boat Mode") && has("Star Key") && has("Palace Key (Tower)", 8),
      chapter_completions: n => STAR_CHECKS.filter(reach).length >= n,
    };

    const rule = q => q.or ? q.or.some(rule) : q.and ? q.and.every(rule)
      : q.has !== undefined ? has(q.has, q.count || 1)
      : q.can_reach ? reach(q.can_reach)
      : q.function ? F[q.function.name || q.function](q.function.count ?? q.count) : false;

    const links = [
      ["Menu", "Rogueport"], ["Menu", "Tattlesanity"],
      ...(o.westside ? [["Menu", "Rogueport (Westside)"]] : []),
      ["Rogueport", "Rogueport Sewers"],
      ["Rogueport", "Rogueport Sewers Westside", F.sewer_westside],
      ["Rogueport Sewers Westside", "Twilight Town", () => has("Yoshi")],
      ["Rogueport", "Rogueport Sewers Westside Ground", F.sewer_westside_ground],
      ["Rogueport Sewers Westside Ground", "Pit of 100 Trials", F.pit_westside_ground],
      ["Rogueport Sewers Westside Ground", "Rogueport (Westside)"],
      ["Rogueport Sewers Westside Ground", "Twilight Town", F.ultra_boots],
      ["Rogueport Sewers", "Pit of 100 Trials", F.pit],
      ...(o.palace_skip
        ? [["Rogueport", "Shadow Queen", () => F.ttyd() && stars() >= o.goal_stars]]
        : [["Rogueport", "Palace of Shadow", () => F.ttyd() && stars() >= o.palace_stars],
          ["Palace of Shadow", "Palace of Shadow (Post-Riddle Tower)", F.riddle_tower]]),
      ["Rogueport", "Fahr Outpost", F.fahr_outpost],
      ["Rogueport", "Keelhaul Key", F.keelhaul_key],
      ["Keelhaul Key", "Pirate's Grotto", F.pirates_grotto],
      ["Rogueport", "Rogueport (Westside)", F.westside],
      ["Rogueport (Westside)", "Glitzville", () => has("Blimp Ticket")],
      ["Rogueport (Westside)", "Rogueport Sewers Westside", () => has("Paper Mode")],
      ["Rogueport (Westside)", "Excess Express", () => has("Train Ticket")],
      ["Excess Express", "Riverside Station", F.riverside],
      ["Riverside Station", "Poshley Heights", F.poshley_heights],
      ["Rogueport Sewers", "Petal Meadows (Left)", () => has("Plane Mode")],
      ["Rogueport Sewers", "Boggly Woods", () => has("Paper Mode")],
      ["Twilight Town", "Twilight Trail", F.twilight_trail],
      ["Twilight Trail", "Creepy Steeple", F.steeple],
      ["Petal Meadows (Left)", "Petal Meadows (Right)"],
      ["Petal Meadows (Left)", "Hooktail's Castle", F.hooktails_castle],
      ["Boggly Woods", "Great Tree", () => has("Flurrie")],
      ["Fahr Outpost", "X-Naut Fortress", F.moon],
      ...(o.blue_pipe_toggle ? [
        ["Rogueport Sewers", "Petal Meadows (Right)", () => F.super_hammer() && F.super_boots()],
        ["Rogueport Sewers", "Boggly Woods", () => F.super_hammer() && F.super_boots()],
        ["Rogueport Sewers", "Keelhaul Key", () => F.ultra_hammer() && F.super_boots()],
        ["Rogueport Sewers", "Poshley Heights", () => F.ultra_hammer() && F.super_boots()]] : []),
    ];

    const inSeed = id => !present || present.has(id);
    // un tattle demande Goombella, puis l'un des combats où l'ennemi apparaît
    const tattle = l => {
      if (!has("Goombella")) return false;
      const where = o.tattle_rules?.[l.n];
      if (!where) return true;
      if (!where.length) {
        if (o.goal === 1) return !!o.shadowOpen;
        return o.palace_skip ? stars() >= o.palace_stars : reach(FINAL);
      }
      const list = o.pit_items !== 2 && !PIT_EXCLUSIVE.has(l.n) ? where.filter(id => !byId.get(id)?.pit) : where;
      if (!list.length) return true;
      const enabled = list.filter(inSeed);
      return !enabled.length || enabled.some(id => open.has(id));
    };

    // on recommence tant qu'une région ou un check s'ouvre (certaines règles dépendent d'autres checks)
    regions.add("Menu");
    for (let changed = true; changed;) {
      changed = false;
      for (const [from, to, test] of links) {
        if (!regions.has(to) && regions.has(from) && (!test || test())) { regions.add(to); changed = true; }
      }
      // la Reine des Ombres : après la tour, escalier final atteint et toutes les étoiles de l'objectif
      if (!regions.has("Shadow Queen") && regions.has("Palace of Shadow (Post-Riddle Tower)") && reach(FINAL) && stars() >= o.goal_stars) {
        regions.add("Shadow Queen"); changed = true;
      }
      o.shadowOpen = regions.has("Shadow Queen");
      for (const l of D.locations) {
        if (open.has(l.i) || !regions.has(l.r)) continue;
        if (l.r === "Tattlesanity" ? !tattle(l) : l.q && !rule(l.q)) continue;
        if (/^Palace of Shadow Final Staircase: (Ultra Shroom|Jammin' Jelly)$/.test(l.n) && stars() < o.goal_stars) continue;
        open.add(l.i); changed = true;
      }
    }
    // l'objectif est-il faisable ?
    const goal = o.goal === 2 ? stars() >= o.goal_stars : o.goal === 3 ? reach("Pit of 100 Trials Floor 100: Return Postage")
      : regions.has("Shadow Queen");
    return { open, regions, goal };
  }

  window.TTYD_LOGIC = { solve, DEFAULTS };
})();
