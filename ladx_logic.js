(function(){
'use strict';
// ---------- Aides pour le Python traduit ----------
class KW { constructor(o) { Object.assign(this, o); } }
const truthy = x => !(x === null || x === undefined || x === false || x === 0 || x === "" ||
  (Array.isArray(x) && !x.length) || (x instanceof Set && !x.size) ||
  (x && x.constructor === Object && !Object.keys(x).length));
const iter = x => (x && x.constructor === Object ? Object.keys(x) : x);
const padd = (a, b) => (Array.isArray(a) ? a.concat(b) : a + b);
const sprintf = (fmt, args) => {
  let i = 0;
  return fmt.replace(/%(0?)(\d*)([sdxX%])/g, (m, zero, width, t) => {
    if (t === "%") return "%";
    const v = args[i++];
    let s = t === "s" ? String(v) : t === "d" ? String(Math.trunc(v)) : t === "x" ? v.toString(16) : v.toString(16).toUpperCase();
    if (width) s = s.padStart(+width, zero ? "0" : " ");
    return s;
  });
};
const pymod = (a, b) => (typeof a === "string" ? sprintf(a, Array.isArray(b) ? b : [b]) : a % b);
const band = (a, b) => (typeof a === "boolean" && typeof b === "boolean" ? a && b : a & b);
const bor = (a, b) => (typeof a === "boolean" && typeof b === "boolean" ? a || b : a | b);
const pyin = (a, b) => (typeof b === "string" || Array.isArray(b) ? b.includes(a) : b instanceof Set ? b.has(a) : a in b);
const pyget = (o, k, d) => (o && k in o ? o[k] : d === undefined ? null : d);
const pyitems = o => Object.entries(o);
const len = x => x.length ?? x.size ?? Object.keys(x).length;
const range = (a, b) => { if (b === undefined) { b = a; a = 0; } const r = []; for (let i = a; i < b; i++) r.push(i); return r; };
const sorted = x => [...x].sort();
const set = x => new Set(x || []);
const print = () => {};
const type = x => x.constructor;
const isinstance = (x, c) => (c === String ? typeof x === "string" : c === Boolean ? typeof x === "boolean" : x instanceof c);
Object.defineProperty(Array.prototype, "remove", { value(x) { const i = this.indexOf(x); if (i >= 0) this.splice(i, 1); }, enumerable: false });
Object.defineProperty(Array.prototype, "copy", { value() { return this.slice(); }, enumerable: false });

// ---------- Exigences (logic/requirements.py) ----------
class OR_ {
  constructor(args) {
    this.items = args.filter(x => typeof x === "string");
    this.children = args.filter(x => typeof x !== "boolean" && typeof x !== "string" && x !== null && x !== undefined);
  }
  remove(item) { this.items.remove(item); }
  test(inv) { for (const i of this.items) if (i in inv) return true; for (const c of this.children) if (c.test(inv)) return true; return false; }
}
class AND_ {
  constructor(args) {
    this.items = args.filter(x => typeof x === "string");
    this.children = args.filter(x => typeof x !== "boolean" && typeof x !== "string" && x !== null && x !== undefined);
  }
  remove(item) { this.items.remove(item); }
  test(inv) { for (const i of this.items) if (!(i in inv)) return false; for (const c of this.children) if (!c.test(inv)) return false; return true; }
}
class COUNT_ { constructor(item, amount) { this.item = item; this.amount = amount; } test(inv) { return (inv[this.item] || 0) >= this.amount; } }
class COUNTS_ { constructor(items, amount) { this.items = items; this.amount = amount; } test(inv) { let c = 0; for (const i of this.items) c += inv[i] || 0; return c >= this.amount; } }
class FOUND_ { constructor(item, amount) { this.item = item; this.amount = amount; } test(inv) { return (inv[this.item] || 0) + (inv[this.item + "_USED"] || 0) >= this.amount; } }
class NOT_ { constructor(args) { this.items = args.filter(x => typeof x === "string"); } test(inv) { for (const i of this.items) if (i in inv) return false; return true; } }
function OR(...args) {
  if (args.includes(true)) return true;
  if (!args.some(x => x !== false)) return false;
  return new OR_(args);
}
function AND(...args) {
  if (args.includes(false)) return false;
  if (!args.some(x => x !== true)) return true;
  return new AND_(args);
}
const COUNT = (i, n) => new COUNT_(i, n);
const COUNTS = (i, n) => new COUNTS_(i, n);
const FOUND = (i, n) => new FOUND_(i, n);
const NOT = (...args) => (args.includes(false) ? true : new NOT_(args));

// ---------- Lieux (logic/location.py) ----------
class Location {
  constructor(...a) {
    const kw = a.length && a[a.length - 1] instanceof KW ? a.pop() : {};
    this.items = [];
    this.dungeon = kw.dungeon ?? a[1] ?? null;
    this._to = new Set();
    this.connections = [];
    this.name = a[0] ?? null;
  }
  add(...infos) { for (const ii of infos) { ii.setLocation(this); this.items.push(ii); } return this; }
  connect(others, ...rest) {
    const kw = rest.length && rest[rest.length - 1] instanceof KW ? rest.pop() : (others instanceof KW ? {} : {});
    let req = rest.length ? rest[0] : "UNSET";
    if (req === "UNSET") req = null;
    let back = "back" in kw ? kw.back : "UNSET";
    if (back === "UNSET") back = req;
    const list = Array.isArray(others) || others instanceof Set ? [...others] : [others];
    for (const o of list) { this.singleConnect(o, req); o.singleConnect(this, back); }
    return this;
  }
  singleConnect(other, req) {
    if (typeof req === "boolean") { if (req) this.singleConnect(other, null); return; }
    if (this._to.has(other)) {
      for (let i = 0; i < this.connections.length; i++) {
        const d = this.connections[i];
        if (d[0] === other) {
          this.connections[i] = [other, req === null || d[1] === null ? null : OR(req, d[1])];
          break;
        }
      }
    } else { this._to.add(other); this.connections.push([other, req === undefined ? null : req]); }
  }
  friendlyName(recurse = true) {
    if (this.name) return this.name;
    if (this.items.length) return this.items[0].nameId;
    if (recurse) return "Unnamed - " + [...new Set(this.connections.map(c => c[0].friendlyName(false)))].sort().join(",");
    return "Unnamed";
  }
}

// ---------- Objets des lieux (locations/itemInfo.py) ----------
class ItemInfo {
  OPTIONS = [];
  constructor(room = null) { this.item = null; this._location = null; this.room = room; this.forced_item = null; }
  get location() { return this._location; }
  setLocation(l) { this._location = l; }
  getOptions() { return this.OPTIONS; }
  configure(options) {
    this.OPTIONS = this.OPTIONS.slice();
    for (let n = 0; n < 10; n++) {
      if (options.dungeon_keys === "keysanity") this.OPTIONS.push(`KEY${n}`);
      if (options.nightmare_keys === "keysanity") this.OPTIONS.push(`NIGHTMARE_KEY${n}`);
      if (options.dungeon_beaks === "keysanity") this.OPTIONS.push(`STONE_BEAK${n}`);
      if (options.dungeon_maps === "keysanity") this.OPTIONS.push(`MAP${n}`, `COMPASS${n}`);
    }
    if (this._location.dungeon !== null) {
      const d = this._location.dungeon;
      if (options.dungeon_keys !== "keysanity") this.OPTIONS.push(`KEY${d}`);
      if (options.nightmare_keys !== "keysanity") this.OPTIONS.push(`NIGHTMARE_KEY${d}`);
      if (options.dungeon_beaks !== "keysanity") this.OPTIONS.push(`STONE_BEAK${d}`);
      if (options.dungeon_maps !== "keysanity") this.OPTIONS.push(`MAP${d}`, `COMPASS${d}`);
    }
  }
  get nameId() { return this.room !== null ? sprintf("0x%03X", [this.room]) : "None"; }
}
class KW_UNUSED {}

// ===== locations/items.py
var POWER_BRACELET = "POWER_BRACELET";
var SHIELD = "SHIELD";
var BOW = "BOW";
var HOOKSHOT = "HOOKSHOT";
var MAGIC_ROD = "MAGIC_ROD";
var PEGASUS_BOOTS = "PEGASUS_BOOTS";
var OCARINA = "OCARINA";
var FEATHER = "FEATHER";
var SHOVEL = "SHOVEL";
var MAGIC_POWDER = "MAGIC_POWDER";
var BOMB = "BOMB";
var SWORD = "SWORD";
var FLIPPERS = "FLIPPERS";
var MAGNIFYING_LENS = "MAGNIFYING_LENS";
var MEDICINE = "MEDICINE";
var TAIL_KEY = "TAIL_KEY";
var ANGLER_KEY = "ANGLER_KEY";
var FACE_KEY = "FACE_KEY";
var BIRD_KEY = "BIRD_KEY";
var SLIME_KEY = "SLIME_KEY";
var GOLD_LEAF = "GOLD_LEAF";
var RUPEES_50 = "RUPEES_50";
var RUPEES_20 = "RUPEES_20";
var RUPEES_100 = "RUPEES_100";
var RUPEES_200 = "RUPEES_200";
var RUPEES_500 = "RUPEES_500";
var SEASHELL = "SEASHELL";
var MESSAGE = "MESSAGE";
var GEL = "GEL";
var BOOMERANG = "BOOMERANG";
var HEART_PIECE = "HEART_PIECE";
var BOWWOW = "BOWWOW";
var ARROWS_10 = "ARROWS_10";
var SINGLE_ARROW = "SINGLE_ARROW";
var ROOSTER = "ROOSTER";
var HAMMER = "HAMMER";
var MAX_POWDER_UPGRADE = "MAX_POWDER_UPGRADE";
var MAX_BOMBS_UPGRADE = "MAX_BOMBS_UPGRADE";
var MAX_ARROWS_UPGRADE = "MAX_ARROWS_UPGRADE";
var RED_TUNIC = "RED_TUNIC";
var BLUE_TUNIC = "BLUE_TUNIC";
var HEART_CONTAINER = "HEART_CONTAINER";
var BAD_HEART_CONTAINER = "BAD_HEART_CONTAINER";
var TOADSTOOL = "TOADSTOOL";
var KEY = "KEY";
var KEY1 = "KEY1";
var KEY2 = "KEY2";
var KEY3 = "KEY3";
var KEY4 = "KEY4";
var KEY5 = "KEY5";
var KEY6 = "KEY6";
var KEY7 = "KEY7";
var KEY8 = "KEY8";
var KEY0 = "KEY0";
var NIGHTMARE_KEY = "NIGHTMARE_KEY";
var NIGHTMARE_KEY1 = "NIGHTMARE_KEY1";
var NIGHTMARE_KEY2 = "NIGHTMARE_KEY2";
var NIGHTMARE_KEY3 = "NIGHTMARE_KEY3";
var NIGHTMARE_KEY4 = "NIGHTMARE_KEY4";
var NIGHTMARE_KEY5 = "NIGHTMARE_KEY5";
var NIGHTMARE_KEY6 = "NIGHTMARE_KEY6";
var NIGHTMARE_KEY7 = "NIGHTMARE_KEY7";
var NIGHTMARE_KEY8 = "NIGHTMARE_KEY8";
var NIGHTMARE_KEY0 = "NIGHTMARE_KEY0";
var MAP = "MAP";
var MAP1 = "MAP1";
var MAP2 = "MAP2";
var MAP3 = "MAP3";
var MAP4 = "MAP4";
var MAP5 = "MAP5";
var MAP6 = "MAP6";
var MAP7 = "MAP7";
var MAP8 = "MAP8";
var MAP0 = "MAP0";
var COMPASS = "COMPASS";
var COMPASS1 = "COMPASS1";
var COMPASS2 = "COMPASS2";
var COMPASS3 = "COMPASS3";
var COMPASS4 = "COMPASS4";
var COMPASS5 = "COMPASS5";
var COMPASS6 = "COMPASS6";
var COMPASS7 = "COMPASS7";
var COMPASS8 = "COMPASS8";
var COMPASS0 = "COMPASS0";
var STONE_BEAK = "STONE_BEAK";
var STONE_BEAK1 = "STONE_BEAK1";
var STONE_BEAK2 = "STONE_BEAK2";
var STONE_BEAK3 = "STONE_BEAK3";
var STONE_BEAK4 = "STONE_BEAK4";
var STONE_BEAK5 = "STONE_BEAK5";
var STONE_BEAK6 = "STONE_BEAK6";
var STONE_BEAK7 = "STONE_BEAK7";
var STONE_BEAK8 = "STONE_BEAK8";
var STONE_BEAK0 = "STONE_BEAK0";
var SONG1 = "SONG1";
var SONG2 = "SONG2";
var SONG3 = "SONG3";
var INSTRUMENT1 = "INSTRUMENT1";
var INSTRUMENT2 = "INSTRUMENT2";
var INSTRUMENT3 = "INSTRUMENT3";
var INSTRUMENT4 = "INSTRUMENT4";
var INSTRUMENT5 = "INSTRUMENT5";
var INSTRUMENT6 = "INSTRUMENT6";
var INSTRUMENT7 = "INSTRUMENT7";
var INSTRUMENT8 = "INSTRUMENT8";
var TRADING_ITEM_YOSHI_DOLL = "TRADING_ITEM_YOSHI_DOLL";
var TRADING_ITEM_RIBBON = "TRADING_ITEM_RIBBON";
var TRADING_ITEM_DOG_FOOD = "TRADING_ITEM_DOG_FOOD";
var TRADING_ITEM_BANANAS = "TRADING_ITEM_BANANAS";
var TRADING_ITEM_STICK = "TRADING_ITEM_STICK";
var TRADING_ITEM_HONEYCOMB = "TRADING_ITEM_HONEYCOMB";
var TRADING_ITEM_PINEAPPLE = "TRADING_ITEM_PINEAPPLE";
var TRADING_ITEM_HIBISCUS = "TRADING_ITEM_HIBISCUS";
var TRADING_ITEM_LETTER = "TRADING_ITEM_LETTER";
var TRADING_ITEM_BROOM = "TRADING_ITEM_BROOM";
var TRADING_ITEM_FISHING_HOOK = "TRADING_ITEM_FISHING_HOOK";
var TRADING_ITEM_NECKLACE = "TRADING_ITEM_NECKLACE";
var TRADING_ITEM_SCALE = "TRADING_ITEM_SCALE";
var TRADING_ITEM_MAGNIFYING_GLASS = "TRADING_ITEM_MAGNIFYING_GLASS";
var TAIL_CAVE_OPENED = "TAIL_CAVE_OPENED";
var KEY_CAVERN_OPENED = "KEY_CAVERN_OPENED";
var ANGLER_TUNNEL_OPENED = "ANGLER_TUNNEL_OPENED";
var FACE_SHRINE_OPENED = "FACE_SHRINE_OPENED";
var CASTLE_GATE_OPENED = "CASTLE_GATE_OPENED";
var EAGLE_TOWER_OPENED = "EAGLE_TOWER_OPENED";
// ===== locations/droppedKey.py
class DroppedKey extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, GEL, BOOMERANG, HEART_PIECE, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
}
// ===== locations/chest.py
class Chest extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, GEL, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(room) {
super(room);
this.addr = padd(room, 1376);
}
}
class DungeonChest extends Chest {

}
// ===== locations/anglerKey.py
class AnglerKey extends DroppedKey {
constructor() {
super(206);
}
}
// ===== locations/beachSword.py
class BeachSword extends DroppedKey {
constructor() {
super(242);
}
}
// ===== locations/birdKey.py
class BirdKey extends DroppedKey {
constructor() {
super(634);
}
}
// ===== locations/boomerangGuy.py
class BoomerangGuy extends ItemInfo {
OPTIONS = [BOOMERANG, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, FEATHER, SHOVEL];
constructor() {
super(501);
this.setting = "trade";
}
configure(options) {
this.setting = options.boomerang;
if (truthy((this.setting === "gift"))) {
this.OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL];
super.configure(options);
}
}
}
// ===== locations/faceKey.py
class FaceKey extends DroppedKey {
constructor() {
super(639);
}
}
// ===== locations/fishingMinigame.py
class FishingMinigame extends DroppedKey {
constructor() {
super(689);
}
configure(options) {
if (truthy(options.heartpiece)) {
super.configure(options);
} else {
this.OPTIONS = [HEART_PIECE];
}
}
}
// ===== locations/goldLeaf.py
class GoldLeaf extends DroppedKey {

}
class SlimeKey extends DroppedKey {
constructor() {
super(198);
}
}
// ===== locations/heartContainer.py
class HeartContainer extends DroppedKey {
configure(options) {
if (truthy((options.heartcontainers || pyin(options.hpmode, ["extralow", "5hit"])))) {
super.configure(options);
} else if (truthy((options.hpmode === "inverted"))) {
this.OPTIONS = [BAD_HEART_CONTAINER];
} else if (truthy((options.hpmode === "low"))) {
this.OPTIONS = [HEART_PIECE];
} else {
this.OPTIONS = [HEART_CONTAINER];
}
}
}
// ===== locations/heartPiece.py
class HeartPiece extends DroppedKey {
configure(options) {
if (truthy(options.heartpiece)) {
super.configure(options);
} else {
this.OPTIONS = [HEART_PIECE];
}
}
}
// ===== locations/hookshot.py
class HookshotDrop extends DroppedKey {
constructor() {
super(384);
}
}
// ===== locations/instrument.py
class Instrument extends DroppedKey {
configure(options) {
if (truthy((!truthy(options.instruments) && !truthy((options.goal === "seashells"))))) {
this.OPTIONS = [pymod("INSTRUMENT%d", this._location.dungeon)];
} else {
super.configure(options);
}
}
}
// ===== locations/keyLocation.py
class KeyLocation extends ItemInfo {
OPTIONS = [];
constructor(key) {
super();
this.OPTIONS = [key];
}
configure(options) {

}
get nameId() {
return (truthy((this.OPTIONS && (len(this.OPTIONS) === 1))) ? this.OPTIONS[0] : "None");
}
}
// ===== locations/keyhole.py
class KeyHole extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, GEL, BOOMERANG, HEART_PIECE, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(room, default_reward) {
super(room);
this.__default_reward = default_reward;
}
configure(options) {
if (truthy(options.keyholesanity)) {
super.configure(options);
} else {
this.OPTIONS = [this.__default_reward];
}
}
__addKeyholePatch(rom, room_nr, key_addr) {
let target_addr, code, cs;
target_addr = bor(rom.banks[2][12202], (rom.banks[2][12203] << 8));
code = ASM(`
            ldh a, [hMapRoom]
            cp  $${room_nr}
            jr  nz, skip
            ld  a, [$${key_addr}]
            jp  $7D00
        skip:`);
cs = Math.floor(len(code) / 2);
rom.patch(2, ((target_addr - cs) - 16384), ("00" * cs), code);
rom.patch(2, 12202, ASM(`dw $${target_addr}`), ASM(`dw $${(target_addr - cs)}`));
}
}
// ===== locations/madBatter.py
class MadBatter extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
}
// ===== locations/owlStatue.py
class OwlStatue extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
configure(options) {
super.configure(options);
if (truthy((options.owlstatues === "both"))) {
return;
}
if (truthy(((options.owlstatues === "dungeon") && (this.room >= 256)))) {
return;
}
if (truthy(((options.owlstatues === "overworld") && (this.room < 256)))) {
return;
}
throw new Error(RuntimeError("Tried to configure an owlstatue that was not enabled"));
this.OPTIONS = [RUPEES_20];
}
get nameId() {
return pymod("0x%03X-Owl", this.room);
}
}
// ===== locations/seashell.py
class Seashell extends DroppedKey {
configure(options) {
if (truthy(!truthy(options.seashells))) {
this.OPTIONS = [SEASHELL];
} else {
super.configure(options);
}
}
}
class SeashellMansionBonus extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(index) {
super(745);
this.index = index;
}
configure(options) {
if (truthy(!truthy(options.seashells))) {
this.OPTIONS = [SEASHELL];
} else {
super.configure(options);
}
}
get nameId() {
return pymod("0x%03X-%s", [this.room, this.index]);
}
}
class SeashellMansion extends DroppedKey {

}
// ===== locations/shop.py
class ShopItem extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let index = __a.length > 0 ? __a[0] : ('index' in __kw ? __kw['index'] : undefined);
let price = 'price' in __kw ? __kw['price'] : null;
let room = 'room' in __kw ? __kw['room'] : 673;
super(room);
this.__index = index;
this.__price = (truthy((price != null)) ? price : [200, 980][index]);
this.__shopsanity = false;
}
configure(options) {
super.configure(options);
this.__shopsanity = (options.shopsanity !== "");
if (truthy((options.shopsanity === "important"))) {
this.OPTIONS = [...iter(this.OPTIONS)].filter((opt) => truthy(!pyin(opt, [MAGNIFYING_LENS, MEDICINE, GOLD_LEAF, MAGIC_POWDER, BOMB, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED, KEY0, KEY1, KEY2, KEY3, KEY4, KEY5, KEY6, KEY7, KEY8, MAP0, MAP1, MAP2, MAP3, MAP4, MAP5, MAP6, MAP7, MAP8, COMPASS0, COMPASS1, COMPASS2, COMPASS3, COMPASS4, COMPASS5, COMPASS6, COMPASS7, COMPASS8, STONE_BEAK0, STONE_BEAK1, STONE_BEAK2, STONE_BEAK3, STONE_BEAK4, STONE_BEAK5, STONE_BEAK6, STONE_BEAK7, STONE_BEAK8]))).map((opt) => opt);
}
}
get nameId() {
return pymod("0x%03X-%s", [this.room, this.__index]);
}
}
// ===== locations/song.py
class Song extends DroppedKey {

}
// ===== locations/startItem.py
class StartItem extends DroppedKey {
OPTIONS = [SWORD, SHIELD, POWER_BRACELET, OCARINA, FEATHER, BOOMERANG, MAGIC_ROD, TAIL_KEY, SHOVEL, HOOKSHOT, PEGASUS_BOOTS, MAGIC_POWDER, BOMB];
constructor() {
super(675);
this.give_bowwow = false;
}
configure(options) {
if (truthy((options.bowwow !== "normal"))) {
this.OPTIONS = [SWORD];
this.give_bowwow = true;
} else if (truthy((options.randomstartlocation && (options.entranceshuffle !== "none")))) {
this.OPTIONS.push(FLIPPERS);
}
}
}
// ===== locations/toadstool.py
class Toadstool extends DroppedKey {
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let room = __a.length > 0 ? __a[0] : ('room' in __kw ? __kw['room'] : 80);
super(room);
}
configure(options) {
if (truthy(!truthy(options.witch))) {
this.OPTIONS = [TOADSTOOL];
} else {
super.configure(options);
}
}
}
// ===== locations/tradeSequence.py
class TradeSequenceItem extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(room, default_item) {
super(room);
this.__default_item = default_item;
}
configure(options) {
if (truthy(!truthy(options.tradequest))) {
this.OPTIONS = [this.__default_item];
} else {
super.configure(options);
}
}
get nameId() {
return pymod("0x%03X-Trade", this.room);
}
}
// ===== locations/tunicFairy.py
class TunicFairy extends ItemInfo {
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
constructor(index) {
super(769);
this.index = index;
}
get nameId() {
return pymod("0x%03X-%s", [this.room, this.index]);
}
}
// ===== locations/witch.py
class Witch extends ItemInfo {
constructor() {
super(674);
}
OPTIONS = [POWER_BRACELET, SHIELD, BOW, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, OCARINA, FEATHER, SHOVEL, MAGIC_POWDER, BOMB, SWORD, FLIPPERS, MAGNIFYING_LENS, MEDICINE, TAIL_KEY, ANGLER_KEY, FACE_KEY, BIRD_KEY, GOLD_LEAF, SLIME_KEY, ROOSTER, HAMMER, RUPEES_50, RUPEES_20, RUPEES_100, RUPEES_200, RUPEES_500, SEASHELL, MESSAGE, BOOMERANG, HEART_PIECE, BOWWOW, ARROWS_10, SINGLE_ARROW, MAX_POWDER_UPGRADE, MAX_BOMBS_UPGRADE, MAX_ARROWS_UPGRADE, RED_TUNIC, BLUE_TUNIC, HEART_CONTAINER, BAD_HEART_CONTAINER, TOADSTOOL, SONG1, SONG2, SONG3, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8, TRADING_ITEM_YOSHI_DOLL, TRADING_ITEM_RIBBON, TRADING_ITEM_DOG_FOOD, TRADING_ITEM_BANANAS, TRADING_ITEM_STICK, TRADING_ITEM_HONEYCOMB, TRADING_ITEM_PINEAPPLE, TRADING_ITEM_HIBISCUS, TRADING_ITEM_LETTER, TRADING_ITEM_BROOM, TRADING_ITEM_FISHING_HOOK, TRADING_ITEM_NECKLACE, TRADING_ITEM_SCALE, TRADING_ITEM_MAGNIFYING_GLASS, TAIL_CAVE_OPENED, KEY_CAVERN_OPENED, ANGLER_TUNNEL_OPENED, FACE_SHRINE_OPENED, CASTLE_GATE_OPENED, EAGLE_TOWER_OPENED];
configure(options) {
if (truthy(!truthy(options.witch))) {
this.OPTIONS = [MAGIC_POWDER];
} else {
super.configure(options);
}
}
}
// ===== entranceInfo.py
class EntranceInfo {
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let room = __a.length > 0 ? __a[0] : ('room' in __kw ? __kw['room'] : undefined);
let alt_room = __a.length > 1 ? __a[1] : ('alt_room' in __kw ? __kw['alt_room'] : null);
let type = 'type' in __kw ? __kw['type'] : null;
let dungeon = 'dungeon' in __kw ? __kw['dungeon'] : null;
let index = 'index' in __kw ? __kw['index'] : null;
let instrument_room = 'instrument_room' in __kw ? __kw['instrument_room'] : null;
let target = 'target' in __kw ? __kw['target'] : null;
let x = 'x' in __kw ? __kw['x'] : null;
let y = 'y' in __kw ? __kw['y'] : null;
if (truthy(((type == null) && (dungeon != null)))) {
type = "dungeon";
}
this.type = type;
this.room = room;
this.alt_room = alt_room;
this.dungeon = dungeon;
this.index = index;
this.instrument_room = instrument_room;
this.target = target;
this.x = x;
this.y = y;
}
}
var ENTRANCE_INFO = {"d8": new EntranceInfo(16, new KW({target: 605, dungeon: 8, instrument_room: 560})), "phone_d8": new EntranceInfo(17, new KW({target: 665, type: "dummy"})), "fire_cave_exit": new EntranceInfo(3, new KW({target: 494, type: "connector"})), "fire_cave_entrance": new EntranceInfo(19, new KW({target: 510, type: "connector"})), "madbatter_taltal": new EntranceInfo(4, new KW({target: 482, type: "single"})), "left_taltal_entrance": new EntranceInfo(21, new KW({target: 746, type: "connector"})), "obstacle_cave_entrance": new EntranceInfo(23, new KW({target: 694, type: "connector"})), "left_to_right_taltalentrance": new EntranceInfo(7, new KW({target: 750, type: "connector"})), "obstacle_cave_outside_chest": new EntranceInfo(24, new KW({target: 699, type: "connector", index: 0, x: 104, y: 18})), "obstacle_cave_exit": new EntranceInfo(24, new KW({target: 700, type: "connector", index: 1, x: 136, y: 18})), "papahl_entrance": new EntranceInfo(25, new KW({target: 649, type: "connector"})), "papahl_exit": new EntranceInfo(10, new KW({target: 651, type: "connector", index: 0, x: 24, y: 112})), "rooster_house": new EntranceInfo(10, new KW({target: 671, type: "dummy", index: 2, x: 72, y: 34})), "bird_cave": new EntranceInfo(10, new KW({target: 638, type: "single", index: 1, x: 120, y: 112})), "multichest_left": new EntranceInfo(29, new KW({target: 761, type: "connector", index: 0, x: 24, y: 48})), "multichest_right": new EntranceInfo(29, new KW({target: 762, type: "connector", index: 1, x: 120, y: 80})), "multichest_top": new EntranceInfo(13, new KW({target: 754, type: "connector"})), "right_taltal_connector1": new EntranceInfo(30, new KW({target: 640, type: "connector", index: 0, x: 56, y: 16})), "right_taltal_connector2": new EntranceInfo(31, new KW({target: 642, type: "connector", index: 0, x: 40, y: 16})), "right_taltal_connector3": new EntranceInfo(30, new KW({target: 643, type: "connector", index: 1, x: 120, y: 16})), "right_taltal_connector4": new EntranceInfo(31, new KW({target: 647, type: "connector", index: 2, x: 88, y: 64})), "right_taltal_connector5": new EntranceInfo(31, new KW({target: 652, type: "connector", index: 1, x: 120, y: 16})), "right_taltal_connector6": new EntranceInfo(15, new KW({target: 654, type: "connector"})), "right_fairy": new EntranceInfo(31, new KW({target: 507, type: "dummy", index: 3, x: 56, y: 80})), "d7": new EntranceInfo(14, "Alt0E", new KW({target: 526, dungeon: 7, instrument_room: 556})), "writes_cave_left": new EntranceInfo(32, new KW({target: 686, type: "connector"})), "writes_cave_right": new EntranceInfo(33, new KW({target: 687, type: "connector"})), "writes_house": new EntranceInfo(48, new KW({target: 680, type: "trade"})), "writes_phone": new EntranceInfo(49, new KW({target: 667, type: "dummy"})), "d2": new EntranceInfo(36, new KW({target: 310, dungeon: 2, instrument_room: 298})), "moblin_cave": new EntranceInfo(53, new KW({target: 752, type: "single"})), "photo_house": new EntranceInfo(55, new KW({target: 693, type: "dummy"})), "mambo": new EntranceInfo(42, new KW({target: 765, type: "water"})), "d4": new EntranceInfo(43, "Alt2B", new KW({target: 378, dungeon: 4, index: 0, x: 72, y: 34, instrument_room: 354})), "heartpiece_swim_cave": new EntranceInfo(46, new KW({target: 498, type: "water"})), "raft_return_exit": new EntranceInfo(47, new KW({target: 487, type: "connector"})), "raft_house": new EntranceInfo(63, new KW({target: 688, type: "insanity"})), "raft_return_enter": new EntranceInfo(143, new KW({target: 503, type: "connector"})), "hookshot_cave": new EntranceInfo(66, new KW({target: 691, type: "single"})), "toadstool_exit": new EntranceInfo(80, new KW({target: 683, type: "connector"})), "forest_madbatter": new EntranceInfo(82, new KW({target: 481, type: "single"})), "toadstool_entrance": new EntranceInfo(98, new KW({target: 701, type: "connector"})), "crazy_tracy": new EntranceInfo(69, new KW({target: 685, type: "dummy"})), "witch": new EntranceInfo(101, new KW({target: 674, type: "single"})), "graveyard_cave_left": new EntranceInfo(117, new KW({target: 734, type: "connector"})), "graveyard_cave_right": new EntranceInfo(118, new KW({target: 735, type: "connector"})), "d0": new EntranceInfo(119, new KW({target: 786, dungeon: 9, index: "all", instrument_room: 769})), "castle_jump_cave": new EntranceInfo(120, new KW({target: 509, type: "single"})), "castle_main_entrance": new EntranceInfo(105, new KW({target: 723, type: "connector"})), "castle_upper_left": new EntranceInfo(89, new KW({target: 725, type: "connector", index: 0, x: 24, y: 48})), "castle_upper_right": new EntranceInfo(89, new KW({target: 726, type: "single", index: 1, x: 88, y: 64})), "castle_secret_exit": new EntranceInfo(73, new KW({target: 491, type: "connector"})), "castle_secret_entrance": new EntranceInfo(74, new KW({target: 492, type: "connector"})), "castle_phone": new EntranceInfo(75, new KW({target: 716, type: "dummy"})), "papahl_house_left": new EntranceInfo(130, new KW({target: 677, type: "connector", index: 0, x: 88, y: 82})), "papahl_house_right": new EntranceInfo(130, new KW({target: 678, type: "connector", index: 1, x: 120, y: 82})), "dream_hut": new EntranceInfo(131, new KW({target: 682, type: "single"})), "rooster_grave": new EntranceInfo(146, new KW({target: 500, type: "single"})), "shop": new EntranceInfo(147, new KW({target: 673, type: "single"})), "madambowwow": new EntranceInfo(161, new KW({target: 679, type: "dummy", index: 1, x: 56, y: 66})), "kennel": new EntranceInfo(161, new KW({target: 690, type: "single", index: 0, x: 88, y: 66})), "start_house": new EntranceInfo(162, new KW({target: 675, type: "start"})), "library": new EntranceInfo(176, new KW({target: 506, type: "dummy"})), "ulrira": new EntranceInfo(177, new KW({target: 681, type: "dummy"})), "mabe_phone": new EntranceInfo(178, new KW({target: 715, type: "dummy"})), "trendy_shop": new EntranceInfo(179, new KW({target: 672, type: "trade"})), "prairie_left_phone": new EntranceInfo(164, new KW({target: 692, type: "dummy"})), "prairie_left_cave1": new EntranceInfo(132, new KW({target: 717, type: "single"})), "prairie_left_cave2": new EntranceInfo(134, new KW({target: 756, type: "single"})), "prairie_left_fairy": new EntranceInfo(135, new KW({target: 499, type: "dummy"})), "mamu": new EntranceInfo(212, new KW({target: 763, type: "insanity"})), "d3": new EntranceInfo(181, new KW({target: 338, dungeon: 3, instrument_room: 345})), "prairie_right_phone": new EntranceInfo(136, new KW({target: 668, type: "dummy"})), "seashell_mansion": new EntranceInfo(138, new KW({target: 745, type: "single"})), "prairie_right_cave_top": new EntranceInfo(184, new KW({target: 658, type: "connector", index: 1, x: 120, y: 96})), "prairie_right_cave_bottom": new EntranceInfo(200, new KW({target: 659, type: "connector"})), "prairie_right_cave_high": new EntranceInfo(184, new KW({target: 661, type: "connector", index: 0, x: 88, y: 48})), "prairie_to_animal_connector": new EntranceInfo(170, new KW({target: 720, type: "connector"})), "animal_to_prairie_connector": new EntranceInfo(171, new KW({target: 721, type: "connector"})), "d6": new EntranceInfo(140, "Alt8C", new KW({target: 468, dungeon: 6, instrument_room: 437})), "d6_connector_exit": new EntranceInfo(156, new KW({target: 496, type: "connector"})), "d6_connector_entrance": new EntranceInfo(157, new KW({target: 497, type: "connector"})), "armos_fairy": new EntranceInfo(141, new KW({target: 428, type: "dummy"})), "armos_maze_cave": new EntranceInfo(174, new KW({target: 764, type: "single"})), "armos_temple": new EntranceInfo(172, new KW({target: 655, type: "single"})), "d1": new EntranceInfo(211, new KW({target: 279, dungeon: 1, instrument_room: 258})), "boomerang_cave": new EntranceInfo(244, new KW({target: 501, type: "single", instrument_room: "Alt1F5"})), "banana_seller": new EntranceInfo(227, new KW({target: 766, type: "trade"})), "ghost_house": new EntranceInfo(246, new KW({target: 483, type: "single"})), "richard_house": new EntranceInfo(214, new KW({target: 711, type: "connector"})), "richard_maze": new EntranceInfo(198, new KW({target: 713, type: "connector"})), "prairie_low_phone": new EntranceInfo(232, new KW({target: 669, type: "dummy"})), "prairie_madbatter_connector_entrance": new EntranceInfo(249, new KW({target: 502, type: "connector"})), "prairie_madbatter_connector_exit": new EntranceInfo(231, new KW({target: 485, type: "connector"})), "prairie_madbatter": new EntranceInfo(230, new KW({target: 480, type: "single"})), "d5": new EntranceInfo(217, new KW({target: 417, dungeon: 5, instrument_room: 386})), "animal_phone": new EntranceInfo(219, new KW({target: 739, type: "dummy"})), "animal_house1": new EntranceInfo(204, new KW({target: 731, type: "dummy", index: 0, x: 40, y: 80})), "animal_house2": new EntranceInfo(204, new KW({target: 733, type: "dummy", index: 1, x: 120, y: 80})), "animal_house3": new EntranceInfo(205, new KW({target: 729, type: "trade", index: 1, x: 40, y: 80})), "animal_house4": new EntranceInfo(205, new KW({target: 730, type: "dummy", index: 2, x: 88, y: 80})), "animal_house5": new EntranceInfo(221, new KW({target: 727, type: "trade"})), "animal_cave": new EntranceInfo(205, new KW({target: 759, type: "single", index: 0, x: 136, y: 32})), "desert_cave": new EntranceInfo(207, new KW({target: 505, type: "single"}))};
// ===== requirements.py
class RequirementsSettings {
constructor(options) {
this.bush = OR(SWORD, MAGIC_POWDER, MAGIC_ROD, POWER_BRACELET, BOOMERANG);
this.pit_bush = OR(SWORD, MAGIC_POWDER, MAGIC_ROD, BOOMERANG, BOMB);
this.attack = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG);
this.attack_hookshot = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT);
this.hit_switch = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT);
this.hit_switch_color = OR(SWORD, SHIELD, BOMB, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT);
this.attack_hookshot_powder = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT, MAGIC_POWDER);
this.attack_no_bomb = OR(SWORD, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT);
this.attack_hookshot_no_bomb = OR(SWORD, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT);
this.attack_no_boomerang = OR(SWORD, BOMB, BOW, MAGIC_ROD, HOOKSHOT);
this.attack_skeleton = OR(SWORD, BOMB, BOW, BOOMERANG, HOOKSHOT);
this.attack_gibdos = OR(SWORD, BOMB, BOW, BOOMERANG, AND(MAGIC_ROD, HOOKSHOT));
this.stun_wizrobe = OR(BOOMERANG, MAGIC_POWDER, HOOKSHOT);
this.stun_mask_mimic = OR(BOOMERANG, HOOKSHOT);
this.rear_attack = OR(SWORD, BOMB);
this.rear_attack_range = OR(MAGIC_ROD, BOW);
this.fire = OR(MAGIC_POWDER, MAGIC_ROD);
this.sword_beam = AND(COUNT(SWORD, 2), bor((options.hpmode !== "5hit"), (options.hardmode === "ohko")));
this.push_hardhat = OR(SHIELD, SWORD, HOOKSHOT, BOOMERANG);
this.shuffled_magnifier = TRADING_ITEM_MAGNIFYING_GLASS;
this.throw_pot = POWER_BRACELET;
this.throw_enemy = POWER_BRACELET;
this.midair_turn = OR(SWORD, BOW, MAGIC_ROD);
this.running_turn = OR(BOW, MAGIC_ROD);
this.tight_jump = FEATHER;
this.shield_bump = SHIELD;
this.sword_poke = SWORD;
this.super_jump = AND(FEATHER, this.midair_turn);
this.super_jump_boots = AND(PEGASUS_BOOTS, FEATHER, this.midair_turn);
this.super_jump_feather = FEATHER;
this.super_jump_sword = AND(FEATHER, SWORD);
this.super_jump_rooster = AND(ROOSTER, this.midair_turn);
this.shaq_jump = FEATHER;
this.super_bump = AND(this.super_jump_feather, SHIELD);
this.super_poke = AND(this.super_jump_feather, SWORD);
this.boots_superhop = AND(PEGASUS_BOOTS, this.running_turn);
this.boots_superbump = AND(this.boots_superhop, SHIELD);
this.boots_superpoke = AND(this.boots_superhop, SWORD);
this.boots_roosterhop = AND(PEGASUS_BOOTS, ROOSTER);
this.jesus_jump = FEATHER;
this.jesus_rooster = AND(ROOSTER, (options.hardmode !== "oracle"));
this.jesus_buffer = PEGASUS_BOOTS;
this.jesus_buffer_hookshot = HOOKSHOT;
this.jesus_buffer_itemless = true;
this.damage_boost_special = band((options.hpmode !== "5hit"), (options.hardmode === "none"));
this.damage_boost = band(band((options.bowwow === "normal"), (options.hpmode !== "5hit")), (options.hardmode === "none"));
this.diagonal_walk = true;
this.corner_walk = true;
this.sideways_block_push = true;
this.wall_clip = true;
this.pit_buffer_itemless = true;
this.pit_buffer = FEATHER;
this.pit_buffer_boots = OR(PEGASUS_BOOTS, FEATHER);
this.boots_jump = AND(PEGASUS_BOOTS, FEATHER);
this.boots_bonk = PEGASUS_BOOTS;
this.boots_bonk_pit = PEGASUS_BOOTS;
this.boots_bonk_lava = AND(PEGASUS_BOOTS, (options.hpmode !== "5hit"));
this.boots_dash_2d = PEGASUS_BOOTS;
this.boots_bonk_2d_hell = PEGASUS_BOOTS;
this.boots_bonk_2d_spikepit = AND(this.damage_boost_special, PEGASUS_BOOTS, "MEDICINE2");
this.bounce_2d_spikepit = this.damage_boost_special;
this.bracelet_bounce_2d_spikepit = AND(this.damage_boost_special, POWER_BRACELET);
this.toadstool_bounce_2d_spikepit = AND(this.damage_boost_special, "TOADSTOOL2");
this.hookshot_spam_pit = HOOKSHOT;
this.hookshot_clip = AND(HOOKSHOT, (options.superweapons === false));
this.hookshot_clip_block = HOOKSHOT;
this.hookshot_over_pit = HOOKSHOT;
this.hookshot_clip_wall = HOOKSHOT;
this.hookshot_jump = AND(HOOKSHOT, FEATHER);
this.hookshot_wrap = HOOKSHOT;
this.bookshot = AND(FEATHER, HOOKSHOT);
this.bomb_trigger = BOMB;
this.text_clip = band(false, options.nagmessages);
this.zoomerang = AND(PEGASUS_BOOTS, FEATHER, BOOMERANG);
this.zoomerang_shovel = AND(PEGASUS_BOOTS, FEATHER, BOOMERANG, SHOVEL);
this.lava_swim = AND(FLIPPERS);
this.lava_swim_sword = AND(FLIPPERS, SWORD);
this.boss_requirements = {"0": SWORD, "1": AND(OR(SWORD, MAGIC_ROD), POWER_BRACELET), "2": AND(PEGASUS_BOOTS, SWORD), "3": AND(FLIPPERS, OR(SWORD, MAGIC_ROD, BOW)), "4": AND(HOOKSHOT, SWORD), "5": BOMB, "6": AND(OR(MAGIC_ROD, SWORD, HOOKSHOT), COUNT(SHIELD, 2)), "7": MAGIC_ROD, "8": this.attack_hookshot_no_bomb, "NIGHTMARE_GEL": MAGIC_POWDER, "NIGHTMARE_AGAHNIM": OR(SWORD, SHOVEL), "NIGHTMARE_MOLDORM": SWORD, "NIGHTMARE_GANON": AND(SWORD, PEGASUS_BOOTS), "NIGHTMARE_LANMOLA": OR(SWORD, BOW)};
this.miniboss_requirements = {"ROLLING_BONES": this.attack_hookshot, "HINOX": this.attack_hookshot, "DODONGO": BOMB, "CUE_BALL": SWORD, "GHOMA": OR(BOW, HOOKSHOT, MAGIC_ROD, BOOMERANG), "SMASHER": POWER_BRACELET, "GRIM_CREEPER": this.attack_hookshot_no_bomb, "BLAINO": SWORD, "AVALAUNCH": this.attack_hookshot, "GIANT_BUZZ_BLOB": MAGIC_POWDER, "MOBLIN_KING": SWORD, "ARMOS_KNIGHT": OR(BOW, MAGIC_ROD, SWORD), "NIGHTMARE_GEL": MAGIC_POWDER, "NIGHTMARE_AGAHNIM": OR(SWORD, SHOVEL), "NIGHTMARE_MOLDORM": SWORD, "NIGHTMARE_GANON": AND(SWORD, PEGASUS_BOOTS), "NIGHTMARE_LANMOLA": OR(SWORD, BOW)};
this.enemy_requirements = {"HARDHAT_BEETLE": BOMB, "MINI_MOLDORM": this.attack_hookshot_powder, "KEESE": this.attack_hookshot_powder, "STALFOS_AGGRESSIVE": this.attack_skeleton, "STALFOS_EVASIVE": this.attack_skeleton, "SPIKED_BEETLE": AND(SHIELD, this.attack_hookshot_powder), "THREE_OF_A_KIND": OR(this.attack_hookshot_no_bomb, SHIELD), "MASKED_MIMIC_GORIYA": OR(this.rear_attack, this.rear_attack_range), "BOO_BUDDY": OR(BOW, MAGIC_ROD), "MOBLIN": this.attack_hookshot_powder, "MOBLIN_SWORD": this.attack_hookshot_powder, "POLS_VOICE": OR(BOMB, MAGIC_ROD, AND(OCARINA, SONG1)), "ZOL": this.attack_hookshot_powder, "HIDING_ZOL": this.attack_hookshot_powder, "GEL": this.attack_hookshot_powder, "BOUNCING_BOMBITE": this.attack_hookshot_powder, "TIMER_BOMBITE": OR(SWORD, BOMB, SHIELD), "PAIRODD": this.attack_no_boomerang, "IRON_MASK": this.attack_hookshot_powder, "MASTER_STALFOS": AND(SWORD, BOMB), "STAR": this.attack_hookshot_powder, "WIZROBE": OR(BOMB, MAGIC_ROD), "LIKE_LIKE": this.attack_hookshot_powder, "VIRE": this.attack_hookshot_no_bomb, "SNAKE": this.attack_hookshot_powder, "GIBDO": this.attack_gibdos, "MIMIC": SWORD, "COLOR_GHOUL_GREEN": this.attack_hookshot_powder, "COLOR_GHOUL_RED": this.attack_hookshot_powder, "COLOR_GHOUL_BLUE": this.attack_hookshot_powder, "COLOR_SHELL_GREEN": AND(this.attack_hookshot, POWER_BRACELET), "COLOR_SHELL_RED": AND(this.attack_hookshot, POWER_BRACELET), "COLOR_SHELL_BLUE": AND(this.attack_hookshot, POWER_BRACELET), "URCHIN": this.attack_hookshot, "GIANT_GOPONGA_FLOWER": OR(BOWWOW, HOOKSHOT, MAGIC_ROD, BOOMERANG), "GOPONGA_FLOWER": OR(BOWWOW, HOOKSHOT, MAGIC_ROD, BOOMERANG), "MAD_BOMBER": OR(SWORD, BOW, MAGIC_ROD), "CROW": this.attack_hookshot_no_bomb, "KNIGHT": this.attack_hookshot, "DESERT_LANMOLA": this.attack_hookshot_no_bomb, "TURTLE_ROCK_HEAD": AND(OCARINA, SONG3, SWORD), "SHADOW_BLOB": MAGIC_POWDER, "SHADOW_AGAHNIM": OR(SWORD, SHOVEL), "SHADOW_MOLDORM": SWORD, "SHADOW_GANON": SWORD, "SHADOW_LANMOLA": this.attack_hookshot_no_bomb, "SHADOW_DETHL": OR(BOW, BOOMERANG), "ARMOS_STATUE": OR(BOMB, BOW, MAGIC_ROD), "BOMBER": OR(SWORD, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER), "BUZZ_BLOB": OR(BOMB, BOW, MAGIC_ROD, BOOMERANG), "HIDING_GHINI": this.attack_hookshot_no_bomb, "GHINI": this.attack_hookshot_no_bomb, "GIANT_GHINI": this.attack_hookshot_no_bomb, "LEEVER": this.attack_hookshot_powder, "DOG": this.fire, "CUCCO": this.fire, "OCTOROK": this.attack_hookshot_powder, "PINCER": this.attack_hookshot, "FISH": this.attack_hookshot_powder, "POKEY": this.attack_hookshot_powder, "SAND_CRAB": this.attack_hookshot_powder, "BUSH_CRAWLER": AND(this.bush, this.attack_hookshot_powder), "ROCK_CRAWLER": AND(POWER_BRACELET, this.attack_hookshot_powder), "TEKTITE": this.attack_hookshot_powder, "WINGED_OCTOROK": this.attack_hookshot_powder, "ZORA": OR(SWORD, BOOMERANG), "ANTI_KIRBY": OR(BOMB, MAGIC_ROD, BOOMERANG), "BLOOPER": this.attack_hookshot_powder, "FLYING_HOPPER_BOMBS": OR(SWORD, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER), "HOPPER": OR(SWORD, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER), "CHEEP_CHEEP_HORIZONTAL": this.attack_hookshot_powder, "CHEEP_CHEEP_VERTICAL": this.attack_hookshot_powder, "CHEEP_CHEEP_JUMPING": this.attack_hookshot_powder, "GOOMBA": OR(FEATHER, this.attack_hookshot_powder), "PEAHAT": this.attack_hookshot_powder, "PIRANHA_PLANT": this.attack_hookshot_powder, "SPARK_COUNTER_CLOCKWISE": BOOMERANG, "SPARK_CLOCKWISE": BOOMERANG, "ANTI_FAIRY": this.fire, "WATER_TEKTITE": this.attack_hookshot_powder, "TRACTOR_DEVICE": SWORD, "TRACTOR_DEVICE_REVERSE": SWORD, "ZOMBIE": this.attack_hookshot_powder};
if (truthy(!truthy(options.tradequest))) {
this.shuffled_magnifier = true;
}
if (truthy((options.hardmode === "ohko"))) {
this.miniboss_requirements["ROLLING_BONES"] = OR(BOW, MAGIC_ROD, BOOMERANG, AND(FEATHER, this.attack_hookshot));
}
if (truthy((options.bowwow !== "normal"))) {
this.bush.remove(SWORD);
this.pit_bush.remove(SWORD);
this.hit_switch.remove(SWORD);
this.hit_switch_color.remove(SWORD);
}
if (truthy((options.logic === "casual"))) {
this.bush.remove(MAGIC_POWDER);
this.attack_hookshot_powder.remove(MAGIC_POWDER);
this.attack.remove(BOMB);
this.attack_hookshot.remove(BOMB);
this.attack_hookshot_powder.remove(BOMB);
this.attack_no_boomerang.remove(BOMB);
this.attack_skeleton.remove(BOMB);
this.attack_gibdos.remove(BOMB);
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
this.boss_requirements[1] = AND(OR(SWORD, MAGIC_ROD, BOMB), POWER_BRACELET);
this.boss_requirements[3] = AND(FLIPPERS, OR(SWORD, MAGIC_ROD, BOW, BOMB));
this.boss_requirements[6] = OR(MAGIC_ROD, AND(BOMB, BOW), this.sword_beam, AND(OR(SWORD, HOOKSHOT, BOW), SHIELD));
this.enemy_requirements["POLS_VOICE"] = OR(BOMB, MAGIC_ROD, AND(OCARINA, SONG1), AND(this.stun_wizrobe, this.throw_enemy, BOW));
this.enemy_requirements["WIZROBE"] = OR(BOMB, MAGIC_ROD, AND(this.stun_wizrobe, this.throw_enemy, BOW));
this.enemy_requirements["THREE_OF_A_KIND"] = OR(this.attack_hookshot, SHIELD);
this.enemy_requirements["VIRE"] = this.attack_hookshot_powder;
this.enemy_requirements["GOPONGA_FLOWER"] = OR(BOWWOW, HOOKSHOT, MAGIC_ROD, BOOMERANG, COUNT(SWORD, 2));
this.enemy_requirements["GIANT_GOPONGA_FLOWER"] = OR(BOWWOW, HOOKSHOT, MAGIC_ROD, BOOMERANG, COUNT(SWORD, 2));
this.enemy_requirements["DESERT_LANMOLA"] = this.attack_hookshot;
this.enemy_requirements["SHADOW_LANMOLA"] = this.attack_hookshot;
this.enemy_requirements["BOMBER"] = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER);
this.enemy_requirements["GHINI"] = this.attack_hookshot;
this.enemy_requirements["GIANT_GHINI"] = this.attack_hookshot;
this.enemy_requirements["WINGED_BONE_PUTTER"] = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER);
this.enemy_requirements["BONE_PUTTER"] = OR(SWORD, BOMB, BOW, MAGIC_ROD, BOOMERANG, MAGIC_POWDER);
this.enemy_requirements["BUZZ_BLOB"] = OR(OR(BOMB, BOW, MAGIC_ROD, BOOMERANG), AND(HOOKSHOT, SWORD));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
this.boss_requirements[6] = OR(MAGIC_ROD, BOMB, BOW, HOOKSHOT, AND(SWORD, SHIELD));
}
if (truthy((options.logic === "hell"))) {
this.boss_requirements[7] = OR(MAGIC_ROD, this.sword_beam);
this.miniboss_requirements["GHOMA"] = OR(BOW, HOOKSHOT, MAGIC_ROD, BOOMERANG, AND(OCARINA, BOMB, OR(SONG1, SONG3)));
this.miniboss_requirements["GIANT_BUZZ_BLOB"] = OR(MAGIC_POWDER, this.sword_beam);
this.enemy_requirements["MASTER_STALFOS"] = SWORD;
this.boss_requirements[6] = OR(MAGIC_ROD, BOMB, BOW, HOOKSHOT, this.sword_beam, AND(SWORD, SHIELD));
this.enemy_requirements["SHADOW_BLOB"] = OR(SWORD, MAGIC_POWDER);
this.enemy_requirements["SHADOW_DETHL"] = OR(BOMB, BOW, BOOMERANG, this.sword_beam);
this.enemy_requirements["BUZZ_BLOB"] = OR(BOMB, BOW, MAGIC_ROD, BOOMERANG, this.sword_beam);
}
this.enemy_requirements["FINAL_NIGHTMARE"] = AND(this.enemy_requirements["SHADOW_BLOB"], this.enemy_requirements["SHADOW_AGAHNIM"], this.enemy_requirements["SHADOW_MOLDORM"], this.enemy_requirements["SHADOW_GANON"], this.enemy_requirements["SHADOW_LANMOLA"], this.enemy_requirements["SHADOW_DETHL"]);
}
}
// ===== overworld.py
class World {
constructor(options, world_setup, r) {
let mabe_village, rooster_cave, papahl_house, mamasha_trade, trendy_shop, outside_trendy, start_house, shop, dream_hut, dream_hut_right, dream_hut_left, outside_dream_hut, kennel, sword_beach, banana_seller, outside_banana_seller, boomerang_cave, sword_beach_to_ghost_hut, ghost_hut_outside, ghost_hut_inside, forest, forest_heartpiece, witch_hut, crazy_tracy_hut, crazy_tracy_hut_inside, forest_madbatter, forest_cave, forest_cave_crystal_chest, log_cave_heartpiece, forest_toadstool, hookshot_cave, hookshot_cave_chest, outside_hookshot_cave, swamp, swamp_chest, outside_d2, forest_rear_chest, writes_hut_outside, writes_house, writes_cave, writes_cave_left_chest, graveyard, ghost_grave, graveyard_cave_left, graveyard_cave_right, graveyard_heartpiece, outside_graveyard_left, moblin_cave, ukuku_prairie, prairie_left_cave2, mamu, dungeon3_entrance, prairie_island_seashell, seashell_mansion_bush, left_bay_area, tiny_island, prairie_plateau, prairie_cave, prairie_cave_secret_exit, bay_madbatter_connector_entrance, bay_madbatter_connector_exit, bay_madbatter_connector_outside, bay_madbatter, outside_bay_madbatter_entrance, seashell_mansion, bay_water, fisher_under_bridge, d5_entrance, richard_house, richard_cave, richard_cave_chest, richard_maze, slime_key_area, next_to_castle, castle_secret_entrance_left, castle_secret_entrance_right, castle_courtyard, castle_frontdoor, castle_inside, castle_top_outside, castle_top_inside, crow_gold_leaf, kanalet_chain_trooper, animal_village, cookhouse, goathouse, mermaid_statue, animal_village_connector_left, animal_village_connector_right, desert, desert_lanmola, animal_village_bombcave, animal_village_bombcave_heartpiece, desert_cave, armos_maze, armos_temple, outside_armos_cave, outside_armos_temple, armos_fairy_entrance, d6_connector_left, d6_connector_right, d6_entrance, d6_armos_island, windfish_egg, obstacle_cave_entrance, obstacle_cave_inside, obstacle_cave_inside_chest, obstacle_cave_exit, outside_obstacle_cave, lower_right_taltal, papahl_cave, papahl, hibiscus_item, below_right_taltal, angler_tunnel_keyhole, d4_entrance_locked, d4_entrance_unlocked, heartpiece_swim_cave, outside_swim_cave, outside_mambo, inside_mambo, mambo, raft_house, raft_return_upper, raft_return_lower, outside_raft_house, raft_game, raft_exit, middle_right_taltal, outside_rooster_house, bird_cave, bird_key, bridge_seashell, multichest_cave, multichest_cave_secret, water_cave_hole, multichest_outside, outside_multichest_left, right_taltal_connector1, right_taltal_connector_outside1, right_taltal_connector2, right_taltal_connector3, right_taltal_connector_outside2, right_taltal_connector4, d7_platau, d7_tower, mountain_bridge_staircase, left_right_connector_cave_entrance, left_right_connector_cave_exit, taltal_boulder_zone, mountain_heartpiece, taltal_madbatter, outside_fire_cave, fire_cave_bottom, fire_cave_top, d8_entrance, nightmare, windfish;
this.entrances = {};
mabe_village = new Location("Mabe Village");
new Location().add(new HeartPiece(676)).connect(mabe_village, r.bush);
new Location().add(new FishingMinigame()).connect(mabe_village, AND(r.bush, FOUND("RUPEES", 50)));
new Location().add(new Seashell(163)).connect(mabe_village, r.bush);
new Location().add(new Seashell(210)).connect(mabe_village, PEGASUS_BOOTS);
new Location().add(new Song(146)).connect(mabe_village, OCARINA);
new Location().add(new KeyHole(211, TAIL_CAVE_OPENED)).connect(mabe_village, TAIL_KEY);
rooster_cave = new Location("Rooster Cave");
new Location().add(new DroppedKey(484)).connect(rooster_cave, AND(OCARINA, SONG3));
papahl_house = new Location("Papahl House");
mamasha_trade = new Location().add(new TradeSequenceItem(678, TRADING_ITEM_RIBBON));
papahl_house.connect(mamasha_trade, TRADING_ITEM_YOSHI_DOLL);
trendy_shop = new Location("Trendy Shop");
trendy_shop.connect(new Location().add(new TradeSequenceItem(672, TRADING_ITEM_YOSHI_DOLL)), FOUND("RUPEES", 50));
outside_trendy = new Location();
outside_trendy.connect(mabe_village, r.bush);
this._addEntrance("papahl_house_left", mabe_village, papahl_house, null);
this._addEntrance("papahl_house_right", mabe_village, papahl_house, null);
this._addEntrance("rooster_grave", mabe_village, rooster_cave, COUNT(POWER_BRACELET, 2));
this._addEntranceRequirementExit("rooster_grave", null);
this._addEntrance("madambowwow", mabe_village, null, null);
this._addEntrance("ulrira", mabe_village, null, null);
this._addEntrance("mabe_phone", mabe_village, this._createShopSanity(options, 1, 715), null);
this._addEntrance("library", mabe_village, null, null);
this._addEntrance("trendy_shop", mabe_village, trendy_shop, r.bush);
this._addEntrance("d1", mabe_village, null, TAIL_CAVE_OPENED);
this._addEntranceRequirementExit("d1", null);
start_house = new Location("Start House").add(new StartItem());
this._addEntrance("start_house", mabe_village, start_house, null);
shop = new Location("Shop");
if (truthy((options.shopsanity === ""))) {
new Location().add(new ShopItem(0)).connect(shop, FOUND("RUPEES", 250));
new Location().add(new ShopItem(1)).connect(shop, FOUND("RUPEES", padd(1000, 250)));
} else {
new Location().add(new ShopItem(0)).connect(shop, FOUND("RUPEES", 100));
new Location().add(new ShopItem(1)).connect(shop, FOUND("RUPEES", 200));
}
this._addEntrance("shop", mabe_village, shop, null);
dream_hut = new Location("Dream Hut");
dream_hut_right = new Location().add(new Chest(703)).connect(dream_hut, r.enemy_requirements["MIMIC"]);
if (truthy((options.logic !== "casual"))) {
dream_hut_right.connect(dream_hut, OR(BOOMERANG, HOOKSHOT, FEATHER));
}
dream_hut_left = new Location().add(new Chest(702)).connect(dream_hut_right, PEGASUS_BOOTS);
outside_dream_hut = new Location();
outside_dream_hut.connect(mabe_village, POWER_BRACELET);
this._addEntrance("dream_hut", outside_dream_hut, dream_hut, null);
kennel = new Location("Kennel").connect(new Location().add(new Seashell(690)), SHOVEL);
kennel.connect(new Location().add(new TradeSequenceItem(690, TRADING_ITEM_DOG_FOOD)), TRADING_ITEM_RIBBON);
this._addEntrance("kennel", mabe_village, kennel, null);
sword_beach = new Location("Sword Beach").add(new BeachSword()).connect(mabe_village, OR(r.bush, SHIELD, r.enemy_requirements["URCHIN"]));
banana_seller = new Location("Banana Seller");
banana_seller.connect(new Location().add(new TradeSequenceItem(766, TRADING_ITEM_BANANAS)), TRADING_ITEM_DOG_FOOD);
outside_banana_seller = new Location();
outside_banana_seller.connect(sword_beach, r.bush);
this._addEntrance("banana_seller", outside_banana_seller, banana_seller, null);
boomerang_cave = new Location("Boomerang Cave");
if (truthy((options.boomerang === "trade"))) {
new Location().add(new BoomerangGuy()).connect(boomerang_cave, AND(r.shuffled_magnifier, OR(BOOMERANG, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, FEATHER, SHOVEL)));
} else if (truthy((options.boomerang === "gift"))) {
new Location().add(new BoomerangGuy()).connect(boomerang_cave, r.shuffled_magnifier);
}
this._addEntrance("boomerang_cave", sword_beach, boomerang_cave, BOMB);
this._addEntranceRequirementExit("boomerang_cave", null);
sword_beach_to_ghost_hut = new Location("Sword Beach to Ghost House").add(new Chest(229)).connect(sword_beach, POWER_BRACELET);
ghost_hut_outside = new Location("Outside Ghost House").connect(sword_beach_to_ghost_hut, POWER_BRACELET);
ghost_hut_inside = new Location("Ghost House").connect(new Location().add(new Seashell(483)), POWER_BRACELET);
this._addEntrance("ghost_house", ghost_hut_outside, ghost_hut_inside, null);
forest = new Location("Forest").connect(mabe_village, r.bush);
new Location().add(new Chest(113)).connect(forest, POWER_BRACELET);
forest_heartpiece = new Location("Forest Heart Piece").add(new HeartPiece(68));
forest.connect(forest_heartpiece, OR(BOOMERANG, FEATHER, HOOKSHOT, ROOSTER), new KW({back: false}));
witch_hut = new Location("Witch's Hut").connect(new Location().add(new Witch()), TOADSTOOL);
this._addEntrance("witch", forest, witch_hut, null);
crazy_tracy_hut = new Location("Outside Crazy Tracy's House").connect(forest, POWER_BRACELET);
crazy_tracy_hut_inside = new Location("Crazy Tracy's House");
new Location("Medicine Purchase").add(new KeyLocation("MEDICINE2")).connect(crazy_tracy_hut_inside, FOUND("RUPEES", 50));
this._addEntrance("crazy_tracy", crazy_tracy_hut, crazy_tracy_hut_inside, null);
start_house.connect(crazy_tracy_hut, AND(OCARINA, SONG2), new KW({back: false}));
forest_madbatter = new Location("Forest Mad Batter");
new Location().add(new MadBatter(481)).connect(forest_madbatter, MAGIC_POWDER);
this._addEntrance("forest_madbatter", forest, forest_madbatter, POWER_BRACELET);
this._addEntranceRequirementExit("forest_madbatter", null);
forest_cave = new Location("Forest Cave");
forest_cave_crystal_chest = new Location().add(new Chest(701)).connect(forest_cave, SWORD);
log_cave_heartpiece = new Location().add(new HeartPiece(683)).connect(forest_cave, POWER_BRACELET);
forest_toadstool = new Location().add(new Toadstool());
new Location("Backup Toadstool").add(new KeyLocation("TOADSTOOL2")).connect(forest_toadstool, TOADSTOOL);
this._addEntrance("toadstool_entrance", forest, forest_cave, null);
this._addEntrance("toadstool_exit", forest_toadstool, forest_cave, null);
hookshot_cave = new Location("Hookshot Cave");
hookshot_cave_chest = new Location().add(new Chest(691)).connect(hookshot_cave, OR(HOOKSHOT, ROOSTER));
outside_hookshot_cave = new Location();
outside_hookshot_cave.connect(forest, POWER_BRACELET);
this._addEntrance("hookshot_cave", outside_hookshot_cave, hookshot_cave, null);
swamp = new Location("Swamp").connect(forest, AND(OR(MAGIC_POWDER, FEATHER, ROOSTER), r.bush));
swamp.connect(forest, r.bush, new KW({back: false}));
swamp.connect(forest_toadstool, OR(FEATHER, ROOSTER));
swamp_chest = new Location("Swamp Chest").add(new Chest(52)).connect(swamp, r.enemy_requirements["GIANT_GOPONGA_FLOWER"]);
outside_d2 = new Location();
swamp.connect(outside_d2, r.enemy_requirements["GOPONGA_FLOWER"]);
this._addEntrance("d2", outside_d2, null, null);
forest_rear_chest = new Location().add(new Chest(65)).connect(swamp, r.bush);
this._addEntrance("writes_phone", swamp, this._createShopSanity(options, 2, 667), null);
writes_hut_outside = new Location("Outside Write's House").connect(swamp, OR(FEATHER, ROOSTER));
writes_house = new Location("Write's House");
writes_house.connect(new Location().add(new TradeSequenceItem(680, TRADING_ITEM_BROOM)), TRADING_ITEM_LETTER);
this._addEntrance("writes_house", writes_hut_outside, writes_house, null);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
writes_hut_outside.add(new OwlStatue(17));
}
writes_cave = new Location("Write's Cave");
writes_cave_left_chest = new Location().add(new Chest(686)).connect(writes_cave, OR(FEATHER, ROOSTER, HOOKSHOT));
new Location().add(new Chest(687)).connect(writes_cave, POWER_BRACELET);
this._addEntrance("writes_cave_left", writes_hut_outside, writes_cave, null);
this._addEntrance("writes_cave_right", writes_hut_outside, writes_cave, null);
graveyard = new Location("Graveyard").connect(forest, OR(FEATHER, ROOSTER, POWER_BRACELET));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
graveyard.add(new OwlStatue(53));
}
this._addEntrance("photo_house", graveyard, null, null);
this._addEntrance("d0", graveyard, null, POWER_BRACELET);
this._addEntranceRequirementExit("d0", null);
ghost_grave = new Location("Ghost Grave").connect(forest, POWER_BRACELET);
new Location().add(new Seashell(116)).connect(ghost_grave, AND(r.bush, SHOVEL));
graveyard.connect(forest_heartpiece, OR(BOOMERANG, HOOKSHOT), new KW({back: false}));
graveyard_cave_left = new Location("Graveyard Cave West");
graveyard_cave_right = new Location("Graveyard Cave East").connect(graveyard_cave_left, OR(FEATHER, ROOSTER));
graveyard_heartpiece = new Location().add(new HeartPiece(735)).connect(graveyard_cave_right, OR(AND(BOMB, OR(HOOKSHOT, PEGASUS_BOOTS), FEATHER), ROOSTER));
outside_graveyard_left = new Location("Inside Ghost Grave Rock Circle");
ghost_grave.connect(outside_graveyard_left, POWER_BRACELET);
this._addEntrance("graveyard_cave_left", outside_graveyard_left, graveyard_cave_left, null);
this._addEntrance("graveyard_cave_right", graveyard, graveyard_cave_right, null);
moblin_cave = new Location("Moblin Cave").connect(new Location().add(new Chest(738)), AND(r.enemy_requirements["MOBLIN_SWORD"], r.enemy_requirements["MOBLIN"], r.miniboss_requirements[world_setup.miniboss_mapping["moblin_cave"]]));
this._addEntrance("moblin_cave", graveyard, moblin_cave, null);
ukuku_prairie = new Location("Ukuku Prairie").connect(mabe_village, POWER_BRACELET).connect(graveyard, POWER_BRACELET);
ukuku_prairie.connect(new Location().add(new TradeSequenceItem(123, TRADING_ITEM_STICK)), TRADING_ITEM_BANANAS);
ukuku_prairie.connect(new Location().add(new TradeSequenceItem(135, TRADING_ITEM_HONEYCOMB)), TRADING_ITEM_STICK);
ukuku_prairie.connect(new Location().add(new KeyHole(181, KEY_CAVERN_OPENED)), SLIME_KEY);
this._addEntrance("prairie_left_phone", ukuku_prairie, this._createShopSanity(options, 3, 692), null);
this._addEntrance("prairie_right_phone", ukuku_prairie, this._createShopSanity(options, 4, 668), null);
this._addEntrance("prairie_left_cave1", ukuku_prairie, new Location().add(new Chest(717)), null);
this._addEntrance("prairie_left_fairy", ukuku_prairie, null, BOMB);
this._addEntranceRequirementExit("prairie_left_fairy", null);
prairie_left_cave2 = new Location("Boots 'n' Bomb Cave");
new Location().add(new Chest(756)).connect(prairie_left_cave2, PEGASUS_BOOTS);
new Location().add(new HeartPiece(741)).connect(prairie_left_cave2, AND(BOMB, PEGASUS_BOOTS));
this._addEntrance("prairie_left_cave2", ukuku_prairie, prairie_left_cave2, BOMB);
this._addEntranceRequirementExit("prairie_left_cave2", null);
mamu = new Location("Mamu").connect(new Location().add(new Song(763)), AND(OCARINA, FOUND("RUPEES", 1300)));
this._addEntrance("mamu", ukuku_prairie, mamu, AND(OR(AND(FEATHER, PEGASUS_BOOTS), ROOSTER), OR(HOOKSHOT, ROOSTER), POWER_BRACELET));
dungeon3_entrance = new Location("Outside D3").connect(ukuku_prairie, OR(FEATHER, ROOSTER, FLIPPERS));
this._addEntrance("d3", dungeon3_entrance, null, KEY_CAVERN_OPENED);
this._addEntranceRequirementExit("d3", null);
new Location().add(new Seashell(165)).connect(dungeon3_entrance, SHOVEL);
dungeon3_entrance.connect(ukuku_prairie, null, new KW({back: false}));
prairie_island_seashell = new Location().add(new Seashell(166)).connect(ukuku_prairie, AND(FLIPPERS, r.bush));
seashell_mansion_bush = new Location().add(new Seashell(139)).connect(ukuku_prairie, r.bush);
new Location().add(new Seashell(164)).connect(ukuku_prairie, PEGASUS_BOOTS);
this._addEntrance("castle_jump_cave", ukuku_prairie, new Location().add(new Chest(509)), ROOSTER);
if (truthy(!truthy(options.rooster))) {
this._addEntranceRequirement("castle_jump_cave", AND(FEATHER, PEGASUS_BOOTS));
}
new Location().add(new Seashell(185)).connect(ukuku_prairie, POWER_BRACELET);
left_bay_area = new Location("Western Bay");
left_bay_area.connect(ghost_hut_outside, OR(AND(FEATHER, PEGASUS_BOOTS), ROOSTER));
this._addEntrance("prairie_low_phone", left_bay_area, this._createShopSanity(options, 5, 669), null);
new Location().add(new Seashell(233)).connect(left_bay_area, r.bush);
tiny_island = new Location().add(new Seashell(248)).connect(left_bay_area, AND(OR(FLIPPERS, ROOSTER), r.bush));
prairie_plateau = new Location("Bay Plateau");
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
prairie_plateau.add(new OwlStatue(168));
}
new Location().add(new Seashell(168)).connect(prairie_plateau, SHOVEL);
prairie_cave = new Location("Bay Cliff Cave");
prairie_cave_secret_exit = new Location("Bay Cliff to Plateau").connect(prairie_cave, OR(FEATHER, ROOSTER), new KW({back: false}));
prairie_cave.connect(prairie_cave_secret_exit, AND(BOMB, OR(FEATHER, ROOSTER)), new KW({back: false}));
this._addEntrance("prairie_right_cave_top", ukuku_prairie, prairie_cave, null);
this._addEntrance("prairie_right_cave_bottom", left_bay_area, prairie_cave, null);
this._addEntrance("prairie_right_cave_high", prairie_plateau, prairie_cave_secret_exit, null);
bay_madbatter_connector_entrance = new Location("Bay Batter Tunnel Entrance");
bay_madbatter_connector_exit = new Location("Bay Batter Tunnel Exit").connect(bay_madbatter_connector_entrance, FLIPPERS);
bay_madbatter_connector_outside = new Location("Outside Bay Batter");
bay_madbatter = new Location("Bay Batter").connect(new Location().add(new MadBatter(480)), MAGIC_POWDER);
outside_bay_madbatter_entrance = new Location();
left_bay_area.connect(outside_bay_madbatter_entrance, AND(OR(FEATHER, ROOSTER), OR(SWORD, MAGIC_ROD, BOOMERANG)));
outside_bay_madbatter_entrance.connect(left_bay_area, AND(OR(FEATHER, ROOSTER), r.bush), new KW({back: false}));
this._addEntrance("prairie_madbatter_connector_entrance", outside_bay_madbatter_entrance, bay_madbatter_connector_entrance, null);
this._addEntrance("prairie_madbatter_connector_exit", bay_madbatter_connector_outside, bay_madbatter_connector_exit, null);
this._addEntrance("prairie_madbatter", bay_madbatter_connector_outside, bay_madbatter, null);
seashell_mansion = new Location("Seashell Mansion");
if (truthy((options.goal !== "seashells"))) {
new Location().add(new SeashellMansionBonus(0)).connect(seashell_mansion, COUNT(SEASHELL, 5));
new Location().add(new SeashellMansionBonus(1)).connect(seashell_mansion, COUNT(SEASHELL, 10));
new Location().add(new SeashellMansion(745)).connect(seashell_mansion, COUNT(SEASHELL, 20));
} else {
seashell_mansion.add(new DroppedKey(745));
}
this._addEntrance("seashell_mansion", ukuku_prairie, seashell_mansion, null);
bay_water = new Location("Bay Water");
bay_water.connect(ukuku_prairie, FLIPPERS);
bay_water.connect(left_bay_area, FLIPPERS);
fisher_under_bridge = new Location().add(new TradeSequenceItem(757, TRADING_ITEM_NECKLACE));
fisher_under_bridge.connect(bay_water, AND(TRADING_ITEM_FISHING_HOOK, FEATHER, FLIPPERS));
bay_water.connect(new Location().add(new TradeSequenceItem(201, TRADING_ITEM_SCALE)), AND(TRADING_ITEM_NECKLACE, FLIPPERS));
d5_entrance = new Location("Outside D5").connect(bay_water, FLIPPERS);
this._addEntrance("d5", d5_entrance, null, null);
richard_house = new Location("Richard's Villa");
richard_cave = new Location("Richard's Cave").connect(richard_house, COUNT(GOLD_LEAF, 5));
richard_cave.connect(richard_house, null, new KW({back: false}));
richard_cave_chest = new Location().add(new Chest(712)).connect(richard_cave, OR(FEATHER, HOOKSHOT, ROOSTER));
richard_maze = new Location("Pothole Maze");
this._addEntrance("richard_house", ukuku_prairie, richard_house, null);
this._addEntrance("richard_maze", richard_maze, richard_cave, null);
slime_key_area = new Location("Near Slime Key").connect(richard_maze, OR(SWORD, AND(MAGIC_POWDER, MAX_POWDER_UPGRADE), MAGIC_ROD, POWER_BRACELET, BOOMERANG));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
new Location().add(new OwlStatue(198)).connect(slime_key_area, null);
}
new Location().add(new SlimeKey()).connect(slime_key_area, SHOVEL);
next_to_castle = new Location("Next to Kanalet");
if (truthy(options.tradequest)) {
ukuku_prairie.connect(next_to_castle, TRADING_ITEM_BANANAS, new KW({back: false}));
} else {
next_to_castle.connect(ukuku_prairie, null);
}
next_to_castle.connect(ukuku_prairie, FLIPPERS);
this._addEntrance("castle_phone", next_to_castle, this._createShopSanity(options, 6, 716), null);
castle_secret_entrance_left = new Location("Kanalet Tunnel West");
castle_secret_entrance_right = new Location("Kanalet Tunnel East").connect(castle_secret_entrance_left, FEATHER);
castle_courtyard = new Location("Kanalet Courtyard");
castle_frontdoor = new Location("Kanalet Front Door").connect(castle_courtyard, r.bush);
castle_frontdoor.connect(ukuku_prairie, CASTLE_GATE_OPENED);
this._addEntrance("castle_secret_entrance", next_to_castle, castle_secret_entrance_right, r.pit_bush);
this._addEntranceRequirementExit("castle_secret_entrance", null);
this._addEntrance("castle_secret_exit", castle_courtyard, castle_secret_entrance_left, null);
new Location().add(new HeartPiece(120)).connect(bay_water, FLIPPERS);
castle_inside = new Location("Inside Kanalet");
new Location().add(new KeyHole(707, CASTLE_GATE_OPENED)).connect(castle_inside, null);
castle_top_outside = new Location("Outside Top of Kanalet");
castle_top_inside = new Location("Inside Top of Kanalet");
this._addEntrance("castle_main_entrance", castle_frontdoor, castle_inside, null);
this._addEntrance("castle_upper_left", castle_top_outside, castle_inside, null);
this._addEntrance("castle_upper_right", castle_top_outside, castle_top_inside, null);
new Location().add(new GoldLeaf(90)).connect(castle_courtyard, r.enemy_requirements["MAD_BOMBER"]);
crow_gold_leaf = new Location().add(new GoldLeaf(88)).connect(castle_courtyard, AND(POWER_BRACELET, r.enemy_requirements["CROW"]));
new Location().add(new GoldLeaf(722)).connect(castle_inside, AND(r.enemy_requirements["MOBLIN"], r.enemy_requirements["ZOL"]));
new Location().add(new GoldLeaf(709)).connect(castle_inside, AND(BOMB, r.enemy_requirements["MOBLIN_SWORD"]));
kanalet_chain_trooper = new Location().add(new GoldLeaf(710));
castle_top_inside.connect(kanalet_chain_trooper, AND(POWER_BRACELET, r.enemy_requirements["KNIGHT"]), new KW({back: false}));
animal_village = new Location("Animal Village");
animal_village.connect(new Location().add(new TradeSequenceItem(205, TRADING_ITEM_FISHING_HOOK)), TRADING_ITEM_BROOM);
cookhouse = new Location("Bear Chef's House");
cookhouse.connect(new Location().add(new TradeSequenceItem(727, TRADING_ITEM_PINEAPPLE)), TRADING_ITEM_HONEYCOMB);
goathouse = new Location("Goat's House");
goathouse.connect(new Location().add(new TradeSequenceItem(729, TRADING_ITEM_LETTER)), TRADING_ITEM_HIBISCUS);
mermaid_statue = new Location("Inside Mermaid Statue");
mermaid_statue.connect(animal_village, AND(TRADING_ITEM_SCALE, HOOKSHOT));
mermaid_statue.add(new TradeSequenceItem(663, TRADING_ITEM_MAGNIFYING_GLASS));
this._addEntrance("animal_phone", animal_village, this._createShopSanity(options, 7, 739), null);
this._addEntrance("animal_house1", animal_village, null, null);
this._addEntrance("animal_house2", animal_village, null, null);
this._addEntrance("animal_house3", animal_village, goathouse, null);
this._addEntrance("animal_house4", animal_village, null, null);
this._addEntrance("animal_house5", animal_village, cookhouse, null);
animal_village.connect(bay_water, FLIPPERS);
animal_village.connect(ukuku_prairie, OR(HOOKSHOT, ROOSTER));
animal_village_connector_left = new Location("Under the River West");
animal_village_connector_right = new Location("Under the River East").connect(animal_village_connector_left, PEGASUS_BOOTS);
this._addEntrance("prairie_to_animal_connector", ukuku_prairie, animal_village_connector_left, r.pit_bush);
this._addEntranceRequirementExit("prairie_to_animal_connector", null);
this._addEntrance("animal_to_prairie_connector", animal_village, animal_village_connector_right, null);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
animal_village.add(new OwlStatue(218));
}
new Location().add(new Seashell(218)).connect(animal_village, SHOVEL);
desert = new Location("Desert").connect(animal_village, r.bush);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
desert.add(new OwlStatue(207));
}
desert_lanmola = new Location().add(new AnglerKey()).connect(desert, r.enemy_requirements["DESERT_LANMOLA"]);
animal_village_bombcave = new Location("Bomb Arrow Cave");
this._addEntrance("animal_cave", desert, animal_village_bombcave, BOMB);
this._addEntranceRequirementExit("animal_cave", null);
animal_village_bombcave_heartpiece = new Location().add(new HeartPiece(742)).connect(animal_village_bombcave, OR(AND(BOMB, FEATHER, HOOKSHOT), ROOSTER));
desert_cave = new Location("Desert Cave");
this._addEntrance("desert_cave", desert, desert_cave, null);
desert.connect(desert_cave, null, new KW({back: false}));
new Location().add(new HeartPiece(488)).connect(desert_cave, BOMB);
new Location().add(new Seashell(255)).connect(desert, POWER_BRACELET);
armos_maze = new Location("Armos Maze").connect(animal_village, POWER_BRACELET);
armos_temple = new Location("Southern Shrine");
new Location().add(new FaceKey()).connect(armos_temple, r.miniboss_requirements[world_setup.miniboss_mapping["armos_temple"]]);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
armos_maze.add(new OwlStatue(143));
}
outside_armos_cave = new Location("Outside Armos Maze Cave").connect(armos_maze, OR(r.enemy_requirements["ARMOS_STATUE"], SWORD, BOOMERANG, HOOKSHOT, SHIELD));
outside_armos_temple = new Location("Outside Southern Shrine").connect(armos_maze, OR(r.enemy_requirements["ARMOS_STATUE"], SWORD, BOOMERANG, HOOKSHOT, SHIELD));
this._addEntrance("armos_maze_cave", outside_armos_cave, new Location().add(new Chest(764)), null);
this._addEntrance("armos_temple", outside_armos_temple, armos_temple, null);
armos_fairy_entrance = new Location("Outside D6 Fairy").connect(bay_water, FLIPPERS).connect(animal_village, POWER_BRACELET);
this._addEntrance("armos_fairy", armos_fairy_entrance, null, BOMB);
this._addEntranceRequirementExit("armos_fairy", null);
d6_connector_left = new Location("To D6 West");
d6_connector_right = new Location("To D6 East").connect(d6_connector_left, OR(AND(HOOKSHOT, OR(FLIPPERS, AND(FEATHER, PEGASUS_BOOTS))), ROOSTER));
d6_entrance = new Location("Outside D6");
d6_entrance.connect(bay_water, FLIPPERS, new KW({back: false}));
d6_entrance.connect(new Location().add(new KeyHole(140, FACE_SHRINE_OPENED)), FACE_KEY);
d6_armos_island = new Location("Armos Island").connect(bay_water, FLIPPERS);
this._addEntrance("d6_connector_entrance", d6_armos_island, d6_connector_right, null);
this._addEntrance("d6_connector_exit", d6_entrance, d6_connector_left, null);
this._addEntrance("d6", d6_entrance, null, FACE_SHRINE_OPENED);
this._addEntranceRequirementExit("d6", null);
windfish_egg = new Location("Outside the Egg").connect(swamp, POWER_BRACELET).connect(graveyard, POWER_BRACELET);
windfish_egg.connect(graveyard, null, new KW({back: false}));
obstacle_cave_entrance = new Location("Mountain Access Entrance");
obstacle_cave_inside = new Location("Mountain Access Inside").connect(obstacle_cave_entrance, SWORD);
obstacle_cave_inside.connect(obstacle_cave_entrance, FEATHER, new KW({back: false}));
obstacle_cave_inside_chest = new Location().add(new Chest(699)).connect(obstacle_cave_inside, OR(HOOKSHOT, ROOSTER));
obstacle_cave_exit = new Location("Mountain Access Exit").connect(obstacle_cave_inside, OR(PEGASUS_BOOTS, ROOSTER));
outside_obstacle_cave = new Location();
windfish_egg.connect(outside_obstacle_cave, POWER_BRACELET);
lower_right_taltal = new Location("Lower Tal Tal");
this._addEntrance("obstacle_cave_entrance", outside_obstacle_cave, obstacle_cave_entrance, null);
this._addEntrance("obstacle_cave_outside_chest", new Location().add(new Chest(24)), obstacle_cave_inside, null);
this._addEntrance("obstacle_cave_exit", lower_right_taltal, obstacle_cave_exit, null);
papahl_cave = new Location().add(new Chest(650));
papahl = new Location("Papahl's Ledge").connect(lower_right_taltal, null, new KW({back: false}));
hibiscus_item = new Location().add(new TradeSequenceItem(25, TRADING_ITEM_HIBISCUS));
papahl.connect(hibiscus_item, TRADING_ITEM_PINEAPPLE, new KW({back: false}));
this._addEntrance("papahl_entrance", lower_right_taltal, papahl_cave, null);
this._addEntrance("papahl_exit", papahl, papahl_cave, null);
below_right_taltal = new Location("Near D4 Keyhole").connect(windfish_egg, POWER_BRACELET);
angler_tunnel_keyhole = new Location("D4 Keyhole").connect(new Location().add(new KeyHole(43, ANGLER_TUNNEL_OPENED)), ANGLER_KEY);
d4_entrance_locked = new Location("Outside D4 Closed").connect(below_right_taltal, FLIPPERS);
d4_entrance_unlocked = new Location("Outside D4 Open").connect(d4_entrance_locked, ANGLER_TUNNEL_OPENED);
below_right_taltal.connect(angler_tunnel_keyhole, null, new KW({back: false}));
below_right_taltal.connect(bay_water, FLIPPERS);
below_right_taltal.connect(next_to_castle, ROOSTER);
lower_right_taltal.connect(d4_entrance_locked, FLIPPERS, new KW({back: false}));
lower_right_taltal.connect(d4_entrance_unlocked, ANGLER_TUNNEL_OPENED, new KW({back: false}));
heartpiece_swim_cave = new Location("Damp Cave").connect(new Location().add(new HeartPiece(498)), FLIPPERS);
outside_swim_cave = new Location();
below_right_taltal.connect(outside_swim_cave, FLIPPERS);
this._addEntrance("heartpiece_swim_cave", outside_swim_cave, heartpiece_swim_cave, null);
this._addEntrance("d4", d4_entrance_locked, null, ANGLER_TUNNEL_OPENED);
this._addEntranceRequirementExit("d4", FLIPPERS);
d4_entrance_unlocked.connect(below_right_taltal, null, new KW({back: false}));
outside_mambo = new Location("Outside Manbo").connect(d4_entrance_locked, FLIPPERS);
inside_mambo = new Location("Manbo's Cave");
mambo = new Location().add(new Song(765)).connect(inside_mambo, AND(OCARINA, FLIPPERS));
this._addEntrance("mambo", outside_mambo, inside_mambo, null);
raft_house = new Location("Raft House");
new Location("Raft Purchase").add(new KeyLocation("RAFT")).connect(raft_house, FOUND("RUPEES", 500));
raft_return_upper = new Location("Raft Return North");
raft_return_lower = new Location("Raft Return South").connect(raft_return_upper, null, new KW({back: false}));
outside_raft_house = new Location("Outside Raft House").connect(below_right_taltal, HOOKSHOT).connect(below_right_taltal, FLIPPERS, new KW({back: false}));
raft_game = new Location();
raft_game.connect(outside_raft_house, "RAFT");
raft_game.add(new Chest(92), new Chest(93));
raft_exit = new Location("Raft Exit");
if (truthy((options.logic !== "casual"))) {
raft_game.connect(raft_exit, null, new KW({back: false}));
raft_game.connect(armos_fairy_entrance, null, new KW({back: false}));
}
this._addEntrance("raft_return_exit", outside_raft_house, raft_return_upper, null);
this._addEntrance("raft_return_enter", raft_exit, raft_return_lower, null);
raft_exit.connect(armos_fairy_entrance, FLIPPERS);
this._addEntrance("raft_house", outside_raft_house, raft_house, null);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
raft_game.add(new OwlStatue(93));
}
middle_right_taltal = new Location("Between Waterfall and Mountain Stairs").connect(lower_right_taltal, OR(FLIPPERS, ROOSTER, ANGLER_TUNNEL_OPENED));
outside_rooster_house = new Location("Outside Rooster House").connect(middle_right_taltal, OR(FLIPPERS, ROOSTER));
this._addEntrance("rooster_house", outside_rooster_house, null, null);
bird_cave = new Location("Bird Cave");
bird_key = new Location().add(new BirdKey());
bird_cave.connect(bird_key, ROOSTER);
if (truthy(!truthy(options.rooster))) {
bird_cave.connect(bird_key, AND(FEATHER, COUNT(POWER_BRACELET, 2)));
}
if (truthy((options.logic !== "casual"))) {
bird_cave.connect(lower_right_taltal, null, new KW({back: false}));
}
this._addEntrance("bird_cave", outside_rooster_house, bird_cave, null);
bridge_seashell = new Location().add(new Seashell(12)).connect(outside_rooster_house, AND(OR(FEATHER, ROOSTER), POWER_BRACELET));
multichest_cave = new Location("5 Chest Game Tunnel");
multichest_cave_secret = new Location("To 5 Chest Game").connect(multichest_cave, null, new KW({back: false}));
multichest_cave.connect(multichest_cave_secret, BOMB, new KW({back: false}));
water_cave_hole = new Location("Near Hole to Damp Cave");
if (truthy((options.logic !== "casual"))) {
water_cave_hole.connect(heartpiece_swim_cave, FLIPPERS, new KW({back: false}));
}
multichest_outside = new Location().add(new Chest(29));
outside_multichest_left = new Location();
lower_right_taltal.connect(outside_multichest_left, OR(FLIPPERS, ROOSTER));
this._addEntrance("multichest_left", outside_multichest_left, multichest_cave, null);
this._addEntrance("multichest_right", water_cave_hole, multichest_cave, null);
this._addEntrance("multichest_top", multichest_outside, multichest_cave_secret, null);
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "overworld")))) {
water_cave_hole.add(new OwlStatue(30));
}
right_taltal_connector1 = new Location("Outer Rainbow Cave");
right_taltal_connector_outside1 = new Location("Rainbow Ledge");
right_taltal_connector2 = new Location("Inner Rainbow Cave Entrance");
right_taltal_connector3 = new Location("Inner Rainbow Cave Exit");
right_taltal_connector2.connect(right_taltal_connector3, AND(OR(FEATHER, ROOSTER), HOOKSHOT), new KW({back: false}));
right_taltal_connector_outside2 = new Location("After Rainbow Caves");
right_taltal_connector4 = new Location("Path to D7");
d7_platau = new Location("D7 Plateau");
d7_tower = new Location("D7 Tower");
d7_platau.connect(new Location().add(new KeyHole(14, EAGLE_TOWER_OPENED)), AND(POWER_BRACELET, BIRD_KEY));
d7_platau.connect(d7_tower, EAGLE_TOWER_OPENED, new KW({back: false}));
d7_tower.connect(d7_platau, null, new KW({back: false}));
this._addEntrance("right_taltal_connector1", water_cave_hole, right_taltal_connector1, null);
this._addEntrance("right_taltal_connector2", right_taltal_connector_outside1, right_taltal_connector1, null);
this._addEntrance("right_taltal_connector3", right_taltal_connector_outside1, right_taltal_connector2, null);
this._addEntrance("right_taltal_connector4", right_taltal_connector_outside2, right_taltal_connector3, null);
this._addEntrance("right_taltal_connector5", right_taltal_connector_outside2, right_taltal_connector4, null);
this._addEntrance("right_taltal_connector6", d7_platau, right_taltal_connector4, null);
this._addEntrance("right_fairy", right_taltal_connector_outside2, null, BOMB);
this._addEntranceRequirementExit("right_fairy", null);
this._addEntrance("d7", d7_tower, null, null);
if (truthy((options.logic !== "casual"))) {
d7_platau.connect(heartpiece_swim_cave, FLIPPERS, new KW({back: false}));
d7_platau.connect(right_taltal_connector_outside1, null, new KW({back: false}));
}
mountain_bridge_staircase = new Location("Bridge Towards D8").connect(outside_rooster_house, OR(HOOKSHOT, ROOSTER));
if (truthy((options.logic !== "casual"))) {
mountain_bridge_staircase.connect(windfish_egg, null, new KW({back: false}));
}
left_right_connector_cave_entrance = new Location("Path to West Tal Tal Entrance");
left_right_connector_cave_exit = new Location("Path to West Tal Tal Exit");
left_right_connector_cave_entrance.connect(left_right_connector_cave_exit, OR(HOOKSHOT, ROOSTER), new KW({back: false}));
taltal_boulder_zone = new Location("Falling Rocks");
this._addEntrance("left_to_right_taltalentrance", mountain_bridge_staircase, left_right_connector_cave_entrance, r.pit_bush);
this._addEntranceRequirementExit("left_to_right_taltalentrance", null);
this._addEntrance("left_taltal_entrance", taltal_boulder_zone, left_right_connector_cave_exit, null);
mountain_heartpiece = new Location().add(new HeartPiece(698));
left_right_connector_cave_entrance.connect(mountain_heartpiece, BOMB, new KW({back: false}));
taltal_boulder_zone.add(new Chest(4));
taltal_madbatter = new Location("Mountain Mad Batter").connect(new Location().add(new MadBatter(482)), MAGIC_POWDER);
this._addEntrance("madbatter_taltal", taltal_boulder_zone, taltal_madbatter, POWER_BRACELET);
this._addEntranceRequirementExit("madbatter_taltal", null);
outside_fire_cave = new Location("Outside Fire Cave");
if (truthy((options.logic !== "casual"))) {
outside_fire_cave.connect(writes_hut_outside, null, new KW({back: false}));
}
taltal_boulder_zone.connect(outside_fire_cave, null, new KW({back: false}));
fire_cave_bottom = new Location("Fire Cave South");
fire_cave_top = new Location("Fire Cave North").connect(fire_cave_bottom, COUNT(SHIELD, 2));
this._addEntrance("fire_cave_entrance", outside_fire_cave, fire_cave_bottom, BOMB);
this._addEntranceRequirementExit("fire_cave_entrance", null);
d8_entrance = new Location("Outside D8");
if (truthy((options.logic !== "casual"))) {
d8_entrance.connect(writes_hut_outside, null, new KW({back: false}));
d8_entrance.connect(outside_fire_cave, null, new KW({back: false}));
}
this._addEntrance("fire_cave_exit", d8_entrance, fire_cave_top, null);
this._addEntrance("phone_d8", d8_entrance, this._createShopSanity(options, 8, 665), null);
this._addEntrance("d8", d8_entrance, null, r.enemy_requirements["TURTLE_ROCK_HEAD"]);
this._addEntranceRequirementExit("d8", null);
nightmare = new Location("Nightmare");
windfish = new Location("Windfish").connect(nightmare, AND(r.enemy_requirements["FINAL_NIGHTMARE"]));
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
hookshot_cave.connect(hookshot_cave_chest, r.boots_jump);
graveyard_cave_left.connect(graveyard_cave_right, r.hookshot_over_pit, new KW({back: false}));
swamp_chest.connect(swamp, r.wall_clip);
swamp.connect(outside_d2, AND(r.wall_clip, POWER_BRACELET), new KW({back: false}));
outside_d2.connect(swamp, r.wall_clip, new KW({back: false}));
swamp.connect(writes_hut_outside, r.hookshot_over_pit, new KW({back: false}));
graveyard_heartpiece.connect(graveyard_cave_right, FEATHER);
graveyard_heartpiece.connect(graveyard_cave_right, AND(r.wall_clip, OR(HOOKSHOT, BOOMERANG)));
this._addEntranceRequirement("mamu", AND(r.wall_clip, FEATHER, POWER_BRACELET));
left_bay_area.connect(outside_bay_madbatter_entrance, AND(OR(FEATHER, ROOSTER), OR(MAGIC_POWDER, BOMB)));
crow_gold_leaf.connect(castle_courtyard, POWER_BRACELET);
castle_inside.connect(kanalet_chain_trooper, BOOMERANG, new KW({back: false}));
animal_village_bombcave_heartpiece.connect(animal_village_bombcave, r.boots_jump);
animal_village_bombcave_heartpiece.connect(animal_village_bombcave, AND(BOMB, FEATHER, BOOMERANG));
armos_maze.connect(outside_armos_cave, null);
armos_maze.connect(outside_armos_temple, null);
d6_connector_left.connect(d6_connector_right, AND(OR(FLIPPERS, PEGASUS_BOOTS), FEATHER));
obstacle_cave_exit.connect(obstacle_cave_inside, AND(FEATHER, r.hookshot_over_pit), new KW({back: false}));
d4_entrance_unlocked.connect(angler_tunnel_keyhole, null, new KW({back: false}));
if (truthy(!truthy(options.rooster))) {
bird_key.connect(bird_cave, COUNT(POWER_BRACELET, 2));
}
right_taltal_connector2.connect(right_taltal_connector3, ROOSTER, new KW({back: false}));
fire_cave_bottom.connect(fire_cave_top, AND(r.damage_boost_special, PEGASUS_BOOTS), new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
papahl_house.connect(mamasha_trade, r.bomb_trigger);
mabe_village.connect(outside_dream_hut, r.hookshot_clip, new KW({back: false}));
dream_hut_right.connect(dream_hut_left, r.super_jump_feather);
forest.connect(swamp, r.bomb_trigger);
forest.connect(forest_heartpiece, r.bomb_trigger, new KW({back: false}));
forest.connect(outside_hookshot_cave, r.hookshot_clip, new KW({back: false}));
swamp.connect(forest_toadstool, r.pit_buffer_itemless, new KW({back: false}));
writes_hut_outside.connect(swamp, r.pit_buffer_itemless, new KW({back: false}));
graveyard.connect(forest_heartpiece, r.pit_buffer_itemless, new KW({back: false}));
graveyard.connect(forest, null, new KW({back: false}));
log_cave_heartpiece.connect(forest_cave, r.super_jump_feather);
log_cave_heartpiece.connect(forest_cave, r.bomb_trigger);
log_cave_heartpiece.connect(forest_cave, AND(r.sideways_block_push, r.hookshot_clip));
graveyard_cave_left.connect(graveyard_heartpiece, r.bomb_trigger, new KW({back: false}));
graveyard_heartpiece.connect(graveyard_cave_right, r.sideways_block_push);
prairie_island_seashell.connect(ukuku_prairie, AND(r.jesus_jump, r.bush));
this._addEntranceRequirement("castle_jump_cave", r.pit_buffer);
left_bay_area.connect(ghost_hut_outside, r.pit_buffer);
tiny_island.connect(left_bay_area, AND(r.jesus_jump, r.bush));
bay_madbatter_connector_exit.connect(bay_madbatter_connector_entrance, r.jesus_jump, new KW({back: false}));
left_bay_area.connect(outside_bay_madbatter_entrance, AND(r.pit_buffer, POWER_BRACELET));
ukuku_prairie.connect(richard_maze, AND(r.pit_buffer_itemless, OR(AND(MAGIC_POWDER, MAX_POWDER_UPGRADE), BOMB, BOOMERANG, MAGIC_ROD, SWORD)), new KW({back: false}));
richard_maze.connect(ukuku_prairie, AND(r.pit_buffer_itemless, OR(MAGIC_POWDER, BOMB, BOOMERANG, MAGIC_ROD, SWORD)), new KW({back: false}));
fisher_under_bridge.connect(bay_water, AND(r.bomb_trigger, AND(FEATHER, FLIPPERS)));
animal_village.connect(ukuku_prairie, r.jesus_jump);
below_right_taltal.connect(next_to_castle, r.jesus_jump);
animal_village_bombcave_heartpiece.connect(animal_village_bombcave, AND(r.bomb_trigger, OR(HOOKSHOT, FEATHER, r.boots_bonk_pit)));
animal_village_bombcave_heartpiece.connect(animal_village_bombcave, r.pit_buffer);
d6_entrance.connect(ukuku_prairie, r.jesus_jump, new KW({back: false}));
d6_entrance.connect(armos_fairy_entrance, r.jesus_jump, new KW({back: false}));
d6_connector_left.connect(d6_connector_right, r.jesus_jump);
armos_fairy_entrance.connect(d6_armos_island, r.jesus_jump, new KW({back: false}));
armos_fairy_entrance.connect(raft_exit, r.jesus_jump);
windfish_egg.connect(outside_obstacle_cave, r.hookshot_clip, new KW({back: false}));
obstacle_cave_inside_chest.connect(obstacle_cave_inside, r.pit_buffer);
obstacle_cave_exit.connect(obstacle_cave_inside, r.pit_buffer);
lower_right_taltal.connect(hibiscus_item, AND(TRADING_ITEM_PINEAPPLE, r.bomb_trigger), new KW({back: false}));
lower_right_taltal.connect(d4_entrance_locked, r.jesus_jump, new KW({back: false}));
this._addEntranceRequirementExit("d4", null);
d4_entrance_locked.connect(angler_tunnel_keyhole, r.jesus_jump, new KW({back: false}));
below_right_taltal.connect(d4_entrance_locked, OR(r.super_jump_boots, HOOKSHOT), new KW({back: false}));
below_right_taltal.connect(outside_swim_cave, r.jesus_jump);
outside_mambo.connect(d4_entrance_locked, r.jesus_jump);
outside_raft_house.connect(below_right_taltal, r.jesus_jump, new KW({back: false}));
lower_right_taltal.connect(outside_multichest_left, r.jesus_jump);
outside_rooster_house.connect(lower_right_taltal, r.jesus_jump);
d7_platau.connect(water_cave_hole, null, new KW({back: false}));
water_cave_hole.connect(heartpiece_swim_cave, r.jesus_jump, new KW({back: false}));
mountain_bridge_staircase.connect(outside_rooster_house, AND(r.boots_jump, r.pit_buffer));
bird_key.connect(bird_cave, r.hookshot_jump);
right_taltal_connector2.connect(right_taltal_connector3, OR(r.pit_buffer, ROOSTER), new KW({back: false}));
left_right_connector_cave_exit.connect(left_right_connector_cave_entrance, AND(HOOKSHOT, r.super_jump_feather), new KW({back: false}));
obstacle_cave_inside.connect(mountain_heartpiece, r.bomb_trigger, new KW({back: false}));
this._addEntranceRequirement("d8", OR(r.bomb_trigger, AND(OCARINA, SONG3)));
}
if (truthy((options.logic === "hell"))) {
outside_dream_hut.connect(mabe_village, r.zoomerang_shovel, new KW({back: false}));
dream_hut_right.connect(dream_hut, null);
outside_hookshot_cave.connect(forest, r.zoomerang_shovel, new KW({back: false}));
swamp.connect(forest_toadstool, r.damage_boost);
swamp.connect(forest, AND(r.bush, OR(r.boots_bonk_pit, r.hookshot_spam_pit)));
forest.connect(forest_heartpiece, r.boots_bonk_pit, new KW({back: false}));
forest_cave_crystal_chest.connect(forest_cave, AND(OR(r.boots_roosterhop, r.super_jump_feather), r.hookshot_clip_block, r.sideways_block_push));
log_cave_heartpiece.connect(forest_cave, BOOMERANG);
log_cave_heartpiece.connect(forest_cave, OR(r.super_jump_rooster, r.boots_roosterhop));
writes_hut_outside.connect(swamp, r.damage_boost);
writes_cave_left_chest.connect(writes_cave, r.damage_boost);
graveyard.connect(crazy_tracy_hut, r.hookshot_spam_pit, new KW({back: false}));
crazy_tracy_hut.connect(graveyard, r.zoomerang_shovel, new KW({back: false}));
graveyard.connect(forest, OR(r.boots_bonk_pit, r.hookshot_spam_pit));
graveyard_cave_left.connect(graveyard_cave_right, r.hookshot_spam_pit);
graveyard_cave_right.connect(graveyard_cave_left, OR(r.damage_boost, r.boots_bonk_pit), new KW({back: false}));
outside_graveyard_left.connect(ghost_grave, AND(BOOMERANG, OR(FEATHER, PEGASUS_BOOTS), r.hookshot_clip_block), new KW({back: false}));
ghost_grave.connect(outside_graveyard_left, r.zoomerang_shovel);
this._addEntranceRequirementEnter("mamu", AND(r.pit_buffer_itemless, r.pit_buffer_boots, POWER_BRACELET));
this._addEntranceRequirement("castle_jump_cave", r.pit_buffer_boots);
prairie_cave_secret_exit.connect(prairie_cave, AND(BOMB, OR(r.boots_bonk_pit, r.hookshot_spam_pit)));
richard_cave_chest.connect(richard_cave, r.damage_boost);
castle_secret_entrance_right.connect(castle_secret_entrance_left, OR(r.boots_bonk_2d_spikepit, r.bracelet_bounce_2d_spikepit, r.toadstool_bounce_2d_spikepit));
left_bay_area.connect(ghost_hut_outside, r.pit_buffer_boots);
left_bay_area.connect(ukuku_prairie, r.hookshot_clip_block, new KW({back: false}));
tiny_island.connect(left_bay_area, AND(r.jesus_buffer, r.boots_bonk_pit, r.bush));
left_bay_area.connect(outside_bay_madbatter_entrance, AND(r.pit_buffer_boots, OR(MAGIC_POWDER, SWORD, MAGIC_ROD, BOOMERANG)));
left_bay_area.connect(outside_bay_madbatter_entrance, AND(r.pit_buffer, r.hookshot_spam_pit, r.bush));
outside_bay_madbatter_entrance.connect(left_bay_area, AND(r.pit_buffer_boots, r.bush), new KW({back: false}));
left_bay_area.connect(bay_water, OR(r.jesus_jump, r.jesus_rooster));
animal_village.connect(bay_water, OR(r.jesus_jump, r.jesus_rooster));
ukuku_prairie.connect(bay_water, OR(r.jesus_jump, r.jesus_rooster), new KW({back: false}));
bay_water.connect(d5_entrance, OR(r.jesus_jump, r.jesus_rooster));
prairie_island_seashell.connect(ukuku_prairie, OR(AND(r.jesus_rooster, r.bush), AND(r.jesus_buffer_hookshot, BOOMERANG)));
bay_madbatter_connector_exit.connect(bay_madbatter_connector_entrance, r.jesus_rooster, new KW({back: false}));
fisher_under_bridge.connect(bay_water, AND(TRADING_ITEM_FISHING_HOOK, FLIPPERS));
below_right_taltal.connect(next_to_castle, r.jesus_buffer, new KW({back: false}));
crow_gold_leaf.connect(castle_courtyard, BOMB);
mermaid_statue.connect(animal_village, AND(TRADING_ITEM_SCALE, r.super_jump_feather));
animal_village_connector_right.connect(animal_village_connector_left, r.shaq_jump);
animal_village_connector_left.connect(animal_village_connector_right, r.hookshot_clip_block, new KW({back: false}));
animal_village_bombcave_heartpiece.connect(animal_village_bombcave, r.pit_buffer_boots);
d6_armos_island.connect(ukuku_prairie, OR(r.jesus_jump, r.jesus_rooster));
armos_fairy_entrance.connect(d6_armos_island, r.jesus_buffer, new KW({back: false}));
d6_connector_right.connect(d6_connector_left, r.pit_buffer_boots);
d6_entrance.connect(ukuku_prairie, r.jesus_rooster, new KW({back: false}));
d6_entrance.connect(armos_fairy_entrance, r.jesus_rooster, new KW({back: false}));
armos_fairy_entrance.connect(d6_armos_island, r.jesus_rooster, new KW({back: false}));
armos_fairy_entrance.connect(raft_exit, r.jesus_rooster);
obstacle_cave_entrance.connect(obstacle_cave_inside, OR(r.hookshot_clip_block, r.shaq_jump));
obstacle_cave_entrance.connect(obstacle_cave_inside, r.boots_roosterhop);
d4_entrance_locked.connect(below_right_taltal, OR(r.jesus_jump, r.jesus_rooster));
d4_entrance_locked.connect(angler_tunnel_keyhole, OR(ROOSTER, r.jesus_buffer), new KW({back: false}));
below_right_taltal.connect(d4_entrance_locked, AND(r.shaq_jump, r.super_jump_feather), new KW({back: false}));
lower_right_taltal.connect(angler_tunnel_keyhole, OR(ROOSTER, AND(r.jesus_buffer, r.midair_turn)), new KW({back: false}));
middle_right_taltal.connect(angler_tunnel_keyhole, OR(ROOSTER, AND(r.jesus_buffer, r.midair_turn)), new KW({back: false}));
lower_right_taltal.connect(below_right_taltal, OR(r.jesus_jump, r.jesus_rooster), new KW({back: false}));
below_right_taltal.connect(outside_swim_cave, r.jesus_rooster);
outside_mambo.connect(d4_entrance_locked, OR(r.jesus_rooster, r.jesus_jump));
if (truthy((options.hardmode !== "oracle"))) {
mambo.connect(inside_mambo, AND(OCARINA, r.bomb_trigger));
}
outside_raft_house.connect(below_right_taltal, r.jesus_rooster, new KW({back: false}));
lower_right_taltal.connect(outside_multichest_left, r.jesus_rooster);
outside_rooster_house.connect(below_right_taltal, r.jesus_rooster, new KW({back: false}));
outside_rooster_house.connect(middle_right_taltal, r.jesus_buffer, new KW({back: false}));
if (truthy(pyin(options.entranceshuffle, ["default", "simple"]))) {
below_right_taltal.connect(raft_game, AND(OR(r.jesus_jump, r.jesus_rooster), r.attack_hookshot_powder), new KW({back: false}));
}
outside_raft_house.connect(below_right_taltal, AND(r.super_jump, PEGASUS_BOOTS));
bridge_seashell.connect(outside_rooster_house, AND(OR(r.hookshot_spam_pit, r.boots_bonk_pit), POWER_BRACELET));
bird_key.connect(bird_cave, AND(r.boots_jump, r.pit_buffer));
right_taltal_connector2.connect(right_taltal_connector3, r.pit_buffer_itemless, new KW({back: false}));
right_taltal_connector3.connect(right_taltal_connector2, AND(r.zoomerang, HOOKSHOT), new KW({back: false}));
water_cave_hole.connect(heartpiece_swim_cave, r.jesus_buffer_itemless, new KW({back: false}));
mountain_bridge_staircase.connect(outside_rooster_house, r.pit_buffer_boots);
left_right_connector_cave_entrance.connect(left_right_connector_cave_exit, AND(r.boots_jump, r.pit_buffer), new KW({back: false}));
left_right_connector_cave_exit.connect(left_right_connector_cave_entrance, AND(ROOSTER, OR(r.boots_roosterhop, r.super_jump_rooster)), new KW({back: false}));
windfish.connect(nightmare, AND(r.enemy_requirements["SHADOW_BLOB"], r.enemy_requirements["SHADOW_AGAHNIM"], r.enemy_requirements["SHADOW_MOLDORM"], r.enemy_requirements["SHADOW_GANON"], r.enemy_requirements["SHADOW_LANMOLA"], AND(OCARINA, OR(SONG1, SONG3))));
}
this.start = start_house;
this.egg = windfish_egg;
this.nightmare = nightmare;
this.windfish = windfish;
}
_addEntrance(name, outside, inside, requirement) {
this.entrances[name] = new EntranceExterior(outside, requirement);
this.entrances[`${name}:inside`] = new EntranceExterior(inside, null);
}
_addEntranceRequirement(name, requirement) {
this.entrances[name].addRequirement(requirement);
}
_addEntranceRequirementEnter(name, requirement) {
this.entrances[name].addEnterRequirement(requirement);
}
_addEntranceRequirementExit(name, requirement) {
this.entrances[name].addExitRequirement(requirement);
}
updateIndoorLocation(name, location) {
name = `${name}:inside`;
this.entrances[name].location = location;
}
_createShopSanity(options, index, room) {
let shop;
if (truthy((options.shopsanity === ""))) {
return null;
}
shop = new Location(`Shop_${room}`);
new Location().add(new ShopItem(0, new KW({room: room}))).connect(shop, FOUND("RUPEES", padd(100, (100 * index))));
new Location().add(new ShopItem(1, new KW({room: room}))).connect(shop, FOUND("RUPEES", padd(150, (100 * index))));
return shop;
}
}
class DungeonDiveOverworld {
constructor(options, r) {
let start_house, egg, nightmare, windfish;
this.entrances = {};
start_house = new Location().add(new StartItem());
new Location().add(new ShopItem(0)).connect(start_house, FOUND("RUPEES", 250));
new Location().add(new ShopItem(1)).connect(start_house, FOUND("RUPEES", padd(1000, 250)));
new Location().add(new Song(177)).connect(start_house, OCARINA);
start_house.add(new DroppedKey(178));
egg = new Location().connect(start_house, AND(r.bush, BOMB));
new Location().add(new MadBatter(481)).connect(start_house, MAGIC_POWDER);
if (truthy((options.boomerang === "trade"))) {
new Location().add(new BoomerangGuy()).connect(start_house, AND(BOMB, OR(BOOMERANG, HOOKSHOT, MAGIC_ROD, PEGASUS_BOOTS, FEATHER, SHOVEL)));
} else if (truthy((options.boomerang === "gift"))) {
new Location().add(new BoomerangGuy()).connect(start_house, BOMB);
}
nightmare = new Location();
windfish = new Location().connect(nightmare, AND(r.enemy_requirements["FINAL_NIGHTMARE"]));
this.start = start_house;
this.entrances = {"d1": new EntranceExterior(start_house, null), "d2": new EntranceExterior(start_house, null), "d3": new EntranceExterior(start_house, null), "d4": new EntranceExterior(start_house, null), "d5": new EntranceExterior(start_house, FLIPPERS), "d6": new EntranceExterior(start_house, null), "d7": new EntranceExterior(start_house, null), "d8": new EntranceExterior(start_house, null), "d0": new EntranceExterior(start_house, null), "d1:inside": new EntranceExterior(null, null), "d2:inside": new EntranceExterior(null, null), "d3:inside": new EntranceExterior(null, null), "d4:inside": new EntranceExterior(null, null), "d5:inside": new EntranceExterior(null, null), "d6:inside": new EntranceExterior(null, null), "d7:inside": new EntranceExterior(null, null), "d8:inside": new EntranceExterior(null, null), "d0:inside": new EntranceExterior(null, null)};
this.egg = egg;
this.nightmare = nightmare;
this.windfish = windfish;
}
updateIndoorLocation(name, location) {
this.entrances[`${name}:inside`].location = location;
}
}
class EntranceExterior {
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let outside = __a.length > 0 ? __a[0] : ('outside' in __kw ? __kw['outside'] : undefined);
let requirement = __a.length > 1 ? __a[1] : ('requirement' in __kw ? __kw['requirement'] : undefined);
let one_way_enter_requirement = __a.length > 2 ? __a[2] : ('one_way_enter_requirement' in __kw ? __kw['one_way_enter_requirement'] : "UNSET");
let one_way_exit_requirement = __a.length > 3 ? __a[3] : ('one_way_exit_requirement' in __kw ? __kw['one_way_exit_requirement'] : "UNSET");
this.location = outside;
this.requirement = requirement;
this.one_way_enter_requirement = one_way_enter_requirement;
this.one_way_exit_requirement = one_way_exit_requirement;
}
addRequirement(new_requirement) {
this.requirement = OR(this.requirement, new_requirement);
}
addExitRequirement(new_requirement) {
if (truthy((this.one_way_exit_requirement === "UNSET"))) {
this.one_way_exit_requirement = new_requirement;
} else {
this.one_way_exit_requirement = OR(this.one_way_exit_requirement, new_requirement);
}
}
addEnterRequirement(new_requirement) {
if (truthy((this.one_way_enter_requirement === "UNSET"))) {
this.one_way_enter_requirement = new_requirement;
} else {
this.one_way_enter_requirement = OR(this.one_way_enter_requirement, new_requirement);
}
}
enterIsSet() {
return (this.one_way_enter_requirement !== "UNSET");
}
exitIsSet() {
return (this.one_way_exit_requirement !== "UNSET");
}
}
// ===== logic/dungeon1.py
class Dungeon1 {
constructor(options, world_setup, r) {
let entrance, entrance_drop1, entrance_chest1, entrance_chest2, entrance_chest3, cracked_pit_room, main_room, main_room_chest4, main_room_chest5, pre_keyblock, fenced_walkway, fenced_walkway_chest6, bombable_room, bombable_room_chest7, north_room, north_room_owl1, northwest_room, northwest_room_owl2, before_a_passage, after_a_passage, after_a_passage_chest8, east_room, east_room_chest7, east_room_owl3, miniboss_room, fourblade_room, boss_room, boss_basement, boss_room_drop2, instrument;
entrance = new Location("D1 Entrance", new KW({dungeon: 1}));
entrance_drop1 = new Location(new KW({dungeon: 1})).add(new DroppedKey(278));
entrance_chest1 = new Location(new KW({dungeon: 1})).add(new DungeonChest(277));
entrance_chest2 = new Location(new KW({dungeon: 1})).add(new DungeonChest(275));
entrance_chest3 = new Location(new KW({dungeon: 1})).add(new DungeonChest(276));
cracked_pit_room = new Location("D1 Cracked Pit Room", new KW({dungeon: 1}));
main_room = new Location("D1 Main Area", new KW({dungeon: 1}));
main_room_chest4 = new Location(new KW({dungeon: 1})).add(new DungeonChest(270));
main_room_chest5 = new Location(new KW({dungeon: 1})).add(new DungeonChest(269));
pre_keyblock = new Location("D1 Before Key Block", new KW({dungeon: 1}));
fenced_walkway = new Location("D1 Fenced Area", new KW({dungeon: 1}));
fenced_walkway_chest6 = new Location(new KW({dungeon: 1})).add(new DungeonChest(264));
bombable_room = new Location("Bombable Wall Room", new KW({dungeon: 1}));
bombable_room_chest7 = new Location(new KW({dungeon: 1})).add(new DungeonChest(268));
north_room = new Location("D1 North Room", new KW({dungeon: 1}));
north_room_owl1 = new Location(new KW({dungeon: 1})).add(new OwlStatue(260));
northwest_room = new Location("D1 Spiked Beetle Room", new KW({dungeon: 1}));
northwest_room_owl2 = new Location(new KW({dungeon: 1})).add(new OwlStatue(259));
before_a_passage = new Location("D1 Passage Spawn", new KW({dungeon: 1}));
after_a_passage = new Location("D1 Feather Room", new KW({dungeon: 1}));
after_a_passage_chest8 = new Location(new KW({dungeon: 1})).add(new DungeonChest(285));
east_room = new Location("D1 East Area", new KW({dungeon: 1}));
east_room_chest7 = new Location(new KW({dungeon: 1})).add(new DungeonChest(266));
east_room_owl3 = new Location(new KW({dungeon: 1})).add(new OwlStatue(266));
miniboss_room = new Location("D1 Miniboss", new KW({dungeon: 1}));
fourblade_room = new Location("D1 After Miniboss", new KW({dungeon: 1}));
boss_room = new Location("D1 Boss Room", new KW({dungeon: 1}));
boss_basement = new Location("D1 Boss Basement", new KW({dungeon: 1}));
boss_room_drop2 = new Location(new KW({dungeon: 1})).add(new HeartContainer(262));
instrument = new Location("D1 Instrument Room", new KW({dungeon: 1})).add(new Instrument(258));
entrance.connect(entrance_drop1, OR(r.enemy_requirements["HARDHAT_BEETLE"], r.push_hardhat), new KW({back: false}));
entrance.connect([entrance_chest1, entrance_chest2], new KW({back: false}));
entrance.connect(entrance_chest3, AND(r.enemy_requirements["STALFOS_EVASIVE"], r.enemy_requirements["KEESE"]), new KW({back: false}));
entrance.connect(main_room, new KW({back: false}));
entrance.connect(cracked_pit_room, new KW({back: r.enemy_requirements["KEESE"]}));
main_room.connect(main_room_chest4, new KW({back: false}));
main_room.connect(main_room_chest5, OR(r.enemy_requirements["MINI_MOLDORM"], SHIELD), new KW({back: false}));
main_room.connect(pre_keyblock, FEATHER);
main_room.connect(north_room, FOUND(KEY1, 3));
main_room.connect(east_room, FOUND(KEY1, 3));
pre_keyblock.connect(fenced_walkway, FOUND(KEY1, 3));
fenced_walkway.connect(fenced_walkway_chest6, new KW({back: false}));
main_room.connect(bombable_room, BOMB);
bombable_room.connect(bombable_room_chest7, new KW({back: false}));
north_room.connect(northwest_room);
northwest_room.connect(before_a_passage, r.enemy_requirements["SPIKED_BEETLE"], new KW({back: null}));
before_a_passage.connect(after_a_passage);
after_a_passage.connect(after_a_passage_chest8, new KW({back: false}));
east_room.connect(east_room_chest7, r.enemy_requirements["THREE_OF_A_KIND"], new KW({back: false}));
east_room.connect(miniboss_room, FEATHER, new KW({back: AND(FEATHER, r.miniboss_requirements[world_setup.miniboss_mapping[0]])}));
miniboss_room.connect(entrance, r.miniboss_requirements[world_setup.miniboss_mapping[0]], new KW({back: false}));
miniboss_room.connect(fourblade_room, r.miniboss_requirements[world_setup.miniboss_mapping[0]], new KW({back: null}));
fourblade_room.connect(boss_room, NIGHTMARE_KEY1, new KW({back: r.boss_requirements[world_setup.boss_mapping[0]]}));
boss_room.connect(boss_basement, new KW({back: false}));
boss_basement.connect(fourblade_room);
boss_room.connect([boss_room_drop2, instrument], r.boss_requirements[world_setup.boss_mapping[0]], new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
north_room.connect(north_room_owl1, STONE_BEAK1, new KW({back: false}));
northwest_room.connect(northwest_room_owl2, STONE_BEAK1, new KW({back: false}));
east_room.connect(east_room_owl3, STONE_BEAK1, new KW({back: false}));
}
if (truthy((options.bowwow !== "normal"))) {
cracked_pit_room.connect(main_room, AND(r.enemy_requirements["KEESE"], FEATHER), new KW({back: FEATHER}));
} else {
cracked_pit_room.connect(main_room, AND(r.enemy_requirements["KEESE"], SWORD), new KW({back: SWORD}));
}
if (truthy((options.logic !== "casual"))) {
entrance.connect(entrance_chest3, AND(OR(r.enemy_requirements["STALFOS_EVASIVE"], r.shield_bump), r.enemy_requirements["KEESE"]), new KW({back: false}));
northwest_room.connect(before_a_passage, OR(r.enemy_requirements["SPIKED_BEETLE"], r.shield_bump), new KW({back: null}));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(entrance_chest3, r.enemy_requirements["KEESE"], new KW({back: false}));
if (truthy((options.bowwow !== "normal"))) {
cracked_pit_room.connect(main_room, r.boots_bonk, new KW({back: false}));
}
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
if (truthy((options.bowwow !== "normal"))) {
main_room.connect(cracked_pit_room, r.pit_buffer_itemless, new KW({back: false}));
}
main_room.connect(fenced_walkway, AND(r.wall_clip, r.super_jump_feather));
east_room.connect(miniboss_room, OR(r.damage_boost, r.pit_buffer_itemless), new KW({back: AND(r.pit_buffer_itemless, r.miniboss_requirements[world_setup.miniboss_mapping[0]])}));
}
if (truthy((options.logic === "hell"))) {
main_room.connect(pre_keyblock, r.boots_bonk);
main_room.connect(pre_keyblock, r.damage_boost, new KW({back: false}));
northwest_room.connect(before_a_passage, SWORD, new KW({back: null}));
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon1 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop2, instrument;
entrance = new Location("D1 Entrance", new KW({dungeon: 1}));
boss_room = new Location("D1 Boss Room", new KW({dungeon: 1}));
boss_room_drop2 = new Location(new KW({dungeon: 1})).add(new HeartContainer(262));
instrument = new Location("D1 Instrument Room", new KW({dungeon: 1})).add(new Instrument(258));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[0]]}));
boss_room.connect([boss_room_drop2, instrument], r.boss_requirements[world_setup.boss_mapping[0]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon2.py
class Dungeon2 {
constructor(options, world_setup, r) {
let entrance, entrance_chest1, blade_room, pitbeetle_room, pitbeetle_room_chest2, stalfos_room, stalfos_room_drop1, mimic_room, mimic_room_chest3, statue_switch_room, statue_switch_room_drop2, statue_switch_room_owl1, locked_switch_room, locked_switch_room_chest4, pit_peg_room, pit_peg_room_chest5, mimic_beetle_room, pushblock_room, pushblock_room_owl2, before_a_passage, after_a_passage, miniboss_room, after_miniboss, between_pits, between_pits_owl3, before_b_passage, vacuum_area, vacuum_area_chest6, vacuum_area_chest7, boo_room, boo_room_chest8, final_switch_west, final_switch_east, final_switch_east_chest9, after_b_passage, after_b_passage_chest10, pot_pol_room_doorway, pot_pol_room, before_c_passage, pre_boss_room, pre_boss, boss_room, boss_room_drop3, instrument, location;
entrance = new Location("D2 Entrance", new KW({dungeon: 2}));
entrance_chest1 = new Location(new KW({dungeon: 2})).add(new DungeonChest(310));
blade_room = new Location("D2 West of Torches", new KW({dungeon: 2}));
pitbeetle_room = new Location("D2 Hardhat Beetle Room", new KW({dungeon: 2}));
pitbeetle_room_chest2 = new Location(new KW({dungeon: 2})).add(new DungeonChest(302));
stalfos_room = new Location("D2 East of Torches", new KW({dungeon: 2}));
stalfos_room_drop1 = new Location(new KW({dungeon: 2})).add(new DroppedKey(306));
mimic_room = new Location("D2 Mimic Room", new KW({dungeon: 2}));
mimic_room_chest3 = new Location(new KW({dungeon: 2})).add(new DungeonChest(311));
statue_switch_room = new Location("D2 1st Switch Room", new KW({dungeon: 2}));
statue_switch_room_drop2 = new Location(new KW({dungeon: 2})).add(new DroppedKey(308));
statue_switch_room_owl1 = new Location(new KW({dungeon: 2})).add(new OwlStatue(307));
locked_switch_room = new Location("D2 Locked Switch Room", new KW({dungeon: 2}));
locked_switch_room_chest4 = new Location(new KW({dungeon: 2})).add(new DungeonChest(312));
pit_peg_room = new Location("D2 Pits & Pegs Room", new KW({dungeon: 2}));
pit_peg_room_chest5 = new Location(new KW({dungeon: 2})).add(new DungeonChest(313));
mimic_beetle_room = new Location("D2 Mimic & Beetle Area", new KW({dungeon: 2}));
pushblock_room = new Location("D2 Pushblock Room", new KW({dungeon: 2}));
pushblock_room_owl2 = new Location(new KW({dungeon: 2})).add(new OwlStatue(303));
before_a_passage = new Location("D2 Pushblock Room Passage Spawn", new KW({dungeon: 2}));
after_a_passage = new Location("D2 Before Miniboss", new KW({dungeon: 2}));
miniboss_room = new Location("D2 Miniboss Room", new KW({dungeon: 2}));
after_miniboss = new Location("D2 After Miniboss", new KW({dungeon: 2}));
between_pits = new Location("D2 After Miniboss Between Pits", new KW({dungeon: 2}));
between_pits_owl3 = new Location(new KW({dungeon: 2})).add(new OwlStatue(297));
before_b_passage = new Location("D2 Blocked Staircase", new KW({dungeon: 2}));
vacuum_area = new Location("D2 Vacuum Mouth Area", new KW({dungeon: 2}));
vacuum_area_chest6 = new Location(new KW({dungeon: 2})).add(new DungeonChest(294));
vacuum_area_chest7 = new Location(new KW({dungeon: 2})).add(new DungeonChest(289));
boo_room = new Location("D2 Boo Buddies Room", new KW({dungeon: 2}));
boo_room_chest8 = new Location(new KW({dungeon: 2})).add(new DungeonChest(288));
final_switch_west = new Location("D2 Left of North Switch", new KW({dungeon: 2}));
final_switch_east = new Location("D2 Right of North Switch", new KW({dungeon: 2}));
final_switch_east_chest9 = new Location(new KW({dungeon: 2})).add(new DungeonChest(290));
after_b_passage = new Location("D2 Enemy Order Room", new KW({dungeon: 2}));
after_b_passage_chest10 = new Location(new KW({dungeon: 2})).add(new DungeonChest(295));
pot_pol_room_doorway = new Location("D2 20 Pots Room Doorway", new KW({dungeon: 2}));
pot_pol_room = new Location("D2 20 Pots Room", new KW({dungeon: 2}));
before_c_passage = new Location("D2 Boss Passageway Spawn", new KW({dungeon: 2}));
pre_boss_room = new Location("D2 Room Before Boss", new KW({dungeon: 2}));
pre_boss = new Location("D2 Outside Boss Door", new KW({dungeon: 2}));
boss_room = new Location("D2 Boss Room", new KW({dungeon: 2}));
boss_room_drop3 = new Location(new KW({dungeon: 2})).add(new HeartContainer(299));
instrument = new Location("D2 Instrument Room", new KW({dungeon: 2})).add(new Instrument(298));
entrance.connect(entrance_chest1, POWER_BRACELET, new KW({back: false}));
entrance.connect(blade_room, FOUND(KEY2, 5), new KW({back: false}));
blade_room.connect(pitbeetle_room, r.enemy_requirements["KEESE"], new KW({back: false}));
pitbeetle_room.connect(pitbeetle_room_chest2, OR(FEATHER, HOOKSHOT), new KW({back: false}));
entrance.connect(stalfos_room, r.fire, new KW({back: null}));
stalfos_room.connect(stalfos_room_drop1, AND(r.enemy_requirements["STALFOS_EVASIVE"], r.enemy_requirements["STALFOS_AGGRESSIVE"]), new KW({back: false}));
stalfos_room.connect(mimic_room, FOUND(KEY2, 5), new KW({back: false}));
stalfos_room.connect(statue_switch_room, new KW({back: r.hit_switch}));
mimic_room.connect(mimic_room_chest3, r.enemy_requirements["MASKED_MIMIC_GORIYA"], new KW({back: false}));
locked_switch_room.connect([statue_switch_room, locked_switch_room_chest4], r.hit_switch);
locked_switch_room.connect(pit_peg_room, r.hit_switch, new KW({back: null}));
pit_peg_room.connect(mimic_beetle_room, FEATHER);
for (location of iter([mimic_beetle_room, pit_peg_room])) {
location.connect(pit_peg_room_chest5, FEATHER, new KW({back: false}));
}
mimic_beetle_room.connect(statue_switch_room_drop2, AND(r.enemy_requirements["MASKED_MIMIC_GORIYA"], FEATHER, r.hit_switch), new KW({back: false}));
mimic_beetle_room.connect(pushblock_room, FOUND(KEY2, 3));
pushblock_room.connect(before_a_passage);
before_a_passage.connect(after_a_passage, FEATHER);
after_a_passage.connect(miniboss_room, new KW({back: false}));
miniboss_room.connect(entrance, r.miniboss_requirements[world_setup.miniboss_mapping[1]], new KW({back: false}));
miniboss_room.connect(after_miniboss, r.miniboss_requirements[world_setup.miniboss_mapping[1]], new KW({back: null}));
between_pits.connect([after_miniboss, vacuum_area], FEATHER);
before_b_passage.connect([after_miniboss, between_pits], POWER_BRACELET);
before_b_passage.connect(after_b_passage, FEATHER);
vacuum_area.connect([vacuum_area_chest6, vacuum_area_chest7], new KW({back: false}));
vacuum_area.connect(entrance, FEATHER, new KW({back: false}));
vacuum_area.connect(boo_room, FOUND(KEY2, 5), new KW({back: false}));
boo_room.connect(boo_room_chest8, OR(r.fire, r.enemy_requirements["BOO_BUDDY"]), new KW({back: false}));
vacuum_area.connect(final_switch_west, POWER_BRACELET);
final_switch_west.connect(final_switch_east, r.hit_switch);
final_switch_east.connect(final_switch_east_chest9, new KW({back: false}));
final_switch_east.connect(after_b_passage, r.hit_switch, new KW({back: false}));
after_b_passage.connect(after_b_passage_chest10, AND(r.enemy_requirements["KEESE"], r.enemy_requirements["MOBLIN"], OR(r.enemy_requirements["POLS_VOICE"], POWER_BRACELET)), new KW({back: false}));
after_b_passage.connect([vacuum_area, final_switch_west, final_switch_east], AND(r.hit_switch, FEATHER, POWER_BRACELET), new KW({back: false}));
after_b_passage.connect(pot_pol_room_doorway, FOUND(KEY2, 5));
pot_pol_room_doorway.connect(pot_pol_room, POWER_BRACELET);
pot_pol_room.connect(before_c_passage, AND(OR(POWER_BRACELET, r.enemy_requirements["POLS_VOICE"]), r.enemy_requirements["ZOL"]), new KW({back: null}));
before_c_passage.connect(pre_boss_room, POWER_BRACELET, new KW({back: null}));
pre_boss_room.connect(pre_boss, FEATHER, new KW({back: false}));
pre_boss.connect(boss_room, NIGHTMARE_KEY2, new KW({back: false}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[1]], new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
statue_switch_room.connect(statue_switch_room_owl1, STONE_BEAK2, new KW({back: false}));
pushblock_room.connect(pushblock_room_owl2, STONE_BEAK2, new KW({back: false}));
between_pits.connect(between_pits_owl3, STONE_BEAK2, new KW({back: false}));
}
if (truthy((options.logic !== "casual"))) {
statue_switch_room.connect(statue_switch_room_drop2, r.rear_attack, new KW({back: false}));
pot_pol_room.connect(before_c_passage, OR(POWER_BRACELET, AND(r.enemy_requirements["POLS_VOICE"], r.enemy_requirements["ZOL"])), new KW({back: null}));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
before_a_passage.connect(after_a_passage, r.boots_dash_2d);
before_b_passage.connect(vacuum_area, AND(POWER_BRACELET, r.corner_walk), new KW({back: false}));
final_switch_west.connect(final_switch_east, r.tight_jump);
after_b_passage.connect([final_switch_west, final_switch_east], AND(r.hit_switch, r.tight_jump), new KW({back: false}));
after_b_passage.connect(vacuum_area, AND(BOOMERANG, POWER_BRACELET));
after_b_passage.connect([final_switch_west, final_switch_east], AND(BOOMERANG, HOOKSHOT), new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
boo_room.connect(boo_room_chest8, SWORD, new KW({back: false}));
after_miniboss.connect(before_b_passage, r.super_jump_feather, new KW({back: false}));
final_switch_east.connect(after_b_passage, r.pit_buffer_itemless, new KW({back: false}));
after_b_passage.connect([vacuum_area, final_switch_west, final_switch_east], r.super_jump_feather, new KW({back: false}));
pot_pol_room.connect(pot_pol_room_doorway, OR(AND(r.hookshot_clip_wall, r.super_jump_feather), r.super_jump_boots), new KW({back: false}));
before_c_passage.connect(pre_boss_room, BOMB, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
pitbeetle_room.connect(pitbeetle_room_chest2, r.boots_bonk_pit, new KW({back: false}));
pit_peg_room.connect(mimic_beetle_room, OR(r.boots_bonk_pit, r.hookshot_spam_pit));
mimic_beetle_room.connect(statue_switch_room_drop2, AND(r.enemy_requirements["MASKED_MIMIC_GORIYA"], OR(r.boots_bonk_pit, r.hookshot_spam_pit), r.hit_switch), new KW({back: false}));
for (location of iter([pit_peg_room, mimic_beetle_room])) {
location.connect(pit_peg_room_chest5, OR(r.boots_bonk_pit, r.hookshot_spam_pit), new KW({back: false}));
}
before_a_passage.connect(after_a_passage, r.bracelet_bounce_2d_spikepit);
between_pits.connect([after_miniboss, vacuum_area], OR(r.hookshot_spam_pit, r.boots_bonk_pit));
vacuum_area.connect(before_b_passage, AND(r.pit_buffer_itemless, POWER_BRACELET), new KW({back: false}));
vacuum_area.connect(entrance, new KW({back: false}));
before_b_passage.connect(after_b_passage, r.boots_bonk_2d_hell);
after_b_passage.connect(final_switch_east, AND(OR(r.boots_superhop, BOOMERANG), r.boots_bonk_pit), new KW({back: false}));
final_switch_west.connect(final_switch_east, r.pit_buffer_boots);
pot_pol_room_doorway.connect(pot_pol_room, AND(r.hookshot_clip_block), new KW({back: false}));
before_c_passage.connect(pre_boss_room, r.boots_jump, new KW({back: false}));
pre_boss_room.connect(pre_boss, OR(r.boots_bonk_pit, r.hookshot_spam_pit), new KW({back: false}));
if (truthy(((options.overworld !== "alttp") && (options.overworld !== "dungeondive")))) {
before_a_passage.connect(after_a_passage, r.toadstool_bounce_2d_spikepit);
}
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon2 {
constructor(options, world_setup, r) {
let entrance, entrance_chest1, boss_room, boss_room_drop3, instrument;
entrance = new Location("D2 Entrance", new KW({dungeon: 2}));
entrance_chest1 = new Location(new KW({dungeon: 2})).add(new DungeonChest(310));
boss_room = new Location("D2 Boss Room", new KW({dungeon: 2}));
boss_room_drop3 = new Location(new KW({dungeon: 2})).add(new HeartContainer(299));
instrument = new Location("D2 Instrument Room", new KW({dungeon: 2})).add(new Instrument(298));
entrance.connect(entrance_chest1, POWER_BRACELET, new KW({back: false}));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[1]]}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[1]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon3.py
class Dungeon3 {
constructor(options, world_setup, r) {
let entrance, entrance_chest1, after_pot_door, after_pot_door_chest2, slime_room, slime_room_chest3, swordstalfos_room, swordstalfos_room_chest4, before_a_stairs, before_a_stairs_chest5, before_a_stairs_chest6, west_hallway, west_hallway_clear, after_a_stairs, north_4way, north_4way_drop3, north_4way_owl1, north_4way_switch, south_4way, south_4way_drop1, west_4way, west_4way_drop2, before_b_stairs, after_b_stairs, after_b_stairs_drop4, after_b_stairs_owl2, miniboss_room, after_miniboss_room, after_miniboss_room_chest10, two_pairodd_room, two_pairodd_room_drop5, two_zol_stalfos_room, two_zol_stalfos_room_clear, fenced_walkway, fenced_walkway_owl3, fenced_walkway_chest7, north_bombwall, timer_bombite_room, three_zol_stalfos_room, three_zol_stalfos_room_chest8, bouncing_bombite_room, bouncing_bombite_room_drop_6, big_pit_room, ledge_pre_pit, ledge_post_pit, ledge_post_pit_chest_9, towards_boss1, towards_boss2, towards_boss3, before_c_passage, after_c_passage, conveyor_room, conveyor_room_drop7, boss_room, boss_room_drop8, instrument;
entrance = new Location("D3 Entrance", new KW({dungeon: 3}));
entrance_chest1 = new Location(new KW({dungeon: 3})).add(new DungeonChest(339));
after_pot_door = new Location("D3 After Pot Door", new KW({dungeon: 3}));
after_pot_door_chest2 = new Location(new KW({dungeon: 3})).add(new DungeonChest(337));
slime_room = new Location("D3 Slime Room", new KW({dungeon: 3}));
slime_room_chest3 = new Location(new KW({dungeon: 3})).add(new DungeonChest(335));
swordstalfos_room = new Location("D3 Stalfos Pedestal Room", new KW({dungeon: 3}));
swordstalfos_room_chest4 = new Location(new KW({dungeon: 3})).add(new DungeonChest(336));
before_a_stairs = new Location("D3 Near 1st Staircase", new KW({dungeon: 3}));
before_a_stairs_chest5 = new Location(new KW({dungeon: 3})).add(new DungeonChest(334));
before_a_stairs_chest6 = new Location(new KW({dungeon: 3})).add(new DungeonChest(332));
west_hallway = new Location("D3 Long Hallway", new KW({dungeon: 3}));
west_hallway_clear = new Location("D3 Hallway Gel Defeated", new KW({dungeon: 3})).add(new KeyLocation("D3_GEL_CLEAR"));
after_a_stairs = new Location("D3 Key Door Crossroads", new KW({dungeon: 3}));
north_4way = new Location("D3 North Key Room", new KW({dungeon: 3}));
north_4way_drop3 = new Location(new KW({dungeon: 3})).add(new DroppedKey(340));
north_4way_owl1 = new Location(new KW({dungeon: 3})).add(new OwlStatue(340));
north_4way_switch = new Location("D3 North Key Room Switch", new KW({dungeon: 3})).add(new KeyLocation("SWITCH3"));
south_4way = new Location("D3 South Key Room", new KW({dungeon: 3}));
south_4way_drop1 = new Location(new KW({dungeon: 3})).add(new DroppedKey(344));
west_4way = new Location("D3 West Key Room", new KW({dungeon: 3}));
west_4way_drop2 = new Location(new KW({dungeon: 3})).add(new DroppedKey(341));
before_b_stairs = new Location("D3 East Key Room", new KW({dungeon: 3}));
after_b_stairs = new Location("D3 Main Area", new KW({dungeon: 3}));
after_b_stairs_drop4 = new Location(new KW({dungeon: 3})).add(new DroppedKey(333));
after_b_stairs_owl2 = new Location(new KW({dungeon: 3})).add(new OwlStatue(327));
miniboss_room = new Location("D3 Miniboss Room", new KW({dungeon: 3}));
after_miniboss_room = new Location("D3 Miniboss Reward Room", new KW({dungeon: 3}));
after_miniboss_room_chest10 = new Location(new KW({dungeon: 3})).add(new DungeonChest(326));
two_pairodd_room = new Location("D3 Two Zol, Two Pairodd Room", new KW({dungeon: 3}));
two_pairodd_room_drop5 = new Location(new KW({dungeon: 3})).add(new DroppedKey(328));
two_zol_stalfos_room = new Location("D3 Two Zol, Stalfos Room", new KW({dungeon: 3}));
two_zol_stalfos_room_clear = new Location("D3 Two Zols & Stalfos Defeated", new KW({dungeon: 3})).add(new KeyLocation("D3_ZOLS_CLEAR")).add(new KeyLocation("D3_STALFOS_CLEAR"));
fenced_walkway = new Location("D3 Fenced Walkway", new KW({dungeon: 3}));
fenced_walkway_owl3 = new Location("Flying Bomb Owl", new KW({dungeon: 3})).add(new OwlStatue(320));
fenced_walkway_chest7 = new Location(new KW({dungeon: 3})).add(new DungeonChest(324));
north_bombwall = new Location("North Bombable Wall Open", new KW({dungeon: 3})).add(new KeyLocation("D3_BOMBWALL"));
timer_bombite_room = new Location("D3 Timer Bombite Room", new KW({dungeon: 3}));
three_zol_stalfos_room = new Location("D3 Three Zol, Stalfos Room", new KW({dungeon: 3}));
three_zol_stalfos_room_chest8 = new Location(new KW({dungeon: 3})).add(new DungeonChest(322));
bouncing_bombite_room = new Location("D3 Bouncing Bombite Room", new KW({dungeon: 3}));
bouncing_bombite_room_drop_6 = new Location(new KW({dungeon: 3})).add(new DroppedKey(321));
big_pit_room = new Location("D3 Bombable Wall Room", new KW({dungeon: 3}));
ledge_pre_pit = new Location("D3 East Ledge Before Pit", new KW({dungeon: 3}));
ledge_post_pit = new Location("D3 East Ledge After Pit", new KW({dungeon: 3}));
ledge_post_pit_chest_9 = new Location(new KW({dungeon: 3})).add(new DungeonChest(327));
towards_boss1 = new Location("D3 Boss Path 1", new KW({dungeon: 3}));
towards_boss2 = new Location("D3 Boss Path 2", new KW({dungeon: 3}));
towards_boss3 = new Location("D3 Boss Path 3", new KW({dungeon: 3}));
before_c_passage = new Location("D3 Boss Path 4", new KW({dungeon: 3}));
after_c_passage = new Location("D3 Three Pairodd Room", new KW({dungeon: 3}));
conveyor_room = new Location("D3 Room Before Boss", new KW({dungeon: 3}));
conveyor_room_drop7 = new Location(new KW({dungeon: 3})).add(new DroppedKey(347));
boss_room = new Location("D3 Boss Room", new KW({dungeon: 3}));
boss_room_drop8 = new Location(new KW({dungeon: 3})).add(new HeartContainer(346));
instrument = new Location("D3 Instrument Room", new KW({dungeon: 3})).add(new Instrument(345));
entrance.connect(entrance_chest1, PEGASUS_BOOTS, new KW({back: false}));
entrance.connect(after_pot_door, POWER_BRACELET, new KW({back: null}));
after_pot_door.connect(after_pot_door_chest2, AND(r.enemy_requirements["GEL"], r.enemy_requirements["MOBLIN_SWORD"], r.enemy_requirements["BOUNCING_BOMBITE"]), new KW({back: false}));
after_pot_door.connect(west_hallway, PEGASUS_BOOTS);
slime_room.connect([after_pot_door, swordstalfos_room, before_a_stairs], r.enemy_requirements["HIDING_ZOL"], new KW({back: null}));
slime_room.connect(slime_room_chest3, new KW({back: false}));
west_hallway.connect(west_hallway_clear, r.enemy_requirements["GEL"], new KW({back: false}));
west_hallway.connect(before_a_stairs, new KW({back: false}));
before_a_stairs.connect(before_a_stairs_chest5, AND("D3_GEL_CLEAR", r.enemy_requirements["STALFOS_EVASIVE"]), new KW({back: false}));
swordstalfos_room.connect(swordstalfos_room_chest4, "SWITCH3", new KW({back: false}));
before_a_stairs.connect(before_a_stairs_chest6, "SWITCH3", new KW({back: false}));
before_a_stairs.connect(after_a_stairs);
after_a_stairs.connect([north_4way, south_4way, west_4way], FOUND(KEY3, 8), new KW({back: false}));
north_4way.connect(north_4way_drop3, AND(r.enemy_requirements["STALFOS_AGGRESSIVE"], r.enemy_requirements["MOBLIN"]), new KW({back: false}));
north_4way.connect(north_4way_switch, r.hit_switch, new KW({back: false}));
south_4way.connect(south_4way_drop1, AND(r.enemy_requirements["HIDING_ZOL"], r.enemy_requirements["MOBLIN"], OR(r.enemy_requirements["PAIRODD"], BOOMERANG)), new KW({back: false}));
west_4way.connect(west_4way_drop2, AND(r.enemy_requirements["HIDING_ZOL"], OR(r.enemy_requirements["PAIRODD"], BOOMERANG)), new KW({back: false}));
after_a_stairs.connect(before_b_stairs, FOUND(KEY3, 4));
before_b_stairs.connect(after_b_stairs);
after_b_stairs.connect(after_b_stairs_drop4, r.enemy_requirements["HIDING_ZOL"], new KW({back: false}));
after_b_stairs.connect(two_pairodd_room, AND(r.enemy_requirements["ZOL"], r.enemy_requirements["GEL"]), new KW({back: null}));
after_b_stairs.connect(miniboss_room, AND(r.enemy_requirements["ZOL"], r.enemy_requirements["GEL"]), new KW({back: null}));
miniboss_room.connect(entrance, r.miniboss_requirements[world_setup.miniboss_mapping[2]], new KW({back: false}));
miniboss_room.connect(after_miniboss_room, r.miniboss_requirements[world_setup.miniboss_mapping[2]], new KW({back: null}));
after_miniboss_room.connect([after_miniboss_room_chest10, after_b_stairs], new KW({back: false}));
two_pairodd_room.connect(two_pairodd_room_drop5, AND(r.enemy_requirements["HIDING_ZOL"], r.enemy_requirements["PAIRODD"]), new KW({back: false}));
two_pairodd_room.connect(two_zol_stalfos_room, new KW({back: false}));
two_zol_stalfos_room.connect(two_zol_stalfos_room_clear, AND(r.enemy_requirements["ZOL"], r.enemy_requirements["STALFOS_AGGRESSIVE"]), new KW({back: false}));
two_zol_stalfos_room.connect(fenced_walkway, new KW({back: false}));
fenced_walkway.connect(fenced_walkway_chest7, AND("D3_ZOLS_CLEAR", "D3_STALFOS_CLEAR"), new KW({back: false}));
fenced_walkway.connect(north_bombwall, BOMB, new KW({back: false}));
timer_bombite_room.connect([after_b_stairs, three_zol_stalfos_room], AND(r.enemy_requirements["HIDING_ZOL"], r.enemy_requirements["TIMER_BOMBITE"]), new KW({back: null}));
three_zol_stalfos_room.connect(three_zol_stalfos_room_chest8, new KW({back: false}));
three_zol_stalfos_room.connect(north_bombwall, BOMB, new KW({back: false}));
three_zol_stalfos_room.connect(bouncing_bombite_room, "D3_BOMBWALL");
bouncing_bombite_room.connect(bouncing_bombite_room_drop_6, r.enemy_requirements["BOUNCING_BOMBITE"], new KW({back: false}));
after_b_stairs.connect(big_pit_room, BOMB);
big_pit_room.connect(ledge_pre_pit, AND(FEATHER, PEGASUS_BOOTS));
ledge_pre_pit.connect([after_b_stairs, big_pit_room], new KW({back: false}));
ledge_pre_pit.connect(ledge_post_pit, OR(HOOKSHOT, FEATHER), new KW({back: false}));
ledge_post_pit.connect([after_b_stairs, ledge_post_pit_chest_9], new KW({back: false}));
after_b_stairs.connect(towards_boss1, FOUND(KEY3, 5), new KW({back: FOUND(KEY3, 4)}));
towards_boss1.connect(towards_boss2, FOUND(KEY3, 6), new KW({back: FOUND(KEY3, 3)}));
towards_boss2.connect(towards_boss3, FOUND(KEY3, 7), new KW({back: FOUND(KEY3, 2)}));
towards_boss3.connect(before_c_passage, FOUND(KEY3, 8), new KW({back: FOUND(KEY3, 1)}));
before_c_passage.connect(after_c_passage, AND(FEATHER, PEGASUS_BOOTS));
after_c_passage.connect(conveyor_room, r.enemy_requirements["PAIRODD"], new KW({back: false}));
conveyor_room.connect(conveyor_room_drop7, r.enemy_requirements["KEESE"], new KW({back: false}));
conveyor_room.connect(boss_room, NIGHTMARE_KEY3, new KW({back: false}));
boss_room.connect([boss_room_drop8, instrument], r.boss_requirements[world_setup.boss_mapping[2]], new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
north_4way.connect(north_4way_owl1, STONE_BEAK3, new KW({back: false}));
after_b_stairs.connect(after_b_stairs_owl2, STONE_BEAK3, new KW({back: false}));
fenced_walkway.connect(fenced_walkway_owl3, STONE_BEAK3, new KW({back: false}));
}
if (truthy((options.dungeon_keys === ""))) {
after_a_stairs.connect(west_4way, FOUND(KEY3, 1), new KW({back: false}));
west_4way_drop2.items[0].forced_item = KEY3;
after_a_stairs.connect(south_4way, FOUND(KEY3, 1), new KW({back: false}));
south_4way_drop1.items[0].forced_item = KEY3;
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(entrance_chest1, r.hookshot_over_pit, new KW({back: false}));
north_4way.connect(north_4way_switch, r.throw_pot, new KW({back: false}));
south_4way.connect(south_4way_drop1, r.throw_pot, new KW({back: false}));
north_4way.connect(north_4way_drop3, r.throw_pot, new KW({back: false}));
fenced_walkway.connect(bouncing_bombite_room_drop_6, BOOMERANG, new KW({back: false}));
fenced_walkway.connect(two_zol_stalfos_room_clear, OR(BOOMERANG, BOMB, BOW), new KW({back: false}));
fenced_walkway.connect(north_bombwall, OR(AND(FEATHER, OR(SWORD, MAGIC_POWDER)), BOW, MAGIC_ROD, BOOMERANG), new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
before_a_stairs.connect(west_hallway, OR(AND("SWITCH3", r.super_jump_feather), r.hookshot_clip_block), new KW({back: false}));
west_hallway.connect([before_a_stairs, before_a_stairs_chest6], OR(r.super_jump_feather, r.shaq_jump), new KW({back: false}));
swordstalfos_room.connect(swordstalfos_room_chest4, r.super_jump_feather, new KW({back: false}));
big_pit_room.connect(ledge_pre_pit, AND(r.corner_walk, r.super_jump_feather), new KW({back: false}));
towards_boss1.connect(miniboss_room, r.super_jump_feather, new KW({back: false}));
towards_boss2.connect(after_miniboss_room, r.super_jump_feather, new KW({back: false}));
towards_boss3.connect([after_miniboss_room, after_b_stairs], r.super_jump_feather, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect(entrance_chest1, SWORD, new KW({back: false}));
west_hallway.connect([before_a_stairs, before_a_stairs_chest6], r.boots_superhop, new KW({back: false}));
swordstalfos_room.connect(swordstalfos_room_chest4, OR(r.boots_superhop, r.hookshot_clip_block), new KW({back: false}));
before_a_stairs.connect([west_hallway, before_a_stairs_chest6], OR(r.boots_superbump, AND(r.shaq_jump, r.super_bump)), new KW({back: false}));
west_4way.connect(west_4way_drop2, r.shield_bump, new KW({back: false}));
south_4way.connect(south_4way_drop1, r.shield_bump, new KW({back: false}));
after_b_stairs.connect(fenced_walkway, r.super_bump, new KW({back: false}));
fenced_walkway.connect(north_bombwall, OR(r.sword_beam, AND(r.boots_bonk, OR(SWORD, MAGIC_POWDER))), new KW({back: false}));
after_b_stairs.connect(ledge_pre_pit, AND(r.super_jump_feather, r.shield_bump), new KW({back: false}));
big_pit_room.connect(ledge_pre_pit, r.pit_buffer_boots);
after_b_stairs.connect(towards_boss3, r.super_bump, new KW({back: false}));
before_c_passage.connect(after_c_passage, r.bracelet_bounce_2d_spikepit, new KW({back: OR(r.bracelet_bounce_2d_spikepit, r.boots_bonk_2d_hell)}));
if (truthy(((options.overworld !== "alttp") && (options.overworld !== "dungeondive")))) {
before_c_passage.connect(after_c_passage, OR(r.boots_bonk_2d_spikepit, r.toadstool_bounce_2d_spikepit), new KW({back: r.toadstool_bounce_2d_spikepit}));
}
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon3 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop8, instrument;
entrance = new Location("D3 Entrance", new KW({dungeon: 3}));
boss_room = new Location("D3 Boss Room", new KW({dungeon: 3}));
boss_room_drop8 = new Location(new KW({dungeon: 3})).add(new HeartContainer(346));
instrument = new Location("D3 Instrument Room", new KW({dungeon: 3})).add(new Instrument(345));
entrance.connect(boss_room, POWER_BRACELET, new KW({back: r.boss_requirements[world_setup.boss_mapping[2]]}));
boss_room.connect([boss_room_drop8, instrument], r.boss_requirements[world_setup.boss_mapping[2]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon4.py
class Dungeon4 {
constructor(options, world_setup, r) {
let entrance, entrance_chest1, entrance_chest2, spark_beetle_room, spark_beetle_room_chest3, crystal_room, crystal_room_chest4, east_crossroads, east_crossroads_chest5, east_crossroads_chest6, west_statue_room, north_statue_room, south_crossroads, south_crossroads_chest7, north_crossroads, before_miniboss, before_miniboss_owl1, before_miniboss_zol_clear, before_miniboss_pit, before_miniboss_stairs, sidescroller_pit, sidescroller_stairs, sidescroller_drop1, before_miniboss_chest8, south_tile_puzzle, south_tile_puzzle_chest9, south_tile_puzzle_chest10, miniboss_room, after_miniboss, flippers_room, north_tile_puzzle, tile_puzzle_clue, flippers_room_chest11, before_a_passage, after_a_passage, after_a_passage_chest12, before_b_passage, outside_b_passage_keyblock, outside_b_passage_shallows, after_b_passage, pre_boss, boss_room, boss_room_drop2, instrument, location;
entrance = new Location("D4 Entrance", new KW({dungeon: 4}));
entrance_chest1 = new Location(new KW({dungeon: 4})).add(new DungeonChest(377));
entrance_chest2 = new Location(new KW({dungeon: 4})).add(new DungeonChest(362));
spark_beetle_room = new Location("D4 Room East of Entrance", new KW({dungeon: 4}));
spark_beetle_room_chest3 = new Location(new KW({dungeon: 4})).add(new DungeonChest(376));
crystal_room = new Location("D4 Crystal Room", new KW({dungeon: 4}));
crystal_room_chest4 = new Location(new KW({dungeon: 4})).add(new DungeonChest(379));
east_crossroads = new Location("D4 East of Crossroads", new KW({dungeon: 4}));
east_crossroads_chest5 = new Location(new KW({dungeon: 4})).add(new DungeonChest(369));
east_crossroads_chest6 = new Location(new KW({dungeon: 4})).add(new DungeonChest(357));
west_statue_room = new Location("D4 Statue Room SW", new KW({dungeon: 4}));
north_statue_room = new Location("D4 Statue Room NE", new KW({dungeon: 4}));
south_crossroads = new Location("D4 South of Crossroads", new KW({dungeon: 4}));
south_crossroads_chest7 = new Location(new KW({dungeon: 4})).add(new DungeonChest(373));
north_crossroads = new Location("D4 North of Crossroads", new KW({dungeon: 4}));
before_miniboss = new Location("D4 Before Miniboss", new KW({dungeon: 4}));
before_miniboss_owl1 = new Location(new KW({dungeon: 4})).add(new OwlStatue(367));
before_miniboss_zol_clear = new Location("D4 Pit Drop Spawned", new KW({dungeon: 4})).add(new KeyLocation("D4_PITKEY"));
before_miniboss_pit = new Location("D4 Pit Before Miniboss", new KW({dungeon: 4}));
before_miniboss_stairs = new Location("D4 Stairs Before Miniboss", new KW({dungeon: 4}));
sidescroller_pit = new Location("D4 Sidescroller Pit Entrance", new KW({dungeon: 4}));
sidescroller_stairs = new Location("D4 Sidescroller Ladder Entrance", new KW({dungeon: 4}));
sidescroller_drop1 = new Location(new KW({dungeon: 4})).add(new DroppedKey(361));
before_miniboss_chest8 = new Location(new KW({dungeon: 4})).add(new DungeonChest(366));
south_tile_puzzle = new Location("D4 Water Tektite Area", new KW({dungeon: 4}));
south_tile_puzzle_chest9 = new Location(new KW({dungeon: 4})).add(new DungeonChest(365));
south_tile_puzzle_chest10 = new Location(new KW({dungeon: 4})).add(new DungeonChest(360));
miniboss_room = new Location("D4 Miniboss Room", new KW({dungeon: 4}));
after_miniboss = new Location("D4 After Miniboss", new KW({dungeon: 4}));
flippers_room = new Location("D4 Fireball Statue Room", new KW({dungeon: 4}));
north_tile_puzzle = new Location("D4 North Tile Puzzle", new KW({dungeon: 4}));
tile_puzzle_clue = new Location("D4 Tile Puzzle Cluee", new KW({dungeon: 4})).add(new KeyLocation("D4_PUZZLE_CLUE"));
flippers_room_chest11 = new Location(new KW({dungeon: 4})).add(new DungeonChest(352));
before_a_passage = new Location("D4 Puzzle Stairs Spawn", new KW({dungeon: 4}));
after_a_passage = new Location("D4 Boss Key Ledge", new KW({dungeon: 4}));
after_a_passage_chest12 = new Location(new KW({dungeon: 4})).add(new DungeonChest(374));
before_b_passage = new Location("D4 Before Boss Passageway", new KW({dungeon: 4}));
outside_b_passage_keyblock = new Location("D4 Flying Heart Room", new KW({dungeon: 4}));
outside_b_passage_shallows = new Location("D4 Shallow Water By Keyblock", new KW({dungeon: 4}));
after_b_passage = new Location("D4 Before Boss Door", new KW({dungeon: 4}));
pre_boss = new Location("D4 Before Boss Staircase", new KW({dungeon: 4}));
boss_room = new Location("D4 Boss Room", new KW({dungeon: 4}));
boss_room_drop2 = new Location(new KW({dungeon: 4})).add(new HeartContainer(358)).add(new KeyLocation("D4_BOSS_CLEAR"));
instrument = new Location("D4 Instrument Room", new KW({dungeon: 4})).add(new Instrument(354));
entrance.connect([entrance_chest1, entrance_chest2], new KW({back: false}));
entrance.connect(spark_beetle_room, AND(r.enemy_requirements["SPIKED_BEETLE"], r.enemy_requirements["ZOL"]));
spark_beetle_room.connect(spark_beetle_room_chest3, new KW({back: false}));
spark_beetle_room.connect(crystal_room, AND(r.enemy_requirements["SPIKED_BEETLE"], r.enemy_requirements["ZOL"]), new KW({back: false}));
crystal_room.connect(crystal_room_chest4, SWORD, new KW({back: false}));
entrance.connect(east_crossroads, AND(FEATHER, PEGASUS_BOOTS));
east_crossroads.connect(east_crossroads_chest5, BOMB, new KW({back: false}));
east_crossroads.connect(east_crossroads_chest6, OR(BOMB, FLIPPERS), new KW({back: false}));
spark_beetle_room.connect(west_statue_room, FOUND(KEY4, 1), new KW({back: FOUND(KEY4, 5)}));
west_statue_room.connect(north_statue_room, OR(FEATHER, FLIPPERS));
north_statue_room.connect(south_crossroads, FOUND(KEY4, 2), new KW({back: FOUND(KEY4, 4)}));
south_crossroads.connect(south_crossroads_chest7, FLIPPERS, new KW({back: false}));
south_crossroads.connect(north_crossroads, AND(FEATHER, PEGASUS_BOOTS));
north_crossroads.connect(before_miniboss, FOUND(KEY4, 3));
before_miniboss.connect(before_miniboss_zol_clear, r.enemy_requirements["ZOL"], new KW({back: false}));
before_miniboss.connect(outside_b_passage_shallows, OR(FLIPPERS, HOOKSHOT, AND(FEATHER, PEGASUS_BOOTS)), new KW({back: OR(FLIPPERS, AND(FEATHER, PEGASUS_BOOTS))}));
before_miniboss.connect(before_miniboss_chest8, FLIPPERS, new KW({back: false}));
before_miniboss.connect(south_tile_puzzle, OR(FEATHER, FLIPPERS));
before_miniboss.connect(north_tile_puzzle, FLIPPERS);
before_miniboss.connect(miniboss_room, FOUND(KEY4, 5), new KW({back: false}));
before_miniboss.connect(before_miniboss_stairs);
before_miniboss_stairs.connect(sidescroller_stairs);
sidescroller_stairs.connect(sidescroller_drop1, AND("D4_PITKEY", FLIPPERS), new KW({back: false}));
before_miniboss_pit.connect(sidescroller_pit, new KW({back: false}));
sidescroller_pit.connect(sidescroller_stairs, FLIPPERS, new KW({back: false}));
miniboss_room.connect([entrance, before_miniboss, after_miniboss], r.miniboss_requirements[world_setup.miniboss_mapping[3]], new KW({back: false}));
after_miniboss.connect([miniboss_room, flippers_room], POWER_BRACELET, new KW({back: false}));
flippers_room.connect([after_miniboss, north_tile_puzzle], r.enemy_requirements["ZOL"], new KW({back: false}));
flippers_room.connect(flippers_room_chest11, new KW({back: false}));
north_tile_puzzle.connect([tile_puzzle_clue, flippers_room, south_tile_puzzle], new KW({back: false}));
south_tile_puzzle.connect([south_tile_puzzle_chest9, south_tile_puzzle_chest10], new KW({back: false}));
south_tile_puzzle.connect(before_a_passage, AND("D4_PUZZLE_CLUE", OR(AND(FEATHER, PEGASUS_BOOTS), FLIPPERS)), new KW({back: false}));
before_a_passage.connect(after_a_passage, FEATHER);
after_a_passage.connect([south_tile_puzzle, after_a_passage_chest12], new KW({back: false}));
south_tile_puzzle.connect(outside_b_passage_keyblock, FLIPPERS);
outside_b_passage_keyblock.connect(before_b_passage, FOUND(KEY4, 5));
before_b_passage.connect(after_b_passage, AND(FLIPPERS, AND(r.enemy_requirements["CHEEP_CHEEP_HORIZONTAL"], r.enemy_requirements["CHEEP_CHEEP_VERTICAL"])));
after_b_passage.connect(pre_boss, NIGHTMARE_KEY4, new KW({back: null}));
pre_boss.connect(boss_room);
boss_room.connect(boss_room_drop2, r.boss_requirements[world_setup.boss_mapping[3]], new KW({back: false}));
pre_boss.connect(instrument, "D4_BOSS_CLEAR", new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
before_miniboss.connect(before_miniboss_owl1, STONE_BEAK4);
}
if (truthy((options.logic !== "casual"))) {
after_miniboss.connect([miniboss_room, flippers_room], new KW({back: false}));
before_b_passage.connect(after_b_passage, FLIPPERS);
south_tile_puzzle.connect(before_a_passage, OR(AND(FEATHER, PEGASUS_BOOTS), FLIPPERS), new KW({back: false}));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
for (location of iter([entrance, east_crossroads])) {
location.connect([north_crossroads, south_crossroads], r.tight_jump);
}
east_crossroads.connect(east_crossroads_chest6, r.tight_jump, new KW({back: false}));
south_crossroads.connect(south_crossroads_chest7, r.tight_jump, new KW({back: false}));
before_miniboss.connect(before_miniboss_zol_clear, new KW({back: false}));
before_miniboss.connect(before_miniboss_chest8, r.tight_jump);
for (location of iter([before_miniboss, sidescroller_stairs])) {
location.connect(sidescroller_drop1, AND("D4_PITKEY", BOOMERANG), new KW({back: false}));
}
sidescroller_pit.connect(sidescroller_drop1, "D4_PITKEY", new KW({back: false}));
south_tile_puzzle.connect(before_a_passage, r.tight_jump, new KW({back: false}));
south_tile_puzzle.connect(after_b_passage, r.tight_jump);
after_a_passage.connect(before_a_passage, new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(west_statue_room, r.super_jump_feather, new KW({back: false}));
east_crossroads.connect(east_crossroads_chest5, AND(r.sideways_block_push, FLIPPERS), new KW({back: false}));
before_miniboss.connect(north_crossroads, OR(r.hookshot_clip, r.super_jump_feather), new KW({back: false}));
before_miniboss.connect(before_miniboss_pit, r.super_jump_feather, new KW({back: false}));
before_miniboss.connect(north_tile_puzzle, r.jesus_jump);
before_miniboss.connect(outside_b_passage_shallows, r.jesus_jump);
south_tile_puzzle.connect(outside_b_passage_keyblock, r.jesus_jump);
south_tile_puzzle.connect(after_a_passage, AND(POWER_BRACELET, r.super_poke), new KW({back: false}));
outside_b_passage_shallows.connect(before_b_passage, r.shaq_jump, new KW({back: AND(r.hookshot_clip_wall, r.super_jump_feather)}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect(after_a_passage, r.super_bump, new KW({back: false}));
for (location of iter([south_tile_puzzle, before_miniboss])) {
location.connect(entrance, OR(r.super_poke, r.super_bump), new KW({back: false}));
}
for (location of iter([entrance, east_crossroads])) {
location.connect(north_crossroads, AND(r.pit_buffer_boots, r.hookshot_spam_pit), new KW({back: AND(r.pit_buffer_itemless, r.hookshot_spam_pit)}));
}
north_crossroads.connect(south_crossroads, r.pit_buffer_itemless, new KW({back: false}));
for (location of iter([entrance, east_crossroads])) {
location.connect(south_crossroads, AND(r.pit_buffer_itemless, OR(r.pit_buffer_boots, r.hookshot_spam_pit)), new KW({back: AND(OR(BOMB, BOW), r.hookshot_clip_block)}));
}
east_crossroads.connect(east_crossroads_chest5, AND(r.sideways_block_push, OR(r.jesus_buffer, r.jesus_jump)), new KW({back: false}));
west_statue_room.connect(north_statue_room, r.boots_bonk);
south_crossroads.connect(south_crossroads_chest7, AND(r.jesus_buffer_hookshot, r.hookshot_clip), new KW({back: false}));
north_crossroads.connect(before_miniboss, OR(AND(OR(r.shaq_jump, BOMB, BOW), r.hookshot_clip_block), AND(r.shaq_jump, r.super_bump)), new KW({back: false}));
before_miniboss.connect(north_tile_puzzle, AND(r.jesus_buffer, r.jesus_buffer_hookshot), new KW({back: false}));
for (location of iter([before_miniboss, outside_b_passage_shallows])) {
location.connect(south_tile_puzzle, AND(r.jesus_buffer, r.jesus_buffer_hookshot), new KW({back: false}));
}
south_tile_puzzle.connect(north_tile_puzzle, AND(r.damage_boost_special, r.hookshot_clip_block), new KW({back: false}));
outside_b_passage_shallows.connect(before_b_passage, r.hookshot_clip_block, new KW({back: false}));
outside_b_passage_shallows.connect(before_miniboss_chest8, AND(r.boots_bonk, r.jesus_buffer), new KW({back: false}));
outside_b_passage_keyblock.connect(south_tile_puzzle, r.jesus_buffer, new KW({back: false}));
south_tile_puzzle.connect(after_a_passage, OR(r.super_poke, AND(POWER_BRACELET, r.super_bump)), new KW({back: false}));
before_a_passage.connect(after_a_passage, r.boots_bonk_2d_hell, new KW({back: false}));
south_tile_puzzle.connect(after_b_passage, r.pit_buffer_boots);
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon4 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop2, instrument;
entrance = new Location("D4 Entrance", new KW({dungeon: 4}));
boss_room = new Location("D4 Boss Room", new KW({dungeon: 4}));
boss_room_drop2 = new Location(new KW({dungeon: 4})).add(new HeartContainer(358));
instrument = new Location("D4 Instrument Room", new KW({dungeon: 4})).add(new Instrument(354));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[3]]}));
boss_room.connect([boss_room_drop2, instrument], r.boss_requirements[world_setup.boss_mapping[3]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon5.py
class Dungeon5 {
constructor(options, world_setup, r) {
let entrance, entrance_ledge, entrance_ledge_chest1, before_a_passage, before_a_passage_chest2, after_a_passage, crystal_room, crystal_room_drop1, crystal_puddle_room, crystal_puddle_room_owl1, messy_room, messy_room_chest3, statue_room, after_blade_trap, pot_column_room, pot_column_room_chest4, before_miniboss, miniboss_room, before_c_passage, after_c_passage, after_boss_keyblock, ms_1_room, ms_1_victory, before_d_passage, before_d_passage_chest5, after_d_passage, star_room, star_room_owl2, spark_hallway, north_crossroads, single_tile_ledge, middle_ledge, middle_ledge_chest6, north_ledge, north_ledge_chest_7, east_ledge, east_ledge_chest8, ms_2_room, ms_2_victory, west_crossroads, west_crossroads_zol_clear, before_b_passage, after_b_passage, boss_key_room, boss_key_room_chest10, ms_3_room, ms_3_victory, pot_locked_room, pot_locked_room_chest9, ms_4_room, ms_4_room_drop2, pre_boss_room, boss_room, boss_room_drop3, instrument;
entrance = new Location("D5 Entrance", new KW({dungeon: 5}));
entrance_ledge = new Location("D5 Entrance Ledge", new KW({dungeon: 5}));
entrance_ledge_chest1 = new Location(new KW({dungeon: 5})).add(new DungeonChest(416));
before_a_passage = new Location("D5 Room West of Entrance", new KW({dungeon: 5}));
before_a_passage_chest2 = new Location(new KW({dungeon: 5})).add(new DungeonChest(414));
after_a_passage = new Location("D5 Crystal Room Entrance", new KW({dungeon: 5}));
crystal_room = new Location("D5 Crystal Room", new KW({dungeon: 5}));
crystal_room_drop1 = new Location(new KW({dungeon: 5})).add(new DroppedKey(385));
crystal_puddle_room = new Location("D5 Crystal River Area", new KW({dungeon: 5}));
crystal_puddle_room_owl1 = new Location(new KW({dungeon: 5})).add(new OwlStatue(410));
messy_room = new Location("D5 Messy Room", new KW({dungeon: 5}));
messy_room_chest3 = new Location(new KW({dungeon: 5})).add(new DungeonChest(411));
statue_room = new Location("D5 Fireball Statue Room", new KW({dungeon: 5}));
after_blade_trap = new Location("D5 After Blade Trap", new KW({dungeon: 5}));
pot_column_room = new Location("D5 Pot Column Room", new KW({dungeon: 5}));
pot_column_room_chest4 = new Location(new KW({dungeon: 5})).add(new DungeonChest(407));
before_miniboss = new Location("D5 Before Miniboss", new KW({dungeon: 5}));
miniboss_room = new Location("D5 Miniboss Room", new KW({dungeon: 5}));
before_c_passage = new Location("D5 After Miniboss", new KW({dungeon: 5}));
after_c_passage = new Location("D5 Before Boss Keyblock", new KW({dungeon: 5}));
after_boss_keyblock = new Location("D5 After Boss Keyblock", new KW({dungeon: 5}));
ms_1_room = new Location("D5 Master Stalfos 1", new KW({dungeon: 5}));
ms_1_victory = new Location("D5 Master Stalfos 1 Victory", new KW({dungeon: 5})).add(new KeyLocation("MS1_KILL"));
before_d_passage = new Location("D5 South of Crossroads", new KW({dungeon: 5}));
before_d_passage_chest5 = new Location(new KW({dungeon: 5})).add(new DungeonChest(406));
after_d_passage = new Location("D5 Fireball Torches Room", new KW({dungeon: 5}));
star_room = new Location("D5 Star Owl Room", new KW({dungeon: 5}));
star_room_owl2 = new Location(new KW({dungeon: 5})).add(new OwlStatue(394));
spark_hallway = new Location("D5 Spark Hallway", new KW({dungeon: 5}));
north_crossroads = new Location("D5 North of Crossroads", new KW({dungeon: 5}));
single_tile_ledge = new Location("D5 Hookshot Tile", new KW({dungeon: 5}));
middle_ledge = new Location("D5 1st Ledge", new KW({dungeon: 5}));
middle_ledge_chest6 = new Location(new KW({dungeon: 5})).add(new DungeonChest(398));
north_ledge = new Location("D5 North Ledge", new KW({dungeon: 5}));
north_ledge_chest_7 = new Location(new KW({dungeon: 5})).add(new DungeonChest(392));
east_ledge = new Location("D5 East Ledge", new KW({dungeon: 5}));
east_ledge_chest8 = new Location(new KW({dungeon: 5})).add(new DungeonChest(399));
ms_2_room = new Location("D5 Master Stalfos 2", new KW({dungeon: 5}));
ms_2_victory = new Location("D5 Master Stalfos 2 Victory", new KW({dungeon: 5})).add(new KeyLocation("MS2_KILL"));
west_crossroads = new Location("D5 West of Crossroads", new KW({dungeon: 5}));
west_crossroads_zol_clear = new Location("D5 Zol Above Water Defeated", new KW({dungeon: 5})).add(new KeyLocation("D5_ZOL_CLEAR"));
before_b_passage = new Location("D5 Water Passage Entrance", new KW({dungeon: 5}));
after_b_passage = new Location("D5 Bridge Room Entrance", new KW({dungeon: 5}));
boss_key_room = new Location("D5 Bridge Room", new KW({dungeon: 5}));
boss_key_room_chest10 = new Location(new KW({dungeon: 5})).add(new DungeonChest(390));
ms_3_room = new Location("D5 Master Stalfos 3", new KW({dungeon: 5}));
ms_3_victory = new Location("D5 Master Stalfos 3 Victory", new KW({dungeon: 5})).add(new KeyLocation("MS3_KILL"));
pot_locked_room = new Location("D5 Pot Locked Room", new KW({dungeon: 5}));
pot_locked_room_chest9 = new Location(new KW({dungeon: 5})).add(new DungeonChest(387));
ms_4_room = new Location("D5 Master Stalfos 4", new KW({dungeon: 5}));
ms_4_room_drop2 = new Location("D5 Master Stalfos 4 Victory", new KW({dungeon: 5})).add(new HookshotDrop());
pre_boss_room = new Location("D5 Before Boss", new KW({dungeon: 5}));
boss_room = new Location("D5 Boss Room", new KW({dungeon: 5}));
boss_room_drop3 = new Location(new KW({dungeon: 5})).add(new HeartContainer(389));
instrument = new Location("D5 Instrument Room", new KW({dungeon: 5})).add(new Instrument(386));
entrance.connect(entrance_ledge, HOOKSHOT, new KW({back: false}));
entrance_ledge.connect(entrance_ledge_chest1, new KW({back: false}));
entrance.connect(before_a_passage, AND(r.enemy_requirements["KEESE"], r.enemy_requirements["IRON_MASK"]), new KW({back: r.enemy_requirements["IRON_MASK"]}));
entrance.connect(crystal_puddle_room, FOUND(KEY5, 1));
before_a_passage.connect(before_a_passage_chest2, new KW({back: false}));
crystal_puddle_room.connect(messy_room, r.enemy_requirements["IRON_MASK"], new KW({back: false}));
crystal_puddle_room.connect(statue_room, r.enemy_requirements["IRON_MASK"], new KW({back: null}));
crystal_puddle_room.connect(ms_1_room, AND(r.enemy_requirements["STALFOS_AGGRESSIVE"], r.enemy_requirements["STALFOS_EVASIVE"]), new KW({back: false}));
messy_room.connect(messy_room_chest3, r.enemy_requirements["IRON_MASK"], new KW({back: false}));
ms_1_room.connect([ms_1_victory, crystal_puddle_room, before_d_passage], r.enemy_requirements["MASTER_STALFOS"], new KW({back: false}));
before_d_passage.connect(ms_1_room, new KW({back: false}));
before_d_passage.connect(before_d_passage_chest5, new KW({back: false}));
before_d_passage.connect(north_crossroads, FEATHER);
before_d_passage.connect(after_d_passage, FEATHER);
before_d_passage.connect([west_crossroads, ms_2_room]);
west_crossroads.connect(west_crossroads_zol_clear, r.enemy_requirements["HIDING_ZOL"], new KW({back: false}));
ms_2_room.connect(ms_2_victory, r.enemy_requirements["MASTER_STALFOS"], new KW({back: false}));
north_crossroads.connect(single_tile_ledge, HOOKSHOT, new KW({back: false}));
north_crossroads.connect(single_tile_ledge, FEATHER);
single_tile_ledge.connect(middle_ledge, AND(FEATHER, PEGASUS_BOOTS));
single_tile_ledge.connect(middle_ledge, HOOKSHOT, new KW({back: false}));
middle_ledge.connect(middle_ledge_chest6, new KW({back: false}));
middle_ledge.connect(east_ledge, HOOKSHOT);
east_ledge.connect(east_ledge_chest8, new KW({back: false}));
middle_ledge.connect(north_ledge, HOOKSHOT, new KW({back: false}));
north_ledge.connect(north_ledge_chest_7, new KW({back: false}));
north_ledge.connect(north_crossroads, HOOKSHOT);
north_crossroads.connect(west_crossroads, POWER_BRACELET, new KW({back: false}));
north_crossroads.connect(ms_3_room, AND("D5_ZOL_CLEAR", r.enemy_requirements["HIDING_ZOL"]), new KW({back: false}));
ms_3_room.connect(ms_3_victory, AND("MS1_KILL", "MS2_KILL", r.enemy_requirements["MASTER_STALFOS"]), new KW({back: false}));
ms_3_room.connect(pot_locked_room, POWER_BRACELET, new KW({back: false}));
pot_locked_room.connect(pot_locked_room_chest9, new KW({back: false}));
before_a_passage.connect(after_a_passage, FEATHER);
after_a_passage.connect(crystal_room, SWORD, new KW({back: false}));
crystal_room.connect(crystal_room_drop1, SWORD, new KW({back: false}));
crystal_room.connect(ms_4_room, new KW({back: false}));
ms_4_room.connect(ms_4_room_drop2, AND("MS3_KILL", r.enemy_requirements["MASTER_STALFOS"]), new KW({back: false}));
west_crossroads.connect(before_b_passage, FLIPPERS);
before_b_passage.connect(after_b_passage, FLIPPERS);
after_b_passage.connect(boss_key_room, HOOKSHOT, new KW({back: false}));
boss_key_room.connect(boss_key_room_chest10, new KW({back: false}));
statue_room.connect([after_blade_trap, before_miniboss], HOOKSHOT, new KW({back: false}));
after_blade_trap.connect(pot_column_room, HOOKSHOT, new KW({back: null}));
pot_column_room.connect(pot_column_room_chest4, new KW({back: false}));
before_miniboss.connect(miniboss_room, FOUND(KEY5, 2));
miniboss_room.connect([entrance, before_c_passage], r.miniboss_requirements[world_setup.miniboss_mapping[4]], new KW({back: false}));
before_c_passage.connect(before_miniboss, POWER_BRACELET, new KW({back: false}));
star_room.connect([after_d_passage, spark_hallway], r.enemy_requirements["STAR"], new KW({back: null}));
spark_hallway.connect(after_c_passage, new KW({back: false}));
before_c_passage.connect(after_c_passage, AND(HOOKSHOT, FEATHER), new KW({back: FEATHER}));
after_c_passage.connect(after_boss_keyblock, FOUND(KEY5, 3));
after_boss_keyblock.connect(pre_boss_room, HOOKSHOT);
pre_boss_room.connect(boss_room, NIGHTMARE_KEY5, new KW({back: false}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[4]], new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
crystal_puddle_room.connect(crystal_puddle_room_owl1, STONE_BEAK5);
star_room.connect(star_room_owl2, STONE_BEAK5);
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
statue_room.connect(after_blade_trap, FEATHER, new KW({back: false}));
after_blade_trap.connect(pot_column_room, r.tight_jump, new KW({back: false}));
before_miniboss.connect(statue_room, HOOKSHOT, new KW({back: false}));
after_a_passage.connect(before_a_passage, r.boots_bonk, new KW({back: false}));
before_d_passage.connect(after_d_passage, r.boots_bonk);
before_c_passage.connect(after_c_passage, AND(r.boots_bonk, HOOKSHOT), new KW({back: r.boots_bonk}));
spark_hallway.connect(after_boss_keyblock, r.tight_jump);
spark_hallway.connect(pre_boss_room, r.boots_jump, new KW({back: false}));
before_d_passage.connect([north_crossroads, single_tile_ledge], r.hookshot_over_pit, new KW({back: false}));
single_tile_ledge.connect(north_crossroads, r.diagonal_walk);
north_ledge.connect(middle_ledge, HOOKSHOT, new KW({back: false}));
middle_ledge.connect(north_crossroads, r.tight_jump);
after_b_passage.connect(boss_key_room, r.boots_jump, new KW({back: false}));
north_crossroads.connect(west_crossroads_zol_clear, OR(SWORD, BOMB), new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(entrance_ledge, r.pit_buffer, new KW({back: false}));
before_miniboss.connect(before_c_passage, r.hookshot_clip_wall, new KW({back: false}));
before_miniboss.connect(before_c_passage, AND(r.sideways_block_push, POWER_BRACELET), new KW({back: false}));
north_crossroads.connect(north_ledge, r.pit_buffer);
middle_ledge.connect(east_ledge, r.pit_buffer);
after_c_passage.connect(spark_hallway, r.super_jump_boots, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect(entrance_ledge, r.pit_buffer_boots, new KW({back: false}));
before_a_passage.connect(after_a_passage, r.boots_bonk_2d_hell, new KW({back: false}));
statue_room.connect(after_blade_trap, r.pit_buffer_boots, new KW({back: false}));
after_blade_trap.connect(pot_column_room, r.pit_buffer_itemless, new KW({back: false}));
before_miniboss.connect(statue_room, r.boots_jump, new KW({back: false}));
statue_room.connect(before_miniboss, AND(r.boots_jump, r.pit_buffer_boots), new KW({back: false}));
before_miniboss.connect(before_c_passage, AND(FOUND(KEY5, 3), r.super_bump), new KW({back: false}));
before_c_passage.connect(after_c_passage, r.boots_jump, new KW({back: false}));
after_c_passage.connect(spark_hallway, OR(r.super_jump_sword, r.zoomerang), new KW({back: false}));
before_d_passage.connect(after_d_passage);
before_d_passage.connect(north_crossroads, r.boots_bonk_pit, new KW({back: false}));
north_crossroads.connect(north_ledge, r.pit_buffer_boots);
north_ledge.connect(middle_ledge, r.pit_buffer_itemless, new KW({back: false}));
middle_ledge.connect(east_ledge, r.pit_buffer_boots);
ms_3_room.connect(pot_locked_room, AND(r.super_jump_boots, r.zoomerang_shovel), new KW({back: false}));
after_b_passage.connect(boss_key_room, r.pit_buffer_itemless, new KW({back: false}));
after_boss_keyblock.connect(spark_hallway, r.pit_buffer_itemless, new KW({back: false}));
spark_hallway.connect(pre_boss_room, AND(r.super_jump_feather, r.tight_jump), new KW({back: false}));
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon5 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop3, instrument;
entrance = new Location("D5 Entrance", new KW({dungeon: 5}));
boss_room = new Location("D5 Boss Room", new KW({dungeon: 5}));
boss_room_drop3 = new Location(new KW({dungeon: 5})).add(new HeartContainer(389));
instrument = new Location("D5 Instrument Room", new KW({dungeon: 5})).add(new Instrument(386));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[4]]}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[4]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon6.py
class Dungeon6 {
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let options = __a.length > 0 ? __a[0] : ('options' in __kw ? __kw['options'] : undefined);
let world_setup = __a.length > 1 ? __a[1] : ('world_setup' in __kw ? __kw['world_setup'] : undefined);
let r = __a.length > 2 ? __a[2] : ('r' in __kw ? __kw['r'] : undefined);
let raft_game_chest = 'raft_game_chest' in __kw ? __kw['raft_game_chest'] : true;
let entrance, entrance_owl1, entrance_switch, entrance_switch_range, first_elephant_room, first_elephant_room_chest1, second_elephant_room, second_elephant_room_chest2, potbutton_area_switched, fenced_walkway_switched, dark_room, before_a_passage, after_a_passage, pre_bracelet_room, bracelet_room, bracelet_room_chest3, after_potbutton_door, after_potbutton_door_chest4, three_wizrobe_area, three_wizrobe_area_switched, three_wizrobe_area_chest5, three_wizrobe_area_clear, three_wizrobe_area_switch_midrange, three_wizrobe_area_switch_range, star_area, star_area_switched, star_area_switch, star_area_chest6, star_area_drop1, top_left_room, top_left_room_chest7, top_left_room_switch, top_left_exit, rapids_island, before_miniboss, miniboss_room, after_miniboss, before_b_passage, after_b_passage, after_b_passage_drop2, flying_bomb_room, before_c_passage, four_wizrobe_room, blade_trap_room, blade_trap_room_owl2, after_blade_trap, after_blade_trap_chest8, south_waterway, north_waterway, north_waterway_chest9, after_c_passage, south_spark_pot_maze, north_spark_pot_maze, top_right_room, top_right_room_switch, top_right_room_chest10, dodongo_room, north_waterway_east_ledge, hookshot_block, north_waterway_west_ledge, pot_area, pot_area_owl3, pot_area_switch, pot_area_chest11, vacuum_room, laser_turret_room, pre_boss_room, boss_room, boss_room_drop3, instrument, rapids_island_chest11, location;
entrance = new Location("D6 Entrance", new KW({dungeon: 6}));
entrance_owl1 = new Location(new KW({dungeon: 6})).add(new OwlStatue(443));
entrance_switch = new Location("D6 Entrance Switch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6A"));
entrance_switch_range = new Location("D6 Entrance Switch (Range)", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6A_RANGE"));
first_elephant_room = new Location("D6 1st Statue & Chest Room", new KW({dungeon: 6}));
first_elephant_room_chest1 = new Location(new KW({dungeon: 6})).add(new DungeonChest(463));
second_elephant_room = new Location("D6 2nd Statue & Chest Room", new KW({dungeon: 6}));
second_elephant_room_chest2 = new Location(new KW({dungeon: 6})).add(new DungeonChest(457));
potbutton_area_switched = new Location("D6 Hidden Button Area", new KW({dungeon: 6}));
fenced_walkway_switched = new Location("D6 Fenced Walkway", new KW({dungeon: 6}));
dark_room = new Location("D6 Dark Room", new KW({dungeon: 6}));
before_a_passage = new Location("D6 Dark Room Stairs Spawn", new KW({dungeon: 6}));
after_a_passage = new Location("D6 Passage Inside Pegs", new KW({dungeon: 6}));
pre_bracelet_room = new Location("D6 Before L2 Bracelet Room", new KW({dungeon: 6}));
bracelet_room = new Location("D6 L2 Bracelet Room", new KW({dungeon: 6}));
bracelet_room_chest3 = new Location(new KW({dungeon: 6})).add(new DungeonChest(462));
after_potbutton_door = new Location("D6 After Button Door", new KW({dungeon: 6}));
after_potbutton_door_chest4 = new Location(new KW({dungeon: 6})).add(new DungeonChest(448));
three_wizrobe_area = new Location("D6 Wizrobe Peg Area", new KW({dungeon: 6}));
three_wizrobe_area_switched = new Location("D6 Wizrobe Peg Area (Switched)", new KW({dungeon: 6}));
three_wizrobe_area_chest5 = new Location(new KW({dungeon: 6})).add(new DungeonChest(441));
three_wizrobe_area_clear = new Location("D6 Wizrobe Peg Room Clear", new KW({dungeon: 6})).add(new KeyLocation("D6_THREE_WIZROBE_CLEAR"));
three_wizrobe_area_switch_midrange = new Location("D6 Wizrobe Peg Area Switch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6B_MIDRANGE"));
three_wizrobe_area_switch_range = new Location("D6 Wizrobe Peg Area Switch (Range)", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6B_RANGE"));
star_area = new Location("D6 NW Star Area", new KW({dungeon: 6}));
star_area_switched = new Location("D6 NW Star Area (Switched)", new KW({dungeon: 6}));
star_area_switch = new Location("D6 NW Star Area Switch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6C"));
star_area_chest6 = new Location(new KW({dungeon: 6})).add(new DungeonChest(435));
star_area_drop1 = new Location(new KW({dungeon: 6})).add(new DroppedKey(436));
top_left_room = new Location("D6 NW Horsehead Room", new KW({dungeon: 6}));
top_left_room_chest7 = new Location(new KW({dungeon: 6})).add(new DungeonChest(432));
top_left_room_switch = new Location("D6 NW Horsehead witch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6D"));
top_left_exit = new Location("D6 NW Exit Staircase", new KW({dungeon: 6}));
rapids_island = new Location("D6 Raft Ride Island");
before_miniboss = new Location("D6 Before Miniboss", new KW({dungeon: 6}));
miniboss_room = new Location("D6 Miniboss Room", new KW({dungeon: 6}));
after_miniboss = new Location("D6 After Miniboss", new KW({dungeon: 6}));
before_b_passage = new Location("D6 Statue Stairs Revealed", new KW({dungeon: 6}));
after_b_passage = new Location("D6 2nd Floating Tile Fight", new KW({dungeon: 6}));
after_b_passage_drop2 = new Location(new KW({dungeon: 6})).add(new DroppedKey(451));
flying_bomb_room = new Location("D6 Flying Bomb Room", new KW({dungeon: 6}));
before_c_passage = new Location("D6 Passageway Below Torch", new KW({dungeon: 6}));
four_wizrobe_room = new Location("D6 Four Wizrobe Room", new KW({dungeon: 6}));
blade_trap_room = new Location("D6 Blade Trap Room", new KW({dungeon: 6}));
blade_trap_room_owl2 = new Location(new KW({dungeon: 6})).add(new OwlStatue(471));
after_blade_trap = new Location("D6 Ledge After Blade", new KW({dungeon: 6}));
after_blade_trap_chest8 = new Location(new KW({dungeon: 6})).add(new DungeonChest(465));
south_waterway = new Location("D6 South Waterway", new KW({dungeon: 6}));
north_waterway = new Location("D6 North Waterway", new KW({dungeon: 6}));
north_waterway_chest9 = new Location(new KW({dungeon: 6})).add(new DungeonChest(446));
after_c_passage = new Location("D6 Pols Room", new KW({dungeon: 6}));
south_spark_pot_maze = new Location("D6 Before Pot Maze", new KW({dungeon: 6}));
north_spark_pot_maze = new Location("D6 After Pot Maze", new KW({dungeon: 6}));
top_right_room = new Location("D6 NE Horsehead Room", new KW({dungeon: 6}));
top_right_room_switch = new Location("D6 NE Horsehead Switch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6E"));
top_right_room_chest10 = new Location(new KW({dungeon: 6})).add(new DungeonChest(433));
dodongo_room = new Location("D6 Dodongo Room", new KW({dungeon: 6}));
north_waterway_east_ledge = new Location("D6 Outside Dodongo Room", new KW({dungeon: 6}));
hookshot_block = new Location("D6 North Waterway Hookshot Block", new KW({dungeon: 6}));
north_waterway_west_ledge = new Location("D6 Star Ledge", new KW({dungeon: 6}));
pot_area = new Location("D6 Pot Owl Area", new KW({dungeon: 6}));
pot_area_owl3 = new Location(new KW({dungeon: 6})).add(new OwlStatue(438));
pot_area_switch = new Location("D6 Pot Owl Area Switch", new KW({dungeon: 6})).add(new KeyLocation("SWITCH6F"));
pot_area_chest11 = new Location(new KW({dungeon: 6})).add(new DungeonChest(438));
vacuum_room = new Location("D6 Vacuum Room", new KW({dungeon: 6}));
laser_turret_room = new Location("D6 Laser Turret Room", new KW({dungeon: 6}));
pre_boss_room = new Location("D6 Room Before Boss", new KW({dungeon: 6}));
boss_room = new Location("D6 Boss Room", new KW({dungeon: 6}));
boss_room_drop3 = new Location(new KW({dungeon: 6})).add(new HeartContainer(444));
instrument = new Location("D6 Instrument Room", new KW({dungeon: 6})).add(new Instrument(437));
if (truthy(raft_game_chest)) {
rapids_island_chest11 = new Location().add(new Chest(108));
rapids_island.connect(rapids_island_chest11, new KW({back: false}));
}
entrance.connect(entrance_switch, r.hit_switch, new KW({back: false}));
entrance.connect(entrance_switch_range, BOMB, new KW({back: false}));
entrance.connect(first_elephant_room, r.enemy_requirements["WIZROBE"], new KW({back: null}));
entrance.connect(second_elephant_room, COUNT(POWER_BRACELET, 2), new KW({back: null}));
dark_room.connect(entrance, BOMB);
first_elephant_room.connect(first_elephant_room_chest1, new KW({back: false}));
first_elephant_room.connect(second_elephant_room, COUNT(POWER_BRACELET, 2));
second_elephant_room.connect(second_elephant_room_chest2, new KW({back: false}));
dark_room.connect(before_a_passage, r.enemy_requirements["HIDING_ZOL"], new KW({back: null}));
before_a_passage.connect(after_a_passage, FEATHER);
after_a_passage.connect(pre_bracelet_room, OR("SWITCH6A"), new KW({back: false}));
pre_bracelet_room.connect(bracelet_room, AND(r.enemy_requirements["MINI_MOLDORM"], r.enemy_requirements["WIZROBE"]), new KW({back: false}));
bracelet_room.connect(bracelet_room_chest3, new KW({back: false}));
bracelet_room.connect(entrance, COUNT(POWER_BRACELET, 2), new KW({back: false}));
entrance.connect(after_potbutton_door, POWER_BRACELET, new KW({back: null}));
entrance.connect([fenced_walkway_switched, potbutton_area_switched], "SWITCH6A_RANGE", new KW({back: false}));
fenced_walkway_switched.connect(potbutton_area_switched, POWER_BRACELET, new KW({back: false}));
potbutton_area_switched.connect(three_wizrobe_area_switched, POWER_BRACELET, new KW({back: null}));
after_potbutton_door.connect(three_wizrobe_area_clear, OR(BOMB, MAGIC_ROD), new KW({back: false}));
three_wizrobe_area.connect(after_potbutton_door, "SWITCH6B_RANGE");
three_wizrobe_area.connect(three_wizrobe_area_switch_midrange, OR(BOMB, BOW, MAGIC_ROD, BOOMERANG, HOOKSHOT), new KW({back: false}));
three_wizrobe_area.connect(three_wizrobe_area_switch_range, OR(BOMB, BOW, MAGIC_ROD, BOOMERANG), new KW({back: false}));
three_wizrobe_area.connect(three_wizrobe_area_switched, "SWITCH6B_MIDRANGE", new KW({back: OR(BOMB, BOW, MAGIC_ROD, BOOMERANG)}));
for (location of iter([three_wizrobe_area, three_wizrobe_area_switched])) {
location.connect(three_wizrobe_area_clear, r.enemy_requirements["WIZROBE"], new KW({back: false}));
}
for (location of iter([three_wizrobe_area, three_wizrobe_area_switched])) {
location.connect(three_wizrobe_area_chest5, null, new KW({back: false}));
}
for (location of iter([after_potbutton_door, three_wizrobe_area_switched])) {
location.connect(after_potbutton_door_chest4, "D6_THREE_WIZROBE_CLEAR", new KW({back: false}));
}
three_wizrobe_area_switched.connect(star_area_switched, POWER_BRACELET, new KW({back: null}));
star_area.connect(three_wizrobe_area, new KW({back: false}));
for (location of iter([star_area, star_area_switched])) {
location.connect(star_area_switch, r.hit_switch, new KW({back: false}));
}
star_area_switched.connect(star_area, "SWITCH6C");
for (location of iter([star_area, star_area_switched])) {
location.connect(star_area_chest6, null, new KW({back: false}));
}
star_area.connect(star_area_drop1, OR(r.enemy_requirements["WIZROBE"], BOW), new KW({back: false}));
star_area.connect(top_left_room, COUNT(POWER_BRACELET, 2), new KW({back: POWER_BRACELET}));
top_left_room.connect(top_left_room_chest7, new KW({back: false}));
top_left_room.connect(top_left_room_switch, r.hit_switch, new KW({back: false}));
top_left_room.connect(top_left_exit);
top_left_exit.connect(rapids_island);
entrance.connect(before_miniboss, FOUND(KEY6, 1));
before_miniboss.connect(miniboss_room, BOMB);
miniboss_room.connect(entrance, r.miniboss_requirements[world_setup.miniboss_mapping[5]], new KW({back: false}));
miniboss_room.connect(after_miniboss, r.miniboss_requirements[world_setup.miniboss_mapping[5]], new KW({back: COUNT(POWER_BRACELET, 2)}));
after_miniboss.connect(before_b_passage, COUNT(POWER_BRACELET, 2), new KW({back: null}));
after_miniboss.connect(before_miniboss, FOUND(KEY6, 3), new KW({back: false}));
before_b_passage.connect(after_b_passage, FEATHER);
after_b_passage.connect(after_b_passage_drop2, new KW({back: false}));
after_b_passage.connect(flying_bomb_room, FOUND(KEY6, 2));
flying_bomb_room.connect(before_c_passage, COUNT(POWER_BRACELET, 2), new KW({back: POWER_BRACELET}));
before_c_passage.connect(after_c_passage, PEGASUS_BOOTS);
entrance.connect(four_wizrobe_room, COUNT(POWER_BRACELET, 2), new KW({back: false}));
four_wizrobe_room.connect([entrance, blade_trap_room, south_waterway], r.enemy_requirements["WIZROBE"], new KW({back: false}));
south_waterway.connect(north_waterway, OR(r.enemy_requirements["TEKTITE"], FEATHER));
blade_trap_room.connect(four_wizrobe_room, r.enemy_requirements["STAR"], new KW({back: false}));
blade_trap_room.connect(after_blade_trap, AND(FEATHER, OR("SWITCH6A", "SWITCH6E", "SWITCH6F")), new KW({back: null}));
after_blade_trap.connect([after_blade_trap_chest8, four_wizrobe_room], new KW({back: false}));
north_waterway.connect(north_waterway_chest9, new KW({back: false}));
for (location of iter([hookshot_block, north_waterway_east_ledge])) {
location.connect(north_waterway, null, new KW({back: false}));
}
after_c_passage.connect(south_spark_pot_maze, r.enemy_requirements["POLS_VOICE"], new KW({back: null}));
after_c_passage.connect(dodongo_room, r.enemy_requirements["POLS_VOICE"], new KW({back: OR(FEATHER, r.miniboss_requirements["DODONGO"])}));
south_spark_pot_maze.connect(north_spark_pot_maze, AND(POWER_BRACELET, OR(FEATHER, AND(r.enemy_requirements["SPARK_COUNTER_CLOCKWISE"], r.enemy_requirements["SPARK_CLOCKWISE"]))), new KW({back: false}));
north_spark_pot_maze.connect(top_right_room, POWER_BRACELET);
top_right_room.connect(top_right_room_chest10, new KW({back: false}));
top_right_room.connect(top_right_room_switch, r.hit_switch, new KW({back: false}));
dodongo_room.connect(north_waterway_east_ledge, r.miniboss_requirements["DODONGO"], new KW({back: null}));
north_waterway_east_ledge.connect(hookshot_block, HOOKSHOT, new KW({back: false}));
hookshot_block.connect(north_waterway_west_ledge, FOUND(KEY6, 3));
north_waterway_west_ledge.connect(pot_area, POWER_BRACELET, new KW({back: false}));
pot_area.connect(pot_area_chest11, POWER_BRACELET, new KW({back: false}));
pot_area.connect(pot_area_switch, r.hit_switch, new KW({back: false}));
after_b_passage.connect(vacuum_room, new KW({back: false}));
vacuum_room.connect(entrance, FEATHER, new KW({back: false}));
vacuum_room.connect(laser_turret_room, new KW({back: false}));
laser_turret_room.connect(pre_boss_room, AND(FEATHER, OR(SWORD, SHIELD, HOOKSHOT, BOOMERANG, r.enemy_requirements["WIZROBE"])), new KW({back: false}));
pre_boss_room.connect(boss_room, NIGHTMARE_KEY6, new KW({back: false}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[5]], new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
for (location of iter([entrance, fenced_walkway_switched])) {
location.connect(entrance_owl1, STONE_BEAK6, new KW({back: false}));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
blade_trap_room.connect(blade_trap_room_owl2, STONE_BEAK6, new KW({back: false}));
} else {
blade_trap_room.connect(blade_trap_room_owl2, AND(POWER_BRACELET, STONE_BEAK6), new KW({back: false}));
}
pot_area.connect(pot_area_owl3, STONE_BEAK6, new KW({back: false}));
}
if (truthy((options.logic !== "casual"))) {
entrance.connect(entrance_switch_range, OR(BOMB, BOOMERANG));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(entrance_switch, AND(r.stun_mask_mimic, r.throw_enemy), new KW({back: false}));
before_a_passage.connect(after_a_passage);
three_wizrobe_area.connect(three_wizrobe_area_switch_midrange, AND(r.stun_wizrobe, r.throw_enemy), new KW({back: false}));
for (location of iter([three_wizrobe_area, three_wizrobe_area_switched])) {
location.connect(three_wizrobe_area_clear, AND(OR(FEATHER, AND(r.stun_wizrobe, r.throw_enemy)), BOW), new KW({back: false}));
}
four_wizrobe_room.connect([entrance, blade_trap_room, south_waterway], AND(OR(FEATHER, AND(r.stun_wizrobe, r.throw_enemy)), BOW), new KW({back: false}));
south_waterway.connect(north_waterway, OR(r.throw_pot, r.damage_boost), new KW({back: r.damage_boost}));
before_b_passage.connect(after_b_passage, r.boots_dash_2d, new KW({back: AND(r.boots_dash_2d, r.boots_bonk)}));
after_c_passage.connect(south_spark_pot_maze, AND(r.throw_pot, OR(BOW, AND(r.stun_wizrobe, r.throw_enemy))), new KW({back: false}));
after_c_passage.connect(dodongo_room, AND(r.throw_pot, OR(BOW, AND(r.stun_wizrobe, r.throw_enemy))), new KW({back: false}));
after_c_passage.connect(before_c_passage, r.damage_boost);
south_spark_pot_maze.connect(north_spark_pot_maze, POWER_BRACELET);
laser_turret_room.connect(pre_boss_room, AND(OR(FEATHER, r.diagonal_walk), OR(SWORD, SHIELD, HOOKSHOT, BOOMERANG, AND(r.stun_wizrobe, r.throw_enemy), r.enemy_requirements["WIZROBE"])), new KW({back: false}));
pot_area.connect(pot_area_switch, r.throw_pot, new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
first_elephant_room.connect(second_elephant_room, AND(r.enemy_requirements["MINI_MOLDORM"], r.bomb_trigger), new KW({back: false}));
potbutton_area_switched.connect(fenced_walkway_switched, AND(POWER_BRACELET, r.shaq_jump));
after_potbutton_door.connect(three_wizrobe_area, r.super_jump_feather, new KW({back: false}));
three_wizrobe_area.connect(star_area, AND(r.super_jump_feather, POWER_BRACELET), new KW({back: false}));
potbutton_area_switched.connect(entrance, r.shaq_jump, new KW({back: false}));
after_c_passage.connect(dodongo_room, r.super_jump_feather, new KW({back: false}));
after_miniboss.connect(before_b_passage, AND(r.bomb_trigger, r.miniboss_requirements[world_setup.miniboss_mapping[5]], FOUND(KEY6, 1)), new KW({back: false}));
flying_bomb_room.connect(after_b_passage, OR(r.shaq_jump, r.super_jump_feather), new KW({back: false}));
flying_bomb_room.connect(entrance, r.super_jump_feather, new KW({back: false}));
flying_bomb_room.connect(fenced_walkway_switched, AND(r.super_jump_feather, OR("SWITCH6A", "SWITCH6E", "SWITCH6F")), new KW({back: false}));
north_waterway.connect(north_waterway_east_ledge, r.super_jump, new KW({back: false}));
north_waterway.connect(north_waterway_west_ledge, r.super_jump_feather, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect(second_elephant_room, AND(OR(r.super_jump_feather, r.boots_superhop), OR(SWORD, HOOKSHOT, POWER_BRACELET, SHOVEL), OR(r.sword_poke, r.shield_bump)), new KW({back: false}));
entrance.connect(entrance_switch_range, OR(AND(r.stun_mask_mimic, r.throw_enemy), SWORD), new KW({back: false}));
entrance.connect(potbutton_area_switched, AND("SWITCH6A", OR(r.boots_superhop, AND(r.super_jump_feather, r.boots_jump))), new KW({back: r.boots_superhop}));
after_potbutton_door.connect(three_wizrobe_area, r.boots_superhop, new KW({back: OR(r.boots_superhop, r.super_jump_boots, "SWITCH6B_RANGE")}));
three_wizrobe_area.connect(three_wizrobe_area_switch_midrange, SWORD, new KW({back: false}));
three_wizrobe_area.connect(three_wizrobe_area_switch_range, OR(AND(r.stun_wizrobe, r.throw_enemy), r.sword_beam, AND(HOOKSHOT, FEATHER)), new KW({back: false}));
three_wizrobe_area.connect(star_area, AND(r.boots_superhop, POWER_BRACELET), new KW({back: false}));
before_b_passage.connect(after_b_passage, r.damage_boost_special, new KW({back: false}));
blade_trap_room.connect(after_blade_trap, r.boots_superhop, new KW({back: false}));
north_waterway.connect(north_waterway_east_ledge, r.super_jump_feather, new KW({back: false}));
dodongo_room.connect(after_c_passage, r.boots_bonk, new KW({back: false}));
vacuum_room.connect(entrance, new KW({back: false}));
if (truthy(((options.overworld !== "alttp") && (options.overworld !== "dungeondive")))) {
entrance.connect(second_elephant_room, AND(OR(r.super_jump_feather, r.boots_superhop), "TOADSTOOL2", OR(r.sword_poke, r.shield_bump)), new KW({back: false}));
after_b_passage.connect(before_b_passage, r.toadstool_bounce_2d_spikepit, new KW({back: false}));
}
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon6 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop3, instrument;
entrance = new Location("D6 Entrance", new KW({dungeon: 6}));
boss_room = new Location("D6 Boss Room", new KW({dungeon: 6}));
boss_room_drop3 = new Location(new KW({dungeon: 6})).add(new HeartContainer(444));
instrument = new Location("D6 Instrument Room", new KW({dungeon: 6})).add(new Instrument(437));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[5]]}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[5]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon7.py
class Dungeon7 {
constructor(options, world_setup, r) {
let entrance, entrance_drop1, before_a_stairs, after_a_stairs, after_a_stairs_switch, after_a_stairs_switch_range, after_a_stairs_owl1, ball_access, before_b_stairs, before_b_stairs_owl2, before_b_stairs_chest1, before_b_stairs_switch, before_b_stairs_switch_range, after_b_stairs, before_c_stairs, after_c_stairs, after_c_stairs_chest2, before_d_stairs, after_d_stairs, after_d_stairs_drop2, east_ledge, east_ledge_chest3, west_ledge, west_ledge_chest4, ne_pillar, ne_pillar_fall, ne_pillar_chest5, se_pillar, se_pillar_fall, se_pillar_switch, se_pillar_switch_midrange, se_pillar_switch_range, nw_pillar, nw_pillar_fall, sw_pillar, sw_pillar_fall, sw_pillar_toak_clear, sw_pillar_chest6, tile_room, spike_corridor, bombwall_corridor, bombwall_pit, bombwall_pit_owl3, keylock_ledge, pegs_before_ball, pegs_before_ball_chest7, before_e_stairs, after_e_stairs, pre_cut_floor3, post_cut_floor3, miniboss, after_miniboss, after_miniboss_chest8, pre_cut_boss_backdoor, post_cut_boss_backdoor, pre_cut_conveyor_area, post_cut_conveyor_area, conveyor_area_chest9, pre_boss_stairs, boss_room, boss_room_drop3, instrument, location;
entrance = new Location("D7 Entrance", new KW({dungeon: 7}));
entrance_drop1 = new Location(new KW({dungeon: 7})).add(new DroppedKey(528));
before_a_stairs = new Location("D7 Key Locked Staircase", new KW({dungeon: 7}));
after_a_stairs = new Location("D7 Ball Room", new KW({dungeon: 7}));
after_a_stairs_switch = new Location("D7 Pit Switch", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7B"));
after_a_stairs_switch_range = new Location("D7 Pit Switch (Range)", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7B_RANGE"));
after_a_stairs_owl1 = new Location(new KW({dungeon: 7})).add(new OwlStatue(534));
ball_access = new Location("D7 Ball Access", new KW({dungeon: 7})).add(new KeyLocation("D7_BALL"));
before_b_stairs = new Location("D7 1st Floor North Area", new KW({dungeon: 7}));
before_b_stairs_owl2 = new Location(new KW({dungeon: 7})).add(new OwlStatue(516));
before_b_stairs_chest1 = new Location(new KW({dungeon: 7})).add(new DungeonChest(521));
before_b_stairs_switch = new Location("D7 1st Floor Switch", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7A"));
before_b_stairs_switch_range = new Location("D7 1st Floor Switch (From Pegs)", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7A_RANGE"));
after_b_stairs = new Location("D7 Upstairs Locked Staircase", new KW({dungeon: 7}));
before_c_stairs = new Location("D7 1st Floor NW Staircase", new KW({dungeon: 7}));
after_c_stairs = new Location("D7 North Three-of-a-Kind", new KW({dungeon: 7}));
after_c_stairs_chest2 = new Location(new KW({dungeon: 7})).add(new DungeonChest(529));
before_d_stairs = new Location("D7 1st Floor SW Staircase", new KW({dungeon: 7}));
after_d_stairs = new Location("D7 Hinox Area", new KW({dungeon: 7}));
after_d_stairs_drop2 = new Location(new KW({dungeon: 7})).add(new DroppedKey(539));
east_ledge = new Location("D7 East Ledge", new KW({dungeon: 7}));
east_ledge_chest3 = new Location(new KW({dungeon: 7})).add(new DungeonChest(516));
west_ledge = new Location("D7 West Ledge", new KW({dungeon: 7}));
west_ledge_chest4 = new Location(new KW({dungeon: 7})).add(new DungeonChest(513));
ne_pillar = new Location("D7 NE Pillar Area", new KW({dungeon: 7}));
ne_pillar_fall = new Location("D7 NE Pillar Fallen", new KW({dungeon: 7})).add(new KeyLocation("D7_PILLAR"));
ne_pillar_chest5 = new Location(new KW({dungeon: 7})).add(new DungeonChest(530));
se_pillar = new Location("D7 SE Pillar Area", new KW({dungeon: 7}));
se_pillar_fall = new Location("D7 SE Pillar Fallen", new KW({dungeon: 7})).add(new KeyLocation("D7_PILLAR"));
se_pillar_switch = new Location("D7 Fenced Switch", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7C"));
se_pillar_switch_midrange = new Location("D7 Fenced Switch (From Below)", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7C_MIDRANGE"));
se_pillar_switch_range = new Location("D7 Fenced Switch (From Pegs)", new KW({dungeon: 7})).add(new KeyLocation("SWITCH7C_RANGE"));
nw_pillar = new Location("D7 NW Pillar Area", new KW({dungeon: 7}));
nw_pillar_fall = new Location("D7 NW Pillar Fallen", new KW({dungeon: 7})).add(new KeyLocation("D7_PILLAR"));
sw_pillar = new Location("D7 SW Pillar Area", new KW({dungeon: 7}));
sw_pillar_fall = new Location("D7 SW Pillar Fallen", new KW({dungeon: 7})).add(new KeyLocation("D7_PILLAR"));
sw_pillar_toak_clear = new Location("D7 South Three-of-a-Kind Clear", new KW({dungeon: 7})).add(new KeyLocation("D7_TOAK_CLEAR"));
sw_pillar_chest6 = new Location(new KW({dungeon: 7})).add(new DungeonChest(540));
tile_room = new Location("D7 Floating Tile Fight", new KW({dungeon: 7}));
spike_corridor = new Location("D7 Corridor Between Pillars", new KW({dungeon: 7}));
bombwall_corridor = new Location("D7 Bombable Wall Corridor", new KW({dungeon: 7}));
bombwall_pit = new Location("D7 Near Bombable Wall Owl", new KW({dungeon: 7}));
bombwall_pit_owl3 = new Location(new KW({dungeon: 7})).add(new OwlStatue(540));
keylock_ledge = new Location("D7 Key Locked Ledge", new KW({dungeon: 7}));
pegs_before_ball = new Location("D7 On Pegs Around Chest", new KW({dungeon: 7}));
pegs_before_ball_chest7 = new Location(new KW({dungeon: 7})).add(new DungeonChest(538));
before_e_stairs = new Location("D7 Staircase by Fenced Switch", new KW({dungeon: 7}));
after_e_stairs = new Location("D7 3rd Floor Staircase", new KW({dungeon: 7}));
pre_cut_floor3 = new Location("D7 3rd Floor (Before Cutscene)", new KW({dungeon: 7}));
post_cut_floor3 = new Location("D7 3rd Floor (After Cutscene)", new KW({dungeon: 7}));
miniboss = new Location("D7 Miniboss Room", new KW({dungeon: 7}));
after_miniboss = new Location("D7 After Miniboss Room", new KW({dungeon: 7}));
after_miniboss_chest8 = new Location(new KW({dungeon: 7})).add(new DungeonChest(548));
pre_cut_boss_backdoor = new Location("D7 Boss Backdoor Room (Before Cutscene)", new KW({dungeon: 7}));
post_cut_boss_backdoor = new Location("D7 Boss Backdoor Room (After Cutscene)", new KW({dungeon: 7}));
pre_cut_conveyor_area = new Location("D7 Conveyor Horseheads Area (Before Cutscene)", new KW({dungeon: 7}));
post_cut_conveyor_area = new Location("D7 After Boss Door", new KW({dungeon: 7}));
conveyor_area_chest9 = new Location(new KW({dungeon: 7})).add(new DungeonChest(544));
pre_boss_stairs = new Location("D7 Before Boss", new KW({dungeon: 7}));
boss_room = new Location("D7 Boss Room", new KW({dungeon: 7}));
boss_room_drop3 = new Location(new KW({dungeon: 7})).add(new HeartContainer(547)).add(new KeyLocation("D7_BOSS_CLEAR"));
instrument = new Location("D7 Instrument Room", new KW({dungeon: 7})).add(new Instrument(556));
entrance.connect(entrance_drop1, r.enemy_requirements["LIKE_LIKE"], new KW({back: false}));
entrance.connect(before_a_stairs, FOUND(KEY7, 1));
before_b_stairs.connect(before_b_stairs_chest1, new KW({back: false}));
before_b_stairs.connect(before_b_stairs_switch, r.hit_switch, new KW({back: false}));
before_b_stairs.connect(before_b_stairs_switch_range, OR(BOOMERANG, BOW, BOMB, HOOKSHOT, MAGIC_ROD), new KW({back: false}));
before_b_stairs.connect(before_c_stairs, AND("SWITCH7A_RANGE", FEATHER), new KW({back: false}));
before_b_stairs.connect(before_d_stairs, "SWITCH7A", new KW({back: false}));
before_b_stairs.connect(entrance, "SWITCH7A", new KW({back: false}));
west_ledge.connect([entrance, before_b_stairs, west_ledge_chest4], new KW({back: false}));
east_ledge.connect([entrance, before_a_stairs, before_b_stairs, east_ledge_chest3], new KW({back: false}));
before_a_stairs.connect(after_a_stairs);
before_b_stairs.connect(after_b_stairs);
before_c_stairs.connect(after_c_stairs);
before_d_stairs.connect(after_d_stairs);
ne_pillar.connect([entrance, before_b_stairs], new KW({back: false}));
se_pillar.connect([entrance, before_b_stairs], new KW({back: false}));
spike_corridor.connect(before_b_stairs, new KW({back: false}));
nw_pillar.connect(before_b_stairs, new KW({back: false}));
for (location of iter([bombwall_pit, sw_pillar])) {
location.connect(entrance, null, new KW({back: false}));
}
tile_room.connect([before_b_stairs, west_ledge], new KW({back: false}));
after_d_stairs.connect([entrance, west_ledge], new KW({back: false}));
pegs_before_ball.connect(east_ledge, new KW({back: false}));
after_a_stairs.connect(ball_access, POWER_BRACELET, new KW({back: false}));
after_a_stairs.connect(ne_pillar, POWER_BRACELET, new KW({back: null}));
after_a_stairs.connect(pegs_before_ball, "SWITCH7B_RANGE", new KW({back: false}));
after_b_stairs.connect(ne_pillar, "SWITCH7A", new KW({back: OR("SWITCH7B_RANGE", "SWITCH7C")}));
ne_pillar.connect(ne_pillar_chest5, POWER_BRACELET, new KW({back: false}));
ne_pillar.connect(ne_pillar_fall, "D7_BALL", new KW({back: false}));
ne_pillar.connect(se_pillar, FEATHER);
ne_pillar.connect(spike_corridor, OR("SWITCH7A", "SWITCH7B_RANGE"), new KW({back: OR("SWITCH7C", "SWITCH7C_MIDRANGE")}));
se_pillar.connect(se_pillar_fall, "D7_BALL", new KW({back: false}));
se_pillar.connect(se_pillar_switch, r.hit_switch);
se_pillar.connect(spike_corridor, OR(FEATHER, "SWITCH7C"), new KW({back: OR("SWITCH7A", "SWITCH7B_RANGE", FEATHER)}));
se_pillar.connect(before_c_stairs, FEATHER, new KW({back: false}));
spike_corridor.connect(after_c_stairs, FEATHER);
spike_corridor.connect(before_c_stairs, OR("SWITCH7A", "SWITCH7B_RANGE"), new KW({back: false}));
after_c_stairs.connect(after_c_stairs_chest2, r.enemy_requirements["THREE_OF_A_KIND"], new KW({back: false}));
nw_pillar.connect(spike_corridor, FEATHER, new KW({back: false}));
nw_pillar.connect(nw_pillar_fall, "D7_BALL", new KW({back: false}));
nw_pillar.connect(tile_room);
after_d_stairs.connect(tile_room, new KW({back: false}));
after_d_stairs.connect(after_d_stairs_drop2, r.miniboss_requirements["HINOX"], new KW({back: false}));
after_d_stairs.connect(sw_pillar_toak_clear, r.enemy_requirements["THREE_OF_A_KIND"], new KW({back: false}));
after_d_stairs.connect([se_pillar_switch_midrange, se_pillar_switch_range], OR(BOOMERANG, BOW, BOMB, MAGIC_ROD), new KW({back: false}));
after_d_stairs.connect(pegs_before_ball, "SWITCH7C_RANGE", new KW({back: null}));
after_d_stairs.connect(keylock_ledge, FOUND(KEY7, 3));
keylock_ledge.connect([se_pillar, pegs_before_ball, after_d_stairs], new KW({back: false}));
pegs_before_ball.connect(after_a_stairs_switch, r.hit_switch, new KW({back: false}));
pegs_before_ball.connect([after_a_stairs, pegs_before_ball_chest7, after_d_stairs], new KW({back: false}));
bombwall_corridor.connect([bombwall_pit, nw_pillar], BOMB);
bombwall_corridor.connect(after_d_stairs, new KW({back: false}));
bombwall_pit.connect(sw_pillar, AND(HOOKSHOT, "D7_TOAK_CLEAR"), new KW({back: false}));
sw_pillar.connect(sw_pillar_chest6, "D7_TOAK_CLEAR", new KW({back: false}));
sw_pillar.connect(sw_pillar_fall, "D7_BALL", new KW({back: false}));
after_d_stairs.connect(before_e_stairs);
before_e_stairs.connect(after_e_stairs);
after_e_stairs.connect(pre_cut_floor3, new KW({back: false}));
after_e_stairs.connect(post_cut_floor3, FOUND("D7_PILLAR", 4), new KW({back: false}));
pre_cut_floor3.connect(miniboss, new KW({back: false}));
for (location of iter([pre_cut_conveyor_area, post_cut_conveyor_area])) {
location.connect(before_c_stairs, new KW({back: false}));
}
miniboss.connect(entrance, r.miniboss_requirements[world_setup.miniboss_mapping[6]], new KW({back: false}));
miniboss.connect([pre_cut_floor3, after_miniboss], r.miniboss_requirements[world_setup.miniboss_mapping[6]], new KW({back: null}));
after_miniboss.connect(after_miniboss_chest8, new KW({back: false}));
pre_cut_floor3.connect(pre_cut_boss_backdoor, FOUND(KEY7, 3));
for (location of iter([pre_cut_conveyor_area, post_cut_conveyor_area])) {
location.connect(conveyor_area_chest9, POWER_BRACELET, new KW({back: false}));
}
post_cut_floor3.connect(post_cut_conveyor_area, NIGHTMARE_KEY7);
post_cut_conveyor_area.connect(pre_boss_stairs, HOOKSHOT, new KW({back: null}));
pre_boss_stairs.connect(boss_room);
boss_room.connect(boss_room_drop3, r.boss_requirements[world_setup.boss_mapping[6]], new KW({back: false}));
boss_room.connect(instrument, "D7_BOSS_CLEAR", new KW({back: false}));
if (truthy((options.dungeon_keys === ""))) {
entrance_drop1.items[0].forced_item = KEY7;
}
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
after_a_stairs.connect(after_a_stairs_owl1, STONE_BEAK7, new KW({back: false}));
before_b_stairs.connect(before_b_stairs_owl2, STONE_BEAK7, new KW({back: false}));
bombwall_pit.connect(bombwall_pit_owl3, STONE_BEAK7, new KW({back: false}));
}
if (truthy((options.logic !== "casual"))) {
after_a_stairs.connect(ne_pillar);
after_a_stairs.connect(after_a_stairs_switch_range, BOOMERANG, new KW({back: false}));
before_b_stairs.connect(before_c_stairs, "SWITCH7A", new KW({back: false}));
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
after_c_stairs.connect(after_c_stairs_chest2, BOMB, new KW({back: false}));
after_c_stairs.connect(spike_corridor, r.damage_boost);
after_d_stairs.connect(se_pillar_switch_midrange, AND(FEATHER, SWORD), new KW({back: false}));
after_d_stairs.connect(se_pillar_switch_range, OR(BOOMERANG, BOW, BOMB, MAGIC_ROD), new KW({back: false}));
after_d_stairs.connect(sw_pillar_toak_clear, "D7_BALL", new KW({back: false}));
for (location of iter([after_d_stairs, bombwall_pit, sw_pillar])) {
location.connect(sw_pillar_toak_clear, BOMB, new KW({back: false}));
}
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
ne_pillar.connect(se_pillar, AND(r.boots_bonk, r.pit_buffer_itemless), new KW({back: false}));
ne_pillar.connect(ne_pillar_fall, AND(r.bomb_trigger, r.enemy_requirements["HIDING_ZOL"]), new KW({back: false}));
se_pillar.connect(se_pillar_fall, AND(r.bomb_trigger, r.enemy_requirements["HIDING_ZOL"]), new KW({back: false}));
spike_corridor.connect([nw_pillar_fall, ne_pillar_fall, se_pillar_fall], AND(r.bomb_trigger, r.enemy_requirements["HIDING_ZOL"]), new KW({back: false}));
nw_pillar.connect(nw_pillar_fall, r.bomb_trigger, new KW({back: false}));
sw_pillar.connect(sw_pillar_fall, r.bomb_trigger, new KW({back: false}));
entrance.connect([before_b_stairs, before_c_stairs], r.super_jump_sword, new KW({back: false}));
before_b_stairs.connect([entrance, before_c_stairs, east_ledge], r.super_jump_feather, new KW({back: false}));
before_b_stairs.connect([west_ledge, east_ledge], PEGASUS_BOOTS, new KW({back: false}));
spike_corridor.connect(nw_pillar, OR(r.shaq_jump, r.super_jump_feather), new KW({back: false}));
west_ledge.connect(before_d_stairs, r.boots_jump, new KW({back: false}));
after_d_stairs.connect([bombwall_pit, sw_pillar], r.sideways_block_push, new KW({back: false}));
after_d_stairs.connect(se_pillar, r.super_jump_feather, new KW({back: false}));
after_d_stairs.connect(bombwall_corridor, r.shaq_jump, new KW({back: false}));
post_cut_floor3.connect(pre_boss_stairs, r.super_jump_feather, new KW({back: false}));
pre_cut_boss_backdoor.connect(pre_cut_conveyor_area, AND(r.hookshot_clip_wall, r.super_jump_feather), new KW({back: false}));
post_cut_boss_backdoor.connect(post_cut_conveyor_area, AND(r.hookshot_clip_wall, r.super_jump_feather), new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect(before_a_stairs, OR(r.boots_superbump, r.boots_superpoke), new KW({back: AND(OR(r.super_jump_boots, r.zoomerang), r.zoomerang_shovel)}));
entrance.connect(west_ledge, r.super_bump, new KW({back: false}));
entrance.connect(east_ledge, AND(OR(r.super_jump_boots, r.zoomerang), r.shield_bump), new KW({back: false}));
entrance.connect([before_b_stairs, before_c_stairs], r.super_jump_feather);
entrance.connect(before_b_stairs, r.boots_superhop, new KW({back: true}));
before_b_stairs.connect(before_b_stairs_switch_range, r.sword_beam, new KW({back: false}));
before_b_stairs.connect(east_ledge, r.boots_superhop, new KW({back: false}));
before_c_stairs.connect([before_b_stairs, west_ledge], r.super_bump, new KW({back: false}));
ne_pillar.connect(se_pillar, OR(r.pit_buffer_itemless, r.hookshot_spam_pit));
se_pillar.connect(spike_corridor, AND(BOOMERANG, r.hookshot_clip_block), new KW({back: false}));
spike_corridor.connect(ne_pillar, r.pit_buffer_boots, new KW({back: OR(r.boots_superbump, AND(r.pit_buffer_itemless, r.super_jump_feather))}));
ne_pillar.connect(after_b_stairs, r.super_bump, new KW({back: false}));
spike_corridor.connect(se_pillar, r.boots_bonk_pit, new KW({back: false}));
after_d_stairs.connect(after_d_stairs_drop2, "D7_BALL", new KW({back: false}));
after_d_stairs.connect(sw_pillar, r.super_jump_boots, new KW({back: false}));
after_d_stairs.connect(se_pillar, r.boots_superhop, new KW({back: false}));
after_d_stairs.connect(se_pillar_switch_midrange, OR(AND(r.boots_bonk, SWORD), AND(r.super_jump_feather, HOOKSHOT), r.sword_beam), new KW({back: false}));
after_d_stairs.connect(se_pillar_switch_range, r.sword_beam, new KW({back: false}));
after_d_stairs.connect(keylock_ledge, AND(r.boots_superhop, r.shield_bump), new KW({back: false}));
for (location of iter([bombwall_pit, sw_pillar])) {
location.connect(after_d_stairs, r.zoomerang_shovel, new KW({back: false}));
}
bombwall_pit.connect(sw_pillar, r.pit_buffer_boots);
sw_pillar.connect(sw_pillar_toak_clear, new KW({back: false}));
post_cut_floor3.connect(pre_boss_stairs, r.boots_superhop, new KW({back: false}));
pre_cut_floor3.connect(pre_cut_conveyor_area, OR(r.super_bump, r.super_poke, r.boots_superbump, r.boots_superpoke), new KW({back: false}));
post_cut_floor3.connect(post_cut_conveyor_area, OR(r.super_bump, r.super_poke, r.boots_superbump, r.boots_superpoke), new KW({back: false}));
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon7 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop3, instrument;
entrance = new Location("D7 Entrance", new KW({dungeon: 7}));
boss_room = new Location("D7 Boss Room", new KW({dungeon: 7}));
boss_room_drop3 = new Location(new KW({dungeon: 7})).add(new HeartContainer(547));
instrument = new Location("D7 Instrument Room", new KW({dungeon: 7})).add(new Instrument(556));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[6]]}));
boss_room.connect([boss_room_drop3, instrument], r.boss_requirements[world_setup.boss_mapping[6]], new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeon8.py
class Dungeon8 {
constructor(...__a) {
const __kw = (__a.length && __a[__a.length - 1] instanceof KW) ? __a.pop() : {};
let options = __a.length > 0 ? __a[0] : ('options' in __kw ? __kw['options'] : undefined);
let world_setup = __a.length > 1 ? __a[1] : ('world_setup' in __kw ? __kw['world_setup'] : undefined);
let r = __a.length > 2 ? __a[2] : ('r' in __kw ? __kw['r'] : undefined);
let back_entrance_heartpiece = 'back_entrance_heartpiece' in __kw ? __kw['back_entrance_heartpiece'] : 0;
let entrance, lava_beamos_room, miniboss1_room, sw_zamboni_area, sw_zamboni_area_chest1, sw_zamboni_area_chest2, spark_pit_room, spark_pit_room_chest3, miniboss2_room, sw_vire_room, sw_vire_room_drop1, vacuum_room, vacuum_room_chest4, spark_pot_room, slime_trap_room, slime_trap_room_chest5, zamboni_pit_west, zamboni_pit_east, zamboni_pit_east_drop2, miniboss3_room, mimic_room, before_a_passage, after_a_passage, after_a_passage_owl1, pot_pit_room, pot_pit_room_doorway, pot_pit_room_chest6, after_e_passage, before_e_passage, pre_center_zamboni, before_b_passage, after_b_passage, before_c_passage, switch_room, switch_room_switch, pushblock_room, pushblock_room_chest7, bombwall_corridor, pre_center_keyblock, loop_ledge, peahat_area, heart_vire, before_g_passage, hidden_arrow_room, hidden_arrow_room_owl2, dark_east_zol, dark_east_spark, dark_center, dark_center_torches, dark_center_pre_keyblock, dark_west, before_d_passage, after_d_passage, miniboss_room, miniboss_cubby, rod_ledge, rod_ledge_chest8, dodongo_area, dodongo_area_drop3, pre_lava_ledge, lava_ledge, lava_ledge_chest9, slime_corridor, after_g_passage, after_f_stairs, after_f_stairs_chest10, before_f_stairs, taltal_passage, before_f_stairs_owl3, miniboss4_cubby, before_f_stairs_chest11, before_f_stairs_drop4, ledge_west_boss, ledge_west_boss_chest12, miniboss4_room, nw_zamboni_room, nw_zamboni_room_chest13, after_c_passage, boss_room, boss_room_drop5, instrument, taltal_chest, location;
entrance = new Location("D8 Entrance", new KW({dungeon: 8}));
lava_beamos_room = new Location("D8 Lava Beamos Room", new KW({dungeon: 8}));
miniboss1_room = new Location("D8 Hinox Room", new KW({dungeon: 8}));
sw_zamboni_area = new Location("D8 Zamboni Intersection", new KW({dungeon: 8}));
sw_zamboni_area_chest1 = new Location(new KW({dungeon: 8})).add(new DungeonChest(589));
sw_zamboni_area_chest2 = new Location(new KW({dungeon: 8})).add(new DungeonChest(582));
spark_pit_room = new Location("D8 Southwest Spark & Pit Room", new KW({dungeon: 8}));
spark_pit_room_chest3 = new Location(new KW({dungeon: 8})).add(new DungeonChest(597));
miniboss2_room = new Location("D8 Rolling Bones Room", new KW({dungeon: 8}));
sw_vire_room = new Location("D8 Southwest Vire Room", new KW({dungeon: 8}));
sw_vire_room_drop1 = new Location(new KW({dungeon: 8})).add(new DroppedKey(588));
vacuum_room = new Location("D8 Vacuum Room", new KW({dungeon: 8}));
vacuum_room_chest4 = new Location(new KW({dungeon: 8})).add(new DungeonChest(604));
spark_pot_room = new Location("D8 Sparks Hidden Button Room", new KW({dungeon: 8}));
slime_trap_room = new Location("D8 Lava Chest Room", new KW({dungeon: 8}));
slime_trap_room_chest5 = new Location(new KW({dungeon: 8})).add(new DungeonChest(601));
zamboni_pit_west = new Location("D8 West of Chasm Zamboni", new KW({dungeon: 8}));
zamboni_pit_east = new Location("D8 East of Chasm Zamboni", new KW({dungeon: 8}));
zamboni_pit_east_drop2 = new Location(new KW({dungeon: 8})).add(new DroppedKey(602));
miniboss3_room = new Location("D8 Smasher Room", new KW({dungeon: 8}));
mimic_room = new Location("D8 Mimic Room", new KW({dungeon: 8}));
before_a_passage = new Location("D8 Mimic Passageway Spawned", new KW({dungeon: 8}));
after_a_passage = new Location("D8 Beamos Hidden Button Room", new KW({dungeon: 8}));
after_a_passage_owl1 = new Location(new KW({dungeon: 8})).add(new OwlStatue(595));
pot_pit_room = new Location("D8 Pots & Pits Room", new KW({dungeon: 8}));
pot_pit_room_doorway = new Location("D8 Pots & Pits Room Door", new KW({dungeon: 8}));
pot_pit_room_chest6 = new Location(new KW({dungeon: 8})).add(new DungeonChest(607));
after_e_passage = new Location("D8 Pots & Pits Room Stairs", new KW({dungeon: 8}));
before_e_passage = new Location("D8 Staircase Below Three Peahats", new KW({dungeon: 8}));
pre_center_zamboni = new Location("D8 North of Entrance", new KW({dungeon: 8}));
before_b_passage = new Location("D8 Staircase by Center Zamboni", new KW({dungeon: 8}));
after_b_passage = new Location("D8 Before Cueball", new KW({dungeon: 8}));
before_c_passage = new Location("D8 Before Passage to Boss", new KW({dungeon: 8}));
switch_room = new Location("D8 Switch Room", new KW({dungeon: 8}));
switch_room_switch = new Location("D8 Switch", new KW({dungeon: 8})).add(new KeyLocation("SWITCH8"));
pushblock_room = new Location("D8 Pushblock Chest Area", new KW({dungeon: 8}));
pushblock_room_chest7 = new Location(new KW({dungeon: 8})).add(new DungeonChest(591));
bombwall_corridor = new Location("D8 Bombwall Corridor", new KW({dungeon: 8}));
pre_center_keyblock = new Location("D8 Before Central Keyblock", new KW({dungeon: 8}));
loop_ledge = new Location("D8 Useless Ledge", new KW({dungeon: 8}));
peahat_area = new Location("D8 Peahat Area", new KW({dungeon: 8}));
heart_vire = new Location("D8 Floating Heart & Vire Area", new KW({dungeon: 8}));
before_g_passage = new Location("D8 Blade Room", new KW({dungeon: 8}));
hidden_arrow_room = new Location("Hidden Arrow Room", new KW({dungeon: 8}));
hidden_arrow_room_owl2 = new Location(new KW({dungeon: 8})).add(new OwlStatue(581));
dark_east_zol = new Location("D8 Dark East (Zol Side)", new KW({dungeon: 8}));
dark_east_spark = new Location("D8 Dark East (Spark Side)", new KW({dungeon: 8}));
dark_center = new Location("D8 Dark Center", new KW({dungeon: 8}));
dark_center_torches = new Location("D8 Dark Between Torches", new KW({dungeon: 8}));
dark_center_pre_keyblock = new Location("D8 Dark CBefore Keyblock", new KW({dungeon: 8}));
dark_west = new Location("D8 Dark West", new KW({dungeon: 8}));
before_d_passage = new Location("D8 Dark Room Staircase", new KW({dungeon: 8}));
after_d_passage = new Location("D8 Staircase by Blaino", new KW({dungeon: 8}));
miniboss_room = new Location("D8 Blaino Room", new KW({dungeon: 8}));
miniboss_cubby = new Location("D8 Before Pegs After Blaino", new KW({dungeon: 8}));
rod_ledge = new Location("D8 Blaino Reward Ledge", new KW({dungeon: 8}));
rod_ledge_chest8 = new Location(new KW({dungeon: 8})).add(new DungeonChest(567));
dodongo_area = new Location("D8 Dodongo Area", new KW({dungeon: 8}));
dodongo_area_drop3 = new Location(new KW({dungeon: 8})).add(new DroppedKey(574));
pre_lava_ledge = new Location("D8 Ledge West of Dodongos", new KW({dungeon: 8}));
lava_ledge = new Location("D8 Lava Ledge", new KW({dungeon: 8}));
lava_ledge_chest9 = new Location(new KW({dungeon: 8})).add(new DungeonChest(565));
slime_corridor = new Location("D8 Corridor by Lava Ledge Chest", new KW({dungeon: 8}));
after_g_passage = new Location("D8 North Refill Room", new KW({dungeon: 8}));
after_f_stairs = new Location("D8 Ledge Above Dodongos", new KW({dungeon: 8}));
after_f_stairs_chest10 = new Location(new KW({dungeon: 8})).add(new DungeonChest(573));
before_f_stairs = new Location("D8 Northwest Area", new KW({dungeon: 8}));
taltal_passage = new Location("D8 Tal Tal Connector");
before_f_stairs_owl3 = new Location(new KW({dungeon: 8})).add(new OwlStatue(577));
miniboss4_cubby = new Location("D8 Cubby Before Cueball", new KW({dungeon: 8}));
before_f_stairs_chest11 = new Location(new KW({dungeon: 8})).add(new DungeonChest(576));
before_f_stairs_drop4 = new Location(new KW({dungeon: 8})).add(new DroppedKey(577));
ledge_west_boss = new Location("D8 Ledge by NW Exit", new KW({dungeon: 8}));
ledge_west_boss_chest12 = new Location(new KW({dungeon: 8})).add(new DungeonChest(570));
miniboss4_room = new Location("D8 Cueball Room", new KW({dungeon: 8}));
nw_zamboni_room = new Location("D8 Two Torch Zamboni Puzzle", new KW({dungeon: 8}));
nw_zamboni_room_chest13 = new Location(new KW({dungeon: 8})).add(new DungeonChest(562));
after_c_passage = new Location("Outside Boss Door", new KW({dungeon: 8}));
boss_room = new Location("D8 Boss Room", new KW({dungeon: 8}));
boss_room_drop5 = new Location(new KW({dungeon: 8})).add(new HeartContainer(564));
instrument = new Location("D8 Instrument Room", new KW({dungeon: 8})).add(new Instrument(560));
taltal_passage.connect([before_f_stairs, after_f_stairs]);
if (truthy((back_entrance_heartpiece != null))) {
taltal_chest = new Location().add(new HeartPiece(back_entrance_heartpiece));
taltal_passage.connect(taltal_chest, new KW({back: false}));
}
entrance.connect([lava_beamos_room, spark_pot_room], r.enemy_requirements["VIRE"], new KW({back: false}));
lava_beamos_room.connect(entrance, new KW({back: false}));
lava_beamos_room.connect(miniboss1_room, r.enemy_requirements["SNAKE"], new KW({back: null}));
miniboss1_room.connect(sw_zamboni_area, r.miniboss_requirements["HINOX"], new KW({back: null}));
sw_zamboni_area.connect([sw_zamboni_area_chest1, miniboss2_room], new KW({back: false}));
sw_zamboni_area.connect(sw_zamboni_area_chest2, MAGIC_ROD, new KW({back: false}));
sw_zamboni_area.connect(spark_pit_room, OR(HOOKSHOT, FEATHER), new KW({back: false}));
spark_pit_room.connect(spark_pit_room_chest3, new KW({back: false}));
miniboss2_room.connect([sw_vire_room, vacuum_room, sw_zamboni_area], r.miniboss_requirements["ROLLING_BONES"], new KW({back: false}));
sw_vire_room.connect(sw_vire_room_drop1, r.attack_hookshot_no_bomb, new KW({back: false}));
vacuum_room.connect([vacuum_room_chest4, entrance], new KW({back: false}));
spark_pot_room.connect([entrance, slime_trap_room, mimic_room], POWER_BRACELET, new KW({back: false}));
slime_trap_room.connect([slime_trap_room_chest5, spark_pot_room], new KW({back: false}));
slime_trap_room.connect(zamboni_pit_west, FEATHER, new KW({back: OR(FEATHER, HOOKSHOT)}));
mimic_room.connect(spark_pot_room, new KW({back: false}));
mimic_room.connect(before_a_passage, r.enemy_requirements["MIMIC"], new KW({back: null}));
before_a_passage.connect(after_a_passage, FEATHER);
zamboni_pit_east.connect([zamboni_pit_east_drop2, zamboni_pit_west, miniboss3_room], new KW({back: false}));
switch_room.connect([zamboni_pit_east, before_c_passage], BOMB);
switch_room.connect(switch_room_switch, r.hit_switch, new KW({back: false}));
miniboss3_room.connect([zamboni_pit_east, after_a_passage, pot_pit_room_doorway], r.miniboss_requirements["SMASHER"], new KW({back: false}));
after_a_passage.connect(miniboss3_room, POWER_BRACELET, new KW({back: false}));
pot_pit_room_doorway.connect(miniboss3_room, AND(OR(FEATHER, POWER_BRACELET), r.enemy_requirements["SNAKE"]), new KW({back: false}));
pot_pit_room_doorway.connect(pot_pit_room, OR(FEATHER, POWER_BRACELET));
pot_pit_room.connect(pot_pit_room_chest6, new KW({back: false}));
pot_pit_room.connect(after_e_passage, POWER_BRACELET);
entrance.connect(pre_center_zamboni, FEATHER);
pre_center_zamboni.connect([bombwall_corridor, before_e_passage, pre_center_keyblock, loop_ledge, before_c_passage, before_b_passage], new KW({back: false}));
before_b_passage.connect(spark_pot_room, new KW({back: false}));
before_c_passage.connect(slime_trap_room, new KW({back: false}));
bombwall_corridor.connect(pre_center_zamboni, FEATHER, new KW({back: false}));
bombwall_corridor.connect(before_e_passage, BOMB);
bombwall_corridor.connect(pushblock_room, new KW({back: false}));
pushblock_room.connect(pushblock_room_chest7, new KW({back: false}));
pre_center_keyblock.connect(loop_ledge, FEATHER, new KW({back: false}));
loop_ledge.connect(before_c_passage, new KW({back: false}));
pre_center_keyblock.connect([heart_vire, peahat_area], FOUND(KEY8, 1));
peahat_area.connect(before_e_passage, new KW({back: false}));
before_e_passage.connect(after_e_passage, FEATHER);
heart_vire.connect(before_g_passage, FOUND(KEY8, 2));
before_g_passage.connect(hidden_arrow_room, new KW({back: false}));
before_g_passage.connect(after_g_passage, AND(FEATHER, HOOKSHOT));
hidden_arrow_room.connect(dodongo_area, r.enemy_requirements["HIDING_ZOL"], new KW({back: null}));
hidden_arrow_room.connect(dark_east_spark, BOMB);
dark_east_spark.connect(dark_east_zol, FEATHER);
dark_east_zol.connect(dark_center, FOUND(KEY8, 4));
peahat_area.connect([dark_center, dark_west], AND(BOW, BOMB, FEATHER), new KW({back: AND(BOMB, FEATHER)}));
dark_center.connect(dark_west, r.enemy_requirements["SNAKE"], new KW({back: AND(r.enemy_requirements["SNAKE"], r.enemy_requirements["PEAHAT"])}));
dark_west.connect(dark_center_torches, FOUND(KEY8, 3));
for (location of iter([dark_center_torches, dark_center_pre_keyblock])) {
location.connect(dark_center, null, new KW({back: false}));
}
dark_west.connect(before_f_stairs, AND(BOMB, FEATHER), new KW({back: AND(BOW, BOMB, FEATHER)}));
dark_center_torches.connect(dark_center_pre_keyblock, HOOKSHOT);
dark_center_pre_keyblock.connect(before_d_passage, FOUND(KEY8, 7));
before_d_passage.connect(after_d_passage, FEATHER);
after_d_passage.connect(miniboss_room);
miniboss_room.connect([miniboss_cubby, entrance], r.miniboss_requirements[world_setup.miniboss_mapping[7]], new KW({back: false}));
miniboss_cubby.connect(rod_ledge, "SWITCH8", new KW({back: false}));
rod_ledge.connect(rod_ledge_chest8, new KW({back: false}));
dodongo_area.connect(dodongo_area_drop3, r.enemy_requirements["GIBDO"], new KW({back: false}));
dodongo_area.connect(pre_lava_ledge, FEATHER);
pre_lava_ledge.connect([slime_corridor, after_g_passage], new KW({back: false}));
pre_lava_ledge.connect(lava_ledge, HOOKSHOT, new KW({back: false}));
lava_ledge.connect([lava_ledge_chest9, after_g_passage], new KW({back: false}));
after_f_stairs.connect(after_f_stairs_chest10, r.miniboss_requirements["DODONGO"], new KW({back: false}));
after_f_stairs.connect(dodongo_area, new KW({back: false}));
slime_corridor.connect(before_f_stairs, FOUND(KEY8, 4));
before_f_stairs.connect([before_f_stairs_chest11, sw_zamboni_area], new KW({back: false}));
before_f_stairs.connect(before_f_stairs_drop4, BOW, new KW({back: false}));
before_f_stairs.connect(miniboss4_cubby, AND(r.enemy_requirements["VIRE"], AND(r.enemy_requirements["SNAKE"])), new KW({back: null}));
before_f_stairs.connect(peahat_area, FEATHER, new KW({back: false}));
miniboss4_cubby.connect(ledge_west_boss, HOOKSHOT, new KW({back: false}));
ledge_west_boss.connect(ledge_west_boss_chest12, new KW({back: false}));
before_b_passage.connect(after_b_passage, AND(FEATHER, MAGIC_ROD), new KW({back: MAGIC_ROD}));
after_b_passage.connect(miniboss4_cubby, new KW({back: false}));
after_b_passage.connect(miniboss4_room, FOUND(KEY8, 7), new KW({back: false}));
miniboss4_room.connect(nw_zamboni_room, AND(FEATHER, r.miniboss_requirements["CUE_BALL"]), new KW({back: false}));
nw_zamboni_room.connect(nw_zamboni_room_chest13, new KW({back: false}));
before_c_passage.connect(after_c_passage, AND(FEATHER, MAGIC_ROD), new KW({back: MAGIC_ROD}));
after_c_passage.connect(boss_room, NIGHTMARE_KEY8, new KW({back: false}));
boss_room.connect(boss_room_drop5, r.boss_requirements[world_setup.boss_mapping[7]], new KW({back: false}));
boss_room.connect(instrument, AND(FEATHER, r.boss_requirements[world_setup.boss_mapping[7]]), new KW({back: false}));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
after_a_passage.connect(after_a_passage_owl1, STONE_BEAK8);
hidden_arrow_room.connect(hidden_arrow_room_owl2, STONE_BEAK8);
before_f_stairs.connect(before_f_stairs_owl3, STONE_BEAK8);
}
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
zamboni_pit_west.connect(zamboni_pit_east, r.tight_jump, new KW({back: false}));
after_a_passage.connect(before_a_passage, r.damage_boost, new KW({back: false}));
pot_pit_room_doorway.connect(pot_pit_room, r.boots_bonk_pit);
pot_pit_room_doorway.connect(miniboss3_room, OR(r.throw_pot, AND(FEATHER, r.shield_bump)), new KW({back: false}));
peahat_area.connect(heart_vire, r.tight_jump);
peahat_area.connect([dark_center, dark_west], AND(BOMB, FEATHER), new KW({back: false}));
dodongo_area.connect(dodongo_area_drop3, OR(HOOKSHOT, MAGIC_ROD), new KW({back: false}));
before_f_stairs.connect(dark_west, AND(BOMB, FEATHER), new KW({back: false}));
before_f_stairs.connect(miniboss4_cubby, r.throw_pot, new KW({back: false}));
before_f_stairs.connect(sw_vire_room_drop1, AND(r.miniboss_requirements["ROLLING_BONES"], r.enemy_requirements["VIRE"]), new KW({back: false}));
}
if (truthy(((options.logic === "glitched") || (options.logic === "hell")))) {
sw_zamboni_area.connect(spark_pit_room, AND(r.pit_buffer_itemless, r.diagonal_walk), new KW({back: false}));
after_e_passage.connect(pot_pit_room, AND(r.hookshot_clip_wall, r.super_jump_feather), new KW({back: false}));
before_e_passage.connect(peahat_area, r.sideways_block_push, new KW({back: false}));
before_e_passage.connect(bombwall_corridor, r.super_jump_feather, new KW({back: false}));
for (location of iter([before_e_passage, pre_center_keyblock, loop_ledge, before_c_passage, before_b_passage])) {
location.connect(pre_center_zamboni, r.jesus_jump, new KW({back: false}));
}
peahat_area.connect(before_f_stairs, r.jesus_jump, new KW({back: false}));
before_c_passage.connect(loop_ledge, r.super_jump_feather, new KW({back: false}));
loop_ledge.connect([heart_vire, pre_center_keyblock], r.super_jump_feather, new KW({back: false}));
pre_center_keyblock.connect([loop_ledge, heart_vire], r.super_jump_feather, new KW({back: false}));
dark_center.connect([dark_center_torches, dark_center_pre_keyblock], r.super_jump_feather, new KW({back: false}));
dark_center.connect(dark_east_zol, r.hookshot_clip_block, new KW({back: false}));
dark_center_torches.connect(before_d_passage, r.bookshot, new KW({back: false}));
miniboss_cubby.connect(rod_ledge, r.super_jump_feather, new KW({back: false}));
slime_corridor.connect([before_f_stairs, after_g_passage], r.jesus_jump);
miniboss4_cubby.connect(after_b_passage, r.super_jump_feather);
for (location of iter([after_g_passage, slime_corridor])) {
location.connect(lava_ledge, AND(r.jesus_jump, r.super_jump_feather), new KW({back: false}));
}
dodongo_area.connect(after_f_stairs, r.super_jump_feather, new KW({back: false}));
dodongo_area.connect(after_f_stairs_chest10, AND(r.miniboss_requirements["DODONGO"], r.super_jump_feather), new KW({back: false}));
before_f_stairs.connect(after_c_passage, r.super_jump_feather, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
entrance.connect([lava_beamos_room, pre_center_zamboni], AND(r.jesus_buffer, r.lava_swim_sword), new KW({back: false}));
entrance.connect(lava_beamos_room, r.jesus_jump, new KW({back: false}));
before_a_passage.connect(after_a_passage, OR(r.bracelet_bounce_2d_spikepit, r.boots_bonk_2d_hell), new KW({back: false}));
after_e_passage.connect(pot_pit_room, OR(r.shaq_jump, AND(r.hookshot_clip_wall, r.hookshot_clip_block, r.hookshot_over_pit)), new KW({back: r.zoomerang}));
pot_pit_room_doorway.connect(pot_pit_room, r.pit_buffer_itemless, new KW({back: r.hookshot_spam_pit}));
pot_pit_room_doorway.connect(miniboss3_room, OR(AND(r.hookshot_spam_pit, r.enemy_requirements["SNAKE"]), AND(r.boots_bonk_pit, r.shield_bump)), new KW({back: false}));
after_e_passage.connect(before_e_passage, r.boots_bonk, new KW({back: false}));
zamboni_pit_west.connect(slime_trap_room, AND(r.boots_bonk, r.jesus_buffer), new KW({back: r.boots_bonk_lava}));
zamboni_pit_west.connect(zamboni_pit_east, AND(r.hookshot_spam_pit, r.hookshot_over_pit), new KW({back: false}));
before_f_stairs.connect(peahat_area, AND(r.boots_bonk, r.jesus_buffer), new KW({back: false}));
peahat_area.connect(before_f_stairs, AND(r.jesus_buffer, r.lava_swim), new KW({back: false}));
for (location of iter([before_e_passage, pre_center_keyblock, loop_ledge, before_c_passage, before_b_passage])) {
location.connect(pre_center_zamboni, r.jesus_buffer, new KW({back: false}));
}
before_b_passage.connect(loop_ledge, HOOKSHOT, new KW({back: false}));
loop_ledge.connect(heart_vire, r.hookshot_clip_block, new KW({back: false}));
before_g_passage.connect(after_g_passage, AND(HOOKSHOT, r.damage_boost_special, "TOADSTOOL2"), new KW({back: false}));
before_f_stairs.connect(dark_west, AND(BOMB, r.jesus_buffer, r.lava_swim), new KW({back: false}));
for (location of iter([dark_west, dark_center])) {
location.connect(peahat_area, AND(BOMB, r.jesus_buffer), new KW({back: false}));
}
dark_west.connect(before_f_stairs, AND(BOMB, r.hookshot_wrap, r.jesus_buffer), new KW({back: false}));
dark_east_zol.connect(dark_east_spark, OR(r.hookshot_spam_pit, r.boots_bonk));
dark_center.connect(before_d_passage, AND(r.super_jump_feather, r.shield_bump), new KW({back: false}));
dark_center_pre_keyblock.connect(before_d_passage, r.zoomerang_shovel, new KW({back: false}));
before_d_passage.connect(after_d_passage, r.boots_bonk_2d_hell);
dodongo_area.connect(dodongo_area_drop3, AND(FEATHER, SHIELD), new KW({back: false}));
dodongo_area.connect(pre_lava_ledge, r.boots_bonk);
pre_lava_ledge.connect(lava_ledge, r.super_jump_feather);
slime_corridor.connect(before_f_stairs, AND(r.jesus_buffer, r.lava_swim));
before_b_passage.connect(after_b_passage, AND(r.boots_bonk_2d_hell, MAGIC_ROD), new KW({back: false}));
before_f_stairs.connect(ledge_west_boss, r.super_bump, new KW({back: false}));
miniboss4_room.connect(nw_zamboni_room, AND(r.boots_bonk, r.jesus_buffer, r.miniboss_requirements["CUE_BALL"]), new KW({back: false}));
before_c_passage.connect(after_c_passage, AND(r.boots_bonk_2d_hell, MAGIC_ROD), new KW({back: false}));
after_c_passage.connect(before_f_stairs, AND(r.jesus_jump, r.zoomerang), new KW({back: false}));
boss_room.connect(instrument, AND(r.boots_bonk_lava, r.boss_requirements[world_setup.boss_mapping[7]]), new KW({back: false}));
if (truthy(((options.overworld !== "alttp") && (options.overworld !== "dungeondive")))) {
before_a_passage.connect(after_a_passage, r.toadstool_bounce_2d_spikepit, new KW({back: false}));
}
}
this.entrance = entrance;
this.final_room = instrument;
}
}
class NoDungeon8 {
constructor(options, world_setup, r) {
let entrance, boss_room, boss_room_drop5, instrument;
entrance = new Location("D8 Entrance", new KW({dungeon: 8}));
boss_room = new Location("D8 Boss Room", new KW({dungeon: 8}));
boss_room_drop5 = new Location(new KW({dungeon: 8})).add(new HeartContainer(564));
instrument = new Location("D8 Instrument Room", new KW({dungeon: 8})).add(new Instrument(560));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[7]]}));
boss_room.connect(boss_room_drop5, r.boss_requirements[world_setup.boss_mapping[7]], new KW({back: false}));
boss_room.connect(instrument, AND(FEATHER, r.boss_requirements[world_setup.boss_mapping[7]]), new KW({back: false}));
this.entrance = entrance;
}
}
// ===== logic/dungeonColor.py
class DungeonColor {
constructor(options, world_setup, r) {
let entrance, main_room, main_room_chest1, main_room_chest2, camo_pit_room, bone_putter_room, bone_putter_room_chest3, main_room_drop1, main_room_owl1, main_room_owl2, ne_miniboss, ne_miniboss_chest4, center_miniboss, button_room, button_north, north_room_chest5, north_room_drop2, button_west, west_room_owl3, fourzol_room, switch_room, pre_boss, boss_room, fairy_rewards;
entrance = new Location("D0 Entrance", new KW({dungeon: 0}));
main_room = new Location("D0 Main Area", new KW({dungeon: 0}));
main_room_chest1 = new Location(new KW({dungeon: 0})).add(new DungeonChest(783));
main_room_chest2 = new Location(new KW({dungeon: 0})).add(new DungeonChest(785));
camo_pit_room = new Location("D0 Camo Pit Room", new KW({dungeon: 0}));
bone_putter_room = new Location("D0 Bone Putter Room", new KW({dungeon: 0}));
bone_putter_room_chest3 = new Location(new KW({dungeon: 0})).add(new DungeonChest(788));
main_room_drop1 = new Location(new KW({dungeon: 0})).add(new DroppedKey(776));
main_room_owl1 = new Location(new KW({dungeon: 0})).add(new OwlStatue(783));
main_room_owl2 = new Location(new KW({dungeon: 0})).add(new OwlStatue(776));
ne_miniboss = new Location("D0 NE Miniboss", new KW({dungeon: 0}));
ne_miniboss_chest4 = new Location(new KW({dungeon: 0})).add(new DungeonChest(770));
center_miniboss = new Location("D0 Center Miniboss", new KW({dungeon: 0}));
button_room = new Location("D0 Hidden Button Room", new KW({dungeon: 0}));
button_north = new Location("D0 Bullshit Room", new KW({dungeon: 0}));
north_room_chest5 = new Location(new KW({dungeon: 0})).add(new DungeonChest(774));
north_room_drop2 = new Location(new KW({dungeon: 0})).add(new DroppedKey(775));
button_west = new Location("D0 3x3 Puzzle Room", new KW({dungeon: 0}));
west_room_owl3 = new Location(new KW({dungeon: 0})).add(new OwlStatue(778));
fourzol_room = new Location("D0 Four Zol Room", new KW({dungeon: 0}));
switch_room = new Location("D0 Room Before Boss", new KW({dungeon: 0}));
pre_boss = new Location("D0 Outside Boss Door", new KW({dungeon: 0}));
boss_room = new Location("D0 Boss Room", new KW({dungeon: 0}));
fairy_rewards = new Location("D0 Fairy Room", new KW({dungeon: 0})).add(new TunicFairy(0), new TunicFairy(1));
if (truthy(((options.owlstatues === "both") || (options.owlstatues === "dungeon")))) {
main_room.connect(main_room_owl1, STONE_BEAK0, new KW({back: false}));
main_room.connect(main_room_owl2, STONE_BEAK0, new KW({back: false}));
button_west.connect(west_room_owl3, STONE_BEAK0, new KW({back: false}));
}
entrance.connect(main_room, AND(r.enemy_requirements["COLOR_GHOUL_GREEN"], r.enemy_requirements["COLOR_GHOUL_RED"]), new KW({back: false}));
main_room.connect([main_room_chest1, main_room_drop1], r.hit_switch_color, new KW({back: false}));
main_room.connect(main_room_chest2, AND(POWER_BRACELET, r.attack_hookshot), new KW({back: false}));
main_room.connect(camo_pit_room, new KW({back: false}));
main_room.connect(ne_miniboss, FOUND(KEY0, 3), new KW({back: false}));
main_room.connect(center_miniboss, FOUND(KEY0, 2), new KW({back: false}));
camo_pit_room.connect(bone_putter_room, AND(r.enemy_requirements["COLOR_GHOUL_GREEN"], r.enemy_requirements["COLOR_GHOUL_RED"]), new KW({back: false}));
bone_putter_room.connect([main_room, bone_putter_room_chest3], new KW({back: false}));
ne_miniboss.connect(ne_miniboss_chest4, r.miniboss_requirements[world_setup.miniboss_mapping["c2"]], new KW({back: false}));
center_miniboss.connect(button_room, r.miniboss_requirements[world_setup.miniboss_mapping["c1"]], new KW({back: false}));
button_room.connect([button_north, button_west], POWER_BRACELET, new KW({back: false}));
button_north.connect(north_room_chest5, AND(r.enemy_requirements["ZOL"], r.enemy_requirements["HIDING_ZOL"]), new KW({back: false}));
button_north.connect(north_room_drop2, AND(r.attack_hookshot, POWER_BRACELET), new KW({back: false}));
button_west.connect(fourzol_room, r.hit_switch_color, new KW({back: false}));
fourzol_room.connect(switch_room, FOUND(KEY0, 3), new KW({back: false}));
switch_room.connect(pre_boss, OR(r.hit_switch, AND(PEGASUS_BOOTS, FEATHER)), new KW({back: false}));
pre_boss.connect(boss_room, NIGHTMARE_KEY0, new KW({back: false}));
boss_room.connect(fairy_rewards, r.boss_requirements[world_setup.boss_mapping[8]], new KW({back: false}));
if (truthy(((options.logic === "hard") || (options.logic === "glitched") || (options.logic === "hell")))) {
entrance.connect(main_room, r.throw_pot, new KW({back: false}));
main_room.connect(main_room_chest2, r.attack_hookshot_no_bomb, new KW({back: false}));
camo_pit_room.connect(bone_putter_room, r.throw_pot, new KW({back: false}));
button_north.connect(north_room_chest5, r.throw_pot, new KW({back: false}));
switch_room.connect(pre_boss, r.tight_jump, new KW({back: false}));
}
if (truthy((options.logic === "hell"))) {
main_room.connect(main_room_chest2, OR(BOMB, r.shield_bump), new KW({back: false}));
button_north.connect(north_room_drop2, OR(BOMB, r.shield_bump), new KW({back: false}));
}
this.entrance = entrance;
this.final_room = fairy_rewards;
}
}
class NoDungeonColor {
constructor(options, world_setup, r) {
let entrance, boss_room, fairy_rewards;
entrance = new Location("D0 Entrance", new KW({dungeon: 0}));
boss_room = new Location("D0 Boss Room", new KW({dungeon: 0}));
fairy_rewards = new Location("D0 Fairy Room", new KW({dungeon: 0})).add(new TunicFairy(0), new TunicFairy(1));
entrance.connect(boss_room, new KW({back: r.boss_requirements[world_setup.boss_mapping[8]]}));
boss_room.connect(fairy_rewards, r.boss_requirements[world_setup.boss_mapping[8]], new KW({back: false}));
this.entrance = entrance;
}
}
// ---------- Colle : WorldSetup, Logic, Explorer, correctifs de Magpie ----------
class VanillaItem extends ItemInfo { constructor(room) { super(room); } }
class VanillaHint extends ItemInfo {
  constructor(id) { super(0); this.id = id; }
  get nameId() { return this.id; }
}
class LogicHint extends ItemInfo {
  constructor(name) { super(0); this.name = name; }
  get nameId() { return this.name; }
}

const START_LOCATIONS = ["phone_d8", "rooster_house", "writes_phone", "castle_phone", "photo_house", "start_house",
  "prairie_right_phone", "banana_seller", "prairie_low_phone", "animal_phone"];

class WorldSetup {
  constructor() {
    this.entrance_mapping = {};
    for (const k of Object.keys(ENTRANCE_INFO)) { this.entrance_mapping[k] = k + ":inside"; this.entrance_mapping[k + ":inside"] = k; }
    this.boss_mapping = range(9);
    this.miniboss_mapping = { 0: "ROLLING_BONES", 1: "HINOX", 2: "DODONGO", 3: "CUE_BALL", 4: "GHOMA", 5: "SMASHER", 6: "GRIM_CREEPER", 7: "BLAINO",
      c1: "AVALAUNCH", c2: "GIANT_BUZZ_BLOB", moblin_cave: "MOBLIN_KING", armos_temple: "ARMOS_KNIGHT" };
    this.goal = "vanilla";
    this.goal_count = 8;
    this.multichest = RUPEES_20;
    this.map = null;
    this.dungeon_chain = null;
  }
}

class Explorer {
  constructor() { this.inventory = {}; this.visited = new Set(); this.todo = []; }
  getAccessableLocations() { return this.visited; }
  visit(location) { this._visit(location); while (this._process()); }
  _visit(location) {
    // version itérative (la récursion de l'original est profonde)
    const stack = [location];
    while (stack.length) {
      const loc = stack.pop();
      if (this.visited.has(loc)) continue;
      this.visited.add(loc);
      for (const ii of loc.items) this.addItem(ii.item);
      for (const [target, req] of loc.connections) {
        if (this.visited.has(target)) continue;
        if (this.testRequirements(req)) stack.push(target);
        else this.todo.push([target, req]);
      }
    }
  }
  _process() {
    this.todo = this.todo.filter(n => !this.visited.has(n[0]));
    for (const [target, req] of this.todo) {
      if (!this.visited.has(target) && this.testRequirements(req)) { this._visit(target); return true; }
    }
    return false;
  }
  addItem(item, count = 1) {
    if (item === null || item === undefined) return;
    if (item.startsWith("RUPEES_")) this.inventory.RUPEES = (this.inventory.RUPEES || 0) + parseInt(item.slice(7), 10) * count;
    else this.inventory[item] = (this.inventory[item] || 0) + count;
  }
  testRequirements(req) {
    if (typeof req === "string") return req !== "UNSET" && req in this.inventory;
    if (req === null || req === undefined || req === true) return true;
    if (req === false) return false;
    return !!req.test(this.inventory);
  }
}

class Logic {
  constructor(options, setup, r) {
    this.world_setup = setup;
    this.requirements_settings = r || new RequirementsSettings(options);
    r = this.requirements_settings;
    let world;
    if (options.overworld === "dungeondive") world = new DungeonDiveOverworld(options, r);
    else world = new World(options, setup, r);

    const D = options.overworld === "nodungeons"
      ? [NoDungeon1, NoDungeon2, NoDungeon3, NoDungeon4, NoDungeon5, NoDungeon6, NoDungeon7, NoDungeon8, NoDungeonColor]
      : [Dungeon1, Dungeon2, Dungeon3, Dungeon4, Dungeon5, Dungeon6, Dungeon7, Dungeon8, DungeonColor];
    ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d0"].forEach((n, i) => {
      world.updateIndoorLocation(n, new D[i](options, setup, r).entrance);
    });

    for (const [source, target0] of Object.entries(setup.entrance_mapping)) {
      let target = target0;
      const se = world.entrances[source];
      if (!se || !se.location) continue;
      let te = world.entrances[target];
      const cyc = new Set([target]);
      while (te && te.location === null) {
        target = setup.entrance_mapping[target];
        if (cyc.has(target)) break;
        cyc.add(target);
        te = world.entrances[target];
      }
      if (te && te.location && te.location !== se.location) {
        if (se.requirement !== null && te.requirement !== null) se.location.connect(te.location, AND(se.requirement, te.requirement), new KW({ back: false }));
        else if (se.requirement !== null) se.location.connect(te.location, se.requirement, new KW({ back: false }));
        else se.location.connect(te.location, te.requirement, new KW({ back: false }));
        if (se.enterIsSet()) {
          const er = te.exitIsSet() ? te.one_way_exit_requirement : te.requirement;
          se.location.connect(te.location, AND(er, se.one_way_enter_requirement), new KW({ back: false }));
        }
        if (te.exitIsSet()) {
          const nr = se.enterIsSet() ? se.one_way_enter_requirement : se.requirement;
          se.location.connect(te.location, AND(nr, te.one_way_exit_requirement), new KW({ back: false }));
        }
      }
    }

    let egg_trigger = AND(OCARINA, SONG1);
    if (options.logic === "glitched" || options.logic === "hell") egg_trigger = OR(AND(OCARINA, SONG1), BOMB);
    const goal = setup.goal;
    if (goal === "seashells") world.nightmare.connect(world.egg, COUNT(SEASHELL, 20));
    else if (["raft", "bingo", "bingo-double", "bingo-triple", "bingo-full", "maze"].includes(goal)) world.nightmare.connect(world.egg, egg_trigger);
    else if (typeof goal === "string" && goal.startsWith("=")) world.nightmare.connect(world.egg, AND(egg_trigger, ...[...goal.slice(1)].map(c => "INSTRUMENT" + c)));
    else if (goal === "open") world.nightmare.connect(world.egg, null);
    else if (setup.goal_count === 0) world.nightmare.connect(world.egg, egg_trigger);
    else if (setup.goal_count === 8) world.nightmare.connect(world.egg, AND(egg_trigger, INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8));
    else world.nightmare.connect(world.egg, AND(egg_trigger, COUNTS([INSTRUMENT1, INSTRUMENT2, INSTRUMENT3, INSTRUMENT4, INSTRUMENT5, INSTRUMENT6, INSTRUMENT7, INSTRUMENT8], setup.goal_count)));

    if (options.dungeon_keys === "removed") for (let n = 0; n < 9; n++) for (let c = 0; c < 9; c++) world.start.add(new KeyLocation("KEY" + n));
    if (options.nightmare_keys === "removed") for (let n = 0; n < 9; n++) world.start.add(new KeyLocation("NIGHTMARE_KEY" + n));
    if (options.dungeon_beaks === "removed") for (let n = 0; n < 9; n++) world.start.add(new KeyLocation("STONE_BEAK" + n));

    this.world = world;
    this.start = world.start;
    this.windfish = world.windfish;
    this.location_list = [];
    this.iteminfo_list = [];
    const seen = new Set(), stack = [this.start];
    while (stack.length) {
      const loc = stack.pop();
      if (seen.has(loc)) continue;
      seen.add(loc);
      this.location_list.push(loc);
      for (const ii of loc.items) this.iteminfo_list.push(ii);
      for (let i = loc.connections.length - 1; i >= 0; i--) stack.push(loc.connections[i][0]);
    }
    for (const ii of this.iteminfo_list) ii.configure(options);
  }
}

// ---------- Correctifs « tracker » (trackerLogic.py de Magpie) ----------
const T = { fishing_item: "0x2B1", trendy: "Trendy Shop", mabe: "Mabe Village", witch: "Witch's Hut", raft_game: "0x05C",
  d0_entrance: "D0 Entrance", d2_pit_chest: "0x139", d2_outside_boo: "0x126", d4_tektite_crystal: "0x17B", d4_right_of_entrance: "0x178",
  d8_pot: "D8 Entrance", d8_cracked_floor: "0x23E", d8_lava_ledge: "0x235", d8_upper_center: "D8 Dodongo Area", fisher: "0x2F5-Trade",
  bay_water: "Bay Water", animal_village: "Animal Village", ukuku: "Ukuku Prairie", angler_keyhole: "Near D4 Keyhole",
  kanalet_side: "Next to Kanalet", bird_cave: "Bird Cave", desert: "Desert", fire_cave_north: "Fire Cave North",
  fire_cave_south: "Fire Cave South", damp_pit: "Near Hole to Damp Cave", d7_plateau: "D7 Plateau", library: "library:inside" };

function applyPreLogic(world) {
  const le = world.entrances[T.library];
  if (le && le.location === null) { le.location = new Location(T.library); le.location.add(new VanillaHint("Library-Owl")); }
  if (world.windfish && !world.windfish.items.length) world.windfish.add(new VanillaHint("egg"));
}

function buildLogic(options, setup) {
  if (setup.goal === "open") setup.goal_count = -1;
  const r = new RequirementsSettings(options);
  for (const grp of [r.enemy_requirements, r.miniboss_requirements, r.boss_requirements]) {
    for (const k of Object.keys(grp)) {
      const v = grp[k];
      if (typeof v === "string") grp[k] = AND(v);
      else if (typeof v !== "boolean" && !(v instanceof OR_) && !(v instanceof AND_)) grp[k] = OR(v);
      else if (typeof v === "boolean") grp[k] = v ? AND(v, "TRUE") : OR(v, "FALSE");
    }
  }
  // Magpie transforme les booléens/chaînes de « requirements » en AND/OR : pas nécessaire ici (juste des noms)
  const log = new Logic(options, setup, r);
  applyPreLogic(log.world);
  for (const [name, ent] of Object.entries(log.world.entrances)) if (ent.location === null) ent.location = new Location(name);
  for (const loc of log.location_list) for (const ii of loc.items) if (ii.OPTIONS.length === 1) ii.item = ii.OPTIONS[0];
  return log;
}

function applyTrackerLogic(log, level) {
  const r = log.requirements_settings;
  const push = (req, x) => { if (req && req.items) req.items.push(x); };
  push(r.bush, BOMB);
  push(r.enemy_requirements.WIZROBE, BOW);
  if (r.bush && r.bush.items && !r.bush.items.includes(SWORD)) {
    for (const q of [r.bush, r.pit_bush, r.hit_switch]) if (q && q.children) q.children.push(COUNT(SWORD, 2));
  }
  const locs = {};
  for (const loc of log.location_list) locs[loc.friendlyName()] = loc;
  const has = n => n in locs;
  if (has(T.fishing_item) && has(T.mabe)) locs[T.fishing_item].connect(locs[T.mabe], COUNT("RUPEES", 20));
  if (has(T.fisher) && has(T.bay_water)) {
    if (["hard", "glitched", "hell"].includes(level)) locs[T.fisher].connect(locs[T.bay_water], AND(TRADING_ITEM_FISHING_HOOK, OR(SWORD, BOW), FLIPPERS));
    if (["glitched", "hell"].includes(level)) locs[T.fisher].connect(locs[T.bay_water], AND(r.bomb_trigger, FLIPPERS));
  }
  const NB = new KW({ back: false });
  if (has(T.trendy)) locs[T.trendy].connect(new Location().add(new VanillaItem(0x2A0)), COUNT("RUPEES", 10));
  if (has(T.witch)) locs[T.witch].connect(new Location().add(new VanillaItem(0x2A22)), POWER_BRACELET);
  if (has(T.raft_game)) locs[T.raft_game].connect(new Location().add(new VanillaItem(0x07F)), OR(FEATHER, ROOSTER));
  if (has(T.d0_entrance)) locs[T.d0_entrance].connect(new Location(new KW({ dungeon: 0 })).add(new VanillaItem(0x30E)), POWER_BRACELET);
  if (has(T.d2_pit_chest)) locs[T.d2_pit_chest].connect(new Location(new KW({ dungeon: 2 })).add(new VanillaItem(0x1392)), FEATHER);
  if (has(T.d2_outside_boo)) locs[T.d2_outside_boo].connect(new Location(new KW({ dungeon: 2 })).add(new VanillaItem(0x1212)), FEATHER);
  if (has(T.d8_pot)) locs[T.d8_pot].connect(new Location(new KW({ dungeon: 8 })).add(new VanillaItem(0x258)), AND(POWER_BRACELET, FEATHER));
  if (has(T.d8_cracked_floor) && has(T.d8_upper_center)) locs[T.d8_upper_center].connect(new Location(new KW({ dungeon: 8 })).add(new VanillaItem(0x23E2)), FEATHER);
  if (has(T.d8_lava_ledge)) locs[T.d8_lava_ledge].connect(new Location(new KW({ dungeon: 8 })).add(new VanillaItem(0x2352)), FEATHER);
  if (has(T.animal_village) && has(T.ukuku)) {
    const rr = new Location().add(new LogicHint("RiverRooster"));
    locs[T.animal_village].connect(rr, AND(ROOSTER, NOT(FLIPPERS)), NB);
    locs[T.ukuku].connect(rr, AND(ROOSTER, NOT(FLIPPERS)), NB);
  }
  if (has(T.angler_keyhole) && has(T.kanalet_side)) {
    const kr = new Location().add(new LogicHint("KanaletRooster"));
    locs[T.angler_keyhole].connect(kr, AND(ROOSTER, NOT(FLIPPERS)), NB);
    locs[T.kanalet_side].connect(kr, AND(ROOSTER, NOT(FLIPPERS)), NB);
  }
  if (level !== "casual" && has(T.bird_cave)) locs[T.bird_cave].connect(new Location().add(new LogicHint("BirdPits")), null, NB);
  if (has(T.desert)) locs[T.desert].connect(new Location().add(new LogicHint("LanmolaPit")), null, NB);
  if (has(T.damp_pit) || has(T.d7_plateau)) {
    const dp = new Location().add(new LogicHint("DampPit"));
    const mk = () => AND(level !== "casual", OR("FLIPPERS", level === "hell", AND(level === "glitched", "FEATHER")));
    if (has(T.damp_pit)) locs[T.damp_pit].connect(dp, mk(), NB);
    if (has(T.d7_plateau)) locs[T.d7_plateau].connect(dp, mk(), NB);
  }
  if (!["casual", "normal"].includes(level) && has(T.fire_cave_north) && has(T.fire_cave_south)) {
    locs[T.fire_cave_north].connect(locs[T.fire_cave_south], "MEDICINE2");
    locs[T.fire_cave_south].connect(locs[T.fire_cave_north], r.damage_boost, NB);
  }
  if (["glitched", "hell"].includes(level) && has(T.d4_tektite_crystal) && has(T.d4_right_of_entrance))
    locs[T.d4_tektite_crystal].connect(locs[T.d4_right_of_entrance], AND(r.super_jump_feather, NOT(FLIPPERS), SHIELD, r.attack_hookshot_powder));
}

const LOGIC_LEVELS = ["casual", "normal", "hard", "glitched", "hell"];
const LEVEL_OPTION = { casual: "casual", normal: "", hard: "hard", glitched: "glitched", hell: "hell" };

// Construit les 5 logiques (de la difficulté choisie vers le haut)
function buildLogics(options, entranceMap) {
  const out = [];
  const start = Math.max(0, LOGIC_LEVELS.findIndex(l => LEVEL_OPTION[l] === options.logic));
  for (let i = start; i < LOGIC_LEVELS.length; i++) {
    const level = LOGIC_LEVELS[i];
    const o = Object.assign({}, options, { logic: LEVEL_OPTION[level], owlstatues: "both" });
    const setup = new WorldSetup();
    setup.goal = o.goal; setup.goal_count = parseInt(o.goalcount, 10);
    if (entranceMap) for (const k of Object.keys(entranceMap)) setup.entrance_mapping[k] = entranceMap[k];
    const log = buildLogic(o, setup);
    log.name = level;
    applyTrackerLogic(log, level);
    out.push(log);
  }
  return out;
}

// Visite avec un inventaire donné ; renvoie les identifiants des « checks » accessibles
function visitLogic(log, inventory) {
  const e = new Explorer();
  for (const item of Object.keys(inventory)) {
    if (item === "id" || item === "RUPEES_USED") continue;
    for (let i = 0; i < inventory[item]; i++) e.addItem(item);
  }
  e.visit(log.start);
  return e;
}
function accessibleChecks(log, inventory) {
  const e = visitLogic(log, inventory);
  const ids = new Set();
  for (const loc of e.getAccessableLocations())
    if (loc.items.length && loc.items[0].nameId !== "None") for (const ii of loc.items) ids.add(ii.nameId);
  return { ids, explorer: e };
}

window.LADX={buildLogics,visitLogic,accessibleChecks,Explorer,WorldSetup,ENTRANCE_INFO,KW};
})();