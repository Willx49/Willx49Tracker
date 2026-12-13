-- WillxTracker : auto-tracking Phantom Hourglass (PHR, Nintendo DS)
-- A charger dans BizHawk 2.10+ (Tools > Lua Console).
-- Jeu : Phantom Hourglass version EUROPE, comme pour Archipelago.
-- Le script lit la memoire et l'ecrit dans %APPDATA%\WillxTracker\ph_state.txt, que le tracker relit.
-- Il ne modifie rien dans le jeu.

local RAM = "Main RAM"
local PARTS = { { 0x1B557C, 0x34 },    -- drapeaux d'aventure (metaux, emblemes, glyphes)
                { 0x1BA520, 0x1A0 },   -- inventaire, esprits, gemmes, pieces de bateau, poissons, cartes
                { 0x1B2E94, 4 } }      -- lieu actuel
local GAME_STATE = 0x060C48            -- 0 = pas en partie
local MAP_MANAGER = 0x0E60             -- pointeur (Data TCM) pour les petites cles du donjon actuel
local path = os.getenv("APPDATA") .. "\\WillxTracker\\ph_state.txt"

local frame, status = 0, nil
local function say(text)       -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "NDS" then
    say("WillxTracker : charge d'abord la ROM DS de Phantom Hourglass, puis relance le script.")
end

local function u24(addr, domain)
    return memory.read_u8(addr, domain) + memory.read_u8(addr + 1, domain) * 0x100 + memory.read_u8(addr + 2, domain) * 0x10000
end

local function keys()          -- petites cles du donjon ou se trouve Link (ff = inconnu)
    local ok, value = pcall(function()
        local manager = u24(MAP_MANAGER, "Data TCM")
        if manager == 0 or manager >= 0x400000 then return 0xFF end
        local map = u24(manager, RAM)
        if map == 0 or map + 0x260 >= 0x400000 then return 0xFF end
        return memory.read_u8(map + 0x260, RAM)
    end)
    return ok and value or 0xFF
end

local function rom_name()
    local ok, name = pcall(function()
        local chars = {}
        for i = 0, 15 do
            local c = memory.read_u8(i, "ROM")
            if c ~= 0 then chars[#chars + 1] = string.char(c) end
        end
        return table.concat(chars)
    end)
    return ok and name or ""
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une a deux fois par seconde
    if rom_name() == "ZELDA_DS:PHAZEE" then
        say("WillxTracker : version US detectee. Ce script lit la version EUROPE seulement.")
        return
    end
    local bytes = {}
    for _, part in ipairs(PARTS) do
        for i = 0, part[2] - 1 do bytes[#bytes + 1] = string.format("%02x", memory.read_u8(part[1] + i, RAM)) end
    end
    bytes[#bytes + 1] = string.format("%02x", keys())
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'ecrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    local playing = memory.read_u8(GAME_STATE, RAM) ~= 0 and 1 or 0
    file:write(string.format("PH %02x %s END", playing, table.concat(bytes)))
    file:close()
    say("WillxTracker : auto-tracking PHR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
