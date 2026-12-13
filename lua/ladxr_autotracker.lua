-- WillxTracker : auto-tracking Link's Awakening DX Randomizer (LADXR) pour BizHawk (Game Boy Color)
-- À charger dans BizHawk (Tools > Lua Console > Open Script), avec la ROM du randomizer lancée.
-- Le script copie la mémoire du jeu 0xD800 - 0xDE0F (drapeaux des salles, inventaire, objets, clés, instruments)
-- dans %APPDATA%\WillxTracker\ladxr_state.txt ; le tracker relit ce fichier. Il ne modifie rien dans le jeu.

local FIRST = 0xD800
local SIZE  = 0x610
local path = os.getenv("APPDATA") .. "\\WillxTracker\\ladxr_state.txt"

local frame, status = 0, nil
local function say(text)          -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        print(text)
    end
end

-- bus système du Game Boy : mêmes adresses que dans le jeu, quel que soit le coeur d'émulation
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
    if id ~= "GB" and id ~= "GBC" then
        say("WillxTracker : charge d'abord la ROM de Link's Awakening DX Randomizer, puis relance le script.")
    end
end

local function readAll()
    local bytes = {}
    if memory.read_bytes_as_array ~= nil then
        local raw = memory.read_bytes_as_array(FIRST, SIZE, DOMAIN)
        local from = (raw[0] ~= nil) and 0 or 1   -- selon la version de BizHawk, le tableau commence à 0 ou à 1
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
    file:write("LADX 01 " .. readAll() .. " END")
    file:close()
    say("WillxTracker : auto-tracking LADXR actif.")
end

while true do
    tick()
    emu.frameadvance()
end
