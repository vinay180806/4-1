export interface WasteType {
  id: string;
  name: string;
  description: string;
  crop: string;
  season: string;
  region: string;
  category: string;
  imageUrl: string;
  properties: {
    fiberContent?: string;
    moisture?: string;
    bulkDensity?: string;
  };
  products: ReuseProduct[];
}

export interface ReuseProduct {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  processSteps: string[];
  equipment: string[];
  valueEstimate: string;
  environmentalImpact: number; // 1-5
}

export const wasteTypes: WasteType[] = [
  {
    id: "rice-husk",
    name: "Rice Husk",
    description: "The outer covering of rice grains, removed during milling. A major byproduct of rice processing, rich in silica and cellulose.",
    crop: "Rice",
    season: "Kharif (Jul-Nov)",
    region: "South & East Asia",
    category: "Grain Husks",
    imageUrl: "https://images.unsplash.com/photo-1536304993881-460e135d3e52?w=600",
    properties: { fiberContent: "35-45%", moisture: "8-10%", bulkDensity: "100-120 kg/m³" },
    products: [
      {
        id: "rh-1", name: "Rice Husk Ash (RHA) Cement", description: "High-silica ash used as a pozzolanic material in concrete, replacing up to 20% of Portland cement.",
        imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400",
        difficulty: "Advanced", processSteps: ["Collect and clean rice husks", "Burn in controlled kiln at 500-700°C", "Grind ash to fine powder", "Mix with cement at 10-20% ratio", "Test for compressive strength"],
        equipment: ["Controlled combustion kiln", "Ball mill/grinder", "Sieve set"], valueEstimate: "$50-80/ton", environmentalImpact: 5
      },
      {
        id: "rh-2", name: "Particle Board", description: "Compressed boards made from rice husk particles bonded with resin, used for furniture and interior panels.",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400",
        difficulty: "Medium", processSteps: ["Dry and size rice husks", "Mix with urea-formaldehyde resin (8-12%)", "Form mat and cold press", "Hot press at 150-180°C", "Trim and sand"],
        equipment: ["Hammer mill", "Mixer", "Hot press machine", "Sander"], valueEstimate: "$120-200/sheet", environmentalImpact: 4
      },
      {
        id: "rh-3", name: "Biofuel Briquettes", description: "Compressed fuel blocks as a clean-burning alternative to firewood and coal for cooking and heating.",
        imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400",
        difficulty: "Easy", processSteps: ["Collect and dry rice husks to <15% moisture", "Feed into briquetting press", "Compress at high pressure", "Air dry briquettes for 24-48h", "Package for sale"],
        equipment: ["Briquetting press", "Moisture meter", "Drying area"], valueEstimate: "$40-60/ton", environmentalImpact: 4
      }
    ]
  },
  {
    id: "coconut-coir",
    name: "Coconut Coir",
    description: "Fibrous material from coconut husks. Naturally water-retentive, durable, and biodegradable with excellent horticultural applications.",
    crop: "Coconut",
    season: "Year-round",
    region: "Tropical regions",
    category: "Fiber Waste",
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    properties: { fiberContent: "60-70%", moisture: "15-20%", bulkDensity: "70-100 kg/m³" },
    products: [
      {
        id: "cc-1", name: "Coir Rope & Twine", description: "Strong, durable rope made from coconut fiber, used in agriculture, fishing, and handicrafts.",
        imageUrl: "https://images.unsplash.com/photo-1589244159943-460088ed5c39?w=400",
        difficulty: "Easy", processSteps: ["Soak coir in water for 2-3 days", "Beat and separate long fibers", "Spin fibers into yarn using spinning wheel", "Twist multiple yarns into rope", "Dry and treat"],
        equipment: ["Soaking pit", "Spinning wheel", "Rope-making machine"], valueEstimate: "$2-5/meter", environmentalImpact: 3
      },
      {
        id: "cc-2", name: "Coir Growing Medium", description: "Sustainable peat replacement for horticulture. Excellent water retention and aeration for plant growth.",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
        difficulty: "Easy", processSteps: ["Shred and wash coir to remove salt", "Buffer with calcium nitrate solution", "Dry to appropriate moisture", "Compress into blocks or bag loose", "Label with pH/EC values"],
        equipment: ["Shredder", "Washing station", "Compression machine"], valueEstimate: "$80-150/ton", environmentalImpact: 5
      }
    ]
  },
  {
    id: "sugarcane-bagasse",
    name: "Sugarcane Bagasse",
    description: "The fibrous residue left after extracting juice from sugarcane stalks. One of the most abundant agricultural residues globally.",
    crop: "Sugarcane",
    season: "Oct-Apr",
    region: "Tropical & subtropical",
    category: "Stalk Residue",
    imageUrl: "https://images.unsplash.com/photo-1527676630308-5e1f0f24af52?w=600",
    properties: { fiberContent: "45-55%", moisture: "45-50%", bulkDensity: "120-150 kg/m³" },
    products: [
      {
        id: "sb-1", name: "Bagasse Paper & Cardboard", description: "Eco-friendly paper and packaging material made from bagasse pulp, reducing dependency on wood pulp.",
        imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400",
        difficulty: "Advanced", processSteps: ["Depith bagasse and wash", "Cook in chemical pulping solution", "Bleach pulp if needed", "Form paper sheets on wire mesh", "Press and dry"],
        equipment: ["Pulping digester", "Bleaching unit", "Paper forming machine", "Press & dryer"], valueEstimate: "$200-400/ton", environmentalImpact: 5
      },
      {
        id: "sb-2", name: "Biodegradable Plates & Cups", description: "Disposable tableware molded from bagasse pulp. Compostable alternative to plastic and styrofoam.",
        imageUrl: "https://images.unsplash.com/photo-1610024062303-e355e94c7a8c?w=400",
        difficulty: "Medium", processSteps: ["Prepare bagasse pulp", "Mix with water to slurry", "Mold in heated press (200°C)", "Trim and inspect", "Stack and package"],
        equipment: ["Pulp mixer", "Molding press", "Trimming station"], valueEstimate: "$0.05-0.15/piece", environmentalImpact: 5
      }
    ]
  },
  {
    id: "wheat-straw",
    name: "Wheat Straw",
    description: "Dried stalks remaining after wheat grain harvest. Versatile biomass used across construction, agriculture, and industry.",
    crop: "Wheat",
    season: "Rabi (Mar-May)",
    region: "Temperate regions",
    category: "Stalk Residue",
    imageUrl: "https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=600",
    properties: { fiberContent: "35-40%", moisture: "10-15%", bulkDensity: "60-80 kg/m³" },
    products: [
      {
        id: "ws-1", name: "Straw Bale Construction", description: "Load-bearing or infill building material. Excellent thermal insulation with very low carbon footprint.",
        imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400",
        difficulty: "Medium", processSteps: ["Bale straw tightly", "Stack bales in wall formation", "Pin with wooden/bamboo stakes", "Apply lime or clay plaster", "Finish with protective render"],
        equipment: ["Baling machine", "Stakes", "Plastering tools"], valueEstimate: "$5-15/bale", environmentalImpact: 5
      },
      {
        id: "ws-2", name: "Mushroom Growing Substrate", description: "Pasteurized straw as a growing medium for oyster, shiitake, and other mushroom varieties.",
        imageUrl: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=400",
        difficulty: "Easy", processSteps: ["Chop straw to 2-4 inch lengths", "Pasteurize in hot water (65-80°C) for 1-2h", "Drain and cool", "Mix with mushroom spawn", "Pack into grow bags and incubate"],
        equipment: ["Chopper", "Pasteurization drum", "Grow bags"], valueEstimate: "$3-8/kg mushrooms", environmentalImpact: 4
      }
    ]
  },
  {
    id: "corn-stover",
    name: "Corn Stover",
    description: "Leaves, stalks, and cobs remaining in the field after corn harvest. Major source of lignocellulosic biomass.",
    crop: "Corn/Maize",
    season: "Kharif (Sep-Nov)",
    region: "Americas, Asia, Africa",
    category: "Stalk Residue",
    imageUrl: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600",
    properties: { fiberContent: "40-50%", moisture: "15-20%", bulkDensity: "50-80 kg/m³" },
    products: [
      {
        id: "cs-1", name: "Animal Bedding", description: "Chopped corn stover as absorbent, comfortable bedding for livestock — cost-effective and compostable.",
        imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400",
        difficulty: "Easy", processSteps: ["Chop stover to 4-6 inch lengths", "Dry to below 15% moisture", "Bag or store in dry area", "Spread in animal stalls 4-6 inches deep", "Replace weekly and compost used bedding"],
        equipment: ["Chopper/shredder", "Storage barn"], valueEstimate: "$20-40/ton", environmentalImpact: 3
      },
      {
        id: "cs-2", name: "Biochar", description: "Carbon-rich charcoal produced by pyrolysis, used as soil amendment to improve fertility and sequester carbon.",
        imageUrl: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=400",
        difficulty: "Advanced", processSteps: ["Dry corn stover thoroughly", "Load into pyrolysis kiln", "Heat to 300-700°C in low-oxygen environment", "Cool and crush to desired size", "Apply to soil at 5-20 tons/hectare"],
        equipment: ["Pyrolysis kiln", "Temperature monitor", "Crusher"], valueEstimate: "$200-500/ton", environmentalImpact: 5
      }
    ]
  },
  {
    id: "cotton-stalks",
    name: "Cotton Stalks",
    description: "Woody stems left after cotton picking. Often burned in fields, but have significant industrial reuse potential.",
    crop: "Cotton",
    season: "Rabi (Nov-Feb)",
    region: "India, USA, China, Africa",
    category: "Stalk Residue",
    imageUrl: "https://images.unsplash.com/photo-1616431101624-a22bad707c42?w=600",
    properties: { fiberContent: "40-50%", moisture: "10-15%", bulkDensity: "80-100 kg/m³" },
    products: [
      {
        id: "cts-1", name: "Medium Density Fiberboard (MDF)", description: "Engineered wood panels made from cotton stalk fibers, used in furniture, cabinets, and interior paneling.",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400",
        difficulty: "Advanced", processSteps: ["Chip cotton stalks", "Defibrate in refiner", "Mix fibers with resin binder", "Form into mats", "Hot press at 170-200°C", "Cool, trim, and sand"],
        equipment: ["Chipper", "Refiner", "Resin mixer", "Hot press", "Sander"], valueEstimate: "$150-300/sheet", environmentalImpact: 4
      },
      {
        id: "cts-2", name: "Compost & Mulch", description: "Decomposed cotton stalks as nutrient-rich soil conditioner and weed-suppressing mulch.",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
        difficulty: "Easy", processSteps: ["Shred stalks into small pieces", "Create compost pile with green materials", "Maintain moisture at 50-60%", "Turn pile every 2 weeks", "Mature in 3-4 months"],
        equipment: ["Shredder", "Compost bins", "Moisture meter"], valueEstimate: "$30-60/ton", environmentalImpact: 4
      }
    ]
  },
  {
    id: "groundnut-shells",
    name: "Groundnut Shells",
    description: "Hard outer covering of peanuts/groundnuts. Lightweight, high in cellulose, with various industrial and agricultural uses.",
    crop: "Groundnut/Peanut",
    season: "Kharif (Jun-Oct)",
    region: "India, China, USA, Africa",
    category: "Shell Waste",
    imageUrl: "https://images.unsplash.com/photo-1567892320421-1c657571ea4a?w=600",
    properties: { fiberContent: "60-70%", moisture: "5-8%", bulkDensity: "100-150 kg/m³" },
    products: [
      {
        id: "gs-1", name: "Activated Carbon", description: "High-surface-area carbon absorbent for water filtration, air purification, and industrial use.",
        imageUrl: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=400",
        difficulty: "Advanced", processSteps: ["Carbonize shells at 400-500°C", "Activate with steam or chemical agents at 800-1000°C", "Wash and neutralize", "Dry and grade by particle size", "Package for specific applications"],
        equipment: ["Carbonization furnace", "Activation kiln", "Washing station", "Grading sieves"], valueEstimate: "$800-2000/ton", environmentalImpact: 5
      },
      {
        id: "gs-2", name: "Fuel Briquettes", description: "Dense fuel blocks from compressed groundnut shells, high calorific value for industrial and domestic use.",
        imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400",
        difficulty: "Easy", processSteps: ["Crush shells to uniform size", "Dry to below 12% moisture", "Feed into briquetting machine", "Compact at high pressure", "Dry and store briquettes"],
        equipment: ["Crusher", "Briquetting press", "Drying area"], valueEstimate: "$50-90/ton", environmentalImpact: 4
      }
    ]
  },
  {
    id: "banana-stems",
    name: "Banana Stems",
    description: "The pseudo-stem of banana plants, discarded after fruit harvest. Rich in fiber with textile and paper-making potential.",
    crop: "Banana",
    season: "Year-round",
    region: "Tropical regions",
    category: "Stem Waste",
    imageUrl: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=600",
    properties: { fiberContent: "5-8% (extractable)", moisture: "90-95%", bulkDensity: "200-300 kg/m³" },
    products: [
      {
        id: "bs-1", name: "Banana Fiber Textiles", description: "Natural fiber extracted from stems for weaving into fabric, rugs, and handicraft products.",
        imageUrl: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400",
        difficulty: "Medium", processSteps: ["Cut stems into strips", "Scrape and extract fibers manually or mechanically", "Wash and dry fibers", "Spin into yarn", "Weave into fabric or craft products"],
        equipment: ["Fiber extraction machine", "Spinning wheel", "Loom"], valueEstimate: "$5-15/kg fiber", environmentalImpact: 4
      },
      {
        id: "bs-2", name: "Biodegradable Packaging", description: "Molded packaging trays and containers from banana stem fiber pulp — fully compostable.",
        imageUrl: "https://images.unsplash.com/photo-1610024062303-e355e94c7a8c?w=400",
        difficulty: "Medium", processSteps: ["Chop stems and extract pulp", "Blend into fiber slurry", "Pour into molds", "Press and dry at 60-80°C", "Trim and quality check"],
        equipment: ["Pulper", "Molds", "Press", "Drying oven"], valueEstimate: "$0.10-0.30/piece", environmentalImpact: 5
      }
    ]
  },
  {
    id: "coffee-grounds",
    name: "Coffee Grounds",
    description: "Spent coffee grounds from beverage production. Rich in nitrogen, oils, and antioxidants with diverse reuse opportunities.",
    crop: "Coffee",
    season: "Year-round",
    region: "Global",
    category: "Processing Waste",
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600",
    properties: { fiberContent: "15-20%", moisture: "55-65%", bulkDensity: "400-500 kg/m³" },
    products: [
      {
        id: "cg-1", name: "Mushroom Growing Medium", description: "Spent coffee grounds as nutrient-rich substrate for growing oyster mushrooms — circular economy at its best.",
        imageUrl: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=400",
        difficulty: "Easy", processSteps: ["Collect fresh grounds (within 24h)", "Pasteurize by heating to 65°C for 1h", "Mix with 10-20% straw", "Inoculate with mushroom spawn", "Incubate in dark for 2-3 weeks", "Fruit in humid, lit conditions"],
        equipment: ["Buckets", "Grow bags", "Spray bottle", "Spawn"], valueEstimate: "$5-15/kg mushrooms", environmentalImpact: 4
      },
      {
        id: "cg-2", name: "Natural Body Scrub", description: "Exfoliating skincare product made from dried coffee grounds, coconut oil, and essential oils.",
        imageUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400",
        difficulty: "Easy", processSteps: ["Dry coffee grounds thoroughly", "Mix with coconut oil (1:1 ratio)", "Add essential oils (optional)", "Package in jars", "Label with ingredients and shelf life"],
        equipment: ["Drying tray", "Mixing bowls", "Jars", "Labels"], valueEstimate: "$3-8/jar", environmentalImpact: 3
      }
    ]
  },
  {
    id: "jute-fiber",
    name: "Jute Fiber Waste",
    description: "Cuttings, rejects, and leftover fibers from jute processing. Strong, biodegradable, and highly versatile natural fiber.",
    crop: "Jute",
    season: "Kharif (Jun-Sep)",
    region: "South Asia, Southeast Asia",
    category: "Fiber Waste",
    imageUrl: "https://images.unsplash.com/photo-1589244159943-460088ed5c39?w=600",
    properties: { fiberContent: "70-80%", moisture: "10-14%", bulkDensity: "150-200 kg/m³" },
    products: [
      {
        id: "jf-1", name: "Jute Shopping Bags", description: "Durable, reusable shopping bags from jute fabric — eco-friendly alternative to plastic bags.",
        imageUrl: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400",
        difficulty: "Easy", processSteps: ["Sort and clean jute fibers", "Card and spin into yarn", "Weave into fabric", "Cut fabric to pattern", "Sew bags with handles", "Add prints or labels"],
        equipment: ["Carding machine", "Spinning frame", "Loom", "Sewing machine"], valueEstimate: "$1-3/bag", environmentalImpact: 4
      },
      {
        id: "jf-2", name: "Geotextile Fabric", description: "Non-woven jute fabric for soil erosion control, landscaping, and construction ground reinforcement.",
        imageUrl: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400",
        difficulty: "Medium", processSteps: ["Prepare jute fiber batt", "Needle-punch or weave into geotextile", "Treat with bitumen for durability (optional)", "Roll and package", "Install on slopes or construction sites"],
        equipment: ["Needle-punch machine", "Treatment tank", "Rolling machine"], valueEstimate: "$2-6/m²", environmentalImpact: 5
      }
    ]
  },
  {
    id: "bamboo-waste",
    name: "Bamboo Waste",
    description: "Off-cuts, shavings, and damaged sections from bamboo harvesting and processing. Fast-growing and highly sustainable resource.",
    crop: "Bamboo",
    season: "Year-round",
    region: "Asia, Africa, Latin America",
    category: "Wood Waste",
    imageUrl: "https://images.unsplash.com/photo-1515511856280-7b23f68d2996?w=600",
    properties: { fiberContent: "45-55%", moisture: "15-25%", bulkDensity: "300-500 kg/m³" },
    products: [
      {
        id: "bw-1", name: "Bamboo Charcoal", description: "High-quality charcoal from bamboo waste — used for cooking, air purification, water filtration, and soil amendment.",
        imageUrl: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=400",
        difficulty: "Medium", processSteps: ["Dry bamboo waste thoroughly", "Load into kiln", "Carbonize at 400-800°C for 4-8h", "Cool slowly", "Crush or leave as pieces", "Package by grade"],
        equipment: ["Carbonization kiln", "Temperature gauge", "Crusher (optional)"], valueEstimate: "$300-600/ton", environmentalImpact: 4
      },
      {
        id: "bw-2", name: "Bamboo Fiber Paper", description: "Premium handmade paper from bamboo fiber pulp — textured, durable, and uniquely beautiful.",
        imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400",
        difficulty: "Medium", processSteps: ["Soak bamboo in water for weeks", "Cook with alkali solution", "Beat into pulp", "Form sheets on screen", "Press and sun-dry", "Smooth with stone"],
        equipment: ["Soaking vat", "Cooking pot", "Beater", "Screen mold", "Press"], valueEstimate: "$2-10/sheet", environmentalImpact: 4
      }
    ]
  },
  {
    id: "palm-oil-waste",
    name: "Palm Oil Waste",
    description: "Empty fruit bunches, palm kernel shells, and fibers from palm oil extraction — massive volumes produced annually.",
    crop: "Oil Palm",
    season: "Year-round",
    region: "Southeast Asia, West Africa",
    category: "Processing Waste",
    imageUrl: "https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=600",
    properties: { fiberContent: "30-40%", moisture: "60-70%", bulkDensity: "150-250 kg/m³" },
    products: [
      {
        id: "pw-1", name: "Biomass Fuel Pellets", description: "Compressed fuel from palm waste fiber and shells — high energy density for industrial boilers.",
        imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400",
        difficulty: "Medium", processSteps: ["Shred palm waste", "Dry to below 15% moisture", "Grind to uniform particle size", "Pelletize with pellet press", "Cool and screen pellets", "Bag for distribution"],
        equipment: ["Shredder", "Dryer", "Hammer mill", "Pellet press", "Cooler"], valueEstimate: "$80-120/ton", environmentalImpact: 4
      },
      {
        id: "pw-2", name: "Organic Fertilizer", description: "Composted palm waste as nutrient-rich organic fertilizer, reducing chemical fertilizer dependency.",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
        difficulty: "Easy", processSteps: ["Shred empty fruit bunches", "Mix with palm oil mill effluent", "Pile in windrows", "Turn every 1-2 weeks", "Mature for 2-3 months", "Screen and bag"],
        equipment: ["Shredder", "Windrow turner", "Screening machine"], valueEstimate: "$40-80/ton", environmentalImpact: 5
      }
    ]
  },
  {
    id: "cassava-peels",
    name: "Cassava Peels",
    description: "Outer skin and cortex of cassava tubers, removed during processing. High in starch and fiber with feed and fuel potential.",
    crop: "Cassava",
    season: "Year-round",
    region: "Africa, South America, Asia",
    category: "Peel Waste",
    imageUrl: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600",
    properties: { fiberContent: "10-15%", moisture: "70-80%", bulkDensity: "300-400 kg/m³" },
    products: [
      {
        id: "cp-1", name: "Animal Feed", description: "Dried and fermented cassava peels as nutritious livestock feed supplement, especially for cattle and poultry.",
        imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400",
        difficulty: "Easy", processSteps: ["Wash peels thoroughly", "Sun-dry for 3-5 days or use dryer", "Grind to meal", "Ferment with yeast/probiotics (optional)", "Mix with other feed ingredients at 20-30%"],
        equipment: ["Washing station", "Drying racks/solar dryer", "Grinder", "Mixing equipment"], valueEstimate: "$30-50/ton", environmentalImpact: 3
      },
      {
        id: "cp-2", name: "Bioethanol", description: "Fermentable starch in cassava peels converted to ethanol fuel — promising renewable energy source.",
        imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400",
        difficulty: "Advanced", processSteps: ["Wash and size-reduce peels", "Hydrolyze starch with enzymes", "Ferment with yeast at 30-35°C", "Distill to 95% ethanol", "Dehydrate for fuel-grade quality"],
        equipment: ["Hydrolysis tank", "Fermentation vessels", "Distillation column", "Dehydration unit"], valueEstimate: "$0.50-0.80/liter", environmentalImpact: 4
      }
    ]
  },
  {
    id: "wood-chips",
    name: "Wood Chips & Sawdust",
    description: "Small pieces and fine particles from timber processing. Abundant, versatile, and widely available across all regions.",
    crop: "Timber/Forestry",
    season: "Year-round",
    region: "Global",
    category: "Wood Waste",
    imageUrl: "https://images.unsplash.com/photo-1520962922320-2038eebab146?w=600",
    properties: { fiberContent: "50-60%", moisture: "30-50%", bulkDensity: "200-300 kg/m³" },
    products: [
      {
        id: "wc-1", name: "Compressed Wood Pellets", description: "High-energy fuel pellets from compressed sawdust — clean-burning, standardized, and globally traded.",
        imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400",
        difficulty: "Medium", processSteps: ["Dry sawdust to 10-12% moisture", "Screen for uniform particle size", "Compress in pellet mill at high pressure", "Cool pellets", "Screen and bag"],
        equipment: ["Rotary dryer", "Hammer mill", "Pellet mill", "Cooler", "Bagger"], valueEstimate: "$100-180/ton", environmentalImpact: 4
      },
      {
        id: "wc-2", name: "Garden Mulch & Pathways", description: "Decorative and functional ground cover for gardens, playgrounds, and walking paths.",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
        difficulty: "Easy", processSteps: ["Screen wood chips for uniform size", "Color with natural dyes (optional)", "Bag or deliver in bulk", "Spread 2-4 inches deep", "Top up annually"],
        equipment: ["Screening machine", "Dyeing vat (optional)", "Bagging machine"], valueEstimate: "$20-50/cubic yard", environmentalImpact: 3
      }
    ]
  },
  {
    id: "soybean-hulls",
    name: "Soybean Hulls",
    description: "Outer coating of soybeans removed during oil extraction. High in fiber, low in fat — excellent feed ingredient.",
    crop: "Soybean",
    season: "Kharif (Sep-Nov)",
    region: "Americas, Asia",
    category: "Shell Waste",
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
    properties: { fiberContent: "35-40%", moisture: "8-12%", bulkDensity: "250-350 kg/m³" },
    products: [
      {
        id: "sh-1", name: "Livestock Feed Supplement", description: "High-fiber, low-cost feed supplement for cattle and dairy animals — excellent digestibility.",
        imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400",
        difficulty: "Easy", processSteps: ["Clean hulls of debris", "Grind to desired particle size", "Mix with other feed ingredients", "Pelletize for easy handling (optional)", "Store in dry conditions"],
        equipment: ["Grinder", "Mixer", "Pellet press (optional)"], valueEstimate: "$100-150/ton", environmentalImpact: 3
      },
      {
        id: "sh-2", name: "Biodegradable Pots", description: "Molded plant pots from soybean hull fiber — decomposes directly in soil when planted.",
        imageUrl: "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?w=400",
        difficulty: "Medium", processSteps: ["Grind hulls to fine fiber", "Mix with water and natural binder", "Mold into pot shapes", "Press and dry at 80-100°C", "Trim and stack"],
        equipment: ["Grinder", "Mixer", "Pot molds", "Press", "Drying oven"], valueEstimate: "$0.20-0.50/pot", environmentalImpact: 5
      }
    ]
  },
  {
    id: "paddy-straw",
    name: "Paddy Straw",
    description: "Straw remaining after paddy rice harvest. Massive quantities available, often burned causing severe air pollution.",
    crop: "Paddy Rice",
    season: "Kharif (Oct-Dec)",
    region: "South & Southeast Asia",
    category: "Stalk Residue",
    imageUrl: "https://images.unsplash.com/photo-1536304993881-460e135d3e52?w=600",
    properties: { fiberContent: "30-40%", moisture: "15-25%", bulkDensity: "40-60 kg/m³" },
    products: [
      {
        id: "ps-1", name: "Straw Board Panels", description: "Compressed panels from paddy straw for interior walls, ceilings, and furniture — formaldehyde-free options available.",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400",
        difficulty: "Advanced", processSteps: ["Collect and clean straw", "Chop to uniform length", "Apply MDI or bio-based resin", "Form mat and hot press", "Trim and sand to finish"],
        equipment: ["Chopper", "Resin applicator", "Hot press", "Trimmer", "Sander"], valueEstimate: "$100-250/panel", environmentalImpact: 5
      },
      {
        id: "ps-2", name: "Vermicompost", description: "High-quality organic fertilizer produced by earthworms feeding on decomposed paddy straw.",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
        difficulty: "Easy", processSteps: ["Chop and partially decompose straw for 2-3 weeks", "Set up vermicompost bed with bedding", "Add earthworms (Eisenia fetida)", "Feed with pre-decomposed straw", "Harvest vermicompost after 45-60 days"],
        equipment: ["Vermicompost beds", "Shade structure", "Sieve for harvesting"], valueEstimate: "$60-120/ton", environmentalImpact: 5
      }
    ]
  }
];

export const getWasteById = (id: string) => wasteTypes.find(w => w.id === id);

export const getUniqueCategories = () => [...new Set(wasteTypes.map(w => w.category))];
export const getUniqueCrops = () => [...new Set(wasteTypes.map(w => w.crop))];
export const getUniqueRegions = () => [...new Set(wasteTypes.map(w => w.region))];
