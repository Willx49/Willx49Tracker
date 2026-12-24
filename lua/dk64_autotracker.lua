-- WillxTracker : auto-tracking Donkey Kong 64 Randomizer (N64)
-- À charger dans BizHawk (Tools > Lua Console).
-- Le script lit la mémoire du jeu et l'écrit dans %APPDATA%\WillxTracker\dk64_state.txt,
-- que le tracker relit. Il ne modifie rien dans le jeu.
-- Adresses : table d'auto-tracking de GSTHD_DK64 (JXJacob, MIT).

local VERIFY, STATE, VERSION, POINTER = 0x759298, 0x755318, 0x7FFFF4, 0x7FFFB8
local path = os.getenv("APPDATA") .. "\\WillxTracker\\dk64_state.txt"

local frame, status = 0, nil
local function say(text)    -- n'affiche un message que lorsqu'il change
    if text ~= status then status = text; console.log(text) end
end

local function hex(bytes, base, size)
    for i = 0, size - 1 do
        bytes[#bytes + 1] = string.format("%02x", base and mainmemory.read_u8(base + i) or 0)
    end
end

local function tick()
    frame = frame + 1
    if frame % 30 ~= 1 then return end   -- une à deux fois par seconde
    local ok = mainmemory.read_u32_be(VERIFY) == 0x454E4755
    local mode, bytes = 0xFF, {}
    local counts = nil
    if ok then
        mode = mainmemory.read_u8(STATE)
        local pointer = mainmemory.read_u32_be(POINTER) - 0x80000000
        if pointer > 0 and pointer < 0x7FFF00 then counts = pointer end
    end
    hex(bytes, ok and VERSION or nil, 1)
    hex(bytes, counts, 0x20)
    hex(bytes, ok and 0x7ECEA0 or nil, 0x90)
    hex(bytes, ok and 0x7FC950 or nil, 0x1D0)

    local file = io.open(path, "w")
    if not file then
        say("WillxTracker : impossible d'écrire. Ouvre d'abord WillxTracker.exe.")
        return
    end
    file:write(string.format("DK64 %02x %s END", mode, table.concat(bytes)))
    file:close()
    if ok then say("WillxTracker : auto-tracking DK64 actif.")
    else say("WillxTracker : auto-tracking DK64 prêt, en attente du jeu (ROM US).") end
end

while true do
    tick()
    emu.frameadvance()
end
