-- WillxTracker : auto-tracking Ocarina of Time Randomizer (OOTR, N64)
-- À charger dans BizHawk (Tools > Lua Console).
-- Le script lit la sauvegarde en mémoire et l'écrit dans %APPDATA%\WillxTracker\ootr_state.txt, que le tracker relit.
-- Il ne modifie rien dans le jeu.

local SAVE = 0x11A5D0       -- « save context » (version 1.0 du jeu, celle utilisée par le randomizer)
local SIZE = 0x1400         -- toute la sauvegarde utile : objets, équipement, clés et drapeaux des checks
-- salle en cours (drapeaux pas encore recopiés dans la sauvegarde) : scène, interrupteurs, coffres, objets au sol
local LIVE = { { 0x1C8544, 2 }, { 0x1CA1C8, 4 }, { 0x1CA1D8, 4 }, { 0x1CA1E4, 4 } }
local GAME_MODE = 0x135F    -- 0 = partie en cours, 1 = écran titre, 2 = choix de fichier
local path = os.getenv("APPDATA") .. "\\WillxTracker\\ootr_state.txt"

local frame, status = 0, nil
local function say(text)    -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "N64" then
    say("WillxTracker : charge d'abord la ROM N64 d'Ocarina of Time Randomizer, puis relance le script.")
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    local bytes = {}
    for i = 0, SIZE - 1 do bytes[#bytes + 1] = string.format("%02x", mainmemory.read_u8(SAVE + i)) end
    for _, zone in ipairs(LIVE) do
        for i = 0, zone[2] - 1 do bytes[#bytes + 1] = string.format("%02x", mainmemory.read_u8(zone[1] + i)) end
    end
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write(string.format("OOTR %02x %s END", mainmemory.read_u8(SAVE + GAME_MODE), table.concat(bytes)))
    file:close()
    say("WillxTracker : auto-tracking OOTR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
