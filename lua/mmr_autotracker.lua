-- WillxTracker : auto-tracking Majora's Mask Randomizer (MMR, N64)
-- À charger dans BizHawk (Tools > Lua Console).
-- Le script lit la sauvegarde en mémoire et l'écrit dans %APPDATA%\WillxTracker\mm_state.txt, que le tracker relit.
-- Il ne modifie rien dans le jeu.

local SAVE = 0x1EF670          -- « save context » (version US du jeu, celle utilisée par le randomizer)
local PARTS = { { 0x000, 0xE0 },    -- joueur, équipement, inventaire, masques, quêtes, clés, fées
                { 0xEC0, 0x04 },    -- skulltulas (marais, océan)
                { 0x0F8, 0xD20 },    -- coffres et objets au sol gardés d'un cycle à l'autre (120 lieux)
                { 0x3F68, 0x960 } }  -- coffres et objets au sol du cycle en cours (120 lieux)
local GAME_MODE = 0x3CAB       -- 0 = partie en cours, 1 = écran titre, 2 = choix de fichier
local path = os.getenv("APPDATA") .. "\\WillxTracker\\mm_state.txt"

local frame, status = 0, nil
local function say(text)       -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

if emu.getsystemid ~= nil and emu.getsystemid() ~= "N64" then
    say("WillxTracker : charge d'abord la ROM N64 de Majora's Mask Randomizer, puis relance le script.")
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    local bytes = {}
    for _, part in ipairs(PARTS) do
        for i = 0, part[2] - 1 do bytes[#bytes + 1] = string.format("%02x", mainmemory.read_u8(SAVE + part[1] + i)) end
    end
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write(string.format("MM %02x %s END", mainmemory.read_u8(SAVE + GAME_MODE), table.concat(bytes)))
    file:close()
    say("WillxTracker : auto-tracking MMR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
