window.POKELOOT_DATA = {
  // ---------- map calibration ----------
  // Tells the map how in-game coordinates line up with the map picture.
  // Needs two spots you can find both on the map and in-game, far apart
  // (e.g. two Pokémon Center doors on opposite sides of the region):
  //   1. Point at the spot on the map with your mouse. The box in the bottom-left
  //      corner shows its "pixel" (only until calibrated is true).
  //   2. Stand on that spot in-game, press F3 and note X and Z.
  //   3. Fill in pixel: [px, py] and world: [x, z] below.
  // Then set calibrated to true.
  // The values below are a placeholder guess (1 block per pixel, 0 0 in the middle
  // of the picture), so pins are not in the right place yet.
  map: {
    calibrated: true,
    calibration: [
      { pixel: [1977, 2011], world: [-860, -662] },
      { pixel: [1936, 2041], world: [-901, -632] },
    ],
  },

  // ---------- pokeloot ----------
  // One entry per pokeloot.
  //   area:   area name, as in the tracker
  //   coords: [x, y, z]
  //   note:   optional extra note ("" for none)
  //   loot:   the item inside it; this is what the search looks through
  //   amount: optional, how many of that item (leave it out for 1)
  //   ball:   optional, "red" or "gold" (leave it out for red)
  //
  // Pictures: put a .jpg in the images folder named after the coordinates,
  // e.g. coords [120, 64, -340] -> images/120_64_-340.jpg
  // It shows up in that pin's popup by itself. No picture, no problem.
  //
  // The three entries below are examples. Replace them with real ones.
  pokeloot: [
    { area: "Asterval", coords: [-72, 177, -1278], note: "", loot: "Super Potion" },
    { area: "Asterval", coords: [-86, 147, -1162], note: "", loot: "X Defense" },
    { area: "Asterval", coords: [-112, 126, -1144], note: "", loot: "Sweet Apple" },
    { area: "Asterval", coords: [-113, 157, -1084], note: "", loot: "Shiny Stone" },
    { area: "Asterval", coords: [-135, 173, -1273], note: "", loot: "Repeat Ball" },
    { area: "Asterval", coords: [-139, 129, -1088], note: "", loot: "Memento", ball: "gold" },
    { area: "Asterval", coords: [-148, 115, -1057], note: "", loot: "Revival Herb" },
    { area: "Asterval", coords: [-156, 118, -1139], note: "", loot: "Medicinal Leek" },
    { area: "Asterval", coords: [-173, 177, -1274], note: "", loot: "Leaf Stone" },
    { area: "Asterval", coords: [-199, 122, -1114], note: "", loot: "Genius Mochi", amount: 3 },
    { area: "Asterval", coords: [-221, 129, -1201], note: "", loot: "Max Ether" },
    { area: "Asterval", coords: [-231, 126, -1145], note: "", loot: "Great Ball", amount: 3 },
    { area: "Asterval", coords: [-242, 117, -1075], note: "", loot: "Rare Candy" },
    { area: "Asterval", coords: [-242, 130, -1134], note: "", loot: "X Special Attack" },
    { area: "Asterval", coords: [-244, 117, -1019], note: "", loot: "Fine Remedy" },
    { area: "Asterval", coords: [-253, 133, -1056], note: "", loot: "Heavy Ball" },
    { area: "Asterval", coords: [-268, 124, -1044], note: "Throw 2 items on 2 pressure plates to open the door", loot: "Trailblaze", ball: "gold" },
    { area: "Asterval", coords: [-268, 144, -1178], note: "", loot: "Health Mochi", amount: 3 },
    { area: "Asterval", coords: [-269, 174, -1233], note: "Requires parkour inside the building", loot: "Grassy Glide", ball: "gold" },
    { area: "Asterval", coords: [-274, 144, -1083], note: "", loot: "Super Potion" },
    { area: "Asterval", coords: [-309, 156, -1203], note: "", loot: "Great Ball", amount: 3 },

    { area: "Asterval Mountains", coords: [-130, 141, -977], note: "", loot: "Heavy Ball" },
    { area: "Asterval Mountains", coords: [-198, 184, -676], note: "", loot: "Swift Mochi", amount: 3 },
    { area: "Asterval Mountains", coords: [-803, 166, -995], note: "", loot: "X Special Attack" },
    { area: "Asterval Mountains", coords: [-816, 101, -818], note: "Technically inside Murmuring Plains", loot: "Resist Mochi", amount: 3 },

    { area: "Frozen Gorge", coords: [-1952, 168, -2050], note: "", loot: "Elixir" },
    { area: "Frozen Gorge", coords: [-1952, 161, -2211], note: "", loot: "Dive Ball" },
    { area: "Frozen Gorge", coords: [-1876, 128, -2086], note: "", loot: "Full Heal" },
    { area: "Frozen Gorge", coords: [-1775, 203, -1933], note: "", loot: "Rare Candy", amount: 2 },
    { area: "Frozen Gorge", coords: [-1789, 183, -1811], note: "", loot: "Hyper Potion" },
    { area: "Frozen Gorge", coords: [-1751, 152, -1762], note: "", loot: "Air Slash", ball: "gold" },
    { area: "Frozen Gorge", coords: [-1885, 153, -1810], note: "", loot: "Avalanche", ball: "gold" },
    { area: "Frozen Gorge", coords: [-1909, 207, -2053], note: "", loot: "Brave Mint" },
    { area: "Frozen Gorge", coords: [-2012, 164, -2092], note: "", loot: "Never-Melt Ice" },
    { area: "Frozen Gorge", coords: [-1818, 151, -2080], note: "", loot: "Calcium", amount: 2 },
    { area: "Frozen Gorge", coords: [-1874, 174, -2122], note: "", loot: "Ultra Ball", amount: 3 },
    { area: "Frozen Gorge", coords: [-1834, 205, -1970], note: "", loot: "Ice Gem" },
    { area: "Frozen Gorge", coords: [-1904, 106, -2326], note: "", loot: "Ice Punch", ball: "gold" },

    { area: "Frozen Plains", coords: [-2285, 200, -1564], note: "", loot: "Love Ball" },
    { area: "Frozen Plains", coords: [-2072, 153, -1456], note: "", loot: "Superb Remedy" },
    { area: "Frozen Plains", coords: [-2020, 197, -1653], note: "", loot: "Zinc", amount: 2 },
    { area: "Frozen Plains", coords: [-2172, 182, -1880], note: "", loot: "Full Heal" },
    { area: "Frozen Plains", coords: [-2328, 181, -1862], note: "", loot: "Elixir" },
    { area: "Frozen Plains", coords: [-2416, 166, -1948], note: "", loot: "Sticky Barb" },
    { area: "Frozen Plains", coords: [-2661, 168, -1955], note: "", loot: "Great Ball", amount: 3 },
    { area: "Frozen Plains", coords: [-2175, 184, -2041], note: "", loot: "Hyper Potion" },

    { area: "Khazar", coords: [-1711, 125, -248], note: "", loot: "Potion" },
    { area: "Khazar", coords: [-1699, 125, -249], note: "Requires the Déblayeuse (brush) from Jacob's quest", loot: "Level Ball" },
    { area: "Khazar", coords: [-1706, 121, -208], note: "", loot: "Premier Ball", amount: 3 },
    { area: "Khazar", coords: [-1714, 112, -177], note: "", loot: "Potion" },
    { area: "Khazar", coords: [-1763, 132, -167], note: "", loot: "Recycle", ball: "gold" },
    { area: "Khazar", coords: [-1759, 157, -159], note: "", loot: "Ether" },
    { area: "Khazar", coords: [-1773, 126, -253], note: "", loot: "Resist Feather", amount: 8 },
    { area: "Khazar", coords: [-1747, 114, -202], note: "", loot: "Resist Feather", amount: 8 },
    { area: "Khazar", coords: [-1729, 144, -279], note: "", loot: "Remedy" },
    { area: "Khazar", coords: [-1787, 140, -270], note: "", loot: "Cell Battery" },
    { area: "Khazar", coords: [-1798, 123, -264], note: "", loot: "Ether" },
    { area: "Khazar", coords: [-1798, 119, -262], note: "", loot: "Poké Ball", amount: 4 },
    { area: "Khazar", coords: [-1791, 140, -274], note: "", loot: "Gentle Mint" },
    { area: "Khazar", coords: [-1797, 139, -238], note: "", loot: "Burn Heal" },
    { area: "Khazar", coords: [-1805, 139, -184], note: "", loot: "Rare Candy" },
    { area: "Khazar", coords: [-1765, 128, -159], note: "Requires the Déblayeuse (brush) from Jacob's quest", loot: "Rare Candy" },
    { area: "Khazar", coords: [-1777, 91, -252], note: "Requires the Déblayeuse (brush) from Jacob's quest", loot: "Fire Stone" },
    { area: "Khazar", coords: [-1795, 88, -256], note: "", loot: "Fire Spin", ball: "gold" },
    { area: "Khazar", coords: [-1838, 79, -256], note: "", loot: "Level Ball" },
    { area: "Khazar", coords: [-1833, 88, -214], note: "", loot: "Clever Feather", amount: 8 },
    { area: "Khazar", coords: [-1778, 125, -197], note: "", loot: "Poké Ball", amount: 4 },
    { area: "Khazar", coords: [-1751, 280, -228], note: "Entrance at -1684 162 -231. Requires the Déblayeuse (brush) from Jacob's quest", loot: "Weather Ball", ball: "gold" },

    { area: "Khazar Quarry", coords: [-1953, 90, -335], note: "", loot: "Sandstorm", ball: "gold" },
    { area: "Khazar Quarry", coords: [-1966, 105, -277], note: "", loot: "Iron Ball" },
    { area: "Khazar Quarry", coords: [-2007, 19, -332], note: "", loot: "Float Stone" },
    { area: "Khazar Quarry", coords: [-2040, 67, -320], note: "", loot: "Burn Heal" },
    { area: "Khazar Quarry", coords: [-2079, 77, -196], note: "", loot: "Hard Stone" },
    { area: "Khazar Quarry", coords: [-2102, 19, -156], note: "", loot: "Rare Candy" },
    { area: "Khazar Quarry", coords: [-1984, 97, -217], note: "", loot: "Poké Ball", amount: 4 },
    { area: "Khazar Quarry", coords: [-2115, 96, -164], note: "", loot: "Potion" },
    { area: "Khazar Quarry", coords: [-2069, 96, -138], note: "", loot: "Potion" },
    { area: "Khazar Quarry", coords: [-2025, 92, -106], note: "", loot: "Swift Feather", amount: 8 },
    { area: "Khazar Quarry", coords: [-2130, 43, -86], note: "", loot: "Clever Feather", amount: 8 },
    { area: "Khazar Quarry", coords: [-1771, 158, -157], note: "", loot: "Fling", ball: "gold" },
    { area: "Khazar Quarry", coords: [-1802, 100, -146], note: "Entrance at -1830 113 -164", loot: "Rock Gem" },
    { area: "Khazar Quarry", coords: [-1801, 94, -206], note: "Entrance at -1830 113 -164", loot: "Moon Stone" },
    { area: "Khazar Quarry", coords: [-1821, 155, -284], note: "", loot: "Health Feather", amount: 8 },
    { area: "Khazar Quarry", coords: [-1873, 113, -228], note: "Entrance at -1866 132 -196", loot: "Rare Candy" },
    { area: "Khazar Quarry", coords: [-1941, 146, -266], note: "", loot: "Heal Ball" },
    { area: "Khazar Quarry", coords: [-1754, 148, -315], note: "", loot: "Muscle Feather", amount: 8 },
    { area: "Khazar Quarry", coords: [-1650, 105, -269], note: "", loot: "Friend Ball" },
    { area: "Khazar Quarry", coords: [-1532, 92, -140], note: "", loot: "Paralyze Heal" },
    { area: "Khazar Quarry", coords: [-1682, 93, -140], note: "Entrance at -1647 93 -133", loot: "Ice Heal" },
    { area: "Khazar Quarry", coords: [-1723, 95, -158], note: "Entrance at -1647 93 -133", loot: "Everstone" },
    { area: "Khazar Quarry", coords: [-1618, 110, -28], note: "", loot: "Thunder Stone" },
    { area: "Khazar Quarry", coords: [-1716, 139, -49], note: "", loot: "Fast Ball" },

    { area: "Luneberg", coords: [-794, 141, -2370], note: "", loot: "Heavy Ball" },
    { area: "Luneberg", coords: [-981, 172, -2511], note: "", loot: "PP Up" },
    { area: "Luneberg", coords: [-922, 196, -2530], note: "", loot: "Dragon Tail", ball: "gold" },
    { area: "Luneberg", coords: [-896, 190, -2488], note: "", loot: "Max Ether" },
    { area: "Luneberg", coords: [-845, 159, -2485], note: "", loot: "Super Potion" },
    { area: "Luneberg", coords: [-915, 189, -2435], note: "", loot: "X Speed" },
    { area: "Luneberg", coords: [-813, 177, -2519], note: "", loot: "Muscle Mochi", amount: 3 },
    { area: "Luneberg", coords: [-827, 157, -2583], note: "", loot: "Great Ball", amount: 3 },
    { area: "Luneberg", coords: [-863, 162, -2609], note: "", loot: "Resist Mochi", amount: 3 },
    { area: "Luneberg", coords: [-880, 165, -2597], note: "", loot: "Fine Remedy" },

    { area: "Luneberg - Lake", coords: [-841, 216, -2098], note: "", loot: "PP Up" },
    { area: "Luneberg - Lake", coords: [-1116, 114, -1935], note: "", loot: "Chilling Water", ball: "gold" },

    { area: "Road 1", coords: [-1669, 70, 152], note: "", loot: "Swift Feather", amount: 8 },
    { area: "Road 1", coords: [-1574, 81, 335], note: "", loot: "Grassy Terrain", ball: "gold" },
    { area: "Road 1", coords: [-1478, 80, 243], note: "Entrance at -1482 76 253", loot: "Heal Ball" },
    { area: "Road 1", coords: [-1457, 72, 248], note: "Entrance at -1482 76 253", loot: "Normal Gem" },
    { area: "Road 1", coords: [-1443, 73, 250], note: "Entrance at -1482 76 253", loot: "Ice Heal" },
    { area: "Road 1", coords: [-1324, 73, 122], note: "", loot: "Focus Energy", ball: "gold" },
    { area: "Road 1", coords: [-1277, 78, -116], note: "", loot: "Muscle Feather", amount: 8 },
    { area: "Road 1", coords: [-1282, 75, -206], note: "", loot: "Paralyze Heal" },
    { area: "Road 1", coords: [-1174, 73, 489], note: "", loot: "Clever Feather", amount: 8 },
    { area: "Road 1", coords: [-1324, 82, 328], note: "", loot: "Potion" },
    { area: "Road 1", coords: [-1299, 77, 277], note: "", loot: "Link Cable" },
    { area: "Road 1", coords: [-1293, 83, 257], note: "", loot: "Premier Ball", amount: 3 },
    { area: "Road 1", coords: [-1265, 76, 249], note: "Jump through the window on the 1st floor's bathroom. Then jump from the roof onto the trampoline", loot: "Luminous Moss" },
    { area: "Road 1", coords: [-1255, 67, 299], note: "", loot: "Poké Ball", amount: 4 },

    { area: "Road 3", coords: [-1065, 96, -280], note: "", loot: "Friend Ball" },
    { area: "Road 3", coords: [-1072, 98, -428], note: "", loot: "Poké Ball", amount: 4 },
    { area: "Road 3", coords: [-1257, 93, -389], note: "", loot: "Resist Feather", amount: 8 },
    { area: "Road 3", coords: [-1451, 101, -378], note: "", loot: "Paralyze Heal" },
    { area: "Road 3", coords: [-1420, 99, -367], note: "Climb the tractor, jump to the roof and drop to the back ceiling", loot: "Thunder Wave", ball: "gold" },
    { area: "Road 3", coords: [-1603, 93, -471], note: "", loot: "Potion" },
    { area: "Road 3", coords: [-1585, 87, -583], note: "", loot: "Remedy" },
    { area: "Road 3", coords: [-1722, 94, -683], note: "", loot: "Rare Candy" },

    { area: "Road 4", coords: [-891, 107, -692], note: "", loot: "Great Ball", amount: 3 },
    { area: "Road 4", coords: [-861, 102, -572], note: "", loot: "Serious Mint" },
    { area: "Road 4", coords: [-786, 96, -511], note: "", loot: "X Speed" },
    { area: "Road 4", coords: [-887, 97, -460], note: "", loot: "Great Ball", amount: 3 },
    { area: "Road 4", coords: [-945, 98, -491], note: "", loot: "Fine Remedy" },
    { area: "Road 4", coords: [-951, 104, -242], note: "", loot: "Clever Mochi", amount: 3 },
    { area: "Road 4", coords: [-801, 93, -301], note: "", loot: "Revival Herb" },
    { area: "Road 4", coords: [-713, 100, -224], note: "", loot: "Metronome" },
    { area: "Road 4", coords: [-606, 85, -181], note: "", loot: "Flame Charge", ball: "gold" },
    { area: "Road 4", coords: [-682, 83, -95], note: "", loot: "Great Ball", amount: 3 },
    { area: "Road 4", coords: [-462, 84, -195], note: "", loot: "PP Up" },
    { area: "Road 4", coords: [-498, 92, -274], note: "", loot: "Muscle Mochi", amount: 3 },
    { area: "Road 4", coords: [-518, 78, -339], note: "", loot: "Lure Ball" },
    { area: "Road 4", coords: [-589, 88, -415], note: "", loot: "X Defense" },
    { area: "Road 4", coords: [-618, 89, -477], note: "", loot: "Leech Seed", ball: "gold" },
    { area: "Road 4", coords: [-676, 90, -426], note: "", loot: "Super Potion" },

    { area: "Solsticity - Beach", coords: [-1684, 94, 560], note: "", loot: "Rare Candy" },
    { area: "Solsticity - Beach", coords: [-1728, 65, 639], note: "", loot: "Remedy" },
    { area: "Solsticity - Beach", coords: [-1579, 59, 649], note: "", loot: "Poké Ball", amount: 4 },
    { area: "Solsticity - Beach", coords: [-1514, 59, 725], note: "", loot: "Heal Ball" },
    { area: "Solsticity - Beach", coords: [-1466, 69, 628], note: "", loot: "Zoom Lens" },
    { area: "Solsticity - Beach", coords: [-1430, 77, 577], note: "", loot: "Genius Feather", amount: 8 },
    { area: "Solsticity - Beach", coords: [-1391, 66, 631], note: "", loot: "Casteliacone" },
    { area: "Solsticity - Beach", coords: [-1351, 61, 716], note: "", loot: "Shed Shell" },
    { area: "Solsticity - Beach", coords: [-1270, 70, 594], note: "", loot: "Health Feather", amount: 8 },
    { area: "Solsticity - Beach", coords: [-1258, 57, 715], note: "", loot: "Premier Ball", amount: 3 },
    { area: "Solsticity - Beach", coords: [-1277, 58, 770], note: "", loot: "Water Stone" },
    { area: "Solsticity - Beach", coords: [-1287, 33, 757], note: "Entrance at -1267 58 771", loot: "Rain Dance", ball: "gold" },

    { area: "Solsticity - Camping", coords: [-1436, 77, 418], note: "", loot: "Awakening" },
    { area: "Solsticity - Camping", coords: [-1465, 74, 471], note: "", loot: "Potion" },
    { area: "Solsticity - Camping", coords: [-1508, 76, 432], note: "", loot: "Ether" },
    { area: "Solsticity - Camping", coords: [-1471, 74, 434], note: "Entrance at -1469 74 446", loot: "Focus Band" },
    { area: "Solsticity - Camping", coords: [-1557, 74, 411], note: "", loot: "Aqua Jet", ball: "gold" },

    { area: "Unown Ruins", coords: [-2722, 92, -1989], note: "Entrance at -2717 154 -1842", loot: "Hyper Voice", ball: "gold" },
    { area: "Unown Ruins", coords: [-1169, 35, -2462], note: "Entrance at -1170 177 -2574", loot: "Ice Shard", ball: "gold" },
    { area: "Unown Ruins", coords: [-1220, 13, -2311], note: "Entrance at -1051 130 -2311", loot: "Fire Fang", ball: "gold" },
    { area: "Unown Ruins", coords: [-191, 33, -628], note: "Entrance at -331 138 -628", loot: "Healing Wish", ball: "gold" },
  ],
};
