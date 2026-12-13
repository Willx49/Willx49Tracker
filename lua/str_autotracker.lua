-- WillxTracker : auto-tracking Spirit Tracks (STR, Nintendo DS)
-- A charger dans BizHawk 2.10+ (Tools > Lua Console), en plus du script d'Archipelago (connector_bizhawk_generic.lua).
-- Jeu : Spirit Tracks version EUROPE (pas la revision 1), comme pour Archipelago.
-- Le script lit la memoire et l'ecrit dans %APPDATA%\WillxTracker\str_state.txt, que le tracker relit.
-- Il ne modifie rien dans le jeu.

local RAM = "Main RAM"
local PARTS = { { 0x265300, 0x500 },   -- inventaire, rails, drapeaux d'aventure, cles
                { 0x268F80, 0x170 },   -- tampons, chants, tresors, lieu actuel
                { 0x262030, 0x7 } }    -- lapins
local GAME_STATE = 0x060C48            -- 0 = pas en partie
local path = os.getenv("APPDATA") .. "\\WillxTracker\\str_state.txt"

local frame, status = 0, nil
local function say(text)       -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "NDS" then
    say("WillxTracker : charge d'abord la ROM DS de Spirit Tracks, puis relance le script.")
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une a deux fois par seconde
    local bytes = {}
    for _, part in ipairs(PARTS) do
        for i = 0, part[2] - 1 do bytes[#bytes + 1] = string.format("%02x", memory.read_u8(part[1] + i, RAM)) end
    end
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'ecrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    local playing = memory.read_u8(GAME_STATE, RAM) ~= 0 and 1 or 0
    file:write(string.format("STR %02x %s END", playing, table.concat(bytes)))
    file:close()
    say("WillxTracker : auto-tracking STR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
