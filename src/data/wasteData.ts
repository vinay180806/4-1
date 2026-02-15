// Waste type images
import riceHuskImg from "@/assets/waste/rice-husk.jpg";
import coconutCoirImg from "@/assets/waste/coconut-coir.jpg";
import sugarcaneBagasseImg from "@/assets/waste/sugarcane-bagasse.jpg";
import wheatStrawImg from "@/assets/waste/wheat-straw.jpg";
import cornStoverImg from "@/assets/waste/corn-stover.jpg";
import cottonStalksImg from "@/assets/waste/cotton-stalks.jpg";
import groundnutShellsImg from "@/assets/waste/groundnut-shells.jpg";
import bananaStemsImg from "@/assets/waste/banana-stems.jpg";
import coffeeGroundsImg from "@/assets/waste/coffee-grounds.jpg";
import juteFiberImg from "@/assets/waste/jute-fiber.jpg";
import bambooWasteImg from "@/assets/waste/bamboo-waste.jpg";
import palmOilWasteImg from "@/assets/waste/palm-oil-waste.jpg";
import cassavaPeelsImg from "@/assets/waste/cassava-peels.jpg";
import woodChipsImg from "@/assets/waste/wood-chips.jpg";
import soybeanHullsImg from "@/assets/waste/soybean-hulls.jpg";
import paddyStrawImg from "@/assets/waste/paddy-straw.jpg";
import mangoSeedsImg from "@/assets/waste/mango-seeds.jpg";
import tobaccoStalksImg from "@/assets/waste/tobacco-stalks.jpg";
import mustardStalksImg from "@/assets/waste/mustard-stalks.jpg";
import arecaNutHuskImg from "@/assets/waste/areca-nut-husk.jpg";

// Product images
import rhaCementImg from "@/assets/products/rha-cement.jpg";
import biofuelBriquettesImg from "@/assets/products/biofuel-briquettes.jpg";
import coirRopeImg from "@/assets/products/coir-rope.jpg";
import coirGrowingMediumImg from "@/assets/products/coir-growing-medium.jpg";
import bagassePaperImg from "@/assets/products/bagasse-paper.jpg";
import biodegradablePlatesImg from "@/assets/products/biodegradable-plates.jpg";
import strawBaleConstructionImg from "@/assets/products/straw-bale-construction.jpg";
import mushroomSubstrateImg from "@/assets/products/mushroom-substrate.jpg";
import animalBeddingImg from "@/assets/products/animal-bedding.jpg";
import biocharImg from "@/assets/products/biochar.jpg";
import mdfBoardImg from "@/assets/products/mdf-board.jpg";
import compostImg from "@/assets/products/compost.jpg";
import activatedCarbonImg from "@/assets/products/activated-carbon.jpg";
import bananaFiberTextileImg from "@/assets/products/banana-fiber-textile.jpg";
import biodegradablePackagingImg from "@/assets/products/biodegradable-packaging.jpg";
import coffeeScrubImg from "@/assets/products/coffee-scrub.jpg";
import juteBagImg from "@/assets/products/jute-bag.jpg";
import geotextileImg from "@/assets/products/geotextile.jpg";
import woodPelletsImg from "@/assets/products/wood-pellets.jpg";
import gardenMulchImg from "@/assets/products/garden-mulch.jpg";
import livestockFeedImg from "@/assets/products/livestock-feed.jpg";
import biodegradablePotsImg from "@/assets/products/biodegradable-pots.jpg";
import strawBoardImg from "@/assets/products/straw-board.jpg";
import vermicompostImg from "@/assets/products/vermicompost.jpg";
import organicFertilizerImg from "@/assets/products/organic-fertilizer.jpg";
import bioethanolImg from "@/assets/products/bioethanol.jpg";
import mangoButterImg from "@/assets/products/mango-butter.jpg";
import pectinImg from "@/assets/products/pectin.jpg";
import fiberMatImg from "@/assets/products/fiber-mat.jpg";
import insulationImg from "@/assets/products/insulation.jpg";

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
  environmentalImpact: number;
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
    imageUrl: riceHuskImg,
    properties: { fiberContent: "35-45%", moisture: "8-10%", bulkDensity: "100-120 kg/m³" },
    products: [
      {
        id: "rh-1", name: "Rice Husk Ash (RHA) Cement", description: "High-silica ash used as a pozzolanic material in concrete, replacing up to 20% of Portland cement.",
        imageUrl: rhaCementImg,
        difficulty: "Advanced", processSteps: ["Collect and clean rice husks", "Burn in controlled kiln at 500-700°C", "Grind ash to fine powder", "Mix with cement at 10-20% ratio", "Test for compressive strength"],
        equipment: ["Controlled combustion kiln", "Ball mill/grinder", "Sieve set"], valueEstimate: "$50-80/ton", environmentalImpact: 5
      },
      {
        id: "rh-2", name: "Particle Board", description: "Compressed boards made from rice husk particles bonded with resin, used for furniture and interior panels.",
        imageUrl: mdfBoardImg,
        difficulty: "Medium", processSteps: ["Dry and size rice husks", "Mix with urea-formaldehyde resin (8-12%)", "Form mat and cold press", "Hot press at 150-180°C", "Trim and sand"],
        equipment: ["Hammer mill", "Mixer", "Hot press machine", "Sander"], valueEstimate: "$120-200/sheet", environmentalImpact: 4
      },
      {
        id: "rh-3", name: "Biofuel Briquettes", description: "Compressed fuel blocks as a clean-burning alternative to firewood and coal for cooking and heating.",
        imageUrl: biofuelBriquettesImg,
        difficulty: "Easy", processSteps: ["Collect and dry rice husks to <15% moisture", "Feed into briquetting press", "Compress at high pressure", "Air dry briquettes for 24-48h", "Package for sale"],
        equipment: ["Briquetting press", "Moisture meter", "Drying area"], valueEstimate: "$40-60/ton", environmentalImpact: 4
      },
      {
        id: "rh-4", name: "Thermal Insulation Panels", description: "Lightweight insulation boards from compressed rice husks for energy-efficient building construction.",
        imageUrl: insulationImg,
        difficulty: "Medium", processSteps: ["Clean and dry husks", "Mix with natural binder (starch/clay)", "Press into panel molds", "Cure at moderate heat", "Cut to standard sizes"],
        equipment: ["Mixer", "Panel press", "Curing oven", "Cutter"], valueEstimate: "$80-150/m²", environmentalImpact: 5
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
    imageUrl: coconutCoirImg,
    properties: { fiberContent: "60-70%", moisture: "15-20%", bulkDensity: "70-100 kg/m³" },
    products: [
      {
        id: "cc-1", name: "Coir Rope & Twine", description: "Strong, durable rope made from coconut fiber, used in agriculture, fishing, and handicrafts.",
        imageUrl: coirRopeImg,
        difficulty: "Easy", processSteps: ["Soak coir in water for 2-3 days", "Beat and separate long fibers", "Spin fibers into yarn using spinning wheel", "Twist multiple yarns into rope", "Dry and treat"],
        equipment: ["Soaking pit", "Spinning wheel", "Rope-making machine"], valueEstimate: "$2-5/meter", environmentalImpact: 3
      },
      {
        id: "cc-2", name: "Coir Growing Medium", description: "Sustainable peat replacement for horticulture. Excellent water retention and aeration for plant growth.",
        imageUrl: coirGrowingMediumImg,
        difficulty: "Easy", processSteps: ["Shred and wash coir to remove salt", "Buffer with calcium nitrate solution", "Dry to appropriate moisture", "Compress into blocks or bag loose", "Label with pH/EC values"],
        equipment: ["Shredder", "Washing station", "Compression machine"], valueEstimate: "$80-150/ton", environmentalImpact: 5
      },
      {
        id: "cc-3", name: "Coir Door Mats", description: "Durable, natural fiber doormats woven from coir — attractive, weather-resistant, and biodegradable.",
        imageUrl: fiberMatImg,
        difficulty: "Easy", processSteps: ["Separate and clean long coir fibers", "Dye fibers if desired", "Weave on loom into mat pattern", "Trim and bind edges", "Attach backing if needed"],
        equipment: ["Loom", "Dye vats", "Trimming tools"], valueEstimate: "$5-15/mat", environmentalImpact: 3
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
    imageUrl: sugarcaneBagasseImg,
    properties: { fiberContent: "45-55%", moisture: "45-50%", bulkDensity: "120-150 kg/m³" },
    products: [
      {
        id: "sb-1", name: "Bagasse Paper & Cardboard", description: "Eco-friendly paper and packaging material made from bagasse pulp, reducing dependency on wood pulp.",
        imageUrl: bagassePaperImg,
        difficulty: "Advanced", processSteps: ["Depith bagasse and wash", "Cook in chemical pulping solution", "Bleach pulp if needed", "Form paper sheets on wire mesh", "Press and dry"],
        equipment: ["Pulping digester", "Bleaching unit", "Paper forming machine", "Press & dryer"], valueEstimate: "$200-400/ton", environmentalImpact: 5
      },
      {
        id: "sb-2", name: "Biodegradable Plates & Cups", description: "Disposable tableware molded from bagasse pulp. Compostable alternative to plastic and styrofoam.",
        imageUrl: biodegradablePlatesImg,
        difficulty: "Medium", processSteps: ["Prepare bagasse pulp", "Mix with water to slurry", "Mold in heated press (200°C)", "Trim and inspect", "Stack and package"],
        equipment: ["Pulp mixer", "Molding press", "Trimming station"], valueEstimate: "$0.05-0.15/piece", environmentalImpact: 5
      },
      {
        id: "sb-3", name: "Bioethanol Fuel", description: "Cellulosic ethanol produced from bagasse fermentation — second-generation biofuel with high energy yield.",
        imageUrl: bioethanolImg,
        difficulty: "Advanced", processSteps: ["Pre-treat bagasse with acid/alkali", "Enzymatically hydrolyze cellulose", "Ferment sugars with specialized yeast", "Distill to 95% ethanol", "Dehydrate for fuel grade"],
        equipment: ["Pre-treatment reactor", "Enzyme dosing system", "Fermentation tanks", "Distillation column"], valueEstimate: "$0.60-1.00/liter", environmentalImpact: 5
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
    imageUrl: wheatStrawImg,
    properties: { fiberContent: "35-40%", moisture: "10-15%", bulkDensity: "60-80 kg/m³" },
    products: [
      {
        id: "ws-1", name: "Straw Bale Construction", description: "Load-bearing or infill building material. Excellent thermal insulation with very low carbon footprint.",
        imageUrl: strawBaleConstructionImg,
        difficulty: "Medium", processSteps: ["Bale straw tightly", "Stack bales in wall formation", "Pin with wooden/bamboo stakes", "Apply lime or clay plaster", "Finish with protective render"],
        equipment: ["Baling machine", "Stakes", "Plastering tools"], valueEstimate: "$5-15/bale", environmentalImpact: 5
      },
      {
        id: "ws-2", name: "Mushroom Growing Substrate", description: "Pasteurized straw as a growing medium for oyster, shiitake, and other mushroom varieties.",
        imageUrl: mushroomSubstrateImg,
        difficulty: "Easy", processSteps: ["Chop straw to 2-4 inch lengths", "Pasteurize in hot water (65-80°C) for 1-2h", "Drain and cool", "Mix with mushroom spawn", "Pack into grow bags and incubate"],
        equipment: ["Chopper", "Pasteurization drum", "Grow bags"], valueEstimate: "$3-8/kg mushrooms", environmentalImpact: 4
      },
      {
        id: "ws-3", name: "Straw Particle Board", description: "Engineered panels from compressed wheat straw fibers — formaldehyde-free alternative to traditional particle boards.",
        imageUrl: strawBoardImg,
        difficulty: "Advanced", processSteps: ["Chop straw to uniform lengths", "Apply MDI resin binder", "Form into mat layers", "Hot press at 180-200°C", "Trim, sand, and grade"],
        equipment: ["Chopper", "Resin applicator", "Hot press", "Sander"], valueEstimate: "$100-250/panel", environmentalImpact: 5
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
    imageUrl: cornStoverImg,
    properties: { fiberContent: "40-50%", moisture: "15-20%", bulkDensity: "50-80 kg/m³" },
    products: [
      {
        id: "cs-1", name: "Animal Bedding", description: "Chopped corn stover as absorbent, comfortable bedding for livestock — cost-effective and compostable.",
        imageUrl: animalBeddingImg,
        difficulty: "Easy", processSteps: ["Chop stover to 4-6 inch lengths", "Dry to below 15% moisture", "Bag or store in dry area", "Spread in animal stalls 4-6 inches deep", "Replace weekly and compost used bedding"],
        equipment: ["Chopper/shredder", "Storage barn"], valueEstimate: "$20-40/ton", environmentalImpact: 3
      },
      {
        id: "cs-2", name: "Biochar", description: "Carbon-rich charcoal produced by pyrolysis, used as soil amendment to improve fertility and sequester carbon.",
        imageUrl: biocharImg,
        difficulty: "Advanced", processSteps: ["Dry corn stover thoroughly", "Load into pyrolysis kiln", "Heat to 300-700°C in low-oxygen environment", "Cool and crush to desired size", "Apply to soil at 5-20 tons/hectare"],
        equipment: ["Pyrolysis kiln", "Temperature monitor", "Crusher"], valueEstimate: "$200-500/ton", environmentalImpact: 5
      },
      {
        id: "cs-3", name: "Cellulosic Bioethanol", description: "Second-generation biofuel from corn stover cellulose, reducing dependency on food-crop ethanol.",
        imageUrl: bioethanolImg,
        difficulty: "Advanced", processSteps: ["Collect and bale stover", "Pre-treat with dilute acid", "Enzymatic saccharification", "Ferment C5 and C6 sugars", "Distill and dehydrate"],
        equipment: ["Pre-treatment reactor", "Enzyme dosing", "Fermenters", "Distillation column"], valueEstimate: "$0.50-0.90/liter", environmentalImpact: 5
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
    imageUrl: cottonStalksImg,
    properties: { fiberContent: "40-50%", moisture: "10-15%", bulkDensity: "80-100 kg/m³" },
    products: [
      {
        id: "cts-1", name: "Medium Density Fiberboard (MDF)", description: "Engineered wood panels made from cotton stalk fibers, used in furniture, cabinets, and interior paneling.",
        imageUrl: mdfBoardImg,
        difficulty: "Advanced", processSteps: ["Chip cotton stalks", "Defibrate in refiner", "Mix fibers with resin binder", "Form into mats", "Hot press at 170-200°C", "Cool, trim, and sand"],
        equipment: ["Chipper", "Refiner", "Resin mixer", "Hot press", "Sander"], valueEstimate: "$150-300/sheet", environmentalImpact: 4
      },
      {
        id: "cts-2", name: "Compost & Mulch", description: "Decomposed cotton stalks as nutrient-rich soil conditioner and weed-suppressing mulch.",
        imageUrl: compostImg,
        difficulty: "Easy", processSteps: ["Shred stalks into small pieces", "Create compost pile with green materials", "Maintain moisture at 50-60%", "Turn pile every 2 weeks", "Mature in 3-4 months"],
        equipment: ["Shredder", "Compost bins", "Moisture meter"], valueEstimate: "$30-60/ton", environmentalImpact: 4
      },
      {
        id: "cts-3", name: "Biofuel Briquettes", description: "Dense fuel blocks from compressed cotton stalks — high calorific value for industrial and domestic heating.",
        imageUrl: biofuelBriquettesImg,
        difficulty: "Easy", processSteps: ["Shred stalks to uniform size", "Dry to 10-12% moisture", "Feed into briquetting press", "Compress at high pressure", "Cool and package"],
        equipment: ["Shredder", "Dryer", "Briquetting press"], valueEstimate: "$45-75/ton", environmentalImpact: 4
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
    imageUrl: groundnutShellsImg,
    properties: { fiberContent: "60-70%", moisture: "5-8%", bulkDensity: "100-150 kg/m³" },
    products: [
      {
        id: "gs-1", name: "Activated Carbon", description: "High-surface-area carbon absorbent for water filtration, air purification, and industrial use.",
        imageUrl: activatedCarbonImg,
        difficulty: "Advanced", processSteps: ["Carbonize shells at 400-500°C", "Activate with steam or chemical agents at 800-1000°C", "Wash and neutralize", "Dry and grade by particle size", "Package for specific applications"],
        equipment: ["Carbonization furnace", "Activation kiln", "Washing station", "Grading sieves"], valueEstimate: "$800-2000/ton", environmentalImpact: 5
      },
      {
        id: "gs-2", name: "Fuel Briquettes", description: "Dense fuel blocks from compressed groundnut shells, high calorific value for industrial and domestic use.",
        imageUrl: biofuelBriquettesImg,
        difficulty: "Easy", processSteps: ["Crush shells to uniform size", "Dry to below 12% moisture", "Feed into briquetting machine", "Compact at high pressure", "Dry and store briquettes"],
        equipment: ["Crusher", "Briquetting press", "Drying area"], valueEstimate: "$50-90/ton", environmentalImpact: 4
      },
      {
        id: "gs-3", name: "Biodegradable Pots", description: "Seedling pots from compressed groundnut shell fiber that decompose when planted directly in soil.",
        imageUrl: biodegradablePotsImg,
        difficulty: "Medium", processSteps: ["Grind shells to fiber", "Mix with water and starch binder", "Mold into pot shapes", "Press and dry at 80°C", "Trim and stack"],
        equipment: ["Grinder", "Mixer", "Pot molds", "Drying oven"], valueEstimate: "$0.15-0.40/pot", environmentalImpact: 5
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
    imageUrl: bananaStemsImg,
    properties: { fiberContent: "5-8% (extractable)", moisture: "90-95%", bulkDensity: "200-300 kg/m³" },
    products: [
      {
        id: "bs-1", name: "Banana Fiber Textiles", description: "Natural fiber extracted from stems for weaving into fabric, rugs, and handicraft products.",
        imageUrl: bananaFiberTextileImg,
        difficulty: "Medium", processSteps: ["Cut stems into strips", "Scrape and extract fibers manually or mechanically", "Wash and dry fibers", "Spin into yarn", "Weave into fabric or craft products"],
        equipment: ["Fiber extraction machine", "Spinning wheel", "Loom"], valueEstimate: "$5-15/kg fiber", environmentalImpact: 4
      },
      {
        id: "bs-2", name: "Biodegradable Packaging", description: "Molded packaging trays and containers from banana stem fiber pulp — fully compostable.",
        imageUrl: biodegradablePackagingImg,
        difficulty: "Medium", processSteps: ["Chop stems and extract pulp", "Blend into fiber slurry", "Pour into molds", "Press and dry at 60-80°C", "Trim and quality check"],
        equipment: ["Pulper", "Molds", "Press", "Drying oven"], valueEstimate: "$0.10-0.30/piece", environmentalImpact: 5
      },
      {
        id: "bs-3", name: "Organic Fertilizer", description: "Composted banana stems as potassium-rich organic fertilizer ideal for fruit and vegetable crops.",
        imageUrl: organicFertilizerImg,
        difficulty: "Easy", processSteps: ["Chop stems into small pieces", "Mix with cow dung and dry leaves", "Pile in compost pit", "Turn every 10 days", "Ready in 2-3 months"],
        equipment: ["Chopper", "Compost pit", "Turning tools"], valueEstimate: "$25-50/ton", environmentalImpact: 4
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
    imageUrl: coffeeGroundsImg,
    properties: { fiberContent: "15-20%", moisture: "55-65%", bulkDensity: "400-500 kg/m³" },
    products: [
      {
        id: "cg-1", name: "Mushroom Growing Medium", description: "Spent coffee grounds as nutrient-rich substrate for growing oyster mushrooms — circular economy at its best.",
        imageUrl: mushroomSubstrateImg,
        difficulty: "Easy", processSteps: ["Collect fresh grounds (within 24h)", "Pasteurize by heating to 65°C for 1h", "Mix with 10-20% straw", "Inoculate with mushroom spawn", "Incubate in dark for 2-3 weeks", "Fruit in humid, lit conditions"],
        equipment: ["Buckets", "Grow bags", "Spray bottle", "Spawn"], valueEstimate: "$5-15/kg mushrooms", environmentalImpact: 4
      },
      {
        id: "cg-2", name: "Natural Body Scrub", description: "Exfoliating skincare product made from dried coffee grounds, coconut oil, and essential oils.",
        imageUrl: coffeeScrubImg,
        difficulty: "Easy", processSteps: ["Dry coffee grounds thoroughly", "Mix with coconut oil (1:1 ratio)", "Add essential oils (optional)", "Package in jars", "Label with ingredients and shelf life"],
        equipment: ["Drying tray", "Mixing bowls", "Jars", "Labels"], valueEstimate: "$3-8/jar", environmentalImpact: 3
      },
      {
        id: "cg-3", name: "Garden Compost Additive", description: "Nitrogen-rich addition to compost bins — accelerates decomposition and enriches finished compost.",
        imageUrl: compostImg,
        difficulty: "Easy", processSteps: ["Collect and dry grounds lightly", "Add to compost bin in thin layers", "Mix with brown materials (leaves, cardboard)", "Maintain moisture and turn regularly", "Harvest compost in 2-4 months"],
        equipment: ["Compost bin", "Pitchfork", "Watering can"], valueEstimate: "$10-25/bag", environmentalImpact: 4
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
    imageUrl: juteFiberImg,
    properties: { fiberContent: "70-80%", moisture: "10-14%", bulkDensity: "150-200 kg/m³" },
    products: [
      {
        id: "jf-1", name: "Jute Shopping Bags", description: "Durable, reusable shopping bags from jute fabric — eco-friendly alternative to plastic bags.",
        imageUrl: juteBagImg,
        difficulty: "Easy", processSteps: ["Sort and clean jute fibers", "Card and spin into yarn", "Weave into fabric", "Cut fabric to pattern", "Sew bags with handles", "Add prints or labels"],
        equipment: ["Carding machine", "Spinning frame", "Loom", "Sewing machine"], valueEstimate: "$1-3/bag", environmentalImpact: 4
      },
      {
        id: "jf-2", name: "Geotextile Fabric", description: "Non-woven jute fabric for soil erosion control, landscaping, and construction ground reinforcement.",
        imageUrl: geotextileImg,
        difficulty: "Medium", processSteps: ["Prepare jute fiber batt", "Needle-punch or weave into geotextile", "Treat with bitumen for durability (optional)", "Roll and package", "Install on slopes or construction sites"],
        equipment: ["Needle-punch machine", "Treatment tank", "Rolling machine"], valueEstimate: "$2-6/m²", environmentalImpact: 5
      },
      {
        id: "jf-3", name: "Decorative Wall Panels", description: "Pressed jute fiber panels for interior decoration — natural aesthetic, sound-absorbing, biodegradable.",
        imageUrl: strawBoardImg,
        difficulty: "Medium", processSteps: ["Clean and align jute fibers", "Apply eco-friendly resin", "Press in heated mold", "Cool and demold", "Sand and finish surface"],
        equipment: ["Fiber aligner", "Resin applicator", "Hot press", "Sander"], valueEstimate: "$15-40/panel", environmentalImpact: 4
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
    imageUrl: bambooWasteImg,
    properties: { fiberContent: "45-55%", moisture: "15-25%", bulkDensity: "300-500 kg/m³" },
    products: [
      {
        id: "bw-1", name: "Bamboo Charcoal", description: "High-quality charcoal from bamboo waste — used for cooking, air purification, water filtration, and soil amendment.",
        imageUrl: biocharImg,
        difficulty: "Medium", processSteps: ["Dry bamboo waste thoroughly", "Load into kiln", "Carbonize at 400-800°C for 4-8h", "Cool slowly", "Crush or leave as pieces", "Package by grade"],
        equipment: ["Carbonization kiln", "Temperature gauge", "Crusher (optional)"], valueEstimate: "$300-600/ton", environmentalImpact: 4
      },
      {
        id: "bw-2", name: "Bamboo Fiber Paper", description: "Premium handmade paper from bamboo fiber pulp — textured, durable, and uniquely beautiful.",
        imageUrl: bagassePaperImg,
        difficulty: "Medium", processSteps: ["Soak bamboo in water for weeks", "Cook with alkali solution", "Beat into pulp", "Form sheets on screen", "Press and sun-dry", "Smooth with stone"],
        equipment: ["Soaking vat", "Cooking pot", "Beater", "Screen mold", "Press"], valueEstimate: "$2-10/sheet", environmentalImpact: 4
      },
      {
        id: "bw-3", name: "Bamboo Vinegar", description: "Liquid byproduct of bamboo charcoal production — used as natural pesticide, soil conditioner, and deodorizer.",
        imageUrl: bioethanolImg,
        difficulty: "Medium", processSteps: ["Collect smoke condensate during charcoal production", "Let settle for 3-6 months", "Separate into three layers", "Filter middle layer (vinegar)", "Bottle and label"],
        equipment: ["Condensation pipe", "Collection tanks", "Settling containers", "Filters"], valueEstimate: "$5-15/liter", environmentalImpact: 4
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
    imageUrl: palmOilWasteImg,
    properties: { fiberContent: "30-40%", moisture: "60-70%", bulkDensity: "150-250 kg/m³" },
    products: [
      {
        id: "pw-1", name: "Biomass Fuel Pellets", description: "Compressed fuel from palm waste fiber and shells — high energy density for industrial boilers.",
        imageUrl: woodPelletsImg,
        difficulty: "Medium", processSteps: ["Shred palm waste", "Dry to below 15% moisture", "Grind to uniform particle size", "Pelletize with pellet press", "Cool and screen pellets", "Bag for distribution"],
        equipment: ["Shredder", "Dryer", "Hammer mill", "Pellet press", "Cooler"], valueEstimate: "$80-120/ton", environmentalImpact: 4
      },
      {
        id: "pw-2", name: "Organic Fertilizer", description: "Composted palm waste as nutrient-rich organic fertilizer, reducing chemical fertilizer dependency.",
        imageUrl: organicFertilizerImg,
        difficulty: "Easy", processSteps: ["Shred empty fruit bunches", "Mix with palm oil mill effluent", "Pile in windrows", "Turn every 1-2 weeks", "Mature for 2-3 months", "Screen and bag"],
        equipment: ["Shredder", "Windrow turner", "Screening machine"], valueEstimate: "$40-80/ton", environmentalImpact: 5
      },
      {
        id: "pw-3", name: "Fiber Mattress Padding", description: "Natural mattress and cushion filling from processed palm fiber — hypoallergenic and breathable.",
        imageUrl: insulationImg,
        difficulty: "Medium", processSteps: ["Clean and separate palm fibers", "Treat with anti-microbial solution", "Card into uniform layers", "Needle-punch for structure", "Cut to mattress sizes"],
        equipment: ["Fiber separator", "Treatment tank", "Carding machine", "Needle punch"], valueEstimate: "$100-200/mattress", environmentalImpact: 3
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
    imageUrl: cassavaPeelsImg,
    properties: { fiberContent: "10-15%", moisture: "70-80%", bulkDensity: "300-400 kg/m³" },
    products: [
      {
        id: "cp-1", name: "Animal Feed", description: "Dried and fermented cassava peels as nutritious livestock feed supplement, especially for cattle and poultry.",
        imageUrl: livestockFeedImg,
        difficulty: "Easy", processSteps: ["Wash peels thoroughly", "Sun-dry for 3-5 days or use dryer", "Grind to meal", "Ferment with yeast/probiotics (optional)", "Mix with other feed ingredients at 20-30%"],
        equipment: ["Washing station", "Drying racks/solar dryer", "Grinder", "Mixing equipment"], valueEstimate: "$30-50/ton", environmentalImpact: 3
      },
      {
        id: "cp-2", name: "Bioethanol", description: "Fermentable starch in cassava peels converted to ethanol fuel — promising renewable energy source.",
        imageUrl: bioethanolImg,
        difficulty: "Advanced", processSteps: ["Wash and size-reduce peels", "Hydrolyze starch with enzymes", "Ferment with yeast at 30-35°C", "Distill to 95% ethanol", "Dehydrate for fuel-grade quality"],
        equipment: ["Hydrolysis tank", "Fermentation vessels", "Distillation column", "Dehydration unit"], valueEstimate: "$0.50-0.80/liter", environmentalImpact: 4
      },
      {
        id: "cp-3", name: "Biogas", description: "Methane-rich biogas from anaerobic digestion of cassava peels — clean cooking fuel and electricity generation.",
        imageUrl: bioethanolImg,
        difficulty: "Medium", processSteps: ["Chop peels to small pieces", "Load into biodigester with water", "Maintain anaerobic conditions", "Collect gas in storage bag", "Use for cooking or generator"],
        equipment: ["Biodigester", "Gas storage bag", "Gas stove/generator", "pH meter"], valueEstimate: "$0.30-0.60/m³ gas", environmentalImpact: 5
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
    imageUrl: woodChipsImg,
    properties: { fiberContent: "50-60%", moisture: "30-50%", bulkDensity: "200-300 kg/m³" },
    products: [
      {
        id: "wc-1", name: "Compressed Wood Pellets", description: "High-energy fuel pellets from compressed sawdust — clean-burning, standardized, and globally traded.",
        imageUrl: woodPelletsImg,
        difficulty: "Medium", processSteps: ["Dry sawdust to 10-12% moisture", "Screen for uniform particle size", "Compress in pellet mill at high pressure", "Cool pellets", "Screen and bag"],
        equipment: ["Rotary dryer", "Hammer mill", "Pellet mill", "Cooler", "Bagger"], valueEstimate: "$100-180/ton", environmentalImpact: 4
      },
      {
        id: "wc-2", name: "Garden Mulch & Pathways", description: "Decorative and functional ground cover for gardens, playgrounds, and walking paths.",
        imageUrl: gardenMulchImg,
        difficulty: "Easy", processSteps: ["Screen wood chips for uniform size", "Color with natural dyes (optional)", "Bag or deliver in bulk", "Spread 2-4 inches deep", "Top up annually"],
        equipment: ["Screening machine", "Dyeing vat (optional)", "Bagging machine"], valueEstimate: "$20-50/cubic yard", environmentalImpact: 3
      },
      {
        id: "wc-3", name: "Particle Board", description: "Engineered wood panels from bonded wood particles — widely used in furniture and construction.",
        imageUrl: mdfBoardImg,
        difficulty: "Medium", processSteps: ["Dry chips to 5-8% moisture", "Screen and classify particles", "Mix with resin adhesive", "Form mat and pre-press", "Hot press at 160-200°C", "Sand and trim"],
        equipment: ["Dryer", "Screens", "Blender", "Forming station", "Hot press", "Sander"], valueEstimate: "$150-300/sheet", environmentalImpact: 4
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
    imageUrl: soybeanHullsImg,
    properties: { fiberContent: "35-40%", moisture: "8-12%", bulkDensity: "250-350 kg/m³" },
    products: [
      {
        id: "sh-1", name: "Livestock Feed Supplement", description: "High-fiber, low-cost feed supplement for cattle and dairy animals — excellent digestibility.",
        imageUrl: livestockFeedImg,
        difficulty: "Easy", processSteps: ["Clean hulls of debris", "Grind to desired particle size", "Mix with other feed ingredients", "Pelletize for easy handling (optional)", "Store in dry conditions"],
        equipment: ["Grinder", "Mixer", "Pellet press (optional)"], valueEstimate: "$100-150/ton", environmentalImpact: 3
      },
      {
        id: "sh-2", name: "Biodegradable Pots", description: "Molded plant pots from soybean hull fiber — decomposes directly in soil when planted.",
        imageUrl: biodegradablePotsImg,
        difficulty: "Medium", processSteps: ["Grind hulls to fine fiber", "Mix with water and natural binder", "Mold into pot shapes", "Press and dry at 80-100°C", "Trim and stack"],
        equipment: ["Grinder", "Mixer", "Pot molds", "Press", "Drying oven"], valueEstimate: "$0.20-0.50/pot", environmentalImpact: 5
      },
      {
        id: "sh-3", name: "Pectin Extraction", description: "Food-grade pectin extracted from soybean hulls — used as gelling agent in jams, jellies, and food products.",
        imageUrl: pectinImg,
        difficulty: "Advanced", processSteps: ["Wash and dry hulls", "Extract with hot acidified water", "Filter and concentrate extract", "Precipitate pectin with alcohol", "Dry and powder"],
        equipment: ["Extraction vessel", "Filter press", "Concentrator", "Spray dryer"], valueEstimate: "$15-30/kg", environmentalImpact: 3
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
    imageUrl: paddyStrawImg,
    properties: { fiberContent: "30-40%", moisture: "15-25%", bulkDensity: "40-60 kg/m³" },
    products: [
      {
        id: "ps-1", name: "Straw Board Panels", description: "Compressed panels from paddy straw for interior walls, ceilings, and furniture — formaldehyde-free options available.",
        imageUrl: strawBoardImg,
        difficulty: "Advanced", processSteps: ["Collect and clean straw", "Chop to uniform length", "Apply MDI or bio-based resin", "Form mat and hot press", "Trim and sand to finish"],
        equipment: ["Chopper", "Resin applicator", "Hot press", "Trimmer", "Sander"], valueEstimate: "$100-250/panel", environmentalImpact: 5
      },
      {
        id: "ps-2", name: "Vermicompost", description: "High-quality organic fertilizer produced by earthworms feeding on decomposed paddy straw.",
        imageUrl: vermicompostImg,
        difficulty: "Easy", processSteps: ["Chop and partially decompose straw for 2-3 weeks", "Set up vermicompost bed with bedding", "Add earthworms (Eisenia fetida)", "Feed with pre-decomposed straw", "Harvest vermicompost after 45-60 days"],
        equipment: ["Vermicompost beds", "Shade structure", "Sieve for harvesting"], valueEstimate: "$60-120/ton", environmentalImpact: 5
      },
      {
        id: "ps-3", name: "Mushroom Cultivation", description: "Paddy straw is the traditional substrate for straw mushroom cultivation — popular across Asia.",
        imageUrl: mushroomSubstrateImg,
        difficulty: "Easy", processSteps: ["Soak straw in water for 12-24h", "Pasteurize at 70-80°C for 2h", "Drain and cool", "Layer with mushroom spawn", "Cover and maintain humidity", "Harvest in 10-15 days"],
        equipment: ["Soaking tank", "Pasteurization drum", "Growing beds", "Spray system"], valueEstimate: "$4-10/kg mushrooms", environmentalImpact: 4
      }
    ]
  },
  {
    id: "mango-seed-kernels",
    name: "Mango Seed Kernels",
    description: "The large seed inside mango fruit, discarded during processing. Rich in starch, fat, and antioxidants with food and cosmetic applications.",
    crop: "Mango",
    season: "Apr-Jul",
    region: "South Asia, Africa, Latin America",
    category: "Seed Waste",
    imageUrl: mangoSeedsImg,
    properties: { fiberContent: "2-5%", moisture: "35-45%", bulkDensity: "500-600 kg/m³" },
    products: [
      {
        id: "ms-1", name: "Mango Butter", description: "Creamy butter extracted from mango seed kernels — premium ingredient for skincare, soaps, and cosmetics.",
        imageUrl: mangoButterImg,
        difficulty: "Medium", processSteps: ["Remove seed coat and dry kernels", "Grind kernels to powder", "Extract fat with cold press or solvent", "Filter and deodorize", "Package in jars or containers"],
        equipment: ["Decoater", "Grinder", "Cold press/extractor", "Filter", "Packaging"], valueEstimate: "$8-20/kg", environmentalImpact: 3
      },
      {
        id: "ms-2", name: "Starch Powder", description: "Food-grade starch extracted from mango kernels — used as thickener, binder, and in textile sizing.",
        imageUrl: pectinImg,
        difficulty: "Medium", processSteps: ["Peel and wash kernels", "Grate or grind finely", "Soak in water to release starch", "Filter and settle starch", "Dry and powder"],
        equipment: ["Grater/grinder", "Washing tanks", "Filters", "Drying trays"], valueEstimate: "$200-400/ton", environmentalImpact: 3
      },
      {
        id: "ms-3", name: "Animal Feed Supplement", description: "Dried mango kernel meal as energy-rich feed ingredient for poultry and livestock.",
        imageUrl: livestockFeedImg,
        difficulty: "Easy", processSteps: ["Remove seed coat", "Dry kernels in sun or dryer", "Grind to coarse meal", "Mix with regular feed at 10-15%", "Store in dry conditions"],
        equipment: ["Dryer", "Grinder", "Feed mixer"], valueEstimate: "$50-100/ton", environmentalImpact: 3
      }
    ]
  },
  {
    id: "tobacco-stalks",
    name: "Tobacco Stalks",
    description: "Woody stems remaining after tobacco leaf harvest. Contains cellulose and lignin with potential in board-making and energy.",
    crop: "Tobacco",
    season: "Rabi (Feb-May)",
    region: "China, India, Brazil, USA",
    category: "Stalk Residue",
    imageUrl: tobaccoStalksImg,
    properties: { fiberContent: "35-45%", moisture: "12-18%", bulkDensity: "90-120 kg/m³" },
    products: [
      {
        id: "ts-1", name: "Particle Board", description: "Engineered panels from compressed tobacco stalk particles — alternative to wood-based boards.",
        imageUrl: mdfBoardImg,
        difficulty: "Medium", processSteps: ["Chip stalks to uniform size", "Dry to 8-10% moisture", "Mix with urea-formaldehyde resin", "Form mat and hot press", "Sand and trim to size"],
        equipment: ["Chipper", "Dryer", "Resin mixer", "Hot press", "Sander"], valueEstimate: "$100-200/sheet", environmentalImpact: 4
      },
      {
        id: "ts-2", name: "Biochar for Soil", description: "Pyrolyzed tobacco stalks as carbon-rich soil amendment — sequesters carbon and improves soil health.",
        imageUrl: biocharImg,
        difficulty: "Medium", processSteps: ["Dry stalks thoroughly", "Load into pyrolysis kiln", "Heat to 400-600°C under limited oxygen", "Cool slowly over 24h", "Crush and apply to fields"],
        equipment: ["Pyrolysis kiln", "Temperature controls", "Crusher"], valueEstimate: "$150-400/ton", environmentalImpact: 5
      },
      {
        id: "ts-3", name: "Organic Pesticide Extract", description: "Natural nicotine-based pest repellent extracted from tobacco waste — effective against aphids and soft-bodied insects.",
        imageUrl: bioethanolImg,
        difficulty: "Easy", processSteps: ["Soak stalks in water for 24-48h", "Boil and simmer for 2h", "Strain liquid", "Dilute (1:10 with water)", "Spray on affected plants"],
        equipment: ["Soaking container", "Stove/heater", "Strainer", "Spray bottle"], valueEstimate: "$2-5/liter", environmentalImpact: 3
      }
    ]
  },
  {
    id: "mustard-stalks",
    name: "Mustard Stalks",
    description: "Dried stems left after mustard seed harvest. Commonly burned in North India but have growing industrial applications.",
    crop: "Mustard",
    season: "Rabi (Feb-Apr)",
    region: "India, China, Europe",
    category: "Stalk Residue",
    imageUrl: mustardStalksImg,
    properties: { fiberContent: "30-40%", moisture: "10-15%", bulkDensity: "70-100 kg/m³" },
    products: [
      {
        id: "mst-1", name: "Biofuel Briquettes", description: "High-calorific fuel briquettes from compressed mustard stalks — clean alternative to burning in open fields.",
        imageUrl: biofuelBriquettesImg,
        difficulty: "Easy", processSteps: ["Chop stalks to 2-3 inch pieces", "Dry to below 12% moisture", "Feed into briquetting machine", "Compress at high pressure", "Cool and package"],
        equipment: ["Chopper", "Dryer", "Briquetting press"], valueEstimate: "$40-70/ton", environmentalImpact: 4
      },
      {
        id: "mst-2", name: "Compost", description: "Decomposed mustard stalk compost enriched with sulfur — excellent for brassica and root vegetable crops.",
        imageUrl: compostImg,
        difficulty: "Easy", processSteps: ["Shred stalks finely", "Mix with nitrogen-rich materials (green waste, manure)", "Build compost heap with proper C:N ratio", "Turn every 2 weeks", "Ready in 3-4 months"],
        equipment: ["Shredder", "Compost bins", "Turning tools"], valueEstimate: "$25-50/ton", environmentalImpact: 4
      },
      {
        id: "mst-3", name: "Fiberboard Panels", description: "Medium-density panels from mustard stalk fibers — lightweight and suitable for interior applications.",
        imageUrl: strawBoardImg,
        difficulty: "Advanced", processSteps: ["Chip stalks", "Steam and defibrate", "Mix with bio-resin", "Form and hot press", "Sand and finish"],
        equipment: ["Chipper", "Steam chamber", "Defibrator", "Hot press", "Sander"], valueEstimate: "$120-250/panel", environmentalImpact: 4
      }
    ]
  },
  {
    id: "areca-nut-husk",
    name: "Areca Nut Husk",
    description: "Fibrous outer covering of areca (betel) nuts, discarded after processing. Rich in cellulose with excellent craft and industrial potential.",
    crop: "Areca Nut",
    season: "Oct-Mar",
    region: "India, Southeast Asia",
    category: "Fiber Waste",
    imageUrl: arecaNutHuskImg,
    properties: { fiberContent: "55-65%", moisture: "10-15%", bulkDensity: "100-150 kg/m³" },
    products: [
      {
        id: "an-1", name: "Biodegradable Plates & Bowls", description: "Eco-friendly disposable tableware pressed from areca leaf sheaths — completely compostable and chemical-free.",
        imageUrl: biodegradablePlatesImg,
        difficulty: "Easy", processSteps: ["Collect fallen areca leaf sheaths", "Clean and soak in warm water", "Press in heated mold (150°C)", "Trim edges", "UV sterilize and package"],
        equipment: ["Soaking tank", "Hydraulic press", "Trimmer", "UV sterilizer"], valueEstimate: "$0.08-0.20/plate", environmentalImpact: 5
      },
      {
        id: "an-2", name: "Coir-like Fiber Products", description: "Extracted areca fiber for rope-making, mat-weaving, and handicraft products.",
        imageUrl: coirRopeImg,
        difficulty: "Medium", processSteps: ["Soak husks in water for retting (2-3 weeks)", "Beat and separate fibers", "Wash and dry fibers", "Spin into yarn", "Weave or twist into products"],
        equipment: ["Retting tanks", "Beating tools", "Spinning wheel", "Loom"], valueEstimate: "$3-8/kg fiber", environmentalImpact: 4
      },
      {
        id: "an-3", name: "Growing Medium", description: "Processed areca husk as soilless growing medium — similar properties to coco peat with good water retention.",
        imageUrl: coirGrowingMediumImg,
        difficulty: "Easy", processSteps: ["Shred husks finely", "Wash to remove tannins", "Dry to appropriate moisture", "Compress into blocks", "Label with specifications"],
        equipment: ["Shredder", "Washing station", "Compression press"], valueEstimate: "$60-120/ton", environmentalImpact: 4
      }
    ]
  }
];

export const getWasteById = (id: string) => wasteTypes.find(w => w.id === id);

export const getUniqueCategories = () => [...new Set(wasteTypes.map(w => w.category))];
export const getUniqueCrops = () => [...new Set(wasteTypes.map(w => w.crop))];
export const getUniqueRegions = () => [...new Set(wasteTypes.map(w => w.region))];
