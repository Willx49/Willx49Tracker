"""Drapeaux des checks de Twilight Princess : clé du Map-tracker -> (zone, octet, bit) ; zone -1 = fichier de sauvegarde.

Généré depuis Locations.py de WritingHusky/Twilight_Princess_apworld (licence MIT, (c) 2024 tanjo3).
"""
CHECKS = {
    '0:0': (0, 3, 16),  # Wooden Sword Chest
    '0:1': (0, 3, 2),  # Link House Basement Chest
    '0:10': (-1, 2052, 8),  # Cat Rescue
    '0:12': (-1, 2035, 1),  # Uli Cradle Delivery
    '0:13': (0, 8, 1),  # Ordon Sword
    '0:14': (0, 25, 32),  # Rupee in River 1 (Day)
    '0:15': (0, 25, 2),  # Rupee in River 2 (Day)
    '0:16': (0, 27, 2),  # Rusl House Roof Rupee 1
    '0:17': (0, 27, 16),  # Rusl House Roof Rupee 2
    '0:18': (0, 26, 1),  # Rusl House Hidden Rupee
    '0:20': (0, 27, 4),  # Rupee Under Bridge (Day)
    '0:21': (0, 8, 4),  # Ordon Shield
    '0:22': (0, 25, 16),  # Shield House Ledge Grass Rupee (Night)
    '0:23': (0, 25, 64),  # Rupee in Grass by Bo (Day)
    '0:24': (0, 27, 64),  # Bo Window Rupee 1 (Day)
    '0:25': (0, 26, 4),  # Bo Window Rupee 2 (Day)
    '0:26': (0, 26, 8),  # Bo Roof Rupee
    '0:27': (0, 27, 1),  # Bo Cliff Rupee
    '0:28': (0, 3, 4),  # Wrestling with Bo
    '0:3': (0, 27, 128),  # Rupee Under Tall Tree 1 (Day)
    '0:4': (0, 27, 32),  # Rupee Under Tall Tree 2 (Day)
    '0:5': (0, 26, 2),  # Tree Short Branch Rupee
    '0:6': (0, 25, 128),  # Tree Long Branch Rupee
    '0:7': (-1, 2105, 2),  # Sera Shop Slingshot
    '100:0': (-1, 2089, 8),  # Fishing Hole Bottle
    '1017:0': (6, 12, 2),  # Faron Field Poe
    '101:0': (11, 27, 1),  # Fishing Hole Heart Piece
    '103:0': (4, 25, 32),  # Waterfall Ledge Rupee
    '103:1': (4, 18, 2),  # Poe Behind Waterfall
    '103:10': (4, 18, 4),  # Poe by Mother and Child
    '103:11': (4, 0, 64),  # Small Chest Near Mother and Child Isles
    '103:12': (4, 26, 64),  # Central Underwater Boulder Rupee
    '103:13': (4, 26, 32),  # North Underwater Boulder Rupee
    '103:14': (4, 26, 16),  # Shortcut Lower Boulder Rupee
    '103:15': (4, 26, 8),  # Shortcut Upper Boulder Rupee
    '103:2': (4, 25, 64),  # Rupee Behind Waterfall
    '103:3': (4, 0, 4),  # Small Chest Behind Waterfall
    '103:4': (4, 27, 16),  # Shortcut Ledge Rupee
    '103:5': (4, 25, 128),  # Vine Ledge Rupee
    '103:6': (4, 27, 8),  # Top Ledge Rupee
    '103:9': (4, 24, 128),  # Male Dragonfly
    '104:0': (4, 1, 16),  # Extinguish All Torches Chest
    '105:0': (4, 1, 8),  # Light All Torches Chest
    '106:0': (-1, 2073, 32),  # Underwater Goron
    '109:0': (10, 16, 16),  # Grotto - Outside Poe
    '10:0': (2, 4, 128),  # Deku Baba Chest
    '110:0': (27, 2, 1),  # Wolf Grotto - Skulltula Chest
    '111:0': (10, 2, 8),  # Peahat Chest
    '112:0': (10, 3, 64),  # East Canyon Chest
    '113:0': (10, 3, 1),  # South Chest Behind Gate
    '114:0': (10, 15, 4),  # Gerudo Desert Sky Character
    '115:0': (10, 3, 2),  # Gerudo Desert Owl Statue Chest
    '116:0': (10, 3, 32),  # Lone Small Chest
    '1171:0': (8, 27, 32),  # Snowy Tree Top Rupee 1
    '1171:1': (8, 27, 64),  # Snowy Tree Top Rupee 2
    '118:0': (10, 24, 2),  # Male Dayfly
    '119:0': (10, 24, 1),  # Female Dayfly
    '11:0': (-1, 2092, 16),  # Faron Woods Golden Wolf
    '120:0': (10, 3, 128),  # West Canyon Chest
    '121:0': (10, 16, 32),  # Poe above CoO
    '122:0': (10, 2, 4),  # West Chest
    '122:1': (10, 2, 2),  # East Chest
    '122:2': (10, 2, 1),  # North Chest
    '123:0': (10, 3, 8),  # Northwest Chest Behind Gates
    '124:0': (10, 3, 4),  # Northeast Chest Behind Gates
    '125:0': (10, 16, 8),  # Poe above Grotto
    '126:0': (27, 2, 64),  # Wolf Grotto - Rock Lantern Chest
    '127:0': (27, 9, 1),  # Poe in Grotto 1
    '128:0': (27, 10, 128),  # Poe in Grotto 2
    '129:0': (-1, 2092, 1),  # Golden Wolf from Lake Stone
    '12:0': (7, 3, 8),  # Lost Woods Lantern Chest
    '130:0': (10, 2, 32),  # Small Chest before Bulblin Camp
    '131:0': (10, 13, 8),  # Poe near Bulblin Camp
    '132:1': (25, 19, 32),  # Poe Floor 17
    '132:2': (25, 19, 64),  # Poe Floor 33
    '132:3': (25, 19, 128),  # Poe Floor 44
    '132:4': (25, 19, 4),  # Great Fairy Reward
    '133:0': (10, 0, 128),  # Watchtower at Entrance Chest
    '133:1': (10, 20, 1),  # Bulblin Camp Poe
    '133:3': (10, 0, 64),  # East Camp Tent Small Chest
    '133:4': (10, 24, 4),  # East Camp Freestanding
    '133:5': (10, 24, 128),  # East Camp Roasted Boar
    '133:6': (10, 2, 128),  # Outside Arbiter's Grounds Lantern Chest
    '133:7': (10, 16, 4),  # Outside Arbiter's Grounds Poe
    '134:1': (19, 1, 128),  # Entrance Chest
    '134:10': (19, 3, 16),  # East Upper Turnable Chest
    '134:11': (19, 3, 32),  # East Upper Turnable Redead Chest
    '134:12': (19, 17, 4),  # Hidden Wall Poe
    '134:13': (19, 1, 32),  # Ghoul Rat Small Chest
    '134:14': (19, 3, 8),  # West Chandelier Chest
    '134:15': (19, 1, 2),  # Stalfos West Small Chest
    '134:16': (19, 1, 1),  # Stalfos Northeast Small Chest
    '134:17': (19, 15, 2),  # West Poe
    '134:18': (19, 0, 1),  # North Turning Room Chest
    '134:2': (19, 8, 64),  # Lobby Poe
    '134:20': (19, 2, 8),  # Death Sword Chest
    '134:21': (19, 0, 16),  # Spinner Room First Small Chest
    '134:22': (19, 0, 8),  # Spinner Room Second Small Chest
    '134:23': (19, 0, 32),  # Spinner Room Lower Central Small Chest
    '134:24': (19, 0, 4),  # Spinner Room Stalfos Alcove Chest
    '134:25': (19, 0, 64),  # Spinner Room Lower North Chest
    '134:26': (19, 1, 16),  # Big Key Chest
    '134:27': (19, 24, 128),  # Stallord
    '134:5': (19, 1, 4),  # Lobby West Chest
    '134:6': (19, 1, 8),  # Lobby East Chest
    '134:7': (19, 0, 2),  # West Small Chest Behind Block
    '134:8': (19, 3, 64),  # East Redead Lower Small Chest
    '134:9': (19, 10, 16),  # East Turning Room Poe
    '135:0': (-1, 2073, 64),  # Ashei Sketch
    '137:0': (8, 20, 32),  # Poe in Blizzard
    '138:0': (27, 2, 128),  # Wolf Grotto - Freezard Chest
    '139:0': (8, 20, 16),  # Poe above Freezard Grotto
    '13:0': (27, 2, 32),  # Rear Chest
    '13:1': (27, 2, 8),  # Left Chest
    '13:2': (27, 2, 16),  # Right Chest
    '140:0': (8, 20, 8),  # Poe among Trees
    '141:0': (8, 3, 1),  # Snowpeak Cave Ice Lantern Chest
    '142:0': (8, 20, 128),  # Snowpeak Cave Ice Poe
    '143:0': (-1, 2091, 16),  # Snowboard Racing
    '144:0': (8, 20, 64),  # Icy Summit Poe
    '145:1': (20, 1, 128),  # Lobby West Armor Chest
    '145:10': (20, 2, 128),  # Courtyard East Open Chest
    '145:11': (20, 2, 4),  # Ordon Pumpkin Chest
    '145:12': (20, 2, 32),  # Courtyard West Buried Small Chest
    '145:13': (20, 3, 8),  # Courtyard South Ice Wall Small Chest
    '145:14': (20, 3, 2),  # Wooden Beam Room Central Chest
    '145:15': (20, 3, 4),  # Wooden Beam Room Southeast Chest
    '145:16': (20, 16, 128),  # Ball and Chain
    '145:17': (20, 3, 64),  # Ordon Goat Cheese Chest
    '145:18': (20, 0, 2),  # West Breakable Floor Chest
    '145:19': (20, 3, 128),  # Wooden Beam Room Chandelier Chest
    '145:2': (20, 1, 64),  # Lobby East Armor Chest
    '145:20': (20, 20, 128),  # East Ice Room Poe
    '145:21': (20, 1, 4),  # Northeast Chandelier Chest
    '145:22': (20, 1, 16),  # West Cannon Room Central Chest
    '145:23': (20, 1, 8),  # West Cannon Room Corner Chest
    '145:24': (20, 2, 8),  # Chapel Chest
    '145:25': (20, 24, 128),  # Blizzeta
    '145:3': (20, 9, 32),  # Lobby Armor Poe
    '145:4': (20, 21, 4),  # Lobby Poe
    '145:5': (20, 1, 32),  # Lobby Chandelier Chest
    '145:6': (20, 10, 16),  # Yeta Map
    '145:9': (20, 2, 64),  # Courtyard East Partially Buried Small Chest
    '146:0': (7, 9, 2),  # Lost Woods Waterfall Poe
    '147:1': (7, 9, 1),  # Poe under Rock
    '147:2': (27, 3, 8),  # Wolf Grotto - Baba Serpent Chest
    '147:3': (7, 3, 4),  # Sacred Grove Spinner Chest
    '148:0': (-1, 2065, 32),  # Master Sword
    '148:1': (-1, 2065, 32),  # Shadow Crystal
    '148:2': (7, 10, 128),  # Master Sword Poe
    '149:10': (21, 3, 32),  # Armos Room Statue Chest
    '149:11': (21, 3, 64),  # Moving Wall Beamos Room Chest
    '149:13': (21, 2, 16),  # Moving Wall Dynalfos Room Chest
    '149:14': (21, 6, 16),  # Scale Room Spider Chest
    '149:15': (21, 8, 1),  # Poe above Scales
    '149:16': (21, 6, 128),  # Scale Room Upper Chest
    '149:17': (21, 5, 1),  # Floor Switch Puzzle Room Upper Chest
    '149:18': (21, 2, 1),  # Big Key Chest
    '149:19': (21, 2, 2),  # Third Stair Swinging Guillotine Chest
    '149:20': (21, 6, 8),  # Third Stair Window Chest
    '149:21': (21, 3, 1),  # Darknut Chest
    '149:22': (21, 24, 128),  # Armogohma
    '149:3': (21, 6, 2),  # Lobby Lantern Chest
    '149:4': (21, 3, 4),  # First Stair Gohma Gate Small Chest
    '149:5': (21, 6, 32),  # First Stair Window Small Chest
    '149:6': (21, 3, 2),  # First Stair Armos Chest
    '149:7': (21, 8, 2),  # Poe Behind Gate
    '149:8': (21, 6, 64),  # Armos Room North Chest
    '149:9': (21, 3, 16),  # Armos Room Armos Chest
    '14:0': (6, 24, 128),  # Male Beetle
    '150:10': (22, 3, 64),  # Baba Tower Alcove Chest
    '150:11': (22, 2, 128),  # West Garden Small Chest
    '150:12': (22, 0, 2),  # West Garden Lone Island Chest
    '150:13': (22, 17, 16),  # West Garden Lone Island Poe
    '150:14': (22, 2, 8),  # West Garden Lower Small Chest
    '150:15': (22, 2, 2),  # West Garden Ledge Chest
    '150:16': (22, 0, 1),  # Central Outside Small Chest
    '150:17': (22, 17, 32),  # Poe above Central Fan
    '150:18': (22, 2, 16),  # Central Outside Poe Chest
    '150:19': (22, 2, 32),  # Big Key Chest
    '150:2': (22, 3, 8),  # Underwater Southwest Chest
    '150:20': (22, 2, 64),  # Chest Below Big Key Chest
    '150:22': (22, 3, 4),  # East First Wing Chest After Fans
    '150:23': (22, 1, 8),  # East Tile Worm Small Chest
    '150:24': (22, 1, 4),  # East After Dynalfos Alcove Chest
    '150:25': (22, 0, 4),  # East After Dynalfos Ledge Chest
    '150:26': (22, 3, 1),  # Aeralfos Chest
    '150:27': (22, 3, 16),  # East Wing Lower Level Chest
    '150:28': (22, 1, 2),  # North Fan Chest
    '150:29': (22, 24, 128),  # Argorok
    '150:3': (22, 0, 8),  # Underwater Southeast Chest
    '150:4': (22, 3, 32),  # West First Chest
    '150:5': (22, 1, 32),  # West Baba Balcony Chest
    '150:6': (22, 1, 64),  # West Narrow Ledge Chest
    '150:7': (22, 1, 16),  # West Tile Worm Small Chest
    '150:8': (22, 3, 128),  # Baba Tower Top Small Chest
    '150:9': (22, 1, 128),  # Baba Tower Narrow Ledge Chest
    '151:10': (23, 3, 1),  # East First Room East Alcove Chest
    '151:11': (23, 0, 32),  # East Second Room Northwest Chest
    '151:12': (23, 0, 16),  # East Second Room Northeast Chest
    '151:13': (23, 7, 2),  # East Second Room Southwest Chest
    '151:14': (23, 3, 128),  # East Second Room Southeast Chest
    '151:15': (23, 12, 128),  # Collect Both Sols
    '151:16': (23, 1, 64),  # Central First Room Chest
    '151:17': (23, 1, 128),  # Big Key Chest
    '151:18': (23, 0, 1),  # Central Outdoor Chest
    '151:19': (23, 0, 4),  # Central Tower Chest
    '151:2': (23, 3, 16),  # West First Room Central Chest
    '151:20': (23, 27, 1),  # Zant
    '151:3': (23, 0, 64),  # West Behind Wall of Darkness Chest
    '151:4': (23, 3, 32),  # West Second Room Central Chest
    '151:5': (23, 3, 8),  # West Second Room Lower South Chest
    '151:6': (23, 0, 2),  # West Second Room Southeast Chest
    '151:7': (23, 7, 16),  # East First Room North Small Chest
    '151:8': (23, 3, 64),  # East First Room Zant Head Chest
    '151:9': (23, 0, 8),  # East First Room West Alcove Chest
    '152:10': (24, 3, 128),  # Graveyard Owl Statue
    '152:11': (24, 2, 1),  # Main Hall Northeast Chest
    '152:12': (24, 0, 2),  # Lantern Staircase Chest
    '152:13': (24, 3, 4),  # Main Hall Southwest Chest
    '152:14': (24, 2, 32),  # Main Hall Northwest Chest
    '152:15': (24, 3, 2),  # Southeast Balcony Tower Chest
    '152:16': (24, 3, 1),  # Big Key Chest
    '152:17': (24, 2, 128),  # Treasure Room 1st Chest
    '152:18': (24, 1, 1),  # Treasure Room 2nd Chest
    '152:19': (24, 1, 2),  # Treasure Room 3rd Chest
    '152:2': (24, 3, 8),  # King Bulblin Key
    '152:20': (24, 1, 4),  # Treasure Room 4th Chest
    '152:21': (24, 1, 8),  # Treasure Room 5th Chest
    '152:22': (24, 7, 8),  # Treasure Room 1st Small Chest
    '152:23': (24, 0, 32),  # Treasure Room 2nd Small Chest
    '152:24': (24, 1, 32),  # Treasure Room 3rd Small Chest
    '152:25': (24, 1, 128),  # Treasure Room 4th Small Chest
    '152:26': (24, 1, 64),  # Treasure Room 5th Small Chest
    '152:27': (24, 0, 4),  # Treasure Room 6th Small Chest
    '152:28': (24, 0, 8),  # Treasure Room 7th Small Chest
    '152:29': (24, 0, 16),  # Treasure Room 8th Small Chest
    '152:3': (24, 2, 2),  # West Courtyard Northern Small Chest
    '152:30': (-1, 2135, 128),  # Defeat Ganondorf
    '152:4': (24, 3, 32),  # West Courtyard Central Small Chest
    '152:5': (24, 3, 16),  # East Wing Boomerang Puzzle Chest
    '152:6': (24, 2, 8),  # East Wing Balcony Chest
    '152:7': (24, 0, 64),  # Grvyrd Grave Switch Room Right Chest
    '152:8': (24, 7, 2),  # Grvyrd Grave Switch Room Front Left
    '152:9': (24, 7, 4),  # Grvyrd Grave Switch Room Back Left
    '153:2': (4, 25, 2),  # Central Underwater Boulder Rupee
    '153:3': (4, 25, 4),  # West Underwater Boulder Rupee
    '153:4': (4, 25, 8),  # East Underwater Boulder Rupee
    '154:0': (4, 26, 2),  # West Gate Underwater Rupee
    '154:1': (4, 26, 4),  # East Gate Underwater Rupee
    '154:2': (4, 26, 1),  # South Underwater Rupee
    '154:3': (4, 27, 32),  # West Underwater Rupee
    '154:4': (4, 27, 128),  # Northwest Underwater Rupee
    '154:5': (4, 27, 64),  # East Underwater Rupee
    '155:0': (6, 26, 128),  # Eldin Bridge Boulder Rupee
    '156:0': (3, 27, 1),  # Volcano Pipe Ledge Rock Rupee
    '156:1': (3, 27, 8),  # Volcano Ledge Rupee 1
    '156:2': (3, 27, 4),  # Volcano Ledge Rupee 2
    '156:3': (3, 27, 2),  # Volcano Ledge Rupee 3
    '157:0': (6, 26, 32),  # Gorge Owl Statue Boulder Rupee
    '158:0': (6, 26, 16),  # Hylia Bridge Faron Boulder Rupee
    '159:0': (6, 26, 8),  # Hylia Bridge Owl Statue Boulder Rupee
    '15:0': (6, 24, 64),  # Female Beetle
    '160:0': (4, 27, 2),  # Lake Left Underwater Pillar Rupee
    '160:1': (4, 24, 4),  # Lake Left Underwater Boulder Rupee
    '160:2': (4, 27, 1),  # Lake Right Underwater Pillar Rupee
    '160:3': (4, 24, 8),  # Lake Right Underwater Boulder Rupee
    '161:0': (6, 27, 128),  # North Underwater Boulder Rupee
    '162:0': (6, 27, 64),  # South Underwater Boulder Rupee
    '163:0': (6, 26, 1),  # Tree Boulder Rupee
    '164:0': (6, 26, 2),  # North Spinner Track Boulder Rupee
    '165:0': (6, 26, 4),  # South Spinner Track Boulder Rupee
    '166:0': (6, 27, 16),  # Beside Castle Northern Boulder Rupee
    '167:0': (6, 27, 32),  # Beside Castle Southern Boulder Rupee
    '168:0': (6, 27, 8),  # South Castle Town Boulder Rupee
    '169:0': (8, 27, 1),  # Snowboard Top Left Rupee
    '16:0': (6, 27, 2),  # Tree Above Bridge Heart Piece
    '16:2': (6, 3, 64),  # Under Bridge Chest
    '170:0': (8, 27, 2),  # Snowboard Top Right Rupee
    '171:0': (8, 27, 4),  # Right Ledge Before Bridge Upper Rupee
    '171:1': (8, 27, 8),  # Right Ledge Before Bridge Middle Rupee
    '171:2': (8, 27, 16),  # Right Ledge Before Bridge Lower Rupee
    '172:0': (8, 26, 1),  # Shortcut Rupee 1
    '172:1': (8, 26, 2),  # Shortcut Rupee 2
    '172:2': (8, 26, 4),  # Shortcut Rupee 3
    '172:4': (8, 26, 16),  # Shortcut Rupee 5
    '172:5': (8, 26, 32),  # Shortcut Rupee 6
    '172:6': (8, 26, 64),  # Shortcut Rupee 7
    '173:0': (8, 26, 128),  # Shortcut Rupee 8
    '173:1': (8, 25, 1),  # Shortcut Rupee 9
    '173:2': (8, 25, 2),  # Shortcut Rupee 10
    '173:3': (8, 25, 4),  # Shortcut Rupee 11
    '17:1': (16, 3, 128),  # Entrance Vines Chest
    '17:11': (16, 0, 128),  # West Deku Like Chest
    '17:12': (16, 0, 2),  # West Tile Worm Room Totem Pole Chest
    '17:13': (16, 0, 1),  # West Tile Worm Room Vines Chest
    '17:14': (16, 1, 8),  # West Tile Worm Room Behind Stairs
    '17:15': (16, 3, 64),  # Big Baba Small Key
    '17:16': (16, 29, 128),  # Gale Boomerang
    '17:17': (16, 3, 2),  # East Tile Worm Chest
    '17:18': (16, 3, 4),  # North Deku Like Chest
    '17:19': (16, 24, 128),  # Diababa
    '17:2': (16, 1, 16),  # Lobby Hanging From Web Chest
    '17:3': (16, 7, 32),  # Central Chest Behind Stairs
    '17:4': (16, 7, 128),  # Lobby North Chest
    '17:6': (16, 2, 2),  # Second Monkey Under Bridge Chest
    '17:7': (16, 7, 64),  # Big Key Chest
    '17:8': (16, 0, 4),  # Water Cave Chest
    '17:9': (16, 3, 16),  # Windless Bridge Chest
    '184:0': (4, 25, 16),  # Ledge Boulder Rupee
    '18:0': (6, 27, 4),  # Gorge Spire Heart Piece
    '18:1': (6, 3, 32),  # Gorge Double Clawshot Chest
    '18:2': (6, 26, 64),  # Gorge Spire Boulder Rupee
    '18:3': (6, 12, 4),  # Kakariko Gorge Poe
    '18:4': (6, 25, 32),  # Male Pill Bug
    '19:0': (25, 4, 32),  # First Chest
    '19:1': (25, 4, 128),  # Second Chest
    '19:2': (25, 4, 64),  # Lantern Chest
    '19:3': (25, 23, 1),  # Eldin Lantern Cave Poe
    '1:0': (-1, 2098, 64),  # Herding Goats
    '20:0': (6, 25, 16),  # Female Pill Bug
    '21:0': (6, 3, 16),  # Gorge Owl Statue Chest
    '22:0': (6, 17, 2),  # Gorge Sky Character
    '247:0': (7, 24, 2),  # Male Snail
    '247:2': (7, 24, 1),  # Past - Female Snail
    '247:3': (7, 3, 2),  # Past - Owl Statue Chest
    '247:4': (7, 8, 64),  # Past - Owl Statue Poe
    '24:0': (3, 26, 16),  # Bomb Rock Spire Freestanding
    '24:1': (3, 26, 1),  # Spring Shortcut Box Rupee 1
    '24:10': (-1, 2131, 8),  # Shad Dominion Rod
    '24:11': (3, 12, 32),  # Malo Mart Left Item
    '24:15': (3, 1, 128),  # Inn Small Chest
    '24:16': (3, 25, 1),  # Female Ant
    '24:17': (-1, 2041, 8),  # Barnes Bomb Bag
    '24:18': (3, 1, 2),  # Watchtower Chest
    '24:19': (3, 1, 16),  # Watchtower Alcove Chest
    '24:2': (3, 26, 2),  # Spring Shortcut Box Rupee 2
    '24:20': (-1, 2041, 32),  # Talo Sharpshooting
    '24:21': (3, 27, 32),  # Ant House Ledge Box Rupee
    '24:23': (3, 27, 128),  # Hot Spring Ledge Box Rupee
    '24:3': (3, 1, 32),  # Eldin Spring Underwater Chest
    '24:4': (3, 26, 32),  # Eldin Spring Underwater Boulder Rupee
    '24:7': (3, 26, 4),  # Bell Rupee
    '24:8': (-1, 2047, 128),  # Renado's Letter
    '24:9': (-1, 2067, 64),  # Ilia Memory Reward
    '25:0': (3, 16, 64),  # Bomb Shop Poe
    '266:0': (6, 25, 8),  # Male Mantis
    '26:0': (3, 16, 128),  # Watchtower Poe
    '27:0': (3, 17, 128),  # Graveyard Under Grave Poe
    '27:1': (3, 16, 1),  # Graveyard Open Poe
    '27:2': (3, 0, 1),  # Graveyard Lantern Chest
    '27:3': (3, 25, 2),  # Male Ant
    '27:4': (-1, 2040, 4),  # Rutela's Blessing
    '27:5': (-1, 2091, 128),  # Gift from Ralis
    '27:9': (3, 26, 64),  # Underwater Boulder Rupee
    '28:0': (-1, 2093, 128),  # Golden Wolf from Snowpeak Stone
    '29:0': (3, 1, 64),  # Death Mountain Alcove Chest
    '2:0': (27, 3, 128),  # Wolf Grotto - Rat Chuchu Lantern Chest
    '30:0': (3, 16, 2),  # Death Mountain Poe
    '32:1': (17, 0, 8),  # Entrance Small Chest
    '32:10': (17, 2, 2),  # After Switch Door Magnet Wall Chest
    '32:11': (17, 2, 128),  # Outside Beamos Chest
    '32:12': (17, 1, 32),  # Outside Underwater Chest
    '32:13': (17, 2, 64),  # Outside Clawshot Chest
    '32:15': (-1, 2087, 2),  # Gor Ebizo Key Shard
    '32:16': (17, 0, 2),  # Gor Ebizo Small Chest
    '32:17': (17, 2, 32),  # Small Chest Before Dangoro
    '32:18': (17, 3, 64),  # After Dangoro Chest
    '32:19': (17, 2, 16),  # Beamos Room Chest
    '32:2': (17, 2, 8),  # Main Magnet Room Bottom Chest
    '32:20': (-1, 2087, 1),  # Gor Liggs Key Shard
    '32:21': (17, 0, 4),  # Gor Liggs Chest
    '32:22': (17, 0, 64),  # Main Magnet Room Top Chest
    '32:23': (17, 24, 128),  # Fyrus
    '32:3': (-1, 2080, 8),  # Gor Amato Key Shard
    '32:4': (17, 1, 2),  # Gor Amato Big Chest
    '32:5': (17, 0, 1),  # Gor Amato Small Chest
    '32:7': (17, 1, 16),  # Magnet Maze Chest
    '32:8': (17, 1, 1),  # Switch Room Underwater Chest
    '32:9': (17, 0, 16),  # Switch Room Small Chest
    '33:0': (6, 3, 4),  # Bomb Rock Ledge Chest
    '35:0': (6, 24, 2),  # Male Grasshopper
    '36:0': (6, 24, 1),  # Female Grasshopper
    '37:0': (27, 3, 64),  # Wolf Grotto - Bomskit Lantern Chest
    '38:0': (27, 2, 4),  # Wolf Grotto - Bomskit Left Chest
    '39:0': (6, 27, 1),  # Goron Springwater Rush
    '3:0': (-1, 2092, 8),  # Golden Wolf from Mountain Stone
    '40:0': (27, 1, 1),  # Wolf Grotto - Water Bomb Fish Chest
    '41:0': (6, 25, 128),  # Male Phasmid
    '42:0': (6, 3, 8),  # Eldin Bridge Owl Statue Chest
    '43:0': (6, 17, 8),  # Eldin Bridge Sky Character
    '44:0': (6, 25, 64),  # Female Phasmid
    '45:0': (26, 4, 128),  # Upper Chest
    '45:1': (26, 4, 32),  # Lantern Chest
    '45:2': (26, 4, 64),  # Lower Chest
    '47:0': (27, 1, 4),  # Left Small Chest
    '47:1': (27, 1, 2),  # Right Small Chest
    '47:2': (27, 3, 4),  # Stalfos Chest
    '48:0': (-1, 2066, 128),  # Impaz Ilia Charm
    '48:1': (-1, 2127, 128),  # Skybook from Impaz
    '48:2': (3, 26, 8),  # Cats Hide and Seek
    '48:5': (3, 19, 1),  # Hidden Village Poe
    '49:0': (27, 1, 8),  # Wolf Grotto - Skulltula Lantern Chest
    '4:0': (-1, 2047, 1),  # Coro Lantern
    '4:1': (2, 13, 4),  # Coro Key
    '4:2': (-1, 2058, 8),  # Coro Bottle
    '4:4': (2, 27, 1),  # Boulder Rupee 1
    '4:5': (2, 27, 2),  # Boulder Rupee 2
    '4:6': (2, 27, 4),  # Boulder Rupee 3
    '4:7': (2, 27, 8),  # Boulder Rupee 4
    '50:0': (25, 3, 1),  # Ice Block Puzzle Cave Chest
    '52:0': (6, 3, 128),  # Behind Gate Underwater Chest
    '53:0': (6, 24, 8),  # Male Stag Beetle
    '54:0': (6, 24, 4),  # Female Stag Beetle
    '55:0': (27, 10, 8),  # Grotto Poe 1
    '56:0': (27, 10, 4),  # Grotto Poe 2
    '57:0': (6, 13, 8),  # Bridge Poe
    '58:0': (6, 2, 1),  # Spinner Track Chest
    '595:0': (6, 24, 16),  # Female Butterfly
    '59:0': (27, 3, 1),  # Wolf Grotto - Helmasaur Chest
    '60:0': (-1, 2092, 4),  # Golden Wolf from River Stone
    '62:0': (6, 24, 32),  # Male Butterfly
    '62:1': (6, 17, 128),  # Amphitheater Sky Character
    '62:2': (6, 2, 8),  # Amphitheater Owl Statue Chest
    '62:3': (6, 18, 2),  # Amphitheater Poe
    '63:0': (6, 2, 128),  # Hylia Bridge Owl Statue Chest
    '64:0': (6, 17, 32),  # Hylia Bridge Sky Character
    '66:0': (6, 2, 4),  # Bridge Vines Chest
    '67:0': (6, 25, 4),  # Female Mantis
    '68:0': (6, 2, 2),  # Bridge Cliff Chest
    '68:1': (6, 12, 8),  # Bridge Cliff Poe
    '68:2': (27, 3, 16),  # Wolf Grotto - Bubble Chest
    '69:0': (-1, 2068, 128),  # Charlo Donation Blessing
    '69:12': (9, 8, 64),  # Jovani House Poe
    '69:13': (-1, 2109, 128),  # Jovani 20 Poe Souls Reward
    '69:14': (-1, 2088, 32),  # Jovani 60 Poe Souls Reward
    '69:15': (-1, 223, 2),  # Telma Invoice
    '69:18': (9, 3, 2),  # Doctor's Office Balcony Chest
    '69:2': (-1, 2067, 8),  # STAR Prize 1
    '69:3': (-1, 2067, 1),  # STAR Prize 2
    '69:5': (-1, 2131, 16),  # Goron Shop Arrow Refill
    '69:6': (-1, 2131, 128),  # Goron Shop Hylian Shield
    '69:7': (-1, 2131, 32),  # Goron Shop Lantern Oil
    '69:8': (-1, 2131, 64),  # Goron Shop Red Potion
    '69:9': (9, 14, 8),  # Malo Mart Magic Armor
    '6:0': (2, 0, 128),  # South Faron Cave Small Chest
    '70:1': (-1, 2083, 1),  # Agitha Male Ant Reward
    '70:10': (-1, 2084, 32),  # Agitha Female Dayfly Reward
    '70:11': (-1, 2081, 1),  # Agitha Male Stag Beetle Reward
    '70:12': (-1, 2082, 128),  # Agitha Female Stag Beetle Reward
    '70:13': (-1, 2083, 64),  # Agitha Male Ladybug Reward
    '70:14': (-1, 2083, 32),  # Agitha Female Ladybug Reward
    '70:15': (-1, 2082, 64),  # Agitha Male Grasshopper Reward
    '70:16': (-1, 2082, 32),  # Agitha Female Grasshopper Reward
    '70:17': (-1, 2081, 16),  # Agitha Male Beetle Reward
    '70:18': (-1, 2081, 8),  # Agitha Female Beetle Reward
    '70:19': (-1, 2082, 4),  # Agitha Male Pill Bug Reward
    '70:2': (-1, 2084, 128),  # Agitha Female Ant Reward
    '70:20': (-1, 2082, 2),  # Agitha Female Pill Bug Reward
    '70:21': (-1, 2083, 16),  # Agitha Male Snail Reward
    '70:22': (-1, 2083, 8),  # Agitha Female Snail Reward
    '70:23': (-1, 2083, 4),  # Agitha Male Dragonfly Reward
    '70:24': (-1, 2083, 2),  # Agitha Female Dragonfly Reward
    '70:3': (-1, 2082, 1),  # Agitha Male Mantis Reward
    '70:4': (-1, 2083, 128),  # Agitha Female Mantis Reward
    '70:5': (-1, 2081, 4),  # Agitha Male Butterfly Reward
    '70:6': (-1, 2081, 2),  # Agitha Female Butterfly Reward
    '70:7': (-1, 2082, 16),  # Agitha Male Phasmid Reward
    '70:8': (-1, 2082, 8),  # Agitha Female Phasmid Reward
    '70:9': (-1, 2084, 64),  # Agitha Male Dayfly Reward
    '71:0': (6, 19, 128),  # East Castle Town Bridge Poe
    '72:0': (-1, 2093, 64),  # Golden Wolf from Hidden Village Stone
    '73:0': (-1, 2092, 2),  # Golden Wolf from Lost Woods Stone
    '74:0': (6, 2, 32),  # Lake Chasm Chest
    '75:0': (6, 2, 16),  # Tightrope Chest
    '75:1': (6, 2, 64),  # Fountain Chest
    '75:2': (6, 13, 1),  # South Castle Town Poe
    '75:3': (6, 25, 2),  # Male Ladybug
    '76:0': (6, 25, 1),  # Female Ladybug
    '77:0': (-1, 223, 4),  # Wooden Statue
    '78:0': (27, 3, 2),  # Wolf Grotto - Tektite Chest
    '79:0': (-1, 2067, 128),  # Plumm Fruit Balloon Minigame
    '7:0': (2, 0, 64),  # Faron Woods Owl Statue Chest
    '80:0': (27, 1, 32),  # Wolf Grotto - Shell Blade Chest
    '81:0': (4, 18, 32),  # Poe above Shell Blade Grotto
    '82:0': (4, 18, 8),  # Poe by the Dock
    '84:0': (4, 0, 2),  # Flight-By-Fowl First Chest
    '84:1': (4, 3, 1),  # Flight-By-Fowl Second Chest
    '84:2': (4, 3, 4),  # Flight-By-Fowl Third Chest
    '84:3': (4, 2, 1),  # Flight-By-Fowl Fourth Chest
    '84:4': (4, 3, 128),  # Flight-By-Fowl Fifth Chest
    '84:5': (4, 19, 128),  # Flight-By-Fowl Poe
    '85:0': (4, 18, 16),  # Poe near Tower
    '87:0': (4, 19, 64),  # Alcove Poe
    '88:0': (4, 3, 2),  # Outside Lanayru Spring Left Statue Small Chest
    '89:0': (4, 3, 64),  # Outside Lanayru Spring Right Statue Small Chest
    '8:0': (2, 8, 4),  # Faron Woods Sky Character
    '90:0': (4, 3, 32),  # Underwater Chest
    '91:0': (27, 3, 32),  # Wolf Grotto - Water Toadpoli Chest
    '92:0': (-1, 2069, 16),  # Auru's Memo
    '93:1': (18, 0, 16),  # Lobby Left Chest
    '93:10': (18, 2, 4),  # East Second Floor Southeast Chest
    '93:11': (18, 0, 8),  # East Water Supply Small Chest
    '93:12': (18, 2, 8),  # East Water Supply Clawshot Chest
    '93:13': (18, 3, 64),  # East Stalactite Room Chest
    '93:14': (18, 2, 1),  # East Stalactite Room Bridge Chest
    '93:15': (18, 3, 4),  # Before Deku Toad Alcove Chest
    '93:16': (18, 2, 128),  # Before Deku Toad Underwater Left Chest
    '93:17': (18, 2, 64),  # Before Deku Toad Underwater Right Chest
    '93:18': (18, 3, 1),  # Deku Toad Chest
    '93:2': (18, 0, 32),  # Lobby Rear Chest
    '93:20': (18, 0, 64),  # West Lower Small Chest
    '93:21': (18, 1, 8),  # West Second Floor Central Small Chest
    '93:22': (18, 1, 32),  # West Water Supply Small Chest
    '93:23': (18, 1, 16),  # West Water Supply Clawshot Chest
    '93:24': (18, 0, 2),  # West Second Floor Southwest Underwater Chest
    '93:25': (18, 2, 32),  # West Second Floor Northeast Chest
    '93:26': (18, 3, 128),  # West Second Floor Southeast Chest
    '93:27': (18, 1, 4),  # West Water Maze Small Chest
    '93:28': (18, 2, 16),  # Big Key Chest
    '93:29': (18, 24, 128),  # Morpheel
    '93:3': (18, 3, 8),  # Stalactite Room Small Chest
    '93:4': (18, 3, 2),  # Central Room Small Chest
    '93:6': (18, 1, 2),  # Central Room Big Chest
    '93:7': (18, 3, 32),  # Central Room Chandelier Chest
    '93:8': (18, 1, 1),  # Central Room Spire Chest
    '93:9': (18, 0, 1),  # East Second Floor Southwest Chest
    '94:0': (4, 2, 16),  # Underwater Left Small Chest
    '94:1': (4, 2, 4),  # Underwater Right Small Chest
    '94:10': (4, 3, 8),  # West Double Clawshot Chest
    '94:11': (4, 3, 16),  # East Double Clawshot Chest
    '94:3': (4, 26, 128),  # Underwater Lower Boulder Rupee
    '94:4': (4, 25, 1),  # Underwater Upper Boulder Rupee
    '94:7': (4, 0, 16),  # Back Room Left Chest
    '94:8': (4, 0, 8),  # Back Room Right Chest
    '94:9': (4, 0, 32),  # Back Room Lantern Chest
    '95:0': (26, 3, 2),  # First Room West Chest
    '95:1': (26, 3, 4),  # First Room North Chest
    '95:10': (26, 2, 2),  # Seventh Room South Chest
    '95:11': (26, 3, 32),  # Seventh Room West Chest
    '95:12': (26, 3, 16),  # Eighth Room East Chest
    '95:13': (26, 2, 8),  # Eighth Room North Chest
    '95:14': (26, 16, 32),  # Eighth Room Poe
    '95:15': (26, 2, 16),  # Ninth Room North Chest
    '95:16': (26, 2, 32),  # Tenth Room East Chest
    '95:17': (26, 3, 8),  # Eleventh Room Lantern Chest
    '95:18': (26, 16, 128),  # Eleventh Room Poe
    '95:2': (26, 3, 64),  # Second Room West Chest
    '95:3': (26, 3, 1),  # Third Room East Chest
    '95:4': (26, 16, 64),  # Third Room Poe
    '95:5': (26, 3, 128),  # Fourth Room North Chest
    '95:6': (26, 2, 64),  # Fifth Room Lantern Chest
    '95:7': (26, 2, 1),  # Fifth Room North Chest
    '95:8': (26, 2, 4),  # Sixth Room North Chest
    '96:0': (4, 24, 64),  # Female Dragonfly
    '97:0': (4, 18, 1),  # Upper Zora River Poe
    '98:0': (-1, 2043, 1),  # Iza Helping Hand
    '99:0': (-1, 2121, 8),  # Iza Raging Rapids Minigame
    '9:0': (2, 0, 16),  # Mist Central Stump Small Chest
    '9:1': (2, 0, 32),  # Mist South Big Chest
    '9:2': (2, 0, 8),  # Mist North Small Chest
    '9:3': (2, 0, 1),  # Mist Northeast Cave Small Chest
    '9:4': (2, 0, 4),  # Mist Northeast Cave Lantern Chest
    '9:5': (2, 16, 32),  # Faron Mist Poe
}
