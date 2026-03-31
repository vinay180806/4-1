import io
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from PIL import Image

app = FastAPI()

genai.configure(api_key="ASK RAHUL FOR API KEY")
model = genai.GenerativeModel("gemini-1.5-flash")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Agri-Upcycle Backend!"}


FACTORIES = {
    "Rice Husk Ash (RHA) Cement": [
        {
            "id": 1,
            "name": "Rice Husk Ash (RHA) Cement Processing 1",
            "distance": "26 km",
            "capacity": "471 tons/month",
            "contact": "contact1@riceprocessing.com",
            "types": [
                "Rice Husk Ash (RHA) Cement"
            ]
        },
        {
            "id": 2,
            "name": "Rice Husk Ash (RHA) Cement Processing 2",
            "distance": "30 km",
            "capacity": "247 tons/month",
            "contact": "contact2@riceprocessing.com",
            "types": [
                "Rice Husk Ash (RHA) Cement"
            ]
        },
        {
            "id": 3,
            "name": "Rice Husk Ash (RHA) Cement Processing 3",
            "distance": "42 km",
            "capacity": "136 tons/month",
            "contact": "contact3@riceprocessing.com",
            "types": [
                "Rice Husk Ash (RHA) Cement"
            ]
        },
    ],
    "Particle Board": [
        {
            "id": 4,
            "name": "Particle Board Processing 1",
            "distance": "31 km",
            "capacity": "254 tons/month",
            "contact": "contact4@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 5,
            "name": "Particle Board Processing 2",
            "distance": "15 km",
            "capacity": "354 tons/month",
            "contact": "contact5@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 6,
            "name": "Particle Board Processing 3",
            "distance": "15 km",
            "capacity": "451 tons/month",
            "contact": "contact6@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
    ],
    "Biofuel Briquettes": [
        {
            "id": 7,
            "name": "Biofuel Briquettes Processing 1",
            "distance": "39 km",
            "capacity": "326 tons/month",
            "contact": "contact7@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
        {
            "id": 8,
            "name": "Biofuel Briquettes Processing 2",
            "distance": "25 km",
            "capacity": "205 tons/month",
            "contact": "contact8@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
        {
            "id": 9,
            "name": "Biofuel Briquettes Processing 3",
            "distance": "20 km",
            "capacity": "257 tons/month",
            "contact": "contact9@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
    ],
    "Thermal Insulation Panels": [
        {
            "id": 10,
            "name": "Thermal Insulation Panels Processing 1",
            "distance": "18 km",
            "capacity": "139 tons/month",
            "contact": "contact10@thermalprocessing.com",
            "types": [
                "Thermal Insulation Panels"
            ]
        },
        {
            "id": 11,
            "name": "Thermal Insulation Panels Processing 2",
            "distance": "50 km",
            "capacity": "500 tons/month",
            "contact": "contact11@thermalprocessing.com",
            "types": [
                "Thermal Insulation Panels"
            ]
        },
        {
            "id": 12,
            "name": "Thermal Insulation Panels Processing 3",
            "distance": "15 km",
            "capacity": "430 tons/month",
            "contact": "contact12@thermalprocessing.com",
            "types": [
                "Thermal Insulation Panels"
            ]
        }
    ],
    "Coir Rope & Twine": [
        {
            "id": 13,
            "name": "Coir Rope & Twine Processing 1",
            "distance": "43 km",
            "capacity": "425 tons/month",
            "contact": "contact13@coirprocessing.com",
            "types": [
                "Coir Rope & Twine"
            ]
        },
        {
            "id": 14,
            "name": "Coir Rope & Twine Processing 2",
            "distance": "21 km",
            "capacity": "404 tons/month",
            "contact": "contact14@coirprocessing.com",
            "types": [
                "Coir Rope & Twine"
            ]
        },
        {
            "id": 15,
            "name": "Coir Rope & Twine Processing 3",
            "distance": "37 km",
            "capacity": "129 tons/month",
            "contact": "contact15@coirprocessing.com",
            "types": [
                "Coir Rope & Twine"
            ]
        },
    ],
    "Coir Growing Medium": [
        {
            "id": 16,
            "name": "Coir Growing Medium Processing 1",
            "distance": "17 km",
            "capacity": "260 tons/month",
            "contact": "contact16@coirprocessing.com",
            "types": [
                "Coir Growing Medium"
            ]
        },
        {
            "id": 17,
            "name": "Coir Growing Medium Processing 2",
            "distance": "7 km",
            "capacity": "137 tons/month",
            "contact": "contact17@coirprocessing.com",
            "types": [
                "Coir Growing Medium"
            ]
        },
        {
            "id": 18,
            "name": "Coir Growing Medium Processing 3",
            "distance": "36 km",
            "capacity": "438 tons/month",
            "contact": "contact18@coirprocessing.com",
            "types": [
                "Coir Growing Medium"
            ]
        },
    ],
    "Coir Door Mats": [
        {
            "id": 19,
            "name": "Coir Door Mats Processing 1",
            "distance": "40 km",
            "capacity": "334 tons/month",
            "contact": "contact19@coirprocessing.com",
            "types": [
                "Coir Door Mats"
            ]
        },
        {
            "id": 20,
            "name": "Coir Door Mats Processing 2",
            "distance": "44 km",
            "capacity": "428 tons/month",
            "contact": "contact20@coirprocessing.com",
            "types": [
                "Coir Door Mats"
            ]
        },
        {
            "id": 21,
            "name": "Coir Door Mats Processing 3",
            "distance": "48 km",
            "capacity": "199 tons/month",
            "contact": "contact21@coirprocessing.com",
            "types": [
                "Coir Door Mats"
            ]
        }
    ],
    "Bagasse Paper & Cardboard": [
        {
            "id": 22,
            "name": "Bagasse Paper & Cardboard Processing 1",
            "distance": "40 km",
            "capacity": "162 tons/month",
            "contact": "contact22@bagasseprocessing.com",
            "types": [
                "Bagasse Paper & Cardboard"
            ]
        },
        {
            "id": 23,
            "name": "Bagasse Paper & Cardboard Processing 2",
            "distance": "28 km",
            "capacity": "241 tons/month",
            "contact": "contact23@bagasseprocessing.com",
            "types": [
                "Bagasse Paper & Cardboard"
            ]
        },
        {
            "id": 24,
            "name": "Bagasse Paper & Cardboard Processing 3",
            "distance": "36 km",
            "capacity": "278 tons/month",
            "contact": "contact24@bagasseprocessing.com",
            "types": [
                "Bagasse Paper & Cardboard"
            ]
        },
    ],
    "Biodegradable Plates & Cups": [
        {
            "id": 25,
            "name": "Biodegradable Plates & Cups Processing 1",
            "distance": "34 km",
            "capacity": "207 tons/month",
            "contact": "contact25@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Cups"
            ]
        },
        {
            "id": 26,
            "name": "Biodegradable Plates & Cups Processing 2",
            "distance": "46 km",
            "capacity": "180 tons/month",
            "contact": "contact26@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Cups"
            ]
        },
        {
            "id": 27,
            "name": "Biodegradable Plates & Cups Processing 3",
            "distance": "39 km",
            "capacity": "322 tons/month",
            "contact": "contact27@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Cups"
            ]
        },
    ],
    "Bioethanol Fuel": [
        {
            "id": 28,
            "name": "Bioethanol Fuel Processing 1",
            "distance": "13 km",
            "capacity": "430 tons/month",
            "contact": "contact28@bioethanolprocessing.com",
            "types": [
                "Bioethanol Fuel"
            ]
        },
        {
            "id": 29,
            "name": "Bioethanol Fuel Processing 2",
            "distance": "16 km",
            "capacity": "261 tons/month",
            "contact": "contact29@bioethanolprocessing.com",
            "types": [
                "Bioethanol Fuel"
            ]
        },
        {
            "id": 30,
            "name": "Bioethanol Fuel Processing 3",
            "distance": "20 km",
            "capacity": "423 tons/month",
            "contact": "contact30@bioethanolprocessing.com",
            "types": [
                "Bioethanol Fuel"
            ]
        }
    ],
    "Straw Bale Construction": [
        {
            "id": 31,
            "name": "Straw Bale Construction Processing 1",
            "distance": "28 km",
            "capacity": "243 tons/month",
            "contact": "contact31@strawprocessing.com",
            "types": [
                "Straw Bale Construction"
            ]
        },
        {
            "id": 32,
            "name": "Straw Bale Construction Processing 2",
            "distance": "23 km",
            "capacity": "101 tons/month",
            "contact": "contact32@strawprocessing.com",
            "types": [
                "Straw Bale Construction"
            ]
        },
        {
            "id": 33,
            "name": "Straw Bale Construction Processing 3",
            "distance": "21 km",
            "capacity": "354 tons/month",
            "contact": "contact33@strawprocessing.com",
            "types": [
                "Straw Bale Construction"
            ]
        },
    ],
    "Mushroom Growing Substrate": [
        {
            "id": 34,
            "name": "Mushroom Growing Substrate Processing 1",
            "distance": "36 km",
            "capacity": "174 tons/month",
            "contact": "contact34@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Substrate"
            ]
        },
        {
            "id": 35,
            "name": "Mushroom Growing Substrate Processing 2",
            "distance": "32 km",
            "capacity": "363 tons/month",
            "contact": "contact35@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Substrate"
            ]
        },
        {
            "id": 36,
            "name": "Mushroom Growing Substrate Processing 3",
            "distance": "38 km",
            "capacity": "373 tons/month",
            "contact": "contact36@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Substrate"
            ]
        },
    ],
    "Straw Particle Board": [
        {
            "id": 37,
            "name": "Straw Particle Board Processing 1",
            "distance": "10 km",
            "capacity": "125 tons/month",
            "contact": "contact37@strawprocessing.com",
            "types": [
                "Straw Particle Board"
            ]
        },
        {
            "id": 38,
            "name": "Straw Particle Board Processing 2",
            "distance": "20 km",
            "capacity": "347 tons/month",
            "contact": "contact38@strawprocessing.com",
            "types": [
                "Straw Particle Board"
            ]
        },
        {
            "id": 39,
            "name": "Straw Particle Board Processing 3",
            "distance": "16 km",
            "capacity": "399 tons/month",
            "contact": "contact39@strawprocessing.com",
            "types": [
                "Straw Particle Board"
            ]
        }
    ],
    "corn-stover": [
        {
            "id": 40,
            "name": "Animal Bedding Processing 1",
            "distance": "40 km",
            "capacity": "469 tons/month",
            "contact": "contact40@animalprocessing.com",
            "types": [
                "Animal Bedding"
            ]
        },
        {
            "id": 41,
            "name": "Animal Bedding Processing 2",
            "distance": "39 km",
            "capacity": "209 tons/month",
            "contact": "contact41@animalprocessing.com",
            "types": [
                "Animal Bedding"
            ]
        },

        {
            "id": 42,
            "name": "Animal Bedding Processing 3",
            "distance": "9 km",
            "capacity": "244 tons/month",
            "contact": "contact42@animalprocessing.com",
            "types": [
                "Animal Bedding"
            ]
        },
    ],
    "Biochar": [
        {
            "id": 43,
            "name": "Biochar Processing 1",
            "distance": "13 km",
            "capacity": "285 tons/month",
            "contact": "contact43@biocharprocessing.com",
            "types": [
                "Biochar"
            ]
        },
        {
            "id": 44,
            "name": "Biochar Processing 2",
            "distance": "46 km",
            "capacity": "322 tons/month",
            "contact": "contact44@biocharprocessing.com",
            "types": [
                "Biochar"
            ]
        },
    
    
        {
            "id": 45,
            "name": "Biochar Processing 3",
            "distance": "37 km",
            "capacity": "381 tons/month",
            "contact": "contact45@biocharprocessing.com",
            "types": [
                "Biochar"
            ]
        },
    ],
    "Cellulosic Bioethanol": [
        {
            "id": 46,
            "name": "Cellulosic Bioethanol Processing 1",
            "distance": "34 km",
            "capacity": "331 tons/month",
            "contact": "contact46@cellulosicprocessing.com",
            "types": [
                "Cellulosic Bioethanol"
            ]
        },
        {
            "id": 47,
            "name": "Cellulosic Bioethanol Processing 2",
            "distance": "16 km",
            "capacity": "110 tons/month",
            "contact": "contact47@cellulosicprocessing.com",
            "types": [
                "Cellulosic Bioethanol"
            ]
        },
        {
            "id": 48,
            "name": "Cellulosic Bioethanol Processing 3",
            "distance": "34 km",
            "capacity": "160 tons/month",
            "contact": "contact48@cellulosicprocessing.com",
            "types": [
                "Cellulosic Bioethanol"
            ]
        }
    ],

    "Medium Density Fiberboard (MDF)": [
        {
            "id": 49,
            "name": "Medium Density Fiberboard (MDF) Processing 1",
            "distance": "10 km",
            "capacity": "316 tons/month",
            "contact": "contact49@mediumprocessing.com",
            "types": [
                "Medium Density Fiberboard (MDF)"
            ]
        },
        {
            "id": 50,
            "name": "Medium Density Fiberboard (MDF) Processing 2",
            "distance": "10 km",
            "capacity": "214 tons/month",
            "contact": "contact50@mediumprocessing.com",
            "types": [
                "Medium Density Fiberboard (MDF)"
            ]
        },
        {
            "id": 51,
            "name": "Medium Density Fiberboard (MDF) Processing 3",
            "distance": "19 km",
            "capacity": "420 tons/month",
            "contact": "contact51@mediumprocessing.com",
            "types": [
                "Medium Density Fiberboard (MDF)"
            ]
        },
    ],
    "Compost & Mulch": [
        {
            "id": 52,
            "name": "Compost & Mulch Processing 1",
            "distance": "6 km",
            "capacity": "177 tons/month",
            "contact": "contact52@compostprocessing.com",
            "types": [
                "Compost & Mulch"
            ]
        },
        {
            "id": 53,
            "name": "Compost & Mulch Processing 2",
            "distance": "48 km",
            "capacity": "265 tons/month",
            "contact": "contact53@compostprocessing.com",
            "types": [
                "Compost & Mulch"
            ]
        },
        {
            "id": 54,
            "name": "Compost & Mulch Processing 3",
            "distance": "39 km",
            "capacity": "189 tons/month",
            "contact": "contact54@compostprocessing.com",
            "types": [
                "Compost & Mulch"
            ]
        },
    ],
    "Biofuel Briquettes": [
        {
            "id": 55,
            "name": "Biofuel Briquettes Processing 1",
            "distance": "8 km",
            "capacity": "190 tons/month",
            "contact": "contact55@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },

        {
            "id": 56,
            "name": "Biofuel Briquettes Processing 2",
            "distance": "18 km",
            "capacity": "464 tons/month",
            "contact": "contact56@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
        {
            "id": 57,
            "name": "Biofuel Briquettes Processing 3",
            "distance": "13 km",
            "capacity": "365 tons/month",
            "contact": "contact57@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        }
    ],
    "Activated Carbon": [
        {
            "id": 58,
            "name": "Activated Carbon Processing 1",
            "distance": "41 km",
            "capacity": "126 tons/month",
            "contact": "contact58@activatedprocessing.com",
            "types": [
                "Activated Carbon"
            ]
        },
        {
            "id": 59,
            "name": "Activated Carbon Processing 2",
            "distance": "42 km",
            "capacity": "142 tons/month",
            "contact": "contact59@activatedprocessing.com",
            "types": [
                "Activated Carbon"
            ]
        },
        {
            "id": 60,
            "name": "Activated Carbon Processing 3",
            "distance": "18 km",
            "capacity": "420 tons/month",
            "contact": "contact60@activatedprocessing.com",
            "types": [
                "Activated Carbon"
            ]
        },
    ],
    "Fuel Briquettes": [
        {
            "id": 61,
            "name": "Fuel Briquettes Processing 1",
            "distance": "45 km",
            "capacity": "372 tons/month",
            "contact": "contact61@fuelprocessing.com",
            "types": [
                "Fuel Briquettes"
            ]
        },
        {
            "id": 62,
            "name": "Fuel Briquettes Processing 2",
            "distance": "7 km",
            "capacity": "285 tons/month",
            "contact": "contact62@fuelprocessing.com",
            "types": [
                "Fuel Briquettes"
            ]
        },
        {
            "id": 63,
            "name": "Fuel Briquettes Processing 3",
            "distance": "26 km",
            "capacity": "150 tons/month",
            "contact": "contact63@fuelprocessing.com",
            "types": [
                "Fuel Briquettes"
            ]
        },
    ],
    "Biodegradable Pots": [
        {
            "id": 64,
            "name": "Biodegradable Pots Processing 1",
            "distance": "20 km",
            "capacity": "420 tons/month",
            "contact": "contact64@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        },
        {
            "id": 65,
            "name": "Biodegradable Pots Processing 2",
            "distance": "20 km",
            "capacity": "459 tons/month",
            "contact": "contact65@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        },
        {
            "id": 66,
            "name": "Biodegradable Pots Processing 3",
            "distance": "41 km",
            "capacity": "357 tons/month",
            "contact": "contact66@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        }
    ],
    "Banana Fiber Textiles": [
        {
            "id": 67,
            "name": "Banana Fiber Textiles Processing 1",
            "distance": "18 km",
            "capacity": "168 tons/month",
            "contact": "contact67@bananaprocessing.com",
            "types": [
                "Banana Fiber Textiles"
            ]
        },
        {
            "id": 68,
            "name": "Banana Fiber Textiles Processing 2",
            "distance": "37 km",
            "capacity": "215 tons/month",
            "contact": "contact68@bananaprocessing.com",
            "types": [
                "Banana Fiber Textiles"
            ]
        },
        {
            "id": 69,
            "name": "Banana Fiber Textiles Processing 3",
            "distance": "50 km",
            "capacity": "159 tons/month",
            "contact": "contact69@bananaprocessing.com",
            "types": [
                "Banana Fiber Textiles"
            ]
        },
    ],
    "Biodegradable Packaging": [
        {
            "id": 70,
            "name": "Biodegradable Packaging Processing 1",
            "distance": "43 km",
            "capacity": "363 tons/month",
            "contact": "contact70@biodegradableprocessing.com",
            "types": [
                "Biodegradable Packaging"
            ]
        },
        {
            "id": 71,
            "name": "Biodegradable Packaging Processing 2",
            "distance": "18 km",
            "capacity": "238 tons/month",
            "contact": "contact71@biodegradableprocessing.com",
            "types": [
                "Biodegradable Packaging"
            ]
        },
        {
            "id": 72,
            "name": "Biodegradable Packaging Processing 3",
            "distance": "8 km",
            "capacity": "472 tons/month",
            "contact": "contact72@biodegradableprocessing.com",
            "types": [
                "Biodegradable Packaging"
            ]
        },
    ],
    "Organic Fertilizer": [
        {
            "id": 73,
            "name": "Organic Fertilizer Processing 1",
            "distance": "18 km",
            "capacity": "478 tons/month",
            "contact": "contact73@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        },
        {
            "id": 74,
            "name": "Organic Fertilizer Processing 2",
            "distance": "41 km",
            "capacity": "200 tons/month",
            "contact": "contact74@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        },
        {
            "id": 75,
            "name": "Organic Fertilizer Processing 3",
            "distance": "21 km",
            "capacity": "352 tons/month",
            "contact": "contact75@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        }
    ],
    "Mushroom Growing Medium": [
        {
            "id": 76,
            "name": "Mushroom Growing Medium Processing 1",
            "distance": "45 km",
            "capacity": "322 tons/month",
            "contact": "contact76@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Medium"
            ]
        },
        {
            "id": 77,
            "name": "Mushroom Growing Medium Processing 2",
            "distance": "47 km",
            "capacity": "209 tons/month",
            "contact": "contact77@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Medium"
            ]
        },
        {
            "id": 78,
            "name": "Mushroom Growing Medium Processing 3",
            "distance": "8 km",
            "capacity": "473 tons/month",
            "contact": "contact78@mushroomprocessing.com",
            "types": [
                "Mushroom Growing Medium"
            ]
        },
    ],
    "Natural Body Scrub": [
        {
            "id": 79,
            "name": "Natural Body Scrub Processing 1",
            "distance": "40 km",
            "capacity": "250 tons/month",
            "contact": "contact79@naturalprocessing.com",
            "types": [
                "Natural Body Scrub"
            ]
        },
        {
            "id": 80,
            "name": "Natural Body Scrub Processing 2",
            "distance": "20 km",
            "capacity": "379 tons/month",
            "contact": "contact80@naturalprocessing.com",
            "types": [
                "Natural Body Scrub"
            ]
        },
        {
            "id": 81,
            "name": "Natural Body Scrub Processing 3",
            "distance": "29 km",
            "capacity": "434 tons/month",
            "contact": "contact81@naturalprocessing.com",
            "types": [
                "Natural Body Scrub"
            ]
        },
    ],
    "Garden Compost Additive": [
        {
            "id": 82,
            "name": "Garden Compost Additive Processing 1",
            "distance": "31 km",
            "capacity": "425 tons/month",
            "contact": "contact82@gardenprocessing.com",
            "types": [
                "Garden Compost Additive"
            ]
        },
        {
            "id": 83,
            "name": "Garden Compost Additive Processing 2",
            "distance": "31 km",
            "capacity": "323 tons/month",
            "contact": "contact83@gardenprocessing.com",
            "types": [
                "Garden Compost Additive"
            ]
        },
        {
            "id": 84,
            "name": "Garden Compost Additive Processing 3",
            "distance": "27 km",
            "capacity": "220 tons/month",
            "contact": "contact84@gardenprocessing.com",
            "types": [
                "Garden Compost Additive"
            ]
        }
    ],
    "Jute Shopping Bags": [
        {
            "id": 85,
            "name": "Jute Shopping Bags Processing 1",
            "distance": "31 km",
            "capacity": "213 tons/month",
            "contact": "contact85@juteprocessing.com",
            "types": [
                "Jute Shopping Bags"
            ]
        },
        {
            "id": 86,
            "name": "Jute Shopping Bags Processing 2",
            "distance": "7 km",
            "capacity": "295 tons/month",
            "contact": "contact86@juteprocessing.com",
            "types": [
                "Jute Shopping Bags"
            ]
        },
        {
            "id": 87,
            "name": "Jute Shopping Bags Processing 3",
            "distance": "47 km",
            "capacity": "351 tons/month",
            "contact": "contact87@juteprocessing.com",
            "types": [
                "Jute Shopping Bags"
            ]
        },
    ],
    "Geotextile Fabric": [
        {
            "id": 88,
            "name": "Geotextile Fabric Processing 1",
            "distance": "19 km",
            "capacity": "299 tons/month",
            "contact": "contact88@geotextileprocessing.com",
            "types": [
                "Geotextile Fabric"
            ]
        },
        {
            "id": 89,
            "name": "Geotextile Fabric Processing 2",
            "distance": "35 km",
            "capacity": "286 tons/month",
            "contact": "contact89@geotextileprocessing.com",
            "types": [
                "Geotextile Fabric"
            ]
        },
        {
            "id": 90,
            "name": "Geotextile Fabric Processing 3",
            "distance": "14 km",
            "capacity": "254 tons/month",
            "contact": "contact90@geotextileprocessing.com",
            "types": [
                "Geotextile Fabric"
            ]
        },
    ],
    "Decorative Wall Panels": [
        {
            "id": 91,
            "name": "Decorative Wall Panels Processing 1",
            "distance": "35 km",
            "capacity": "447 tons/month",
            "contact": "contact91@decorativeprocessing.com",
            "types": [
                "Decorative Wall Panels"
            ]
        },
        {
            "id": 92,
            "name": "Decorative Wall Panels Processing 2",
            "distance": "17 km",
            "capacity": "439 tons/month",
            "contact": "contact92@decorativeprocessing.com",
            "types": [
                "Decorative Wall Panels"
            ]
        },
        {
            "id": 93,
            "name": "Decorative Wall Panels Processing 3",
            "distance": "17 km",
            "capacity": "482 tons/month",
            "contact": "contact93@decorativeprocessing.com",
            "types": [
                "Decorative Wall Panels"
            ]
        }
    ],
    "Bamboo Charcoal": [
        {
            "id": 94,
            "name": "Bamboo Charcoal Processing 1",
            "distance": "40 km",
            "capacity": "477 tons/month",
            "contact": "contact94@bambooprocessing.com",
            "types": [
                "Bamboo Charcoal"
            ]
        },
        {
            "id": 95,
            "name": "Bamboo Charcoal Processing 2",
            "distance": "31 km",
            "capacity": "362 tons/month",
            "contact": "contact95@bambooprocessing.com",
            "types": [
                "Bamboo Charcoal"
            ]
        },
        {
            "id": 96,
            "name": "Bamboo Charcoal Processing 3",
            "distance": "5 km",
            "capacity": "481 tons/month",
            "contact": "contact96@bambooprocessing.com",
            "types": [
                "Bamboo Charcoal"
            ]
        },
    ],
    "Bamboo Fiber Paper": [
        {
            "id": 97,
            "name": "Bamboo Fiber Paper Processing 1",
            "distance": "38 km",
            "capacity": "499 tons/month",
            "contact": "contact97@bambooprocessing.com",
            "types": [
                "Bamboo Fiber Paper"
            ]
        },
        {
            "id": 98,
            "name": "Bamboo Fiber Paper Processing 2",
            "distance": "6 km",
            "capacity": "367 tons/month",
            "contact": "contact98@bambooprocessing.com",
            "types": [
                "Bamboo Fiber Paper"
            ]
        },
        {
            "id": 99,
            "name": "Bamboo Fiber Paper Processing 3",
            "distance": "40 km",
            "capacity": "448 tons/month",
            "contact": "contact99@bambooprocessing.com",
            "types": [
                "Bamboo Fiber Paper"
            ]
        },
    ],
    "Bamboo Vinegar": [
    
        {
            "id": 100,
            "name": "Bamboo Vinegar Processing 1",
            "distance": "6 km",
            "capacity": "344 tons/month",
            "contact": "contact100@bambooprocessing.com",
            "types": [
                "Bamboo Vinegar"
            ]
        },
        {
            "id": 101,
            "name": "Bamboo Vinegar Processing 2",
            "distance": "14 km",
            "capacity": "148 tons/month",
            "contact": "contact101@bambooprocessing.com",
            "types": [
                "Bamboo Vinegar"
            ]
        },
        {
            "id": 102,
            "name": "Bamboo Vinegar Processing 3",
            "distance": "10 km",
            "capacity": "493 tons/month",
            "contact": "contact102@bambooprocessing.com",
            "types": [
                "Bamboo Vinegar"
            ]
        }
    ],
    "Biomass Fuel Pellets": [
        {
            "id": 103,
            "name": "Biomass Fuel Pellets Processing 1",
            "distance": "10 km",
            "capacity": "220 tons/month",
            "contact": "contact103@biomassprocessing.com",
            "types": [
                "Biomass Fuel Pellets"
            ]
        },
        {
            "id": 104,
            "name": "Biomass Fuel Pellets Processing 2",
            "distance": "48 km",
            "capacity": "442 tons/month",
            "contact": "contact104@biomassprocessing.com",
            "types": [
                "Biomass Fuel Pellets"
            ]
        },
        {
            "id": 105,
            "name": "Biomass Fuel Pellets Processing 3",
            "distance": "25 km",
            "capacity": "195 tons/month",
            "contact": "contact105@biomassprocessing.com",
            "types": [
                "Biomass Fuel Pellets"
            ]
        },
    ],
    "Organic Fertilizer": [
        {
            "id": 106,
            "name": "Organic Fertilizer Processing 1",
            "distance": "35 km",
            "capacity": "307 tons/month",
            "contact": "contact106@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        },
        {
            "id": 107,
            "name": "Organic Fertilizer Processing 2",
            "distance": "34 km",
            "capacity": "253 tons/month",
            "contact": "contact107@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        },
        {
            "id": 108,
            "name": "Organic Fertilizer Processing 3",
            "distance": "19 km",
            "capacity": "326 tons/month",
            "contact": "contact108@organicprocessing.com",
            "types": [
                "Organic Fertilizer"
            ]
        },
    ],
    "Fiber Mattress Padding": [
        {
            "id": 109,
            "name": "Fiber Mattress Padding Processing 1",
            "distance": "23 km",
            "capacity": "461 tons/month",
            "contact": "contact109@fiberprocessing.com",
            "types": [
                "Fiber Mattress Padding"
            ]
        },
        {
            "id": 110,
            "name": "Fiber Mattress Padding Processing 2",
            "distance": "43 km",
            "capacity": "342 tons/month",
            "contact": "contact110@fiberprocessing.com",
            "types": [
                "Fiber Mattress Padding"
            ]
        },
        {
            "id": 111,
            "name": "Fiber Mattress Padding Processing 3",
            "distance": "37 km",
            "capacity": "233 tons/month",
            "contact": "contact111@fiberprocessing.com",
            "types": [
                "Fiber Mattress Padding"
            ]
        }
    ],
    "Animal Feed": [
        {
            "id": 112,
            "name": "Animal Feed Processing 1",
            "distance": "46 km",
            "capacity": "239 tons/month",
            "contact": "contact112@animalprocessing.com",
            "types": [
                "Animal Feed"
            ]
        },
        {
            "id": 113,
            "name": "Animal Feed Processing 2",
            "distance": "15 km",
            "capacity": "498 tons/month",
            "contact": "contact113@animalprocessing.com",
            "types": [
                "Animal Feed"
            ]
        },
        {
            "id": 114,
            "name": "Animal Feed Processing 3",
            "distance": "8 km",
            "capacity": "400 tons/month",
            "contact": "contact114@animalprocessing.com",
            "types": [
                "Animal Feed"
            ]
        },
    ],
    "Bioethanol": [
        {
            "id": 115,
            "name": "Bioethanol Processing 1",
            "distance": "50 km",
            "capacity": "245 tons/month",
            "contact": "contact115@bioethanolprocessing.com",
            "types": [
                "Bioethanol"
            ]
        },
        {
            "id": 116,
            "name": "Bioethanol Processing 2",
            "distance": "32 km",
            "capacity": "124 tons/month",
            "contact": "contact116@bioethanolprocessing.com",
            "types": [
                "Bioethanol"
            ]
        },
        {
            "id": 117,
            "name": "Bioethanol Processing 3",
            "distance": "20 km",
            "capacity": "451 tons/month",
            "contact": "contact117@bioethanolprocessing.com",
            "types": [
                "Bioethanol"
            ]
        },
    ],
    "Biogas": [
        {
            "id": 118,
            "name": "Biogas Processing 1",
            "distance": "25 km",
            "capacity": "345 tons/month",
            "contact": "contact118@biogasprocessing.com",
            "types": [
                "Biogas"
            ]
        },
        {
            "id": 119,
            "name": "Biogas Processing 2",
            "distance": "40 km",
            "capacity": "255 tons/month",
            "contact": "contact119@biogasprocessing.com",
            "types": [
                "Biogas"
            ]
        },
        {
            "id": 120,
            "name": "Biogas Processing 3",
            "distance": "39 km",
            "capacity": "294 tons/month",
            "contact": "contact120@biogasprocessing.com",
            "types": [
                "Biogas"
            ]
        }
    ],
    "Compressed Wood Pellets": [
        {
            "id": 121,
            "name": "Compressed Wood Pellets Processing 1",
            "distance": "38 km",
            "capacity": "418 tons/month",
            "contact": "contact121@compressedprocessing.com",
            "types": [
                "Compressed Wood Pellets"
            ]
        },
        {
            "id": 122,
            "name": "Compressed Wood Pellets Processing 2",
            "distance": "11 km",
            "capacity": "425 tons/month",
            "contact": "contact122@compressedprocessing.com",
            "types": [
                "Compressed Wood Pellets"
            ]
        },
        {
            "id": 123,
            "name": "Compressed Wood Pellets Processing 3",
            "distance": "11 km",
            "capacity": "235 tons/month",
            "contact": "contact123@compressedprocessing.com",
            "types": [
                "Compressed Wood Pellets"
            ]
        },
    ],
    "Garden Mulch & Pathways": [
        {
            "id": 124,
            "name": "Garden Mulch & Pathways Processing 1",
            "distance": "33 km",
            "capacity": "405 tons/month",
            "contact": "contact124@gardenprocessing.com",
            "types": [
                "Garden Mulch & Pathways"
            ]
        },
        {
            "id": 125,
            "name": "Garden Mulch & Pathways Processing 2",
            "distance": "50 km",
            "capacity": "146 tons/month",
            "contact": "contact125@gardenprocessing.com",
            "types": [
                "Garden Mulch & Pathways"
            ]
        },
        {
            "id": 126,
            "name": "Garden Mulch & Pathways Processing 3",
            "distance": "17 km",
            "capacity": "447 tons/month",
            "contact": "contact126@gardenprocessing.com",
            "types": [
                "Garden Mulch & Pathways"
            ]
        },
    ],
    "Particle Board": [
        {
            "id": 127,
            "name": "Particle Board Processing 1",
            "distance": "36 km",
            "capacity": "414 tons/month",
            "contact": "contact127@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 128,
            "name": "Particle Board Processing 2",
            "distance": "47 km",
            "capacity": "254 tons/month",
            "contact": "contact128@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 129,
            "name": "Particle Board Processing 3",
            "distance": "50 km",
            "capacity": "379 tons/month",
            "contact": "contact129@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        }
    ],
    "Livestock Feed Supplement": [
        {
            "id": 130,
            "name": "Livestock Feed Supplement Processing 1",
            "distance": "34 km",
            "capacity": "331 tons/month",
            "contact": "contact130@livestockprocessing.com",
            "types": [
                "Livestock Feed Supplement"
            ]
        },
        {
            "id": 131,
            "name": "Livestock Feed Supplement Processing 2",
            "distance": "28 km",
            "capacity": "468 tons/month",
            "contact": "contact131@livestockprocessing.com",
            "types": [
                "Livestock Feed Supplement"
            ]
        },
        {
            "id": 132,
            "name": "Livestock Feed Supplement Processing 3",
            "distance": "35 km",
            "capacity": "231 tons/month",
            "contact": "contact132@livestockprocessing.com",
            "types": [
                "Livestock Feed Supplement"
            ]
        },
    ],
    "Biodegradable Pots": [
        {
            "id": 133,
            "name": "Biodegradable Pots Processing 1",
            "distance": "32 km",
            "capacity": "206 tons/month",
            "contact": "contact133@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        },
        {
            "id": 134,
            "name": "Biodegradable Pots Processing 2",
            "distance": "27 km",
            "capacity": "135 tons/month",
            "contact": "contact134@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        },
        {
            "id": 135,
            "name": "Biodegradable Pots Processing 3",
            "distance": "8 km",
            "capacity": "245 tons/month",
            "contact": "contact135@biodegradableprocessing.com",
            "types": [
                "Biodegradable Pots"
            ]
        },
    ],
    "Pectin Extraction": [
        {
            "id": 136,
            "name": "Pectin Extraction Processing 1",
            "distance": "28 km",
            "capacity": "103 tons/month",
            "contact": "contact136@pectinprocessing.com",
            "types": [
                "Pectin Extraction"
            ]
        },
        {
            "id": 137,
            "name": "Pectin Extraction Processing 2",
            "distance": "45 km",
            "capacity": "441 tons/month",
            "contact": "contact137@pectinprocessing.com",
            "types": [
                "Pectin Extraction"
            ]
        },
        {
            "id": 138,
            "name": "Pectin Extraction Processing 3",
            "distance": "27 km",
            "capacity": "218 tons/month",
            "contact": "contact138@pectinprocessing.com",
            "types": [
                "Pectin Extraction"
            ]
        }
    ],
    "Straw Board Panels": [
        {
            "id": 139,
            "name": "Straw Board Panels Processing 1",
            "distance": "24 km",
            "capacity": "435 tons/month",
            "contact": "contact139@strawprocessing.com",
            "types": [
                "Straw Board Panels"
            ]
        },
        {
            "id": 140,
            "name": "Straw Board Panels Processing 2",
            "distance": "35 km",
            "capacity": "321 tons/month",
            "contact": "contact140@strawprocessing.com",
            "types": [
                "Straw Board Panels"
            ]
        },
        {
            "id": 141,
            "name": "Straw Board Panels Processing 3",
            "distance": "5 km",
            "capacity": "387 tons/month",
            "contact": "contact141@strawprocessing.com",
            "types": [
                "Straw Board Panels"
            ]
        },
    ],
    "Vermicompost": [
        {
            "id": 142,
            "name": "Vermicompost Processing 1",
            "distance": "15 km",
            "capacity": "118 tons/month",
            "contact": "contact142@vermicompostprocessing.com",
            "types": [
                "Vermicompost"
            ]
        },
        {
            "id": 143,
            "name": "Vermicompost Processing 2",
            "distance": "23 km",
            "capacity": "357 tons/month",
            "contact": "contact143@vermicompostprocessing.com",
            "types": [
                "Vermicompost"
            ]
        },
        {
            "id": 144,
            "name": "Vermicompost Processing 3",
            "distance": "21 km",
            "capacity": "188 tons/month",
            "contact": "contact144@vermicompostprocessing.com",
            "types": [
                "Vermicompost"
            ]
        },
    ],
    "Mushroom Cultivation": [
        {
            "id": 145,
            "name": "Mushroom Cultivation Processing 1",
            "distance": "47 km",
            "capacity": "268 tons/month",
            "contact": "contact145@mushroomprocessing.com",
            "types": [
                "Mushroom Cultivation"
            ]
        },
        {
            "id": 146,
            "name": "Mushroom Cultivation Processing 2",
            "distance": "41 km",
            "capacity": "471 tons/month",
            "contact": "contact146@mushroomprocessing.com",
            "types": [
                "Mushroom Cultivation"
            ]
        },
        {
            "id": 147,
            "name": "Mushroom Cultivation Processing 3",
            "distance": "7 km",
            "capacity": "231 tons/month",
            "contact": "contact147@mushroomprocessing.com",
            "types": [
                "Mushroom Cultivation"
            ]
        }
    ],
    "Mango Butter": [
        {
            "id": 148,
            "name": "Mango Butter Processing 1",
            "distance": "14 km",
            "capacity": "440 tons/month",
            "contact": "contact148@mangoprocessing.com",
            "types": [
                "Mango Butter"
            ]
        },
        {
            "id": 149,
            "name": "Mango Butter Processing 2",
            "distance": "13 km",
            "capacity": "292 tons/month",
            "contact": "contact149@mangoprocessing.com",
            "types": [
                "Mango Butter"
            ]
        },
        {
            "id": 150,
            "name": "Mango Butter Processing 3",
            "distance": "25 km",
            "capacity": "486 tons/month",
            "contact": "contact150@mangoprocessing.com",
            "types": [
                "Mango Butter"
            ]
        },
    ],
    "Starch Powder": [
        {
            "id": 151,
            "name": "Starch Powder Processing 1",
            "distance": "46 km",
            "capacity": "119 tons/month",
            "contact": "contact151@starchprocessing.com",
            "types": [
                "Starch Powder"
            ]
        },
        {
            "id": 152,
            "name": "Starch Powder Processing 2",
            "distance": "9 km",
            "capacity": "364 tons/month",
            "contact": "contact152@starchprocessing.com",
            "types": [
                "Starch Powder"
            ]
        },
        {
            "id": 153,
            "name": "Starch Powder Processing 3",
            "distance": "42 km",
            "capacity": "310 tons/month",
            "contact": "contact153@starchprocessing.com",
            "types": [
                "Starch Powder"
            ]
        },
    ],
    "Animal Feed Supplement": [
        {
            "id": 154,
            "name": "Animal Feed Supplement Processing 1",
            "distance": "15 km",
            "capacity": "267 tons/month",
            "contact": "contact154@animalprocessing.com",
            "types": [
                "Animal Feed Supplement"
            ]
        },
        {
            "id": 155,
            "name": "Animal Feed Supplement Processing 2",
            "distance": "44 km",
            "capacity": "245 tons/month",
            "contact": "contact155@animalprocessing.com",
            "types": [
                "Animal Feed Supplement"
            ]
        },
        {
            "id": 156,
            "name": "Animal Feed Supplement Processing 3",
            "distance": "45 km",
            "capacity": "275 tons/month",
            "contact": "contact156@animalprocessing.com",
            "types": [
                "Animal Feed Supplement"
            ]
        }
    ],
    "Particle Board": [
        {
            "id": 157,
            "name": "Particle Board Processing 1",
            "distance": "28 km",
            "capacity": "449 tons/month",
            "contact": "contact157@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 158,
            "name": "Particle Board Processing 2",
            "distance": "36 km",
            "capacity": "353 tons/month",
            "contact": "contact158@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
        {
            "id": 159,
            "name": "Particle Board Processing 3",
            "distance": "39 km",
            "capacity": "186 tons/month",
            "contact": "contact159@particleprocessing.com",
            "types": [
                "Particle Board"
            ]
        },
    ],
    "Biochar for Soil": [
        {
            "id": 160,
            "name": "Biochar for Soil Processing 1",
            "distance": "32 km",
            "capacity": "257 tons/month",
            "contact": "contact160@biocharprocessing.com",
            "types": [
                "Biochar for Soil"
            ]
        },
        {
            "id": 161,
            "name": "Biochar for Soil Processing 2",
            "distance": "27 km",
            "capacity": "258 tons/month",
            "contact": "contact161@biocharprocessing.com",
            "types": [
                "Biochar for Soil"
            ]
        },
        {
            "id": 162,
            "name": "Biochar for Soil Processing 3",
            "distance": "28 km",
            "capacity": "100 tons/month",
            "contact": "contact162@biocharprocessing.com",
            "types": [
                "Biochar for Soil"
            ]
        },
    ],
    "Organic Pesticide Extract": [
        {
            "id": 163,
            "name": "Organic Pesticide Extract Processing 1",
            "distance": "5 km",
            "capacity": "179 tons/month",
            "contact": "contact163@organicprocessing.com",
            "types": [
                "Organic Pesticide Extract"
            ]
        },
        {
            "id": 164,
            "name": "Organic Pesticide Extract Processing 2",
            "distance": "17 km",
            "capacity": "286 tons/month",
            "contact": "contact164@organicprocessing.com",
            "types": [
                "Organic Pesticide Extract"
            ]
        },
        {
            "id": 165,
            "name": "Organic Pesticide Extract Processing 3",
            "distance": "40 km",
            "capacity": "360 tons/month",
            "contact": "contact165@organicprocessing.com",
            "types": [
                "Organic Pesticide Extract"
            ]
        }
    ],
    "Biofuel Briquettes": [
        {
            "id": 166,
            "name": "Biofuel Briquettes Processing 1",
            "distance": "25 km",
            "capacity": "353 tons/month",
            "contact": "contact166@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
        {
            "id": 167,
            "name": "Biofuel Briquettes Processing 2",
            "distance": "14 km",
            "capacity": "179 tons/month",
            "contact": "contact167@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
        {
            "id": 168,
            "name": "Biofuel Briquettes Processing 3",
            "distance": "10 km",
            "capacity": "362 tons/month",
            "contact": "contact168@biofuelprocessing.com",
            "types": [
                "Biofuel Briquettes"
            ]
        },
    ],
    "Compost": [
        {
            "id": 169,
            "name": "Compost Processing 1",
            "distance": "37 km",
            "capacity": "241 tons/month",
            "contact": "contact169@compostprocessing.com",
            "types": [
                "Compost"
            ]
        },
        {
            "id": 170,
            "name": "Compost Processing 2",
            "distance": "34 km",
            "capacity": "201 tons/month",
            "contact": "contact170@compostprocessing.com",
            "types": [
                "Compost"
            ]
        },
        {
            "id": 171,
            "name": "Compost Processing 3",
            "distance": "28 km",
            "capacity": "223 tons/month",
            "contact": "contact171@compostprocessing.com",
            "types": [
                "Compost"
            ]
        },
    ],
    "Fiberboard Panels": [
        {
            "id": 172,
            "name": "Fiberboard Panels Processing 1",
            "distance": "31 km",
            "capacity": "338 tons/month",
            "contact": "contact172@fiberboardprocessing.com",
            "types": [
                "Fiberboard Panels"
            ]
        },
        {
            "id": 173,
            "name": "Fiberboard Panels Processing 2",
            "distance": "40 km",
            "capacity": "436 tons/month",
            "contact": "contact173@fiberboardprocessing.com",
            "types": [
                "Fiberboard Panels"
            ]
        },
        {
            "id": 174,
            "name": "Fiberboard Panels Processing 3",
            "distance": "5 km",
            "capacity": "443 tons/month",
            "contact": "contact174@fiberboardprocessing.com",
            "types": [
                "Fiberboard Panels"
            ]
        }
    ],
    "Biodegradable Plates & Bowls": [
        {
            "id": 175,
            "name": "Biodegradable Plates & Bowls Processing 1",
            "distance": "34 km",
            "capacity": "188 tons/month",
            "contact": "contact175@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Bowls"
            ]
        },
        {
            "id": 176,
            "name": "Biodegradable Plates & Bowls Processing 2",
            "distance": "49 km",
            "capacity": "190 tons/month",
            "contact": "contact176@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Bowls"
            ]
        },
        {
            "id": 177,
            "name": "Biodegradable Plates & Bowls Processing 3",
            "distance": "9 km",
            "capacity": "145 tons/month",
            "contact": "contact177@biodegradableprocessing.com",
            "types": [
                "Biodegradable Plates & Bowls"
            ]
        },
    ],
    "Coir-like Fiber Products": [
        {
            "id": 178,
            "name": "Coir-like Fiber Products Processing 1",
            "distance": "44 km",
            "capacity": "216 tons/month",
            "contact": "contact178@coirlikeprocessing.com",
            "types": [
                "Coir-like Fiber Products"
            ]
        },
        {
            "id": 179,
            "name": "Coir-like Fiber Products Processing 2",
            "distance": "29 km",
            "capacity": "111 tons/month",
            "contact": "contact179@coirlikeprocessing.com",
            "types": [
                "Coir-like Fiber Products"
            ]
        },
        {
            "id": 180,
            "name": "Coir-like Fiber Products Processing 3",
            "distance": "27 km",
            "capacity": "439 tons/month",
            "contact": "contact180@coirlikeprocessing.com",
            "types": [
                "Coir-like Fiber Products"
            ]
        },
    ],
    "Growing Medium": [
        {
            "id": 181,
            "name": "Growing Medium Processing 1",
            "distance": "21 km",
            "capacity": "111 tons/month",
            "contact": "contact181@growingprocessing.com",
            "types": [
                "Growing Medium"
            ]
        },
        {
            "id": 182,
            "name": "Growing Medium Processing 2",
            "distance": "39 km",
            "capacity": "322 tons/month",
            "contact": "contact182@growingprocessing.com",
            "types": [
                "Growing Medium"
            ]
        },
        {
            "id": 183,
            "name": "Growing Medium Processing 3",
            "distance": "26 km",
            "capacity": "463 tons/month",
            "contact": "contact183@growingprocessing.com",
            "types": [
                "Growing Medium"
            ]
        }
    ]
}



@app.get("/api/factories/{waste_type}")
def get_factories(waste_type: str):
    return FACTORIES.get(waste_type, [])

@app.post("/analyze-bio-waste")
async def analyze_image(image: UploadFile = File(...)):
    try:
        if not image:
            raise HTTPException(status_code=400, detail="No image uploaded")

        image_bytes = await image.read()
        img = Image.open(io.BytesIO(image_bytes))

        prompt = """
        Analyze this image and:
        1. Identify the type of bio-waste present
        2. Classify it (organic, agricultural, food waste, etc.)
        3. Explain all possible uses:
            - Composting
            - Biogas production
            - Recycling or reuse
        4. Provide a detailed explanation of each use
        5. Mention environmental benefits
        """

        response = model.generate_content([prompt, img])

        return {
            "analysis": response.text
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))