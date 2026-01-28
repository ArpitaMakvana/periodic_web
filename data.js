// Complete Periodic Table Data
const elementsData = [
  // Period 1
  {
    name: "Hydrogen",
    symbol: "H",
    atomicNumber: 1,
    atomicMass: "1.008",
    category: "nonmetal",
    period: 1,
    group: 1,
    uses: "Rocket fuel, ammonia production, hydrogenation of oils, fuel cells",
    funFact: "Makes up 75% of the universe's mass! 🌌"
  },
  {
    name: "Helium",
    symbol: "He",
    atomicNumber: 2,
    atomicMass: "4.003",
    category: "noble gas",
    period: 1,
    group: 18,
    uses: "Party balloons, deep-sea diving, cryogenics, MRI machines",
    funFact: "Your voice gets squeaky with helium! 🎈"
  },

  // Period 2
  {
    name: "Lithium",
    symbol: "Li",
    atomicNumber: 3,
    atomicMass: "6.941",
    category: "alkali metal",
    period: 2,
    group: 1,
    uses: "Rechargeable batteries, medications, nuclear fusion",
    funFact: "Lightest metal that can float on water! 🔋"
  },
  {
    name: "Beryllium",
    symbol: "Be",
    atomicNumber: 4,
    atomicMass: "9.012",
    category: "alkaline earth metal",
    period: 2,
    group: 2,
    uses: "Aerospace components, X-ray windows, sports equipment",
    funFact: "Sweet metal - but deadly sweet! ⚡"
  },
  {
    name: "Boron",
    symbol: "B",
    atomicNumber: 5,
    atomicMass: "10.811",
    category: "metalloid",
    period: 2,
    group: 13,
    uses: "Glass manufacture, detergents, semiconductors",
    funFact: "Essential for plant growth but toxic to humans! 🌱"
  },
  {
    name: "Carbon",
    symbol: "C",
    atomicNumber: 6,
    atomicMass: "12.011",
    category: "nonmetal",
    period: 2,
    group: 14,
    uses: "Steel production, electronics, jewelry, fuel",
    funFact: "Forms more compounds than all other elements combined! 💎"
  },
  {
    name: "Nitrogen",
    symbol: "N",
    atomicNumber: 7,
    atomicMass: "14.007",
    category: "nonmetal",
    period: 2,
    group: 15,
    uses: "Fertilizers, liquid nitrogen cooling, food packaging",
    funFact: "78% of our air is invisible nitrogen! 🌬️"
  },
  {
    name: "Oxygen",
    symbol: "O",
    atomicNumber: 8,
    atomicMass: "15.999",
    category: "nonmetal",
    period: 2,
    group: 16,
    uses: "Medical breathing, steel production, water treatment",
    funFact: "Most abundant element in Earth's crust! 🌸"
  },
  {
    name: "Fluorine",
    symbol: "F",
    atomicNumber: 9,
    atomicMass: "18.998",
    category: "halogen",
    period: 2,
    group: 17,
    uses: "Toothpaste, refrigerants, nuclear fuel processing",
    funFact: "Most reactive element - never found alone in nature! ⚡"
  },
  {
    name: "Neon",
    symbol: "Ne",
    atomicNumber: 10,
    atomicMass: "20.180",
    category: "noble gas",
    period: 2,
    group: 18,
    uses: "Neon signs, lasers, refrigeration",
    funFact: "Makes those bright orange-red signs glow! ✨"
  },

  // Period 3
  {
    name: "Sodium",
    symbol: "Na",
    atomicNumber: 11,
    atomicMass: "22.990",
    category: "alkali metal",
    period: 3,
    group: 1,
    uses: "Table salt, soap production, street lights",
    funFact: "Explodes in water but essential for life! 💧"
  },
  {
    name: "Magnesium",
    symbol: "Mg",
    atomicNumber: 12,
    atomicMass: "24.305",
    category: "alkaline earth metal",
    period: 3,
    group: 2,
    uses: "Fireworks, lightweight alloys, plant nutrition",
    funFact: "Burns with brilliant white light! 🔥"
  },
  {
    name: "Aluminum",
    symbol: "Al",
    atomicNumber: 13,
    atomicMass: "26.982",
    category: "post-transition metal",
    period: 3,
    group: 13,
    uses: "Aircraft, packaging, construction, electronics",
    funFact: "Most abundant metal in Earth's crust! ✈️"
  },
  {
    name: "Silicon",
    symbol: "Si",
    atomicNumber: 14,
    atomicMass: "28.086",
    category: "metalloid",
    period: 3,
    group: 14,
    uses: "Computer chips, solar cells, glass",
    funFact: "Makes up most of sand and rocks! 🏖️"
  },
  {
    name: "Phosphorus",
    symbol: "P",
    atomicNumber: 15,
    atomicMass: "30.974",
    category: "nonmetal",
    period: 3,
    group: 15,
    uses: "Fertilizers, matches, detergents, bone health",
    funFact: "Glows in the dark when pure! 🔦"
  },
  {
    name: "Sulfur",
    symbol: "S",
    atomicNumber: 16,
    atomicMass: "32.065",
    category: "nonmetal",
    period: 3,
    group: 16,
    uses: "Vulcanization of rubber, sulfuric acid, gunpowder",
    funFact: "Smells like rotten eggs but essential for life! 💨"
  },
  {
    name: "Chlorine",
    symbol: "Cl",
    atomicNumber: 17,
    atomicMass: "35.453",
    category: "halogen",
    period: 3,
    group: 17,
    uses: "Water purification, bleach, PVC production",
    funFact: "Deadly gas used as a weapon in WWI! 🧪"
  },
  {
    name: "Argon",
    symbol: "Ar",
    atomicNumber: 18,
    atomicMass: "39.948",
    category: "noble gas",
    period: 3,
    group: 18,
    uses: "Welding shielding, light bulbs, thermal insulation",
    funFact: "Completely inert - never reacts with anything! 🔇"
  },

  // Period 4
  {
    name: "Potassium",
    symbol: "K",
    atomicNumber: 19,
    atomicMass: "39.098",
    category: "alkali metal",
    period: 4,
    group: 1,
    uses: "Fertilizers, soap production, medical treatments",
    funFact: "Explodes violently when added to water! 💥"
  },
  {
    name: "Calcium",
    symbol: "Ca",
    atomicNumber: 20,
    atomicMass: "40.078",
    category: "alkaline earth metal",
    period: 4,
    group: 2,
    uses: "Building materials, milk fortification, steel production",
    funFact: "Makes up 2% of your body weight! 🥛"
  },
  {
    name: "Scandium",
    symbol: "Sc",
    atomicNumber: 21,
    atomicMass: "44.956",
    category: "transition metal",
    period: 4,
    group: 3,
    uses: "Sports equipment, aerospace, fluorescent lighting",
    funFact: "First transition metal discovered! ⚡"
  },
  {
    name: "Titanium",
    symbol: "Ti",
    atomicNumber: 22,
    atomicMass: "47.867",
    category: "transition metal",
    period: 4,
    group: 4,
    uses: "Aerospace, medical implants, sports equipment",
    funFact: "Strong as steel but 45% lighter! ✈️"
  },
  {
    name: "Vanadium",
    symbol: "V",
    atomicNumber: 23,
    atomicMass: "50.942",
    category: "transition metal",
    period: 4,
    group: 5,
    uses: "Steel alloys, batteries, catalysts",
    funFact: "Color-changing metal depending on oxidation state! 🌈"
  },
  {
    name: "Chromium",
    symbol: "Cr",
    atomicNumber: 24,
    atomicMass: "51.996",
    category: "transition metal",
    period: 4,
    group: 6,
    uses: "Chrome plating, stainless steel, pigments",
    funFact: "Makes steel shiny and rust-resistant! ✨"
  },
  {
    name: "Manganese",
    symbol: "Mn",
    atomicNumber: 25,
    atomicMass: "54.938",
    category: "transition metal",
    period: 4,
    group: 7,
    uses: "Steel production, batteries, fertilizers",
    funFact: "Essential for your brain and bones! 🧠"
  },
  {
    name: "Iron",
    symbol: "Fe",
    atomicNumber: 26,
    atomicMass: "55.845",
    category: "transition metal",
    period: 4,
    group: 8,
    uses: "Construction, transportation, tools, magnets",
    funFact: "Makes up most of Earth's core! 🌍"
  },
  {
    name: "Cobalt",
    symbol: "Co",
    atomicNumber: 27,
    atomicMass: "58.933",
    category: "transition metal",
    period: 4,
    group: 9,
    uses: "Batteries, magnets, blue pigments, medical isotopes",
    funFact: "Discovered by ancient civilizations for blue glass! 💙"
  },
  {
    name: "Nickel",
    symbol: "Ni",
    atomicNumber: 28,
    atomicMass: "58.693",
    category: "transition metal",
    period: 4,
    group: 10,
    uses: "Coins, stainless steel, batteries, plating",
    funFact: "Coins made from this metal can trigger allergies! 🪙"
  },
  {
    name: "Copper",
    symbol: "Cu",
    atomicNumber: 29,
    atomicMass: "63.546",
    category: "transition metal",
    period: 4,
    group: 11,
    uses: "Electrical wiring, plumbing, coins, art",
    funFact: "Only metal that turns green naturally! 🟢"
  },
  {
    name: "Zinc",
    symbol: "Zn",
    atomicNumber: 30,
    atomicMass: "65.380",
    category: "transition metal",
    period: 4,
    group: 12,
    uses: "Galvanization, batteries, supplements, die-casting",
    funFact: "Protects iron from rusting! 🛡️"
  },
  {
    name: "Gallium",
    symbol: "Ga",
    atomicNumber: 31,
    atomicMass: "69.723",
    category: "post-transition metal",
    period: 4,
    group: 13,
    uses: "LEDs, solar panels, thermometers, alloys",
    funFact: "Melts in your hand like butter! 🤚"
  },
  {
    name: "Germanium",
    symbol: "Ge",
    atomicNumber: 32,
    atomicMass: "72.640",
    category: "metalloid",
    period: 4,
    group: 14,
    uses: "Fiber optics, solar cells, electronics",
    funFact: "Discovered in a coal mine! ⚡"
  },
  {
    name: "Arsenic",
    symbol: "As",
    atomicNumber: 33,
    atomicMass: "74.922",
    category: "metalloid",
    period: 4,
    group: 15,
    uses: "Semiconductors, wood preservatives, pesticides",
    funFact: "Poison that's also used in medicine! ⚗️"
  },
  {
    name: "Selenium",
    symbol: "Se",
    atomicNumber: 34,
    atomicMass: "78.960",
    category: "nonmetal",
    period: 4,
    group: 16,
    uses: "Glassmaking, electronics, supplements, sunblocks",
    funFact: "Essential nutrient but toxic in large amounts! ☀️"
  },
  {
    name: "Bromine",
    symbol: "Br",
    atomicNumber: 35,
    atomicMass: "79.904",
    category: "halogen",
    period: 4,
    group: 17,
    uses: "Flame retardants, photography, medicines",
    funFact: "Only liquid nonmetal at room temperature! 💧"
  },
  {
    name: "Krypton",
    symbol: "Kr",
    atomicNumber: 36,
    atomicMass: "83.798",
    category: "noble gas",
    period: 4,
    group: 18,
    uses: "Lighting, photography, medical imaging",
    funFact: "Named after Superman's home planet! 🦸‍♂️"
  },

  // Period 5
  {
    name: "Rubidium",
    symbol: "Rb",
    atomicNumber: 37,
    atomicMass: "85.468",
    category: "alkali metal",
    period: 5,
    group: 1,
    uses: "Atomic clocks, research, vacuum tubes",
    funFact: "Explodes in water like potassium! 💥"
  },
  {
    name: "Strontium",
    symbol: "Sr",
    atomicNumber: 38,
    atomicMass: "87.620",
    category: "alkaline earth metal",
    period: 5,
    group: 2,
    uses: "Fireworks (red color), ceramics, medical imaging",
    funFact: "Makes those bright red fireworks! 🎆"
  },
  {
    name: "Yttrium",
    symbol: "Y",
    atomicNumber: 39,
    atomicMass: "88.906",
    category: "transition metal",
    period: 5,
    group: 3,
    uses: "LEDs, superconductors, ceramics, cancer treatment",
    funFact: "Named after a Swedish village! 🇸🇪"
  },
  {
    name: "Zirconium",
    symbol: "Zr",
    atomicNumber: 40,
    atomicMass: "91.224",
    category: "transition metal",
    period: 5,
    group: 4,
    uses: "Nuclear reactors, ceramics, jewelry, catalysts",
    funFact: "Highly resistant to corrosion! 💎"
  },
  {
    name: "Niobium",
    symbol: "Nb",
    atomicNumber: 41,
    atomicMass: "92.906",
    category: "transition metal",
    period: 5,
    group: 5,
    uses: "Superconducting magnets, steel alloys, jewelry",
    funFact: "Makes steel stronger and lighter! ⚡"
  },
  {
    name: "Molybdenum",
    symbol: "Mo",
    atomicNumber: 42,
    atomicMass: "95.950",
    category: "transition metal",
    period: 5,
    group: 6,
    uses: "Steel alloys, lubricants, catalysts, electronics",
    funFact: "Essential for life in tiny amounts! 🔧"
  },
  {
    name: "Technetium",
    symbol: "Tc",
    atomicNumber: 43,
    atomicMass: "98.000",
    category: "transition metal",
    period: 5,
    group: 7,
    uses: "Medical imaging, nuclear medicine, steel analysis",
    funFact: "First artificially created element! ⚛️"
  },
  {
    name: "Ruthenium",
    symbol: "Ru",
    atomicNumber: 44,
    atomicMass: "101.070",
    category: "transition metal",
    period: 5,
    group: 8,
    uses: "Electronics, jewelry, catalysts, hard disks",
    funFact: "One of the rarest stable elements! 💎"
  },
  {
    name: "Rhodium",
    symbol: "Rh",
    atomicNumber: 45,
    atomicMass: "102.905",
    category: "transition metal",
    period: 5,
    group: 9,
    uses: "Car catalytic converters, jewelry, electronics",
    funFact: "Most expensive metal on Earth! 💰"
  },
  {
    name: "Palladium",
    symbol: "Pd",
    atomicNumber: 46,
    atomicMass: "106.420",
    category: "transition metal",
    period: 5,
    group: 10,
    uses: "Car catalytic converters, electronics, dentistry",
    funFact: "Can absorb 900 times its volume in hydrogen! 💨"
  },
  {
    name: "Silver",
    symbol: "Ag",
    atomicNumber: 47,
    atomicMass: "107.868",
    category: "transition metal",
    period: 5,
    group: 11,
    uses: "Jewelry, photography, electronics, medicine",
    funFact: "Best conductor of electricity and heat! ⚡"
  },
  {
    name: "Cadmium",
    symbol: "Cd",
    atomicNumber: 48,
    atomicMass: "112.410",
    category: "transition metal",
    period: 5,
    group: 12,
    uses: "Batteries, pigments, nuclear reactor controls",
    funFact: "Highly toxic heavy metal! ⚠️"
  },
  {
    name: "Indium",
    symbol: "In",
    atomicNumber: 49,
    atomicMass: "114.818",
    category: "post-transition metal",
    period: 5,
    group: 13,
    uses: "LCD displays, solar cells, semiconductors",
    funFact: "Named after the indigo color it produces! 💙"
  },
  {
    name: "Tin",
    symbol: "Sn",
    atomicNumber: 50,
    atomicMass: "118.710",
    category: "post-transition metal",
    period: 5,
    group: 14,
    uses: "Solder, cans, bronze, pewter",
    funFact: "Used to coat iron to prevent rust! 🛡️"
  },
  {
    name: "Antimony",
    symbol: "Sb",
    atomicNumber: 51,
    atomicMass: "121.760",
    category: "metalloid",
    period: 5,
    group: 15,
    uses: "Flame retardants, semiconductors, batteries",
    funFact: "Named after 'anti-monachus' (against solitude)! 🐺"
  },
  {
    name: "Tellurium",
    symbol: "Te",
    atomicNumber: 52,
    atomicMass: "127.600",
    category: "metalloid",
    period: 5,
    group: 16,
    uses: "Solar panels, CDs/DVDs, steel production",
    funFact: "Smells like garlic when heated! 🧄"
  },
  {
    name: "Iodine",
    symbol: "I",
    atomicNumber: 53,
    atomicMass: "126.904",
    category: "halogen",
    period: 5,
    group: 17,
    uses: "Medical imaging, salt iodization, disinfectants",
    funFact: "Essential for thyroid function! 🧬"
  },
  {
    name: "Xenon",
    symbol: "Xe",
    atomicNumber: 54,
    atomicMass: "131.290",
    category: "noble gas",
    period: 5,
    group: 18,
    uses: "Flashlights, anesthesia, car headlights",
    funFact: "Used in luxury car headlights! 🚗"
  },

  // Period 6
  {
    name: "Cesium",
    symbol: "Cs",
    atomicNumber: 55,
    atomicMass: "132.905",
    category: "alkali metal",
    period: 6,
    group: 1,
    uses: "Atomic clocks, oil drilling, vacuum tubes",
    funFact: "Softest metal - cuts with a butter knife! 🧈"
  },
  {
    name: "Barium",
    symbol: "Ba",
    atomicNumber: 56,
    atomicMass: "137.327",
    category: "alkaline earth metal",
    period: 6,
    group: 2,
    uses: "Medical imaging, fireworks, oil drilling",
    funFact: "Used to make your bones show up in X-rays! 🩻"
  },
  {
    name: "Lanthanum",
    symbol: "La",
    atomicNumber: 57,
    atomicMass: "138.905",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Camera lenses, batteries, catalysts",
    funFact: "First element of the rare earth family! 📷"
  },
  {
    name: "Cerium",
    symbol: "Ce",
    atomicNumber: 58,
    atomicMass: "140.116",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Self-cleaning ovens, catalytic converters, glass polishing",
    funFact: "Most abundant rare earth element! 🌍"
  },
  {
    name: "Praseodymium",
    symbol: "Pr",
    atomicNumber: 59,
    atomicMass: "140.908",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Magnets, lasers, ceramic glazes",
    funFact: "Name means 'green twin' in Greek! 🟢"
  },
  {
    name: "Neodymium",
    symbol: "Nd",
    atomicNumber: 60,
    atomicMass: "144.242",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Powerful magnets, lasers, headphones",
    funFact: "Makes the strongest permanent magnets! 🧲"
  },
  {
    name: "Promethium",
    symbol: "Pm",
    atomicNumber: 61,
    atomicMass: "145.000",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Nuclear batteries, luminous paints, research",
    funFact: "Named after Prometheus who stole fire from gods! 🔥"
  },
  {
    name: "Samarium",
    symbol: "Sm",
    atomicNumber: 62,
    atomicMass: "150.360",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Nuclear reactors, magnets, cancer treatment",
    funFact: "Discovered in a mineral from Siberia! ❄️"
  },
  {
    name: "Europium",
    symbol: "Eu",
    atomicNumber: 63,
    atomicMass: "151.964",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "LEDs, banknotes, nuclear control rods",
    funFact: "Used to make money glow under UV light! 💶"
  },
  {
    name: "Gadolinium",
    symbol: "Gd",
    atomicNumber: 64,
    atomicMass: "157.250",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "MRI contrast agents, magnets, nuclear reactors",
    funFact: "Essential for MRI imaging! 🏥"
  },
  {
    name: "Terbium",
    symbol: "Tb",
    atomicNumber: 65,
    atomicMass: "158.925",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Green phosphors, sonar systems, solid-state devices",
    funFact: "Discovered in a Swedish mine! ⛏️"
  },
  {
    name: "Dysprosium",
    symbol: "Dy",
    atomicNumber: 66,
    atomicMass: "162.500",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "High-temperature magnets, nuclear reactors, data storage",
    funFact: "Name means 'difficult to obtain'! 💎"
  },
  {
    name: "Holmium",
    symbol: "Ho",
    atomicNumber: 67,
    atomicMass: "164.930",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Lasers, magnets, nuclear reactors",
    funFact: "Named after Stockholm! 🇸🇪"
  },
  {
    name: "Erbium",
    symbol: "Er",
    atomicNumber: 68,
    atomicMass: "167.259",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Fiber optics, lasers, medical imaging",
    funFact: "Makes fiber optic cables pink! 💗"
  },
  {
    name: "Thulium",
    symbol: "Tm",
    atomicNumber: 69,
    atomicMass: "168.934",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Portable X-rays, lasers, nuclear reactors",
    funFact: "Named after the mythical land of Thule! 🗡️"
  },
  {
    name: "Ytterbium",
    symbol: "Yb",
    atomicNumber: 70,
    atomicMass: "173.045",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "Atomic clocks, lasers, steel strengthening",
    funFact: "Used in the most precise atomic clocks! ⏰"
  },
  {
    name: "Lutetium",
    symbol: "Lu",
    atomicNumber: 71,
    atomicMass: "174.967",
    category: "lanthanide",
    period: 6,
    group: 3,
    uses: "PET scan detectors, catalysts, LED displays",
    funFact: "Last element of the rare earth series! 🏁"
  },
  {
    name: "Hafnium",
    symbol: "Hf",
    atomicNumber: 72,
    atomicMass: "178.490",
    category: "transition metal",
    period: 6,
    group: 4,
    uses: "Nuclear reactors, computer chips, plasma cutting",
    funFact: "Almost identical to zirconium but different properties! ⚛️"
  },
  {
    name: "Tantalum",
    symbol: "Ta",
    atomicNumber: 73,
    atomicMass: "180.948",
    category: "transition metal",
    period: 6,
    group: 5,
    uses: "Capacitors, surgical implants, nuclear reactors",
    funFact: "Highly resistant to corrosion! 💎"
  },
  {
    name: "Tungsten",
    symbol: "W",
    atomicNumber: 74,
    atomicMass: "183.840",
    category: "transition metal",
    period: 6,
    group: 6,
    uses: "Light bulb filaments, cutting tools, armor",
    funFact: "Highest melting point of all metals! 🔥"
  },
  {
    name: "Rhenium",
    symbol: "Re",
    atomicNumber: 75,
    atomicMass: "186.207",
    category: "transition metal",
    period: 6,
    group: 7,
    uses: "Jet engines, catalysts, electrical contacts",
    funFact: "One of the rarest stable elements! 💎"
  },
  {
    name: "Osmium",
    symbol: "Os",
    atomicNumber: 76,
    atomicMass: "190.230",
    category: "transition metal",
    period: 6,
    group: 8,
    uses: "Fountain pen tips, electrical contacts, catalysts",
    funFact: "Densest element found in nature! ⚖️"
  },
  {
    name: "Iridium",
    symbol: "Ir",
    atomicNumber: 77,
    atomicMass: "192.217",
    category: "transition metal",
    period: 6,
    group: 9,
    uses: "Spark plugs, crucibles, electrical contacts",
    funFact: "Most corrosion-resistant metal! 🛡️"
  },
  {
    name: "Platinum",
    symbol: "Pt",
    atomicNumber: 78,
    atomicMass: "195.084",
    category: "transition metal",
    period: 6,
    group: 10,
    uses: "Jewelry, catalytic converters, fuel cells",
    funFact: "More precious than gold in some applications! 💎"
  },
  {
    name: "Gold",
    symbol: "Au",
    atomicNumber: 79,
    atomicMass: "196.967",
    category: "transition metal",
    period: 6,
    group: 11,
    uses: "Jewelry, electronics, dentistry, investment",
    funFact: "Doesn't tarnish or corrode ever! ✨"
  },
  {
    name: "Mercury",
    symbol: "Hg",
    atomicNumber: 80,
    atomicMass: "200.592",
    category: "transition metal",
    period: 6,
    group: 12,
    uses: "Thermometers, barometers, fluorescent lights",
    funFact: "Only liquid metal at room temperature! 🌡️"
  },
  {
    name: "Thallium",
    symbol: "Tl",
    atomicNumber: 81,
    atomicMass: "204.383",
    category: "post-transition metal",
    period: 6,
    group: 13,
    uses: "Semiconductors, medical imaging, glass",
    funFact: "Highly toxic but used in medicine! ⚠️"
  },
  {
    name: "Lead",
    symbol: "Pb",
    atomicNumber: 82,
    atomicMass: "207.200",
    category: "post-transition metal",
    period: 6,
    group: 14,
    uses: "Batteries, radiation shielding, weights",
    funFact: "Ancient Romans used it for water pipes! 🏛️"
  },
  {
    name: "Bismuth",
    symbol: "Bi",
    atomicNumber: 83,
    atomicMass: "208.980",
    category: "post-transition metal",
    period: 6,
    group: 15,
    uses: "Pepto-Bismol, cosmetics, fire sprinklers",
    funFact: "Creates beautiful rainbow colors when burned! 🌈"
  },
  {
    name: "Polonium",
    symbol: "Po",
    atomicNumber: 84,
    atomicMass: "209.000",
    category: "post-transition metal",
    period: 6,
    group: 16,
    uses: "Antistatic devices, neutron sources, space probes",
    funFact: "Discovered by Marie Curie - extremely radioactive! ☢️"
  },
  {
    name: "Astatine",
    symbol: "At",
    atomicNumber: 85,
    atomicMass: "210.000",
    category: "halogen",
    period: 6,
    group: 17,
    uses: "Cancer treatment, research, alpha emitters",
    funFact: "Rarest naturally occurring element! 💎"
  },
  {
    name: "Radon",
    symbol: "Rn",
    atomicNumber: 86,
    atomicMass: "222.000",
    category: "noble gas",
    period: 6,
    group: 18,
    uses: "Radiation therapy, research, seismic探测",
    funFact: "Second leading cause of lung cancer! ⚠️"
  },

  // Period 7
  {
    name: "Francium",
    symbol: "Fr",
    atomicNumber: 87,
    atomicMass: "223.000",
    category: "alkali metal",
    period: 7,
    group: 1,
    uses: "Research, theoretical studies, cancer research",
    funFact: "Rarest naturally occurring element on Earth! 💎"
  },
  {
    name: "Radium",
    symbol: "Ra",
    atomicNumber: 88,
    atomicMass: "226.000",
    category: "alkaline earth metal",
    period: 7,
    group: 2,
    uses: "Cancer treatment, luminous paints, nuclear reactors",
    funFact: "Discovered by Marie Curie - glows in the dark! ✨"
  },
  {
    name: "Actinium",
    symbol: "Ac",
    atomicNumber: 89,
    atomicMass: "227.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Medical research, neutron source, cancer treatment",
    funFact: "Named after 'actinium' meaning ray! ☢️"
  },
  {
    name: "Thorium",
    symbol: "Th",
    atomicNumber: 90,
    atomicMass: "232.038",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Nuclear fuel, camera lenses, mantles",
    funFact: "More abundant than uranium in Earth's crust! 🌍"
  },
  {
    name: "Protactinium",
    symbol: "Pa",
    atomicNumber: 91,
    atomicMass: "231.036",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Nuclear reactors, research, medical isotopes",
    funFact: "Intermediate in uranium decay chain! ⚛️"
  },
  {
    name: "Uranium",
    symbol: "U",
    atomicNumber: 92,
    atomicMass: "238.029",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Nuclear fuel, nuclear weapons, research",
    funFact: "Discovered in 1789, named after Uranus planet! 🪐"
  },
  {
    name: "Neptunium",
    symbol: "Np",
    atomicNumber: 93,
    atomicMass: "237.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Neutron detection, research, space probes",
    funFact: "First transuranic element discovered! ⚛️"
  },
  {
    name: "Plutonium",
    symbol: "Pu",
    atomicNumber: 94,
    atomicMass: "244.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Nuclear weapons, nuclear fuel, space probes",
    funFact: "Named after Pluto planet! 🪐"
  },
  {
    name: "Americium",
    symbol: "Am",
    atomicNumber: 95,
    atomicMass: "243.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Smoke detectors, industrial gauges, research",
    funFact: "Found in smoke detectors in your home! 🏠"
  },
  {
    name: "Curium",
    symbol: "Cm",
    atomicNumber: 96,
    atomicMass: "247.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Space probes, medical research, neutron source",
    funFact: "Named after Marie and Pierre Curie! 👨‍👩‍👧"
  },
  {
    name: "Berkelium",
    symbol: "Bk",
    atomicNumber: 97,
    atomicMass: "247.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Berkeley, California! 🏫"
  },
  {
    name: "Californium",
    symbol: "Cf",
    atomicNumber: 98,
    atomicMass: "251.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Neutron source, cancer treatment, oil exploration",
    funFact: "Created in a nuclear reactor! ⚛️"
  },
  {
    name: "Einsteinium",
    symbol: "Es",
    atomicNumber: 99,
    atomicMass: "252.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Albert Einstein! 🧠"
  },
  {
    name: "Fermium",
    symbol: "Fm",
    atomicNumber: 100,
    atomicMass: "257.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Enrico Fermi! ⚛️"
  },
  {
    name: "Mendelevium",
    symbol: "Md",
    atomicNumber: 101,
    atomicMass: "258.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Dmitri Mendeleev! 📚"
  },
  {
    name: "Nobelium",
    symbol: "No",
    atomicNumber: 102,
    atomicMass: "259.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Alfred Nobel! 🏆"
  },
  {
    name: "Lawrencium",
    symbol: "Lr",
    atomicNumber: 103,
    atomicMass: "262.000",
    category: "actinide",
    period: 7,
    group: 3,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Ernest Lawrence! ⚡"
  },
  {
    name: "Rutherfordium",
    symbol: "Rf",
    atomicNumber: 104,
    atomicMass: "267.000",
    category: "transition metal",
    period: 7,
    group: 4,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Ernest Rutherford! 🔬"
  },
  {
    name: "Dubnium",
    symbol: "Db",
    atomicNumber: 105,
    atomicMass: "268.000",
    category: "transition metal",
    period: 7,
    group: 5,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Dubna, Russia! 🇷🇺"
  },
  {
    name: "Seaborgium",
    symbol: "Sg",
    atomicNumber: 106,
    atomicMass: "269.000",
    category: "transition metal",
    period: 7,
    group: 6,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Glenn Seaborg! 🧪"
  },
  {
    name: "Bohrium",
    symbol: "Bh",
    atomicNumber: 107,
    atomicMass: "270.000",
    category: "transition metal",
    period: 7,
    group: 7,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Niels Bohr! ⚛️"
  },
  {
    name: "Hassium",
    symbol: "Hs",
    atomicNumber: 108,
    atomicMass: "269.000",
    category: "transition metal",
    period: 7,
    group: 8,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after the German state of Hesse! 🇩🇪"
  },
  {
    name: "Meitnerium",
    symbol: "Mt",
    atomicNumber: 109,
    atomicMass: "278.000",
    category: "transition metal",
    period: 7,
    group: 9,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Lise Meitner! 👩‍🔬"
  },
  {
    name: "Darmstadtium",
    symbol: "Ds",
    atomicNumber: 110,
    atomicMass: "281.000",
    category: "transition metal",
    period: 7,
    group: 10,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Darmstadt, Germany! 🏛️"
  },
  {
    name: "Roentgenium",
    symbol: "Rg",
    atomicNumber: 111,
    atomicMass: "280.000",
    category: "transition metal",
    period: 7,
    group: 11,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Wilhelm Roentgen! 📡"
  },
  {
    name: "Copernicium",
    symbol: "Cn",
    atomicNumber: 112,
    atomicMass: "285.000",
    category: "transition metal",
    period: 7,
    group: 12,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Nicolaus Copernicus! 🌌"
  },
  {
    name: "Nihonium",
    symbol: "Nh",
    atomicNumber: 113,
    atomicMass: "286.000",
    category: "post-transition metal",
    period: 7,
    group: 13,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Japan (Nihon)! 🇯🇵"
  },
  {
    name: "Flerovium",
    symbol: "Fl",
    atomicNumber: 114,
    atomicMass: "289.000",
    category: "post-transition metal",
    period: 7,
    group: 14,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Georgy Flerov! ⚛️"
  },
  {
    name: "Moscovium",
    symbol: "Mc",
    atomicNumber: 115,
    atomicMass: "290.000",
    category: "post-transition metal",
    period: 7,
    group: 15,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Moscow, Russia! 🇷🇺"
  },
  {
    name: "Livermorium",
    symbol: "Lv",
    atomicNumber: 116,
    atomicMass: "293.000",
    category: "post-transition metal",
    period: 7,
    group: 16,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Lawrence Livermore National Lab! 🏭"
  },
  {
    name: "Tennessine",
    symbol: "Ts",
    atomicNumber: 117,
    atomicMass: "294.000",
    category: "halogen",
    period: 7,
    group: 17,
    uses: "Research, synthesis of heavier elements",
    funFact: "Named after Tennessee, USA! 🇺🇸"
  },
  {
    name: "Oganesson",
    symbol: "Og",
    atomicNumber: 118,
    atomicMass: "294.000",
    category: "noble gas",
    period: 7,
    group: 18,
    uses: "Research, theoretical studies",
    funFact: "Named after Yuri Oganessian! 👨‍🔬"
  }
];

// Category emojis for visual appeal
const categoryEmojis = {
  'alkali metal': '⚡',
  'alkaline earth metal': '🌟',
  'transition metal': '🔧',
  'post-transition metal': '🔩',
  'metalloid': '💎',
  'nonmetal': '🌿',
  'halogen': '🔥',
  'noble gas': '✨',
  'lanthanide': '⭐',
  'actinide': '⚛️'
};

// Function to get element emoji
function getElementEmoji(category) {
  return categoryEmojis[category] || '🧪';
}

// Function to get grid position for element
function getElementPosition(atomicNumber) {
  const positions = {
    1: { row: 1, col: 1 },
    2: { row: 1, col: 18 },
    3: { row: 2, col: 1 }, 4: { row: 2, col: 13 },
    5: { row: 2, col: 14 }, 6: { row: 2, col: 15 }, 7: { row: 2, col: 16 }, 8: { row: 2, col: 17 }, 9: { row: 2, col: 18 },
    10: { row: 2, col: 18 }, 11: { row: 3, col: 1 }, 12: { row: 3, col: 2 }, 13: { row: 3, col: 13 }, 14: { row: 3, col: 14 }, 15: { row: 3, col: 15 }, 16: { row: 3, col: 16 }, 17: { row: 3, col: 17 }, 18: { row: 3, col: 18 },
    19: { row: 4, col: 1 }, 20: { row: 4, col: 2 }, 21: { row: 4, col: 3 }, 22: { row: 4, col: 4 }, 23: { row: 4, col: 5 }, 24: { row: 4, col: 6 }, 25: { row: 4, col: 7 }, 26: { row: 4, col: 8 }, 27: { row: 4, col: 9 }, 28: { row: 4, col: 10 }, 29: { row: 4, col: 11 }, 30: { row: 4, col: 12 }, 31: { row: 4, col: 13 }, 32: { row: 4, col: 14 }, 33: { row: 4, col: 15 }, 34: { row: 4, col: 16 }, 35: { row: 4, col: 17 }, 36: { row: 4, col: 18 },
    37: { row: 5, col: 1 }, 38: { row: 5, col: 2 }, 39: { row: 5, col: 3 }, 40: { row: 5, col: 4 }, 41: { row: 5, col: 5 }, 42: { row: 5, col: 6 }, 43: { row: 5, col: 7 }, 44: { row: 5, col: 8 }, 45: { row: 5, col: 9 }, 46: { row: 5, col: 10 }, 47: { row: 5, col: 11 }, 48: { row: 5, col: 12 }, 49: { row: 5, col: 13 }, 50: { row: 5, col: 14 }, 51: { row: 5, col: 15 }, 52: { row: 5, col: 16 }, 53: { row: 5, col: 17 }, 54: { row: 5, col: 18 },
    55: { row: 6, col: 1 }, 56: { row: 6, col: 2 }, 57: { row: 6, col: 3 }, 58: { row: 6, col: 3 }, 59: { row: 6, col: 3 }, 60: { row: 6, col: 3 }, 61: { row: 6, col: 3 }, 62: { row: 6, col: 3 }, 63: { row: 6, col: 3 }, 64: { row: 6, col: 3 }, 65: { row: 6, col: 3 }, 66: { row: 6, col: 3 }, 67: { row: 6, col: 3 }, 68: { row: 6, col: 3 }, 69: { row: 6, col: 3 }, 70: { row: 6, col: 3 }, 71: { row: 6, col: 3 }, 72: { row: 6, col: 4 }, 73: { row: 6, col: 5 }, 74: { row: 6, col: 6 }, 75: { row: 6, col: 7 }, 76: { row: 6, col: 8 }, 77: { row: 6, col: 9 }, 78: { row: 6, col: 10 }, 79: { row: 6, col: 11 }, 80: { row: 6, col: 12 }, 81: { row: 6, col: 13 }, 82: { row: 6, col: 14 }, 83: { row: 6, col: 15 }, 84: { row: 6, col: 16 }, 85: { row: 6, col: 17 }, 86: { row: 6, col: 18 },
    87: { row: 7, col: 1 }, 88: { row: 7, col: 2 }, 89: { row: 7, col: 3 }, 90: { row: 7, col: 3 }, 91: { row: 7, col: 3 }, 92: { row: 7, col: 3 }, 93: { row: 7, col: 3 }, 94: { row: 7, col: 3 }, 95: { row: 7, col: 3 }, 96: { row: 7, col: 3 }, 97: { row: 7, col: 3 }, 98: { row: 7, col: 3 }, 99: { row: 7, col: 3 }, 100: { row: 7, col: 3 }, 101: { row: 7, col: 3 }, 102: { row: 7, col: 3 }, 103: { row: 7, col: 3 }, 104: { row: 7, col: 4 }, 105: { row: 7, col: 5 }, 106: { row: 7, col: 6 }, 107: { row: 7, col: 7 }, 108: { row: 7, col: 8 }, 109: { row: 7, col: 9 }, 110: { row: 7, col: 10 }, 111: { row: 7, col: 11 }, 112: { row: 7, col: 12 }, 113: { row: 7, col: 13 }, 114: { row: 7, col: 14 }, 115: { row: 7, col: 15 }, 116: { row: 7, col: 16 }, 117: { row: 7, col: 17 }, 118: { row: 7, col: 18 }
  };
  return positions[atomicNumber] || { row: 1, col: 1 };
}