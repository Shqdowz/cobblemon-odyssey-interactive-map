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

    { area: "Road 4", coords: [-891, 107, -692], note: "", loot: "Great Ball", amount: 3 },

    { area: "Unown Ruins", coords: [-2722, 92, -1989], note: "Entrance at -2717 154 -1842", loot: "Hyper Voice", ball: "gold" },
    { area: "Unown Ruins", coords: [-1169, 35, -2462], note: "Entrance at -1170 177 -2574", loot: "Ice Shard", ball: "gold" },
    { area: "Unown Ruins", coords: [-1220, 13, -2311], note: "Entrance at -1051 130 -2311", loot: "Fire Fang", ball: "gold" },
    { area: "Unown Ruins", coords: [-191, 33, -628], note: "Entrance at -331 138 -628", loot: "Healing Wish", ball: "gold" },
  ],
};
