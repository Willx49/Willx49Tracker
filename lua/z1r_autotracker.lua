-- WillxTracker : auto-tracking Zelda 1 Randomizer (Z1R)
-- À charger dans BizHawk (Tools > Lua Console), FCEUX (File > Lua) ou Mesen (autoriser l'accès I/O).
-- Le script lit l'inventaire du jeu et l'écrit dans %APPDATA%\WillxTracker\z1_state.txt, que le tracker relit.
-- Il ne modifie rien dans le jeu.

local FIRST, LAST = 0x0657, 0x0676   -- inventaire (épée ... bouclier magique)
local GAME_MODE = 0x0012
local path = os.getenv("APPDATA") .. "\\WillxTracker\\z1_state.txt"

local mesen = emu ~= nil and emu.addEventCallback ~= nil
local read
if mesen then
    local ram = emu.memType.nesMemory or emu.memType.cpu
    read = function(a) return emu.read(a, ram) end
elseif client ~= nil and memory.read_u8 ~= nil then   -- BizHawk
    read = function(a) return memory.read_u8(a, "RAM") end
else                                                  -- FCEUX
    read = function(a) return memory.readbyte(a) end
end

local frame, status = 0, nil
local function say(text)   -- n'affiche un message que lorsqu'il change
    if text ~= status then
        status = text
        if mesen then emu.log(text) else print(text) end
    end
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- environ deux fois par seconde
    local bytes = {}
    for a = FIRST, LAST do bytes[#bytes + 1] = string.format("%02x", read(a)) end
    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write(string.format("Z1 %02x %s END", read(GAME_MODE), table.concat(bytes)))
    file:close()
    say("WillxTracker : auto-tracking Z1R actif.")
end

if mesen then
    emu.addEventCallback(tick, emu.eventType.endFrame)
else
    while true do
        tick()
        emu.frameadvance()
    end
end
