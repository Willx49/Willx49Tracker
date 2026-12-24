-- WillxTracker : auto-tracking OoTMM (Ocarina of Time + Majora's Mask, N64)
-- À charger dans BizHawk (Tools > Lua Console).
-- Le script lit les deux sauvegardes (jeu en cours et autre jeu) et les écrit dans
-- %APPDATA%\WillxTracker\ootxmm_state.txt, que le tracker relit. Il ne modifie rien dans le jeu.

local OOT_SIZE = 0x1400    -- sauvegarde d'OoT : objets, équipement, clés et drapeaux des checks
local MM_SIZE = 0xE18      -- sauvegarde de Majora : objets et drapeaux gardés d'un cycle à l'autre
local CYCLE, CYCLE_SIZE = 0x3F68, 0x960   -- drapeaux du cycle en cours (seulement quand Majora tourne)
-- salle d'OoT en cours (drapeaux pas encore recopiés dans la sauvegarde) : scène, interrupteurs, coffres, objets au sol
local LIVE = { { 0x1C8544, 2 }, { 0x1CA1C8, 4 }, { 0x1CA1D8, 4 }, { 0x1CA1E4, 4 } }
-- sign = position de « ZELDAZ » / « ZELDA3 » dans la sauvegarde ; live = adresse quand ce jeu tourne ;
-- mode = 0 en partie ; zone = mémoire du randomizer (de ce jeu-là) où il garde la sauvegarde de l'AUTRE jeu
local OOT = { live = 0x11A5D0, sign = 0x1C, last = 0x415A, mode = 0x135F, zone = { 0x400000, 0x480000 } }
local MM  = { live = 0x1EF670, sign = 0x24, last = 0x4133, mode = 0x3CAB, zone = { 0x720000, 0x780000 } }
local path = os.getenv("APPDATA") .. "\\WillxTracker\\ootxmm_state.txt"

local frame, status = 0, nil
local function say(text)    -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "N64" then
    say("WillxTracker : charge d'abord la ROM N64 d'OoTMM, puis relance le script.")
end

local function signed(game, base)   -- vrai s'il y a une sauvegarde de ce jeu à cette adresse
    local at = base + game.sign
    return mainmemory.read_u32_be(at) == 0x5A454C44 and mainmemory.read_u16_be(at + 4) == game.last
end

-- Sauvegarde de l'autre jeu : son adresse dépend de la version d'OoTMM, on la cherche par sa signature.
-- La dernière trouvée est la bonne (les premières sont des copies vierges rangées dans le programme).
local found, retry = {}, {}
local function other_save(running, other)
    if found[other] and not signed(other, found[other]) then found[other], retry[other] = nil, nil end
    if retry[other] and frame < retry[other] then return found[other] end
    retry[other] = frame + 600   -- on revérifie de temps en temps : la vraie sauvegarde peut arriver après les copies
    for at = running.zone[2] - 4, running.zone[1], -4 do
        if mainmemory.read_u32_be(at) == 0x5A454C44 and mainmemory.read_u16_be(at + 4) == other.last then
            found[other] = at - other.sign
            break
        end
    end
    return found[other]
end

local function hex(bytes, base, size)
    for i = 0, size - 1 do
        bytes[#bytes + 1] = string.format("%02x", base and mainmemory.read_u8(base + i) or 0)
    end
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    -- OoT d'abord : quand Majora tourne, son programme recouvre l'adresse de la sauvegarde d'OoT
    local running, other
    if signed(OOT, OOT.live) then running, other = OOT, MM
    elseif signed(MM, MM.live) then running, other = MM, OOT end

    local mode, oot, mm = 0xFF, nil, nil
    if running then
        mode = mainmemory.read_u8(running.live + running.mode)
        local second = other_save(running, other)
        if running == OOT then oot, mm = OOT.live, second else oot, mm = second, MM.live end
    end
    local bytes = {}
    hex(bytes, oot, OOT_SIZE)
    hex(bytes, mm, MM_SIZE)
    hex(bytes, running == MM and MM.live + CYCLE or nil, CYCLE_SIZE)
    for _, zone in ipairs(LIVE) do hex(bytes, running == OOT and zone[1] or nil, zone[2]) end

    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write(string.format("OOTXMM %02x %s END", mode, table.concat(bytes)))
    file:close()
    if not running then say("WillxTracker : auto-tracking OoTMM prêt, en attente d'une partie.")
    elseif not (oot and mm) then say("WillxTracker : auto-tracking OoTMM actif (sauvegarde de l'autre jeu pas encore trouvée).")
    else say("WillxTracker : auto-tracking OoTMM actif.") end
end

while true do
    tick()
    emu.frameadvance()
end
