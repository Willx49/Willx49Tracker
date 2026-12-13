-- WillxTracker : auto-tracking Zelda II Randomizer (version Archipelago) pour BizHawk (NES)
-- A charger dans BizHawk (Tools > Lua Console > Open Script), avec la ROM du randomizer lancée.
-- Le script copie la mémoire 0x0600 - 0x07A1 (drapeaux des lieux, inventaire, cristaux), 0x7A18 - 0x7A19 (PNJ) et 0x7A10 - 0x7A1C (clés)
-- dans %APPDATA%\WillxTracker\z2r_state.txt ; le tracker relit ce fichier. Il ne modifie rien dans le jeu.
local PARTS = { { 0x0600, 0x1A2 }, { 0x7A18, 2 }, { 0x7A10, 0x0D } }
local path = os.getenv("APPDATA") .. "\\WillxTracker\\z2r_state.txt"

local frame, status = 0, nil
local function say(text)          -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

-- bus système de la NES : mêmes adresses que dans le jeu
local DOMAIN = nil
if memory.getmemorydomainlist ~= nil then
    local list = memory.getmemorydomainlist()
    for i = 0, #list do
        if list[i] == "System Bus" then DOMAIN = "System Bus" end
    end
    for i = 1, #list do
        if list[i] == "System Bus" then DOMAIN = "System Bus" end
    end
end

if emu.getsystemid ~= nil then
    local id = emu.getsystemid()
    if id ~= "NES" then
        say("WillxTracker : charge d'abord la ROM de Zelda II Randomizer, puis relance le script.")
    end
end

local function readAll()
    local out = {}
    for _, part in ipairs(PARTS) do
        for i = 0, part[2] - 1 do out[#out + 1] = string.format("%02x", memory.read_u8(part[1] + i, DOMAIN)) end
    end
    return table.concat(out)
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write("Z2R 01 " .. readAll() .. " END")
    file:close()
    say("WillxTracker : auto-tracking Z2R actif.")
end

while true do
    tick()
    emu.frameadvance()
end
