/* Matter Lab: Coastal McIntosh. Grade 8 Physical Science, S8P1.
   All lab content lives here. Each scored task carries the Unit 5 test item it prepares for (test) and its DOK.
   Edit text here; the engine (lab.js) and teacher page (teacher.html) read from this file. */

window.LAB = {
  title: "Matter Lab: Coastal McIntosh",
  weeks: [

  /* ======================= WEEK 1: S8P1.a ======================= */
  {
    id: "w1", num: 1, title: "Classifying Matter", std: "S8P1.a",
    scene: "Sapelo Sound Water Check",
    stations: [
      {
        id: "w1v", part: "Word Lab", color: "coral", title: "Words for Classifying Matter",
        std: "S8P1.a", test: "Q1, Q3", dok: "1-2",
        blocks: [
          { type: "directions", text: "Read each word card. Tap the speaker to hear it. Then do the three tasks." },
          { type: "vocab", words: [
            { w: "element", parts: "", def: "A pure substance made of only one kind of atom.", ex: "The oxygen in a dive tank is an element. Every atom is oxygen (O)." },
            { w: "compound", parts: "com- = together", def: "A pure substance made of two or more kinds of atoms joined together the same way every time.", ex: "Water (H₂O) is a compound. Every particle is 2 hydrogen atoms joined to 1 oxygen atom." },
            { w: "pure substance", parts: "", def: "Matter that has the same particles all the way through. Its makeup never changes.", ex: "Distilled water is a pure substance. Every particle is H₂O." },
            { w: "mixture", parts: "mix = put together", def: "Two or more substances mixed but NOT joined. Each one keeps its own properties.", ex: "Marsh water is a mixture of water, salt, and bits of mud." },
            { w: "homogeneous", parts: "homo- = same, gene = kind", def: "A mixture that looks the same all the way through.", ex: "Sweet tea is homogeneous. Every sip looks the same." },
            { w: "heterogeneous", parts: "hetero- = different, gene = kind", def: "A mixture where you can see the different parts.", ex: "Pluff mud with shell pieces is heterogeneous." },
            { w: "composition", parts: "compose = put together", def: "What something is made of, and how much of each part.", ex: "Creek water near the ocean has a different composition than creek water upriver. It has more salt." }
          ]},
          { type: "mc", id: "w1v1", test: "Q3", dok: 1, label: "Pick the word: sweet tea",
            prompt: "Sweet tea at the Blessing of the Fleet looks the same in every sip. Sweet tea is a ______ mixture.",
            options: ["homogeneous", "heterogeneous", "element", "compound"], answer: 0,
            why: "Homo- means same. Sweet tea looks the same all the way through, so it is a homogeneous mixture." },
          { type: "sort", id: "w1v2", test: "Q3", dok: 1, label: "Sort: pure substance or mixture",
            prompt: "Sort each item. Tap a card, then tap the box it belongs in.",
            bins: ["Pure substance", "Mixture"],
            cards: [
              { t: "Oxygen gas", bin: 0 }, { t: "Granite (a rock with specks of different minerals)", bin: 1 },
              { t: "Aluminum", bin: 0 }, { t: "Vinegar (acetic acid dissolved in water)", bin: 1 },
              { t: "Carbon dioxide", bin: 0 }, { t: "Marsh water", bin: 1 },
              { t: "Distilled water", bin: 0 }, { t: "Sweet tea", bin: 1 }
            ],
            why: "Elements (oxygen, aluminum) and compounds (carbon dioxide, distilled water) are pure substances. Granite, vinegar, marsh water, and sweet tea have two or more substances that are mixed, not joined." },
          { type: "write", id: "w1vw", minWords: 8, label: "Use the word: composition",
            prompt: "Write one sentence about marsh water OR pluff mud that uses the word composition.",
            frames: ["The composition of ______ is ______.", "______ and ______ have different compositions because ______."],
            mustUse: ["composition"],
            model: "The composition of marsh water is mostly water with some salt and mud mixed in." }
        ]
      },
      {
        id: "w1a", part: "Station A", color: "sky", title: "Read the Model",
        std: "S8P1.a", test: "Q1, Q3", dok: "2-3",
        blocks: [
          { type: "text", title: "The water crew's samples", body: "A science crew from McIntosh County Middle took four samples around Sapelo Sound. Each box shows the particles in one sample. Each ball is an atom. Balls that touch are joined." },
          { type: "key", els: ["C", "O", "H", "N"] },
          { type: "sort", id: "w1a1", test: "Q1", dok: 2, label: "Classify four particle models",
            prompt: "Classify each sample. Tap a model, then tap the box it belongs in.",
            bins: ["Element", "Compound", "Mixture of elements", "Mixture of compounds"],
            cards: [
              { t: "Sample 1", model: { kind: "mix", counts: { O2: 7 }, seed: 11 }, bin: 0 },
              { t: "Sample 2", model: { kind: "mix", counts: { H2O: 7 }, seed: 12 }, bin: 1 },
              { t: "Sample 3", model: { kind: "mix", counts: { H2O: 4, CO2: 3 }, seed: 13 }, bin: 3 },
              { t: "Sample 4", model: { kind: "mix", counts: { N2: 4, O2: 3 }, seed: 14 }, bin: 2 }
            ],
            why: "Sample 1 has one kind of atom (O): element. Sample 2 has one kind of particle made of two kinds of atoms (H₂O): compound. Sample 3 has two kinds of particles, H₂O and CO₂, that are not joined to each other: mixture of compounds. Sample 4 has N₂ and O₂, each made of one kind of atom: mixture of elements." },
          { type: "mc", id: "w1a2", test: "Q1", dok: 3, label: "Evaluate a claim about Sample 3",
            prompt: "Jaylen says, \"Sample 3 is a compound because it has carbon, hydrogen, and oxygen atoms joined together.\" Is Jaylen right?",
            options: [
              "Yes. Any sample with three kinds of atoms is a compound.",
              "No. Sample 3 has two different kinds of particles (H₂O and CO₂) that are not joined to each other, so it is a mixture.",
              "No. Sample 3 is an element because each particle is small.",
              "Yes. All the atoms in the box are joined into one big particle."
            ], answer: 1,
            why: "Look at the particles, not just the atoms. A compound has only ONE kind of particle. Sample 3 has two kinds, H₂O and CO₂, and they are separate. That makes it a mixture of compounds. This is the same trap as test-style questions about carbonated water." },
          { type: "mc", id: "w1a3", test: "Q1", dok: 2, label: "Transfer: bronze model",
            prompt: "This model shows the atoms in a bronze statue. Bronze is made by melting copper (Cu) and tin (Sn) together. The tin atoms are spread evenly but are not joined to copper in a set pattern. How should bronze be classified?",
            model: { kind: "lattice", atoms: [["Cu", 20], ["Sn", 5]], seed: 7 },
            options: [
              "A compound, because two kinds of atoms are touching",
              "An element, because it is a metal",
              "A homogeneous mixture of two elements",
              "A heterogeneous mixture of two compounds"
            ], answer: 2,
            why: "Copper and tin are both elements. They are mixed evenly, not joined in a fixed pattern, so bronze is a homogeneous mixture of two elements." },
          { type: "write", id: "w1aw", minWords: 20, label: "CER: Is Sample 4 pure?",
            prompt: "Is Sample 4 a pure substance or a mixture? Write a claim, give evidence from the model, and explain your reasoning.",
            frames: ["Claim: Sample 4 is a ______.", "Evidence: In the model, I see ______.", "Reasoning: A ______ has ______, so ______."],
            mustUse: ["mixture", "element"],
            model: "Claim: Sample 4 is a mixture. Evidence: The model has two kinds of particles, N₂ and O₂, and they are not joined to each other. Reasoning: A pure substance has only one kind of particle. Because Sample 4 has two kinds of particles that are each an element, it is a mixture of elements." }
        ]
      },
      {
        id: "w1b", part: "Station B", color: "grass", title: "Build the Model",
        std: "S8P1.a", test: "Q1", dok: "2",
        blocks: [
          { type: "directions", text: "Tap a particle to add it to your box. Tap a particle in the box to take it out. When all three models are built, lock in the station at the bottom." },
          { type: "key", els: ["C", "O", "H", "N", "Na", "Cl", "He"] },
          { type: "build", id: "w1b1", test: "Q1", dok: 2, label: "Build a compound",
            prompt: "Build a model of a COMPOUND. Use at least 4 particles.",
            palette: ["O2", "H2O", "CO2", "N2", "He", "NaCl"],
            check: "compound",
            why: "A compound model has only one kind of particle, and that particle has two or more kinds of atoms joined together (like H₂O, CO₂, or NaCl)." },
          { type: "build", id: "w1b2", test: "Q1", dok: 2, label: "Build element + compound mixture",
            prompt: "Build a MIXTURE of one element and one compound. Use at least 2 of each particle.",
            palette: ["O2", "H2O", "CO2", "N2", "He", "NaCl"],
            check: "mixElemComp",
            why: "This mixture needs two kinds of particles: one made of a single kind of atom (O₂, N₂, or He) and one made of two or more kinds of atoms (H₂O, CO₂, or NaCl)." },
          { type: "build", id: "w1b3", test: "Q1", dok: 2, label: "Build marsh water",
            prompt: "Marsh water is mostly water with some salt (NaCl) mixed in. Build a model of marsh water.",
            palette: ["O2", "H2O", "CO2", "N2", "He", "NaCl"],
            check: "marshWater",
            why: "Marsh water should have only H₂O and NaCl particles, with MORE water particles than salt particles, because it is mostly water." },
          { type: "mc", id: "w1b4", test: "Q1, Q3", dok: 2, label: "Transfer: air in a party balloon",
            prompt: "The air in a party balloon has nitrogen (N₂), oxygen (O₂), and a little carbon dioxide (CO₂). What should a correct particle model of it show?",
            options: [
              "Three kinds of particles mixed together but not joined to each other",
              "One kind of particle made of N, O, and C atoms joined together",
              "Only one kind of atom",
              "All the atoms joined into one giant particle"
            ], answer: 0,
            why: "Air is a mixture. Its model shows separate N₂, O₂, and CO₂ particles mixed together, the same way your marsh water model shows separate H₂O and NaCl particles." },
          { type: "write", id: "w1bw", minWords: 20, label: "Explain: marsh water vs. compound",
            prompt: "How is your marsh water model different from your compound model? Use what you see in the two boxes.",
            frames: ["My compound model has ______.", "My marsh water model has ______.", "This means marsh water is a ______ because ______."],
            mustUse: ["mixture", "compound"],
            model: "My compound model has only one kind of particle, like H₂O. My marsh water model has two kinds of particles, H₂O and NaCl, that are not joined. This means marsh water is a mixture because the water and salt keep their own properties." }
        ]
      },
      {
        id: "w1c", part: "Station C", color: "sun", title: "Boiling Point Data",
        std: "S8P1.a", test: "Q2", dok: "3",
        blocks: [
          { type: "text", title: "Is creek water pure?", body: "Shrimpers say creek water near the ocean is saltier than water upriver. The crew boiled three samples of distilled water. Then they boiled three samples of creek water from three different spots and recorded the boiling points." },
          { type: "table", caption: "Boiling points of six samples", head: ["Liquid", "Sample 1 (°C)", "Sample 2 (°C)", "Sample 3 (°C)"],
            rows: [["Distilled water", "100.0", "100.0", "100.0"], ["Creek water", "100.1 (upriver)", "100.3 (middle)", "100.6 (near ocean)"]] },
          { type: "bars", id: "w1c1", test: "Q2", dok: 2, label: "Build the bar graph",
            prompt: "Build a bar graph of the data. Tap inside each column to set the bar height.",
            yLabel: "Boiling point (°C)", min: 99.5, max: 101.0, step: 0.1,
            cats: ["Distilled 1", "Distilled 2", "Distilled 3", "Creek 1", "Creek 2", "Creek 3"],
            answer: [100.0, 100.0, 100.0, 100.1, 100.3, 100.6], tol: 0.06,
            why: "The distilled bars are all the same height. The creek bars change from sample to sample." },
          { type: "write", id: "w1cw", minWords: 30, label: "CER: pure or mixture from data (no choices)", dok: 3,
            prompt: "Which liquid is a pure substance, and which is a mixture? Use numbers from the data. Then explain WHY a pure substance always boils at the same temperature but a mixture does not.",
            frames: ["Claim: ______ is a pure substance and ______ is a mixture.", "Evidence: The distilled water boiled at ______. The creek water boiled at ______.", "Reasoning: A pure substance has the same composition every time, so ______. A mixture's composition can change, so ______."],
            mustUse: ["pure substance", "mixture", "composition"],
            model: "Claim: Distilled water is a pure substance and creek water is a mixture. Evidence: The distilled water boiled at 100.0 °C every time. The creek water boiled at 100.1, 100.3, and 100.6 °C. Reasoning: A pure substance has the same composition every time, so its boiling point does not change. A mixture's composition can change (more salt near the ocean), so its boiling point changes from sample to sample." },
          { type: "mc", id: "w1c2", test: "Q2", dok: 3, label: "Transfer: melting point data",
            prompt: "A student melted three samples each of two silver-colored metals. Which conclusion is best supported by the data?",
            table: { head: ["Metal", "Sample 1 (°C)", "Sample 2 (°C)", "Sample 3 (°C)"], rows: [["J", "231.9", "231.9", "231.9"], ["K", "183", "190", "205"]] },
            options: [
              "Metal J is likely a pure substance because it melts at the same temperature every time, and metal K is likely a mixture because its melting point changes.",
              "Metal K is a pure substance because it has the higher number in sample 3.",
              "Both metals are pure substances because both of them melt.",
              "Both metals are mixtures because all metals are mixtures."
            ], answer: 0,
            why: "Same pattern as the boiling data: a fixed melting point points to a pure substance; a melting point that changes from sample to sample points to a mixture." }
        ]
      }
    ]
  },

  /* ======================= WEEK 2: S8P1.b ======================= */
  {
    id: "w2", num: 2, title: "States of Matter", std: "S8P1.b",
    scene: "A Hot Day at the Darien Landing",
    stations: [
      {
        id: "w2v", part: "Word Lab", color: "coral", title: "Words for Particle Motion",
        std: "S8P1.b", test: "Q4, Q5, Q6", dok: "1-2",
        blocks: [
          { type: "directions", text: "Read each word card. Tap the speaker to hear it. Then do the three tasks." },
          { type: "vocab", words: [
            { w: "thermal energy", parts: "therm = heat", def: "The energy of moving particles. More thermal energy means faster particles.", ex: "Ice in a shrimp cooler melts as it takes in thermal energy from the warm air." },
            { w: "particle", parts: "part = a small piece", def: "A tiny piece of matter, like an atom or a molecule.", ex: "The air in a boat tire is made of gas particles." },
            { w: "solid", parts: "", def: "Particles are packed tight and only vibrate in place. A solid keeps its own shape.", ex: "Ice in the cooler is a solid." },
            { w: "liquid", parts: "", def: "Particles are close together but slide past each other. A liquid takes the shape of its container.", ex: "Melted ice water in the bottom of the cooler is a liquid." },
            { w: "gas", parts: "", def: "Particles are far apart and move fast in all directions. A gas fills its container.", ex: "Steam rising from a crab boil pot is a gas." },
            { w: "plasma", parts: "", def: "Particles have so much thermal energy that they break into charged pieces. Plasma glows.", ex: "Lightning over Sapelo Sound is plasma." },
            { w: "pressure", parts: "press = push", def: "How hard and how often particles push on the walls of their container.", ex: "Fast gas particles hit the inside of a tire harder and more often, so the pressure goes up." }
          ]},
          { type: "mc", id: "w2v1", test: "Q6", dok: 1, label: "Pick the word: lightning",
            prompt: "Lightning heats air so much that the air particles break apart into charged pieces and glow. This state of matter is ______.",
            options: ["solid", "liquid", "gas", "plasma"], answer: 3,
            why: "When particles have so much thermal energy that they break into charged pieces, the matter is plasma." },
          { type: "sort", id: "w2v2", test: "Q4, Q6", dok: 1, label: "Match particle descriptions to states",
            prompt: "Match each description to its state. Tap a card, then tap the box.",
            bins: ["Solid", "Liquid", "Gas", "Plasma"],
            cards: [
              { t: "Packed tight in rows, vibrate in place", bin: 0 },
              { t: "Close together, slide past each other", bin: 1 },
              { t: "Far apart, move fast in all directions", bin: 2 },
              { t: "Break apart into charged pieces and glow", bin: 3 }
            ],
            why: "From solid to liquid to gas to plasma, particles get farther apart and move faster as thermal energy is added." },
          { type: "write", id: "w2vw", minWords: 8, label: "Use the words: thermal energy",
            prompt: "Write one sentence about the ice in a shrimp cooler that uses the words thermal energy.",
            frames: ["When the ice takes in thermal energy, ______.", "The ice melts because ______ thermal energy."],
            mustUse: ["thermal energy"],
            model: "When the ice takes in thermal energy from the warm air, its particles move faster and it melts into water." }
        ]
      },
      {
        id: "w2a", part: "Station A", color: "sky", title: "Watch, Then Read the Model",
        std: "S8P1.b", test: "Q4, Q5", dok: "2-3",
        blocks: [
          { type: "text", title: "The scuba tank", body: "A sealed scuba tank full of air sits on the dock in the sun. Use the slider to add or remove thermal energy. Watch three things: how fast the particles move, how big they are, and how many there are." },
          { type: "sim" },
          { type: "mc", id: "w2a1", test: "Q4", dok: 2, label: "Pick the heated gas model",
            prompt: "This model shows the gas at 25 °C. The arrows show how fast the particles move. The tank warms up to 90 °C in the sun. Which model best shows the gas after it warms up?",
            model: { kind: "gas", n: 7, size: 1, arrow: 14, seed: 21 },
            optionModels: [
              { kind: "gas", n: 7, size: 1.7, arrow: 14, seed: 22 },
              { kind: "gas", n: 7, size: 1, arrow: 4, seed: 23 },
              { kind: "gas", n: 7, size: 1, arrow: 30, seed: 24 },
              { kind: "gas", n: 14, size: 1, arrow: 14, seed: 25 }
            ],
            options: ["Model A", "Model B", "Model C", "Model D"], answer: 2,
            why: "Adding thermal energy makes particles move faster, so the arrows get longer. The particles do not get bigger (Model A), and no new particles are made in a sealed tank (Model D). Model B shows the gas cooling down." },
          { type: "mc", id: "w2a2", test: "Q4", dok: 2, label: "Part B: why",
            prompt: "Part B: Which statement best explains your answer?",
            options: [
              "Added thermal energy makes the same particles move faster. Their size and number stay the same.",
              "Heat makes particles grow, so they take up more space.",
              "Heat makes new particles, so there are more in the tank.",
              "Heat makes particles slow down and spread out."
            ], answer: 0,
            why: "Thermal energy changes how fast particles move. It does not change the size of the particles or how many there are." },
          { type: "mc", id: "w2a3", test: "Q4", dok: 2, label: "Remove thermal energy",
            prompt: "Transfer: A sealed balloon is carried from a warm kitchen out into a cold night. It shrinks a little. No air leaks out. What happens to the gas particles inside?",
            options: ["They move slower.", "They get smaller.", "They disappear.", "They move faster."], answer: 0,
            why: "Removing thermal energy makes particles slow down, so they push on the balloon less. They stay the same size, and none disappear." },
          { type: "write", id: "w2aw", minWords: 20, label: "Explain: why Models A and D are wrong", dok: 3,
            prompt: "Look back at Model A and Model D. Explain why EACH one is wrong for the heated tank.",
            frames: ["Model A is wrong because ______.", "Model D is wrong because ______.", "Adding thermal energy only changes ______."],
            mustUse: ["particles", "thermal energy"],
            model: "Model A is wrong because the particles got bigger, and heating does not change the size of particles. Model D is wrong because it has more particles, and no particles can be added to a sealed tank. Adding thermal energy only changes how fast the particles move." }
        ]
      },
      {
        id: "w2b", part: "Station B", color: "grass", title: "Build the States",
        std: "S8P1.b", test: "Q4, Q6", dok: "2",
        blocks: [
          { type: "text", title: "From the cooler to the sky", body: "Ice sits in a shrimp cooler. Some melts into water. Water in a crab boil pot turns to steam. Lightning over the sound turns air into plasma. Build a particle model for each one." },
          { type: "matrix", id: "w2b1", test: "Q4, Q6", dok: 2, label: "Build four state models",
            prompt: "For each one, choose how the particles are arranged and how fast they move. Your model draws itself as you choose.",
            rows: ["Ice in the cooler", "Melted ice water", "Steam from the pot", "Lightning"],
            cols: [
              { name: "Arrangement", opts: ["packed in rows", "close but jumbled", "far apart", "broken into charged pieces"], answer: [0, 1, 2, 3] },
              { name: "Motion", opts: ["vibrate in place", "slow, sliding", "fast", "fastest"], answer: [0, 1, 2, 3] }
            ],
            why: "Ice: packed in rows, vibrating. Water: close but jumbled, sliding. Steam: far apart, fast. Lightning (plasma): broken into charged pieces, fastest." },
          { type: "order", id: "w2b2", test: "Q6", dok: 2, label: "Order by thermal energy",
            prompt: "Put the states in order from LEAST thermal energy (top) to MOST thermal energy (bottom). Use the arrows.",
            items: ["gas", "solid", "plasma", "liquid"], answer: ["solid", "liquid", "gas", "plasma"],
            why: "Solid has the least thermal energy, then liquid, then gas, then plasma." },
          { type: "mc", id: "w2b3", test: "Q6", dok: 2, label: "Transfer: candle wax",
            prompt: "A candle burns. Which list shows the wax from LEAST to MOST thermal energy?",
            options: [
              "solid wax stick → melted wax pool → wax vapor near the flame",
              "wax vapor near the flame → melted wax pool → solid wax stick",
              "melted wax pool → solid wax stick → wax vapor near the flame",
              "solid wax stick → wax vapor near the flame → melted wax pool"
            ], answer: 0,
            why: "Same order as water: solid has the least thermal energy, then liquid, then gas." },
          { type: "write", id: "w2bw", minWords: 20, label: "Explain: ice melting",
            prompt: "Explain what happens to the particles when ice in the cooler melts. Say whether thermal energy is added or removed.",
            frames: ["When ice melts, thermal energy is ______.", "The particles ______.", "They change from ______ to ______."],
            mustUse: ["thermal energy", "particles"],
            model: "When ice melts, thermal energy is added. The particles move faster and break out of their rows. They change from vibrating in place to sliding past each other, so the solid ice becomes liquid water." }
        ]
      },
      {
        id: "w2c", part: "Station C", color: "sun", title: "Explain the Tire Pressure",
        std: "S8P1.b", test: "Q5", dok: "3",
        blocks: [
          { type: "text", title: "Mr. Jackson's boat trailer", body: "Mr. Jackson filled his boat trailer tires at 7:00 in the morning. The trailer sat on hot pavement at the landing all day. No air was added or let out. He checked the tire pressure three times." },
          { type: "table", caption: "Trailer tire data", head: ["Time", "Air temperature (°F)", "Tire pressure (psi)"],
            rows: [["7:00 a.m.", "75", "35"], ["12:00 p.m.", "92", "37"], ["3:00 p.m.", "104", "38"]] },
          { type: "mc", id: "w2c1", test: "Q5", dok: 2, label: "Read the pattern",
            prompt: "Which pattern does the data show?",
            options: ["As temperature went up, pressure went up.", "As temperature went up, pressure went down.", "Pressure stayed the same all day.", "Temperature went down all day."], answer: 0,
            why: "Temperature rose from 75 to 104 °F, and pressure rose from 35 to 38 psi." },
          { type: "write", id: "w2cw", minWords: 30, label: "Explain with particle motion (no choices)", dok: 3,
            prompt: "Explain WHY the tire pressure went up even though no air was added. Your answer must describe what the gas particles did.",
            frames: ["As the tire heated up, thermal energy was ______.", "This made the air particles ______.", "So the particles hit the inside of the tire ______, which ______ the pressure."],
            mustUse: ["thermal energy", "particles", "pressure"],
            model: "As the tire heated up, thermal energy was added to the air inside. This made the air particles move faster. So the particles hit the inside of the tire harder and more often, which raised the pressure. The number of particles stayed the same." },
          { type: "mc", id: "w2c2", test: "Q5", dok: 3, label: "Transfer: basketball on a cold night",
            prompt: "A basketball left outside on a cold night feels softer in the morning. No air leaked out. Which explanation uses the motion of particles?",
            options: [
              "Thermal energy was removed, so the air particles moved slower and hit the inside of the ball less hard and less often. The pressure dropped.",
              "The cold made the air particles shrink.",
              "The air particles froze into a solid.",
              "The cold made new holes, so particles escaped."
            ], answer: 0,
            why: "This is the tire problem in reverse. Less thermal energy means slower particles, fewer and softer hits on the walls, and lower pressure." }
        ]
      }
    ]
  },

  /* ======================= WEEK 3: S8P1.c, S8P1.d ======================= */
  {
    id: "w3", num: 3, title: "Properties and Changes", std: "S8P1.c, S8P1.d",
    scene: "The Boat Shop on the Darien River",
    stations: [
      {
        id: "w3v", part: "Word Lab", color: "coral", title: "Words for Properties and Changes",
        std: "S8P1.c, S8P1.d", test: "Q7, Q9, Q10", dok: "1-2",
        blocks: [
          { type: "directions", text: "Read each word card. Tap the speaker to hear it. Then do the three tasks." },
          { type: "vocab", words: [
            { w: "physical property", parts: "", def: "Something you can observe or measure WITHOUT changing what the substance is.", ex: "The melting point of butter is a physical property." },
            { w: "chemical property", parts: "", def: "How a substance can change into a NEW substance.", ex: "Steel can rust in salt air. That is a chemical property." },
            { w: "density", parts: "dense = packed tight", def: "How much mass is packed into a space. Density = mass ÷ volume.", ex: "A lead fishing sinker has a high density, so a small one is heavy." },
            { w: "reactivity", parts: "re- = again, act = do", def: "How easily a substance reacts with other substances to make something new.", ex: "Some metal boat fittings react with acid cleaners and wear away." },
            { w: "combustibility", parts: "combust = burn", def: "How easily a substance catches fire and burns.", ex: "Dry marsh grass has high combustibility." },
            { w: "physical change", parts: "", def: "A change in size, shape, or state. NO new substance forms.", ex: "Butter melting on hot shrimp is a physical change." },
            { w: "chemical change", parts: "", def: "A change where a NEW substance forms. Clues: new color, gas bubbles, light or heat, a new solid, a new smell.", ex: "Oak burning to ash at an oyster roast is a chemical change." },
            { w: "evidence", parts: "evident = easy to see", def: "Facts or observations that support a claim.", ex: "Bubbles forming on the metal is evidence that it is reacting." }
          ]},
          { type: "mc", id: "w3v1", test: "Q9", dok: 1, label: "Pick the word: wood in a flame",
            prompt: "A boat shop worker holds a wood scrap in a flame to see if it catches fire. She is testing the wood's ______.",
            options: ["density", "combustibility", "melting point", "boiling point"], answer: 1,
            why: "Combust means burn. Testing whether something burns is testing combustibility, a chemical property." },
          { type: "sort", id: "w3v2", test: "Q9", dok: 1, label: "Sort: physical or chemical property",
            prompt: "Sort each property. Tap a card, then tap the box.",
            bins: ["Physical property", "Chemical property"],
            cards: [
              { t: "Density", bin: 0 }, { t: "Melting point", bin: 0 }, { t: "Boiling point", bin: 0 }, { t: "Color", bin: 0 },
              { t: "Reacts with vinegar", bin: 1 }, { t: "Burns in a flame", bin: 1 }, { t: "Rusts in salt air", bin: 1 }
            ],
            why: "You can measure density, melting point, boiling point, and color without making a new substance. Reacting, burning, and rusting all make new substances, so they are chemical properties." },
          { type: "write", id: "w3vw", minWords: 8, label: "Use the word: density",
            prompt: "Write one sentence about a fishing sinker or a cork float that uses the word density.",
            frames: ["A ______ has a ______ density, so it ______."],
            mustUse: ["density"],
            model: "A lead sinker has a high density, so it sinks fast even though it is small." }
        ]
      },
      {
        id: "w3a", part: "Station A", color: "sky", title: "The Mystery Sinker",
        std: "S8P1.c", test: "Q7", dok: "2-3",
        blocks: [
          { type: "text", title: "Which metal is it?", body: "Someone left an unmarked fishing sinker at the boat shop. The owner wants to know what metal it is. Read the scale and the two graduated cylinders. The cylinders show the water level before and after the sinker was dropped in." },
          { type: "density" },
          { type: "numeric", id: "w3a1", test: "Q7", dok: 1, label: "Read volume by displacement",
            prompt: "What is the volume of the sinker? (Hint: subtract the water levels.)", unit: "mL", answer: 20, tol: 0.5,
            why: "60 mL − 40 mL = 20 mL. The sinker pushed 20 mL of water up, so its volume is 20 mL." },
          { type: "numeric", id: "w3a2", test: "Q7", dok: 2, label: "Calculate density",
            prompt: "What is the density of the sinker? Density = mass ÷ volume.", unit: "g/mL", answer: 11.3, tol: 0.1,
            why: "226 g ÷ 20 mL = 11.3 g/mL." },
          { type: "mc", id: "w3a3", test: "Q7", dok: 2, label: "Identify the metal",
            prompt: "Use the table. What metal is the sinker made of?",
            table: { head: ["Metal", "Density (g/mL)"], rows: [["Aluminum", "2.7"], ["Zinc", "7.1"], ["Iron", "7.9"], ["Lead", "11.3"]] },
            options: ["Aluminum", "Zinc", "Iron", "Lead"], answer: 3,
            why: "11.3 g/mL matches lead." },
          { type: "mc", id: "w3a4", test: "Q7", dok: 2, label: "Transfer: metal cube",
            prompt: "A student has a metal cube with a mass of 81 g and a volume of 30 mL. Use the same table. What metal is it?",
            options: ["Aluminum", "Zinc", "Iron", "Lead"], answer: 0,
            why: "81 g ÷ 30 mL = 2.7 g/mL, which matches aluminum." },
          { type: "write", id: "w3aw", minWords: 20, label: "Predict: a bigger sinker", dok: 3,
            prompt: "The shop owner finds a second lead sinker that is twice as big. Will its density be bigger, smaller, or the same? Explain.",
            frames: ["The density will be ______.", "The mass will be ______ and the volume will be ______.", "Density is a physical property of ______, so ______."],
            mustUse: ["density", "mass", "volume"],
            model: "The density will be the same. The mass will be twice as much and the volume will be twice as much, so mass ÷ volume is still 11.3 g/mL. Density is a physical property of the substance, so every piece of lead has the same density no matter its size." }
        ]
      },
      {
        id: "w3b", part: "Station B", color: "grass", title: "Design a Fair Test",
        std: "S8P1.c", test: "Q8, Q9", dok: "2-3",
        blocks: [
          { type: "text", title: "The vinegar cleaner", body: "The boat shop cleans fittings with a vinegar cleaner. The owner wants to know which metal fittings react with it. You will plan the test. When your plan is ready, press Run my test. Your plan locks when you run it." },
          { type: "design", id: "w3b1", test: "Q8", dok: 3, label: "Plan the investigation",
            change: { prompt: "1. What will you change on purpose?", opts: ["The type of metal", "The amount of vinegar", "The size of each metal piece", "The temperature"], answer: 0 },
            same: { prompt: "2. What will you keep the SAME in every test tube? Check all that apply.", opts: ["Amount of vinegar", "Size of each metal piece", "Temperature", "Time in the vinegar", "Type of metal", "Color of the metal"], answer: [0, 1, 2, 3] },
            evidence: { prompt: "3. What observation would be evidence that a metal reacts?", opts: ["The metal is shiny.", "Bubbles of gas form on the metal.", "The metal sinks to the bottom.", "The metal has a high melting point."], answer: 1 },
            metals: [{ n: "Magnesium", b: 26 }, { n: "Zinc", b: 12 }, { n: "Iron", b: 3 }, { n: "Copper", b: 0 }],
            why: "Change only the type of metal. Keep the vinegar amount, piece size, temperature, and time the same so the test is fair. You cannot keep metal type or color the same, because those are what you are testing. Gas bubbles are evidence of a reaction." },
          { type: "mc", id: "w3b2", test: "Q9", dok: 2, label: "Transfer: pick a chemical-property test",
            prompt: "A student wants to compare a CHEMICAL property of four kinds of rope. Which investigation should the student carry out?",
            options: ["Observe whether each rope burns when a teacher holds a sample in a flame.", "Measure the density of each rope.", "Measure the length of each rope.", "Measure the melting point of each rope."], answer: 0,
            why: "Burning makes new substances, so combustibility is a chemical property. Density, length, and melting point are physical." },
          { type: "write", id: "w3bw", minWords: 30, label: "CER from your test results", dok: 3,
            prompt: "Which metal fittings would be damaged fastest by the cleaner, and which would be safe? Use evidence from your test. Then tell whether reactivity is a physical or chemical property, and why.",
            frames: ["Claim: ______ fittings would be damaged fastest and ______ fittings would be safe.", "Evidence: In my test, ______.", "Reasoning: Bubbles mean ______. Reactivity is a ______ property because ______."],
            mustUse: ["reactivity", "evidence"],
            model: "Claim: Magnesium fittings would be damaged fastest and copper fittings would be safe. Evidence: In my test, magnesium made the most bubbles, zinc made some, iron made a few, and copper made none. Reasoning: Bubbles mean a new gas is forming, so the metal is reacting and wearing away. Reactivity is a chemical property because it describes how a substance changes into new substances." }
        ]
      },
      {
        id: "w3c", part: "Station C", color: "sun", title: "Physical or Chemical? Make the Case",
        std: "S8P1.d", test: "Q10, Q11, Q12", dok: "2-3",
        blocks: [
          { type: "text", title: "Changes around the coast", body: "Things change all around the river and marsh. Some changes make new substances. Some do not. Decide which is which, and back it up with evidence." },
          { type: "sort", id: "w3c1", test: "Q10, Q11", dok: 2, label: "Sort coastal changes",
            prompt: "Sort each change. Tap a card, then tap the box.",
            bins: ["Physical change", "Chemical change"],
            cards: [
              { t: "Salt crust is left in a tidal pool after the water dries up", bin: 0 },
              { t: "Butter melts on hot shrimp", bin: 0 },
              { t: "Ice melts in the cooler", bin: 0 },
              { t: "Oak burns to ash and smoke at an oyster roast", bin: 1 },
              { t: "A boat trailer's steel frame turns orange and flaky", bin: 1 },
              { t: "A cleaning tablet fizzes and gives off a new gas in water", bin: 1 }
            ],
            why: "Drying, melting, and changing state make no new substance. Burning, rusting, and fizzing that makes a new gas all form new substances." },
          { type: "mc", id: "w3c2", test: "Q10", dok: 2, label: "Misconception check: boiling bubbles",
            prompt: "Bubbles form when water boils in a crab boil pot. Is this evidence of a chemical change?",
            options: [
              "Yes, because all bubbles mean a new substance formed.",
              "No. The bubbles are water vapor, the same substance as the water, so it is a physical change.",
              "Yes, because heat was added.",
              "No, because liquids can never have chemical changes."
            ], answer: 1,
            why: "Bubbles are only evidence of a chemical change when they are a NEW gas. Boiling bubbles are just water changing state." },
          { type: "mc", id: "w3c3", test: "Q12", dok: 2, multi: 2, label: "Transfer: two clear liquids",
            prompt: "A student mixes two clear liquids in a beaker. Which TWO observations are evidence that a chemical change occurred? Select TWO.",
            options: [
              "The mixture turns deep blue.",
              "The level of liquid in the beaker rises.",
              "Bubbles of a new gas form even though nothing was heated.",
              "The liquids swirl together as they are poured.",
              "The mixture can be poured into another beaker."
            ], answer: [0, 2],
            why: "A new color and a new gas are signs that a new substance formed. A rising level, swirling, and pouring happen with any mixture." },
          { type: "write", id: "w3cw", minWords: 30, label: "CER: the copper lure (no choices)", dok: 3,
            prompt: "A shiny copper fishing lure spent a season in salt water. Now it has a green coating. The coating rubs off as a powder and does not look or act like copper. Is this a physical or chemical change? Write a claim, evidence, and reasoning.",
            frames: ["Claim: This is a ______ change.", "Evidence: ______.", "Reasoning: A chemical change makes ______. The green coating ______, so ______."],
            mustUse: ["chemical change", "evidence", "new substance"],
            model: "Claim: This is a chemical change. Evidence: The lure has a new green coating that rubs off as a powder and does not look or act like copper. Reasoning: A chemical change makes a new substance with different properties. The green coating has different properties than copper, so a new substance formed and the change is chemical." }
        ]
      }
    ]
  },

  /* ======================= WEEK 4: S8P1.f (S8P1.e spiral) ======================= */
  {
    id: "w4", num: 4, title: "Reactions and Conservation", std: "S8P1.f",
    scene: "Marsh Gas and the Oyster Roast",
    stations: [
      {
        id: "w4v", part: "Word Lab", color: "coral", title: "Words for Reactions",
        std: "S8P1.f, S8P1.e", test: "Q14, Q15", dok: "1-2",
        blocks: [
          { type: "directions", text: "Read each word card. Tap the speaker to hear it. Then do the three tasks." },
          { type: "vocab", words: [
            { w: "reactant", parts: "re- = again, act = do", def: "A substance you START with in a chemical reaction. Reactants are on the LEFT of the arrow.", ex: "In burning marsh gas, methane and oxygen are the reactants." },
            { w: "product", parts: "produce = make", def: "A NEW substance made in a chemical reaction. Products are on the RIGHT of the arrow.", ex: "Carbon dioxide and water are products of burning methane." },
            { w: "chemical equation", parts: "equa = equal", def: "A way to write a reaction with symbols: reactants → products.", ex: "CH₄ + 2O₂ → CO₂ + 2H₂O" },
            { w: "coefficient", parts: "co- = together", def: "The big number in FRONT of a formula. It tells how many particles.", ex: "In 2H₂O, the coefficient 2 means two water particles." },
            { w: "subscript", parts: "sub = below, script = write", def: "The small number written LOW after an atom. It tells how many of that atom are in one particle.", ex: "In H₂O, the subscript 2 means two hydrogen atoms." },
            { w: "conservation of matter", parts: "conserve = keep", def: "Atoms are not made or destroyed in a reaction. They are only rearranged. Mass stays the same.", ex: "When methane burns, the same atoms end up in carbon dioxide and water." },
            { w: "atom", parts: "", def: "The smallest piece of an element.", ex: "A water particle has 3 atoms: 2 hydrogen and 1 oxygen." }
          ]},
          { type: "mc", id: "w4v1", test: "Q14", dok: 1, label: "Coefficient or subscript",
            prompt: "In CH₄ + 2O₂ → CO₂ + 2H₂O, the 2 in front of O₂ is a ______.",
            options: ["coefficient", "subscript", "product", "atom"], answer: 0,
            why: "A big number in front of a formula is a coefficient. It tells how many O₂ particles there are." },
          { type: "sort", id: "w4v2", test: "Q14, Q15", dok: 1, label: "Sort: reactant or product",
            prompt: "For CH₄ + 2O₂ → CO₂ + 2H₂O, sort each substance.",
            bins: ["Reactant", "Product"],
            cards: [{ t: "CH₄ (methane)", bin: 0 }, { t: "O₂ (oxygen)", bin: 0 }, { t: "CO₂ (carbon dioxide)", bin: 1 }, { t: "H₂O (water)", bin: 1 }],
            why: "Reactants are on the left of the arrow. Products are on the right." },
          { type: "write", id: "w4vw", minWords: 8, label: "Use the words: conservation of matter",
            prompt: "Write one sentence that uses the words conservation of matter.",
            frames: ["Conservation of matter means that in a reaction, ______."],
            mustUse: ["conservation of matter"],
            model: "Conservation of matter means that in a reaction, atoms are only rearranged, so the same atoms are there before and after." }
        ]
      },
      {
        id: "w4a", part: "Station A", color: "sky", title: "Count the Atoms",
        std: "S8P1.f", test: "Q14", dok: "2",
        blocks: [
          { type: "text", title: "Marsh gas", body: "When you step in pluff mud, bubbles of methane (CH₄) can rise up. People call it marsh gas. When methane burns, it reacts with oxygen. Here is the equation:" },
          { type: "equation", text: "CH₄ + 2O₂ → CO₂ + 2H₂O" },
          { type: "count", id: "w4a1", test: "Q14", dok: 2, label: "Count atoms: burning methane",
            prompt: "Count the atoms of each element on each side. Remember: coefficient × subscript.",
            els: ["C", "H", "O"], answer: [[1, 1], [4, 4], [4, 4]],
            why: "Reactants: C = 1, H = 4, O = 2 × 2 = 4. Products: C = 1, H = 2 × 2 = 4, O = 2 + 2 = 4." },
          { type: "mc", id: "w4a2", test: "Q14", dok: 2, label: "Which statement is supported",
            prompt: "Which statement is supported by your atom counts?",
            options: [
              "There are 4 hydrogen atoms and 4 oxygen atoms on each side of the equation.",
              "There are more atoms in the products than in the reactants.",
              "There are 2 oxygen atoms in the reactants and 4 in the products.",
              "There is 1 hydrogen atom on each side."
            ], answer: 0,
            why: "Each side has 1 C, 4 H, and 4 O. The equation is balanced." },
          { type: "count", id: "w4a3", test: "Q14", dok: 2, label: "Transfer: count atoms in rusting",
            prompt: "Iron rusts in salt air: 4Fe + 3O₂ → 2Fe₂O₃. Count the atoms.",
            els: ["Fe", "O"], answer: [[4, 4], [6, 6]],
            why: "Reactants: Fe = 4, O = 3 × 2 = 6. Products: Fe = 2 × 2 = 4, O = 2 × 3 = 6." },
          { type: "mc", id: "w4a4", test: "Q14", dok: 2, label: "Spot the unbalanced equation",
            prompt: "Which equation is NOT balanced?",
            options: ["H₂ + O₂ → H₂O", "2H₂ + O₂ → 2H₂O", "CH₄ + 2O₂ → CO₂ + 2H₂O", "4Fe + 3O₂ → 2Fe₂O₃"], answer: 0,
            why: "H₂ + O₂ → H₂O has 2 O atoms on the left but only 1 O atom on the right." },
          { type: "write", id: "w4aw", minWords: 20, label: "Explain: why H₂ + O₂ → H₂O breaks the rule", dok: 3,
            prompt: "Use atom counts to explain why H₂ + O₂ → H₂O cannot be right as written. What rule does it break?",
            frames: ["On the reactant side there are ______. On the product side there are ______.", "This breaks conservation of matter because ______."],
            mustUse: ["atoms", "conservation of matter"],
            model: "On the reactant side there are 2 H atoms and 2 O atoms. On the product side there are 2 H atoms and only 1 O atom. This breaks conservation of matter because an oxygen atom would disappear, and atoms cannot be destroyed in a reaction." }
        ]
      },
      {
        id: "w4b", part: "Station B", color: "grass", title: "Build the Products",
        std: "S8P1.f", test: "Q15", dok: "2-3",
        blocks: [
          { type: "text", title: "Atoms are rearranged", body: "This model shows the reactants when one methane particle burns. Each ball is an atom." },
          { type: "key", els: ["C", "O", "H"] },
          { type: "showModel", model: { kind: "row", groups: [["CH4", 1], ["O2", 2]] } },
          { type: "build", id: "w4b1", test: "Q15", dok: 3, label: "Build the products model",
            prompt: "Build the PRODUCTS. Use every atom from the reactants. Do not add or lose any atoms.",
            palette: ["CO2", "H2O", "O2", "CH4", "CO", "H2"],
            check: "methaneProducts",
            why: "1 C, 4 H, and 4 O atoms go in. They rearrange into 1 CO₂ and 2 H₂O, which still has 1 C, 4 H, and 4 O." },
          { type: "mc", id: "w4b2", test: "Q15", dok: 3, label: "Part B: why",
            prompt: "Part B: Which statement best explains your products model?",
            options: [
              "The atoms are only rearranged, so the products must have 1 carbon, 4 hydrogen, and 4 oxygen atoms.",
              "Reactions always make fewer particles, so the products have fewer atoms.",
              "Oxygen is used up, so the products have fewer oxygen atoms.",
              "The products must have the same number of particles as the reactants."
            ], answer: 0,
            why: "Count atoms, not particles. The number of particles can change (3 in, 3 out here, but not always), but the number of each kind of atom cannot." },
          { type: "mc", id: "w4b3", test: "Q15", dok: 3, label: "Transfer: hydrogen + oxygen models",
            prompt: "Hydrogen reacts with oxygen: two H₂ particles and one O₂ particle. Which model correctly shows the products?",
            model: { kind: "row", groups: [["H2", 2], ["O2", 1]] },
            optionModels: [
              { kind: "row", groups: [["H2O", 1]] },
              { kind: "row", groups: [["H2O", 2]] },
              { kind: "row", groups: [["H2O", 3]] },
              { kind: "row", groups: [["H2O", 2], ["O2", 1]] }
            ],
            options: ["Model A", "Model B", "Model C", "Model D"], answer: 1,
            why: "Reactants have 4 H and 2 O. Two H₂O particles have 4 H and 2 O. The other models add or lose atoms." },
          { type: "write", id: "w4bw", minWords: 25, label: "Evaluate a claim: count particles or atoms?", dok: 3,
            prompt: "Marcus says, \"The products always have the same number of PARTICLES as the reactants.\" Use the hydrogen reaction (2H₂ + O₂ → 2H₂O) to show whether Marcus is right.",
            frames: ["Marcus is ______.", "In the hydrogen reaction, the reactants have ______ particles and the products have ______ particles.", "What stays the same is ______, because ______."],
            mustUse: ["atoms", "particles", "conservation of matter"],
            model: "Marcus is wrong. In the hydrogen reaction, the reactants have 3 particles (2 H₂ and 1 O₂) and the products have 2 particles (2 H₂O). What stays the same is the number of each kind of atom, 4 H and 2 O, because of conservation of matter: atoms are rearranged, not made or destroyed." }
        ]
      },
      {
        id: "w4c", part: "Station C", color: "sun", title: "Where Did the Mass Go?",
        std: "S8P1.f", test: "Q13", dok: "3",
        blocks: [
          { type: "text", title: "Two mysteries", body: "A steel crab trap wire sat in the marsh all season. A student collected the rusty wire, including every flake of rust, and weighed it. At the oyster roast, a student weighed an oak log before it burned and weighed the ash after." },
          { type: "table", caption: "Mass before and after", head: ["Object", "Before (g)", "After (g)"],
            rows: [["Steel crab trap wire", "50.0", "52.6 (rusty)"], ["Oak log", "2,000", "40 (ash)"]] },
          { type: "mc", id: "w4c1", test: "Q13", dok: 3, label: "Why the wire got heavier",
            prompt: "Which explanation best accounts for the increase in mass of the wire?",
            options: [
              "Oxygen atoms from the air and water joined with the iron atoms, so the rust gained the mass of that oxygen.",
              "Matter was created during the reaction.",
              "The iron atoms got heavier in the salt water.",
              "Thermal energy from the sun has mass."
            ], answer: 0,
            why: "Rust forms when iron joins with oxygen. The new oxygen atoms add their mass. No matter is created." },
          { type: "write", id: "w4cw", minWords: 30, label: "Explain the log (no choices)", dok: 3,
            prompt: "The log lost almost all its mass. Kiara says, \"Burning destroyed the matter.\" Use conservation of matter to explain where the mass went and why Kiara is wrong.",
            frames: ["Kiara is wrong because ______.", "When the log burned, its atoms ______.", "The mass went ______. The scale could not measure it because ______."],
            mustUse: ["conservation of matter", "atoms", "products"],
            model: "Kiara is wrong because of conservation of matter: atoms cannot be destroyed. When the log burned, its atoms rearranged into new products, mostly carbon dioxide gas and water vapor. The mass went into the air as those gases. The scale could not measure it because the fire was open, so the gases escaped." },
          { type: "mc", id: "w4c2", test: "Q13", dok: 2, label: "Transfer: closed bag",
            prompt: "A student puts baking soda and vinegar in a SEALED bag on a scale. Before: 150.0 g. The mixture fizzes and the bag puffs up. What will the scale read after?",
            options: ["150.0 g", "Less than 150.0 g", "More than 150.0 g", "0 g"], answer: 0,
            why: "The bag is sealed, so the gas cannot escape. All the atoms stay on the scale, so the mass stays 150.0 g." },
          { type: "mc", id: "w4c3", test: "Q13", dok: 3, label: "Transfer: open cup",
            prompt: "The student does the same reaction in an OPEN cup. The mass after is less than before. Which explanation is best?",
            options: ["A gas product escaped into the air, taking its atoms with it.", "Some atoms were destroyed.", "The vinegar became lighter when it fizzed.", "Fizzing makes matter disappear."], answer: 0,
            why: "The total mass of all the atoms did not change. In an open cup, the gas product left the cup, so the scale no longer measured it." }
        ]
      }
    ]
  }
  ,

  /* ======================= WEEK 5: UNIT REVIEW (S8P1.a-f, S8P1.e bonus) =======================
     Every scored task carries el (the standard element) so the teacher page can report readiness by element. */
  {
    id: "w5", num: 5, title: "Unit Review", std: "S8P1.a-f",
    scene: "Getting Ready for the Matter Test",
    review: true,
    stations: [
      {
        id: "w5v", part: "Warm-up", color: "coral", title: "Word Warm-up",
        std: "S8P1.a-f", test: "All", dok: "1",
        blocks: [
          { type: "directions", text: "Match each word to what it means. You will use every one of these words again in the stations." },
          { type: "sort", id: "w5v1", el: "vocab", test: "All", dok: 1, label: "Match terms to meanings",
            prompt: "Tap a word, then tap the meaning it matches.",
            bins: [
              "A pure substance made of two or more kinds of atoms joined together",
              "A mixture where you can see the different parts",
              "The energy of moving particles",
              "How much mass is packed into a space",
              "A change that makes a new substance",
              "A substance you start with in a chemical reaction"
            ],
            cards: [
              { t: "compound", bin: 0 }, { t: "heterogeneous mixture", bin: 1 }, { t: "thermal energy", bin: 2 },
              { t: "density", bin: 3 }, { t: "chemical change", bin: 4 }, { t: "reactant", bin: 5 }
            ],
            why: "Compound: joined atoms, one kind of particle. Heterogeneous: you can see the parts. Thermal energy: moving particles. Density: mass ÷ volume. Chemical change: new substance. Reactant: what you start with." },
          { type: "write", id: "w5vw", el: "vocab", minWords: 10, label: "Use two words in one sentence",
            prompt: "Pick TWO words from the matching. Use both in one sentence about something you have seen on the coast.",
            frames: ["When ______, it is a ______ because ______."],
            mustUse: [],
            model: "When a steel crab trap rusts, it is a chemical change because the iron reacts with oxygen to make a new substance." }
        ]
      },
      {
        id: "w5a", part: "Station A", color: "sky", title: "Classify and Move Particles",
        std: "S8P1.a, S8P1.b", test: "Q1 to Q6", dok: "2-3",
        blocks: [
          { type: "key", els: ["C", "O", "H", "N", "He"] },
          { type: "sort", id: "w5a1", el: "a", test: "Q1", dok: 2, label: "Classify three new models",
            prompt: "Classify each sample. Tap a model, then tap its box.",
            bins: ["Element", "Compound", "Mixture"],
            cards: [
              { t: "Sample X", model: { kind: "mix", counts: { He: 8 }, seed: 51 }, bin: 0 },
              { t: "Sample Y", model: { kind: "mix", counts: { CH4: 5 }, seed: 52 }, bin: 1 },
              { t: "Sample Z", model: { kind: "mix", counts: { CO2: 3, O2: 3 }, seed: 53 }, bin: 2 }
            ],
            why: "X has one kind of atom (He): element. Y has one kind of particle made of C and H joined: compound. Z has two kinds of particles that are not joined: mixture." },
          { type: "mc", id: "w5a2", el: "a", test: "Q3", dok: 2, label: "Salad dressing",
            prompt: "A bottle of salad dressing settles into an oil layer on top, a vinegar layer below, and herbs floating in between. How should it be classified?",
            options: ["Heterogeneous mixture", "Homogeneous mixture", "Compound", "Element"], answer: 0,
            why: "You can see the separate parts (layers and herbs), so it is a heterogeneous mixture." },
          { type: "mc", id: "w5a3", el: "a", test: "Q2", dok: 3, label: "Freezing point data",
            prompt: "A student froze three samples each of two clear liquids. Which conclusion is best supported?",
            table: { head: ["Liquid", "Sample 1 (°C)", "Sample 2 (°C)", "Sample 3 (°C)"], rows: [["P", "0.0", "0.0", "0.0"], ["Q", "-1.5", "-2.1", "-1.8"]] },
            options: [
              "Liquid P is likely a pure substance and liquid Q is likely a mixture, because only P freezes at the same temperature every time.",
              "Liquid Q is a pure substance because it freezes at colder temperatures.",
              "Both liquids are pure substances because both are clear.",
              "Both liquids are mixtures because both freeze."
            ], answer: 0,
            why: "A fixed freezing point points to a pure substance. A freezing point that changes from sample to sample points to a mixture." },
          { type: "mc", id: "w5a4", el: "b", test: "Q4", dok: 2, label: "Ice machine model",
            prompt: "The ice machine at the fish house turns liquid water into ice. Which model shows the water particles AFTER they freeze?",
            optionModels: [
              { kind: "state", arr: 2, mot: 2 }, { kind: "state", arr: 0, mot: 3 },
              { kind: "state", arr: 0, mot: 0 }, { kind: "state", arr: 1, mot: 1 }
            ],
            options: ["Model A", "Model B", "Model C", "Model D"], answer: 2,
            why: "Ice is a solid: particles packed in rows that only vibrate in place (Model C). Model B is packed but moving fastest, which does not happen in a solid." },
          { type: "mc", id: "w5a5", el: "b", test: "Q4, Q5", dok: 2, label: "Hot air balloon",
            prompt: "A burner heats the air inside a hot air balloon. What happens to the air particles inside?",
            options: ["They move faster and spread farther apart.", "They get bigger.", "They slow down and pack together.", "New air particles are made."], answer: 0,
            why: "Adding thermal energy makes particles move faster and spread out. They do not grow, and no new particles are made." },
          { type: "mc", id: "w5a6", el: "b", test: "Q6", dok: 2, label: "Which change removes thermal energy",
            prompt: "Which change happens when thermal energy is REMOVED?",
            options: ["Steam from a crab boil turns into drops on a cold window", "Ice melts in the sun", "Water boils in a pot", "Butter melts on hot shrimp"], answer: 0,
            why: "Steam turning to liquid (condensing) means the particles lost thermal energy. The other three all add thermal energy." },
          { type: "write", id: "w5aw", el: "b", minWords: 15, label: "Explain: making ice",
            prompt: "Explain what the ice machine must do to the water's thermal energy to make ice, and what that does to the particles.",
            frames: ["The ice machine must ______ thermal energy.", "This makes the particles ______."],
            mustUse: ["thermal energy", "particles"],
            model: "The ice machine must remove thermal energy from the water. This makes the particles slow down until they lock into rows and only vibrate, so the water becomes solid ice." }
        ]
      },
      {
        id: "w5b", part: "Station B", color: "grass", title: "Properties and Changes",
        std: "S8P1.c, S8P1.d", test: "Q7 to Q12", dok: "2-3",
        blocks: [
          { type: "numeric", id: "w5b1", el: "c", test: "Q7", dok: 2, label: "Density of a beach stone",
            prompt: "A stone from the beach has a mass of 54 g. It pushes the water in a graduated cylinder up by 20 mL. What is its density?",
            unit: "g/mL", answer: 2.7, tol: 0.05,
            why: "Density = mass ÷ volume = 54 g ÷ 20 mL = 2.7 g/mL." },
          { type: "mc", id: "w5b2", el: "c", test: "Q7", dok: 2, label: "Float or sink",
            prompt: "Salt water has a density of 1.03 g/mL. Which object will FLOAT in salt water?",
            options: ["A cork float, 0.24 g/mL", "A beach stone, 2.7 g/mL", "A lead sinker, 11.3 g/mL", "A steel hook, 7.9 g/mL"], answer: 0,
            why: "An object floats when its density is less than the liquid's. Only the cork (0.24) is less than 1.03." },
          { type: "mc", id: "w5b3", el: "c", test: "Q8", dok: 3, label: "Fair test: rust protection",
            prompt: "A student tests which of three paints best protects steel from rust in salt spray. Which variable must be kept the SAME for a fair test?",
            options: ["The size of each steel piece and how long it is sprayed", "The type of paint", "Which paint rusts first", "The color of each paint"], answer: 0,
            why: "The paint is what is being tested, so it changes. Everything else, like steel size and spray time, must stay the same." },
          { type: "sort", id: "w5b4", el: "d", test: "Q10, Q11", dok: 2, label: "Sort six changes",
            prompt: "Sort each change. Tap a card, then tap its box.",
            bins: ["Physical change", "Chemical change"],
            cards: [
              { t: "Sugar dissolves in sweet tea", bin: 0 }, { t: "Milk sours in a hot truck", bin: 1 },
              { t: "A glass jar breaks", bin: 0 }, { t: "Fireworks explode over the river", bin: 1 },
              { t: "Fog forms over the marsh at dawn", bin: 0 }, { t: "Bread browns in a toaster", bin: 1 }
            ],
            why: "Dissolving, breaking, and fog forming make no new substance. Souring, exploding fireworks, and browning bread all make new substances." },
          { type: "mc", id: "w5b5", el: "d", test: "Q12", dok: 2, multi: 2, label: "Two powders and water",
            prompt: "A student mixes two white powders with water. Which TWO observations are evidence of a chemical change? Select TWO.",
            options: ["The cup gets cold even though nothing cold was added.", "A gas with a new smell forms.", "The powder dissolves and can't be seen.", "The mixture gets thicker when stirred.", "The mixture stays white."], answer: [0, 1],
            why: "An unexpected temperature change and a new gas are signs of a new substance. Dissolving and stirring thicker are physical." },
          { type: "write", id: "w5bw", el: "d", minWords: 20, label: "CER: fog over the marsh",
            prompt: "Fog forms over the marsh at dawn when water vapor in the air cools into tiny drops. Physical or chemical change? Give a claim, evidence, and reasoning.",
            frames: ["Claim: Fog forming is a ______ change.", "Evidence: ______.", "Reasoning: ______."],
            mustUse: ["physical change", "new substance"],
            model: "Claim: Fog forming is a physical change. Evidence: Water vapor turns into tiny drops of liquid water; it is still water. Reasoning: A physical change only changes state, size, or shape. No new substance forms, so fog forming is physical." }
        ]
      },
      {
        id: "w5c", part: "Station C", color: "sun", title: "Conservation of Matter",
        std: "S8P1.f", test: "Q13 to Q15", dok: "2-3",
        blocks: [
          { type: "equation", text: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O" },
          { type: "count", id: "w5c1", el: "f", test: "Q14", dok: 2, label: "Count atoms: burning ethane",
            prompt: "Ethane is a gas in some boat stoves. Count the atoms on each side.",
            els: ["C", "H", "O"], answer: [[4, 4], [12, 12], [14, 14]],
            why: "Reactants: C = 2 × 2 = 4, H = 2 × 6 = 12, O = 7 × 2 = 14. Products: C = 4, H = 6 × 2 = 12, O = 4 × 2 + 6 = 14." },
          { type: "key", els: ["N", "H"] },
          { type: "showModel", model: { kind: "row", groups: [["N2", 1], ["H2", 3]] } },
          { type: "build", id: "w5c2", el: "f", test: "Q15", dok: 3, label: "Build the products: ammonia",
            prompt: "Nitrogen and hydrogen react to make ammonia (NH₃), used in fertilizer. Build the products from these reactants. Use every atom.",
            palette: ["NH3", "N2", "H2", "H2O"],
            check: "ammoniaProducts",
            why: "2 N and 6 H atoms go in. They rearrange into 2 NH₃ particles, which still have 2 N and 6 H." },
          { type: "mc", id: "w5c3", el: "f", test: "Q14", dok: 2, label: "Oxygen atoms in the products",
            prompt: "In 2Mg + O₂ → 2MgO, how many oxygen atoms are in the products?",
            options: ["1", "2", "3", "4"], answer: 1,
            why: "2MgO means two MgO particles, each with 1 O atom, so 2 O atoms. That matches the 2 O atoms in O₂." },
          { type: "text", title: "Copper in the lab", body: "A class heated copper powder two ways. One group heated it in an open dish. Another group heated it in a sealed glass tube with air inside. Copper reacts with oxygen to make a black powder." },
          { type: "table", caption: "Mass before and after heating", head: ["Setup", "Before (g)", "After (g)"],
            rows: [["Open dish (copper only)", "2.00", "2.50"], ["Sealed tube (copper + tube + air)", "35.00", "35.00"]] },
          { type: "write", id: "w5cw", el: "f", minWords: 35, label: "CER: open dish vs. sealed tube (no choices)", dok: 3,
            prompt: "Use the law of conservation of matter to explain BOTH results: why the open dish gained 0.50 g, and why the sealed tube stayed at 35.00 g.",
            frames: ["Claim: Matter was ______ in both setups.", "Evidence: The open dish ______. The sealed tube ______.", "Reasoning: In the open dish, oxygen atoms from ______. In the sealed tube, ______, so ______."],
            mustUse: ["conservation of matter", "atoms", "oxygen"],
            model: "Claim: Matter was conserved in both setups. Evidence: The open dish went from 2.00 g to 2.50 g. The sealed tube stayed at 35.00 g. Reasoning: In the open dish, oxygen atoms from the room's air joined the copper, and the scale was only weighing the copper, so it gained the oxygen's 0.50 g. In the sealed tube, the oxygen came from the air already inside, so every atom stayed on the scale and the total mass did not change. Atoms were rearranged, not created." }
        ]
      },
      {
        id: "w5e", part: "Bonus", color: "grape", title: "Atoms and the Periodic Table",
        std: "S8P1.e (bonus, not on the Unit 5 test)", test: "Spiral", dok: "1-2", bonus: true,
        blocks: [
          { type: "directions", text: "Bonus review from the Atoms and Periodic Table mini-unit. Use the key to read the oxygen box." },
          { type: "showModel", model: { kind: "ptbox", key: true, z: 8, sym: "O", name: "Oxygen", mass: "16.00" } },
          { type: "numeric", id: "w5e1", el: "e", test: "Spiral", dok: 1, label: "Protons in oxygen",
            prompt: "How many protons does an oxygen atom have?", unit: "protons", answer: 8, tol: 0,
            why: "The atomic number (8) is the number of protons." },
          { type: "numeric", id: "w5e2", el: "e", test: "Spiral", dok: 2, label: "Neutrons in oxygen",
            prompt: "About how many neutrons does an oxygen atom have? (Round the atomic mass, then subtract the protons.)", unit: "neutrons", answer: 8, tol: 0,
            why: "Atomic mass 16.00 rounds to 16. 16 − 8 protons = 8 neutrons." },
          { type: "numeric", id: "w5e3", el: "e", test: "Spiral", dok: 1, label: "Electrons in neutral oxygen",
            prompt: "How many electrons does a neutral oxygen atom have?", unit: "electrons", answer: 8, tol: 0,
            why: "A neutral atom has the same number of electrons as protons: 8." },
          { type: "mc", id: "w5e4", el: "e", test: "Spiral", dok: 2, label: "Pick the sodium model",
            prompt: "Sodium (Na) has atomic number 11 and an atomic mass of about 23. Which model shows a neutral sodium atom?",
            optionModels: [
              { kind: "bohr", p: 11, n: 12, shells: [2, 8, 2] }, { kind: "bohr", p: 11, n: 12, shells: [2, 8, 1] },
              { kind: "bohr", p: 12, n: 11, shells: [2, 8, 1] }, { kind: "bohr", p: 11, n: 12, shells: [2, 9] }
            ],
            options: ["Model A", "Model B", "Model C", "Model D"], answer: 1,
            why: "Neutral sodium has 11 protons, 12 neutrons (23 − 11), and 11 electrons in shells of 2, 8, and 1 (Model B). Model A has 12 electrons. Model C swaps protons and neutrons. Model D puts 9 electrons in the second shell, which holds only 8." },
          { type: "mc", id: "w5e5", el: "e", test: "Spiral", dok: 2, label: "Periodic table columns",
            prompt: "Lithium, sodium, and potassium are in the same column (group) of the periodic table. What does that tell you?",
            options: ["They have similar properties, like reacting strongly with water.", "They have the same atomic mass.", "They have the same number of protons.", "They are all gases."], answer: 0,
            why: "Elements in the same group have the same number of outer electrons, so they behave in similar ways." },
          { type: "write", id: "w5ew", el: "e", minWords: 15, label: "Explain: finding neutrons",
            prompt: "Explain how you used the oxygen box to find the number of neutrons.",
            frames: ["The atomic number tells ______.", "To find neutrons, I ______."],
            mustUse: ["protons", "neutrons"],
            model: "The atomic number tells the number of protons, 8. To find neutrons, I rounded the atomic mass to 16 and subtracted the 8 protons to get 8 neutrons." }
        ]
      }
    ]
  }

  ]
};
