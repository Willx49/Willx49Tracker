-- WillxTracker : auto-tracking The Minish Cap Randomizer (GBA)
-- À charger dans BizHawk (Tools > Lua Console > Open Script), avec la ROM du randomizer lancée.
-- Le script copie la zone de mémoire que lit l'auto-tracking du paquet PopTracker (0x02002AC0 à 0x02002EFF)
-- dans %APPDATA%\WillxTracker\tmcr_state.txt ; le tracker relit ce fichier et fait le même calcul que le paquet.
-- Il ne modifie rien dans le jeu.

local DOMAIN = "EWRAM"            -- 0x02000000 du GBA
local FIRST  = 0x2AC0             -- 0x02002AC0 - 0x02000000
local SIZE   = 0x440
local path = os.getenv("APPDATA") .. "\\WillxTracker\\tmcr_state.txt"

local frame, status = 0, nil
local function say(text)          -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "GBA" then
    say("WillxTracker : charge d'abord la ROM GBA de Minish Cap Randomizer, puis relance le script.")
end

local function readAll()
    local bytes = {}
    if memory.read_bytes_as_array ~= nil then
        local raw = memory.read_bytes_as_array(FIRST, SIZE, DOMAIN)
        -- selon la version de BizHawk, le tableau commence à 0 ou à 1
        local from = (raw[0] ~= nil) and 0 or 1
        for i = 0, SIZE - 1 do bytes[i + 1] = string.format("%02x", raw[from + i] or 0) end
    else
        for i = 0, SIZE - 1 do bytes[i + 1] = string.format("%02x", memory.read_u8(FIRST + i, DOMAIN)) end
    end
    return table.concat(bytes)
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write("TMCR 01 " .. readAll() .. " END")
    file:close()
    say("WillxTracker : auto-tracking TMCR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
