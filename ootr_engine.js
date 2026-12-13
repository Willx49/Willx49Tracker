// Moteur de la logique OOTR : quelles régions / quels checks sont accessibles avec les objets cochés.
// OOTEngine.solve(comptes, réglages, toutesLesClés) -> Set des noms de checks accessibles.
const OOTEngine = (() => {
  const H = OOTLOGIC.helpers;
  const REGIONS = Object.fromEntries(OOTLOGIC.regions.map(r => [r.n, r]));
  const AGES = ["child", "adult"];

  function solve(counts, set, allKeys) {
    const items = { ...counts };
    const reach = { child: new Set(["Root"]), adult: new Set(["Root"]) };
    let ctx = { age: "child", region: "Root" };

    const count = name => {
      if (allKeys && name.startsWith("Small_Key_")) return 99;
      return items[name] || 0;
    };
    const stones = () => ["Kokiri_Emerald", "Goron_Ruby", "Zora_Sapphire"].filter(count).length;
    const medals = () => ["Forest", "Fire", "Water", "Shadow", "Spirit", "Light"].filter(m => count(m + "_Medallion")).length;

    // valeur d'un nœud (nombre, texte, nom) pour les comparaisons et les appels
    function value(n, env) {
      if (typeof n !== "object") return n;
      if (n[0] === "s") return n[1];
      if (n[0] === "n") {
        if (env && n[1] in env) return value(env[n[1]], null);
        return n[1] in set ? set[n[1]] : n[1];
      }
      return test(n, env);
    }
    function there(region, node, env) {
      const save = ctx;
      const ok = AGES.some(age => reach[age].has(region) && (ctx = { age, region }, test(node, env)));
      ctx = save;
      return ok;
    }
    function call(name, args, env) {
      switch (name) {
        case "here": return there(ctx.region, args[0], env);
        case "at": return there(value(args[0], env), args[1], env);
        case "at_day": case "at_night": case "at_dampe_time": return true;
        case "_oot_has_stones": return stones() >= value(args[0], env);
        case "_oot_has_medallions": return medals() >= value(args[0], env);
        case "_oot_has_dungeon_rewards": return stones() + medals() >= value(args[0], env);
        case "_oot_has_hearts": return true;
        case "region_has_shortcuts": return false;
      }
      const h = H[name];
      if (!h) return false;
      // les paramètres sont remplacés par les nœuds reçus (résolus dans l'environnement de l'appelant)
      const inner = Object.fromEntries(h[0].map((p, i) => {
        let a = args[i];
        while (env && Array.isArray(a) && a[0] === "n" && a[1] in env) a = env[a[1]];
        return [p, a];
      }));
      return test(h[1], inner);
    }
    function named(name, env) {
      if (env && name in env) return test(env[name], null);
      if (name === "current_spot_child_access") return ctx.age === "child";
      if (name === "current_spot_adult_access") return ctx.age === "adult";
      if (name === "current_spot_starting_age_access") return ctx.age === set.starting_age;
      if (name === "has_bottle") return count("Bottle") > 0 || (count("Rutos_Letter") > 0 && count("Deliver_Letter") > 0);
      if (name === "_oot_has_beans") return count("Magic_Bean") > 0;
      if (H[name]) return test(H[name][1], null);
      if (name in set) return !!set[name] && set[name] !== "off";
      if (name === "at_day" || name === "at_night" || name === "at_dampe_time") return true;
      return count(name) > 0;
    }
    function test(n, env) {
      if (typeof n !== "object") return !!n;
      switch (n[0]) {
        case "&": for (let i = 1; i < n.length; i++) if (!test(n[i], env)) return false; return true;
        case "|": for (let i = 1; i < n.length; i++) if (test(n[i], env)) return true; return false;
        case "!": return !test(n[1], env);
        case "n": return named(n[1], env);
        case "s": return count(n[1].replace(/'/g, "").replace(/[^A-Za-z0-9]+/g, "_")) > 0;
        case "t": return count(n[1]) >= value(n[2], env);
        case "=": return value(n[1], env) === value(n[2], env);
        case "!=": return value(n[1], env) !== value(n[2], env);
        case "in": return (value(n[2], env) || []).includes(value(n[1], env));
        case "<": return value(n[1], env) < value(n[2], env);
        case ">": return value(n[1], env) > value(n[2], env);
        case "<=": return value(n[1], env) <= value(n[2], env);
        case ">=": return value(n[1], env) >= value(n[2], env);
        case "i": return !!(set[n[1]] || {})[value(n[2], env)];
        case "c": return call(n[1], n.slice(2), env);
      }
      return false;
    }

    // on avance tant que quelque chose de nouveau s'ouvre (régions, puis événements)
    for (let changed = true; changed;) {
      changed = false;
      for (const age of AGES) {
        for (const name of reach[age]) {   // un Set parcourt aussi les ajouts faits en route
          const r = REGIONS[name];
          if (!r) continue;
          ctx = { age, region: name };
          for (const [to, rule] of Object.entries(r.x)) {
            if (!reach[age].has(to) && test(rule, null)) { reach[age].add(to); changed = true; }
          }
          for (const [item, rule] of r.e) {
            if (!items[item] && test(rule, null)) { items[item] = 1; changed = true; }
          }
        }
      }
    }
    const open = new Set();
    for (const r of OOTLOGIC.regions) {
      for (const [check, rule] of Object.entries(r.l)) {
        if (!open.has(check) && there(r.n, rule, null)) open.add(check);
      }
    }
    return open;
  }
  return { solve };
})();
