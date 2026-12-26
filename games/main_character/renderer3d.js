var ee = Object.freeze([{ id: 0, key: "nursery", name: "Nursery Years", subtitle: "Baby & Toddler (0–3)", minAge: 0, maxAge: 3, track: "nursery",
 roomLabel: "Sunlit Nursery", summary: "Everything is brand new: wooden blocks, nap schedules, and parents pointing a smartphone ring-light at your crib." },
 { id: 1, key: "childhood", name: "Elementary Days", subtitle: "Growing Kid (4–10)", minAge: 4, maxAge: 10, track: "nursery", roomLabel: "Sticker Bedroom",
 summary: "Recess politics, picture books, first outfits, and noticing which kids already brought tablets to lunch." }, { id: 2, key: "teen",
 name: "High School Feed", subtitle: "Teen Crucible (11–17)", minAge: 11, maxAge: 17, track: "youth", roomLabel: "RGB Teen Bedroom", summary: "Your own @handle unlocks. Every outfit, late-night study grind, boba shift, and group-chat reply pulls between conformity and your future." },
 { id: 3, key: "young_adult", name: "Launchpad Era", subtitle: "Young Adult (18–24)", minAge: 18, maxAge: 24, track: "youth", roomLabel: "City Shared Studio",
 summary: "Rent is due. Choose between degrees, creator algorithms, or grinding the entry-level ladder while keeping real friendships alive." },
 { id: 4, key: "adult", name: "Prime Climb", subtitle: "Career & Status (25–44)", minAge: 25, maxAge: 44, track: "career", roomLabel: "Urban Loft",
 summary: "Promotions, lifestyle inflation, curated dinner parties, and the razor-thin line between ambition and burnout." }, { id: 5, key: "midlife",
 name: "Second Act", subtitle: "Midlife & Legacy (45–64)", minAge: 45, maxAge: 64, track: "career", roomLabel: "Walnut Residence", summary: "Early health, study, and relationship choices compound now. Double down on status or reinvent life on your own terms." },
 { id: 6, key: "golden", name: "Golden Sunroom", subtitle: "Reflections (65+)", minAge: 65, maxAge: 120, track: "golden", roomLabel: "Garden Conservatory",
 summary: "Algorithms fade; real bonds, health, and the story you actually lived shine brightest." }]);
function me(e) {
  for (let o of ee) if (e >= o.minAge && e <= o.maxAge) return o;
  return ee[ee.length - 1];
}
var oe = Object.freeze([{ id: 0, name: "Mocha Berry", skin: "#9c623e", skinShadow: "#7c4829", hair: "#2b1b28", hairHi: "#6d466b", eyes: "#5b2e48",
 blush: "#ff7aa2" }, { id: 1, name: "Peach Matcha", skin: "#f6d2be", skinShadow: "#dfb099", hair: "#3b2824", hairHi: "#7c564c", eyes: "#2d7a5e",
 blush: "#ff8da1" }, { id: 2, name: "Sakura Milk", skin: "#ffe2d4", skinShadow: "#ebc0ad", hair: "#d96b98", hairHi: "#ffb3d1", eyes: "#3b82f6",
 blush: "#ff7597" }, { id: 3, name: "Cocoa Starlight", skin: "#633a24", skinShadow: "#472615", hair: "#1d1829", hairHi: "#56477a", eyes: "#8b5cf6",
 blush: "#f472b6" }, { id: 4, name: "Honey Caramel", skin: "#d59b6a", skinShadow: "#b47949", hair: "#231f2e", hairHi: "#524b6e", eyes: "#d97706",
 blush: "#ff858d" }, { id: 5, name: " Sky Lavender", skin: "#fce4d8", skinShadow: "#e3bfa9", hair: "#6d5dfc", hairHi: "#b4abff", eyes: "#ec4899",
 blush: "#ff80b5" }]), We = Object.freeze([{ id: 0, name: "Fluffy Wolf-Cut", icon: "✨" }, { id: 1, name: "Ribbon Twin-Tails", icon: "🎀" }, {
 id: 2, name: "Tousled Shonen Spikes", icon: "⚡" }, { id: 3, name: "Sleek Hime Bob", icon: "🌙" }, { id: 4, name: "Wavy Starlight Long", icon: "💫" },
 { id: 5, name: "Soft Cloud Curls", icon: "☁️" }]), ke = Object.freeze([{ key: "family", bit: 1, unlockAge: 0, name: "Parents & Family", role: "Home Base",
 vibe: "Warmth, health & pride", prefFashion: 35, prefComfort: 70, conformityBias: 0, bio: "Always want to know if you are eating vegetables, sleeping enough, and studying for your future.",
 avatarColor: "#f59e0b" }, { key: "maya", bit: 2, unlockAge: 4, name: "Maya", role: "Authentic Bestie", vibe: "Loves honesty & comfort; hates fake clout",
 prefFashion: 30, prefComfort: 82, conformityBias: -1, bio: "Met you on the preschool carpet. Values thrifted hoodies, real late-night talks, and staying true to yourself.",
 avatarColor: "#10b981" }, { key: "chloe", bit: 4, unlockAge: 9, name: "Chloe", role: "Trendsetter Clique Lead", vibe: "Demands 68+ Fashion; boosts viral clout",
 prefFashion: 72, prefComfort: 20, conformityBias: 1, bio: "Runs the popular group chat. Wearing fuzzy clogs or baggy sweats to her hangout can end your invite streak overnight.",
 avatarColor: "#ec4899" }, { key: "dev", bit: 8, unlockAge: 11, name: "Dev", role: "Study & Lab Partner", vibe: "Respects focus, intellect & ambition",
 prefFashion: 42, prefComfort: 68, conformityBias: 0, bio: "Trades exam notes in high school and co-founds ambitious tech & research projects in adulthood.",
 avatarColor: "#38bdf8" }, { key: "partner", bit: 16, unlockAge: 15, name: "Alex", role: "Romantic Interest", vibe: "Values charm, confidence & quality time",
 prefFashion: 60, prefComfort: 55, conformityBias: 0, bio: "Notices when you dress with intention—and notices even faster when you ignore date night to doomscroll or work overtime.",
 avatarColor: "#a855f7" }, { key: "sloane", bit: 32, unlockAge: 19, name: "Sloane", role: "Industry Mentor & Exec", vibe: "Rewards sharp polish & career drive",
 prefFashion: 76, prefComfort: 32, conformityBias: 1, bio: "Gatekeeper to fast-track promotions, brand sponsorships, and executive circles.",
 avatarColor: "#f43f5e" }]), Ee = Object.freeze(Object.fromEntries(ke.map((e) => [e.key, e]))), z = Object.freeze({ head: [{ index: 0, slot: "head",
 rarity: 1, name: "Bouncy Ahoge Hair", price: 0, minAge: 0, comfort: 94, fashion: 48, smart: 60, conformity: 0, tag: "cozy", color: "#000000",
 accent: "#ffffff", desc: "Effortless anime hair with a springy top-strand." }, { index: 1, slot: "head", rarity: 1, name: "Pastel Bear Knit Beanie",
 price: 0, minAge: 3, comfort: 97, fashion: 58, smart: 40, conformity: -3, tag: "thrift", color: "#f59e0b", accent: "#fef3c7", desc: "Cozy ribbed beanie with tiny knit ears. Maya adores it!" },
 { index: 2, slot: "head", rarity: 2, name: "Cat-Ear Cyber Headphones", price: 65, minAge: 8, comfort: 86, fashion: 78, smart: 62, conformity: -2,
 tag: "street", color: "#312e81", accent: "#38bdf8", desc: "Glowing neon neko ears that mute hallway gossip." }, { index: 3, slot: "head", rarity: 2,
 name: "Heart-Tint Clout Shades", price: 135, minAge: 11, comfort: 45, fashion: 92, smart: 48, conformity: 9, tag: "luxury", color: "#ff4d94",
 accent: "#ffe4f0", desc: "Rose-tinted heart lenses. Pure main-character aura!" }, { index: 4, slot: "head", rarity: 2, name: "Star-Clip Street Cap",
 price: 45, minAge: 6, comfort: 78, fashion: 74, smart: 66, conformity: 4, tag: "street", color: "#2563eb", accent: "#fde047", desc: "Embroidered streetwear crown pinned with Y2K star clips." },
 { index: 5, slot: "head", rarity: 3, name: "Harajuku Ribbon Beret", price: 210, minAge: 14, comfort: 38, fashion: 97, smart: 84, conformity: 8,
 tag: "luxury", color: "#be185d", accent: "#fde047", desc: "★★★ Legendary editorial beret with golden star charm." }], top: [{ index: 0, slot: "top",
 rarity: 1, name: "Cloud-Soft Ringer Tee", price: 0, minAge: 0, comfort: 92, fashion: 40, smart: 44, conformity: -1, tag: "cozy", color: "#60a5fa",
 accent: "#ffffff", desc: "Cute pastel sky tee with contrast collar." }, { index: 1, slot: "top", rarity: 1, name: "Oversized Lavender Hoodie",
 price: 0, minAge: 3, comfort: 99, fashion: 42, smart: 30, conformity: -5, tag: "cozy", color: "#8b5cf6", accent: "#ede9fe", desc: "Puffy sweater-paws sleeves! Comfy heaven, clique gamble." },
 { index: 2, slot: "top", rarity: 2, name: "Thrifted Patchwork Cardigan", price: 38, minAge: 7, comfort: 85, fashion: 70, smart: 58, conformity: -6,
 tag: "thrift", color: "#d97706", accent: "#fef3c7", desc: "Indie art-kid cardigan over a crisp graphic tee." }, { index: 3, slot: "top", rarity: 2,
 name: "Tokyo Varsity Bomber", price: 95, minAge: 10, comfort: 72, fashion: 84, smart: 60, conformity: 6, tag: "street", color: "#10b981", accent: "#ffffff",
 desc: "Mint-and-cream satin varsity jacket with star emblem." }, { index: 4, slot: "top", rarity: 2, name: "Y2K Cyber-Pop Cropped Puffer", price: 75,
 minAge: 12, comfort: 34, fashion: 90, smart: 46, conformity: 11, tag: "street", color: "#ec4899", accent: "#fdf2f8", desc: "Glossy bubble-pink silhouette trending across every FYP." },
 { index: 5, slot: "top", rarity: 3, name: "Academy Ribbon Blazer", price: 185, minAge: 15, comfort: 44, fashion: 89, smart: 96, conformity: 7,
 tag: "smart", color: "#1e293b", accent: "#f43f5e", desc: "★★★ Crisp tailored blazer with anime crest & ribbon tie." }, { index: 6, slot: "top",
 rarity: 3, name: "Idol Starlight Couture Coat", price: 320, minAge: 18, comfort: 24, fashion: 100, smart: 92, conformity: 10, tag: "luxury",
 color: "#f5d0fe", accent: "#7e22ce", desc: "★★★ Breathtaking runway cape-trench that turns every head." }], bottom: [{ index: 0, slot: "bottom",
 rarity: 1, name: "Pastel Lounge Shorts", price: 0, minAge: 0, comfort: 95, fashion: 30, smart: 25, conformity: -3, tag: "cozy", color: "#94a3b8",
 accent: "#f1f5f9", desc: "Breezy elastic waist for playmats and naps." }, { index: 1, slot: "bottom", rarity: 1, name: "Fluffy Cloud Sweatpants",
 price: 0, minAge: 4, comfort: 99, fashion: 20, smart: 18, conformity: -6, tag: "cozy", color: "#64748b", accent: "#e2e8f0", desc: "100% cozy nap energy. Chloe will pretend she doesn’t know you." },
 { index: 2, slot: "bottom", rarity: 2, name: "Techwear Strap Cargos", price: 60, minAge: 9, comfort: 80, fashion: 79, smart: 48, conformity: 3,
 tag: "street", color: "#4d7c0f", accent: "#bef264", desc: "Wide-leg street cargos with neon buckle straps." }, { index: 3, slot: "bottom", rarity: 2,
 name: "Cuffed Harajuku Denim", price: 110, minAge: 11, comfort: 54, fashion: 83, smart: 72, conformity: 4, tag: "thrift", color: "#2563eb",
 accent: "#bfdbfe", desc: "Vintage wide-cuff indigo denim with star pocket stitch." }, { index: 4, slot: "bottom", rarity: 2, name: "Pleated Check Skirt / Slacks",
 price: 145, minAge: 14, comfort: 48, fashion: 88, smart: 95, conformity: 7, tag: "smart", color: "#334155", accent: "#f472b6", desc: "Sharp anime academy pleats that slay interviews & mixers." },
 { index: 5, slot: "bottom", rarity: 3, name: "Runway Velvet Silhouette", price: 260, minAge: 17, comfort: 22, fashion: 99, smart: 86, conformity: 10,
 tag: "luxury", color: "#18181b", accent: "#fbbf24", desc: "★★★ Zero legroom, 1,000% magazine-cover drama." }], shoes: [{ index: 0, slot: "shoes",
 rarity: 1, name: "Puffy Cozy Socks", price: 0, minAge: 0, comfort: 96, fashion: 25, smart: 20, conformity: -2, tag: "cozy", color: "#f1f5f9",
 accent: "#94a3b8", desc: "Soft pastel ankle socks." }, { index: 1, slot: "shoes", rarity: 1, name: "Kawaii Frog Foam Clogs", price: 0, minAge: 4,
 comfort: 100, fashion: 15, smart: 12, conformity: -8, tag: "cozy", color: "#84cc16", accent: "#ecfccb", desc: "Squishy lime clogs with charms—instant ick for fashion snobs!" },
 { index: 2, slot: "shoes", rarity: 1, name: "Doodled Canvas Low-Tops", price: 0, minAge: 5, comfort: 84, fashion: 60, smart: 50, conformity: -2,
 tag: "thrift", color: "#ef4444", accent: "#ffffff", desc: "Classic red kicks covered in pen stars." }, { index: 3, slot: "shoes", rarity: 3,
 name: "Chunky Neon Hype Kicks", price: 175, minAge: 11, comfort: 58, fashion: 95, smart: 56, conformity: 10, tag: "street", color: "#f97316",
 accent: "#ffffff", desc: "★★★ Limited raffle platforms! +1,000 Hallway Aura." }, { index: 4, slot: "shoes", rarity: 2, name: "Platform Mary-Janes / Boots",
 price: 160, minAge: 15, comfort: 40, fashion: 90, smart: 94, conformity: 6, tag: "smart", color: "#1c1917", accent: "#f472b6", desc: "Glossy dark platforms with metallic buckle shine." },
 { index: 5, slot: "shoes", rarity: 3, name: "Starlight Idol Heels / Loafers", price: 280, minAge: 18, comfort: 16, fashion: 100, smart: 92,
 conformity: 11, tag: "luxury", color: "#be123c", accent: "#fde047", desc: "★★★ Blisters in 20 minutes, iconic forever." }] }), qe = Object.freeze([{
 id: 0, minAge: 5, maxAge: 10, title: "School Picture & Playground Showcase", subtitle: "Classmates are showing off brand-new kicks while recess tag needs room to sprint.",
 targetFashion: 52, targetComfort: 65, targetSmart: 40, attendees: ["maya", "chloe"] }, { id: 1, minAge: 11, maxAge: 17, title: "High School Hallway & Clique Hangout",
 subtitle: "Chloe’s squad is rating outfits by the lockers, while Maya just wants to grab thrift coffee.", targetFashion: 74, targetComfort: 55,
 targetSmart: 48, attendees: ["chloe", "maya", "partner"] }, { id: 2, minAge: 11, maxAge: 23, title: "Finals Week Marathon & Study Lounge", subtitle: "Six hours under library fluorescents—stiff runway gear will wreck your back, pajamas get side-eyed.",
 targetFashion: 48, targetComfort: 80, targetSmart: 62, attendees: ["dev", "maya"] }, { id: 3, minAge: 18, maxAge: 120, title: "Career Mixer & Mentor Spotlight",
 subtitle: "Sloane is introducing rising talent. Polish opens doors; discomfort drains your stamina.", targetFashion: 78, targetComfort: 48,
 targetSmart: 84, attendees: ["sloane", "chloe", "partner"] }, { id: 4, minAge: 16, maxAge: 120, title: "Rooftop Evening & Date Night", subtitle: "City lights, candid camera flashes, and three blocks of walking after dinner.",
 targetFashion: 80, targetComfort: 58, targetSmart: 70, attendees: ["partner", "chloe", "maya"] }]), ze = Object.freeze([{ id: 0, name: "Quiet Luxury & Minimalist Polish",
 badge: "✨ TRENDING: Quiet Luxury", desc: "Algorithm boosts clean aesthetics, smart/luxury fits & understated captions. Penalizes loud humblebrags.",
 bestSubject: "aesthetic", bestFilter: "golden", bestTone: "minimal", saturatedSubject: "drama", conformityPush: 7 }, { id: 1, name: "Raw Unfiltered Photo-Dump",
 badge: "📷 TRENDING: Raw Authenticity", desc: "Audiences crave messy desks, no-filter grain & self-deprecating honesty. Hyper-glam looks out of touch!",
 bestSubject: "realtalk", bestFilter: "raw", bestTone: "humor", saturatedSubject: "flex", conformityPush: -6 }, { id: 2, name: "Streetwear Drop & Neon Hype",
 badge: "🔥 TRENDING: Hype & Fit-Checks", desc: "Outfit checks, neon cyber color-grading & bold energy dominate the For You feed.", bestSubject: "fitcheck",
 bestFilter: "neon", bestTone: "flex", saturatedSubject: "study", conformityPush: 9 }, { id: 3, name: "5AM Grindset & Deep Focus Core", badge: "⚡ TRENDING: Study & Hustle Core",
 desc: "Time-lapse study desks, gym splits & insightful captions rack up saves and shares.", bestSubject: "study", bestFilter: "crisp", bestTone: "sincere",
 saturatedSubject: "drama", conformityPush: 4 }, { id: 4, name: "Cozy Wholesome & Golden Hour", badge: "🌿 TRENDING: Cozy Friends & Touching Grass",
 desc: "Park walks, friendship moments & warm golden light melt even the most cynical scrollers.", bestSubject: "friends", bestFilter: "golden",
 bestTone: "sincere", saturatedSubject: "flex", conformityPush: -4 }, { id: 5, name: "Spicy Discourse & Cultural Hot-Takes", badge: "🌶️ TRENDING: Unfiltered Discourse",
 desc: "Bold takes on modern conformity spark massive comment wars—huge viral ceiling, real ratio risk!", bestSubject: "drama", bestFilter: "raw",
 bestTone: "bold", saturatedSubject: "aesthetic", conformityPush: -2 }]), Oe = Object.freeze([{ id: "fitcheck", index: 0, icon: "👟", label: "Mirror Outfit Check",
 desc: "Scales with your current Outfit Fashion & Looks", conformity: 6 }, { id: "aesthetic", index: 1, icon: "🍵", label: "Curated Cafe & Lifestyle",
 desc: "Polished iced-matcha & skyline aesthetic", conformity: 8 }, { id: "study", index: 2, icon: "💻", label: "Desk Setup & Grind Time-Lapse",
 desc: "Scales with Intelligence & Academic/Career progress", conformity: 2 }, { id: "friends", index: 3, icon: "🫶", label: "Candid Squad Memory",
 desc: "Boosts Inner Circle bonds & wholesome engagement", conformity: -3 }, { id: "realtalk", index: 4, icon: "🌙", label: "2AM Unfiltered Real Talk",
 desc: "Authentic vulnerability; breaks conformity mold", conformity: -8 }, { id: "drama", index: 5, icon: "🎤", label: "Spicy Cultural Hot-Take",
 desc: "High viral multiplier, volatile comment section", conformity: -4 }]), Se = Object.freeze([{ id: "golden", index: 0, label: "Golden Hour",
 palette: ["#f59e0b", "#fb7185", "#fef3c7"], conformity: 3 }, { id: "neon", index: 1, label: "Cyber Pop", palette: ["#6366f1", "#ec4899", "#38bdf8"],
 conformity: 6 }, { id: "raw", index: 2, label: "No-Filter Grain", palette: ["#475569", "#94a3b8", "#f1f5f9"], conformity: -6 }, { id: "crisp",
 index: 3, label: "Editorial Studio", palette: ["#0f172a", "#14b8a6", "#e2e8f0"], conformity: 5 }]), je = Object.freeze([{ id: "minimal", index: 0,
 label: 'Effortless Minimal ("quiet mornings.")', conformity: 5 }, { id: "humor", index: 1, label: 'Self-Deprecating Wit ("last 2 braincells fighting")',
 conformity: -4 }, { id: "sincere", index: 2, label: 'Heartfelt & Real ("grateful for real ones")', conformity: -5 }, { id: "flex", index: 3,
 label: 'Main-Character Flex ("new era unlocked ✨")', conformity: 9 }, { id: "bold", index: 4, label: 'Unpopular Opinion ("we are all dressing like clones")',
 conformity: -7 }]), Ne = Object.freeze([{ id: 0, name: "Growing Up / Student", basePay: 0, minIntel: 0, minAcademic: 0, minLooks: 0, minFollowers: 0,
 stress: 0, desc: "Building the foundation for adulthood." }, { id: 1, name: "Hospitality & Retail Lead", basePay: 650, minIntel: 0, minAcademic: 0,
 minLooks: 0, minFollowers: 0, stress: 4, desc: "Immediate steady paychecks without degree gates." }, { id: 2, name: "Software & AI Research",
 basePay: 1850, minIntel: 68, minAcademic: 170, minLooks: 0, minFollowers: 0, stress: 6, desc: "High long-term compensation unlocked by years of studying hard." },
 { id: 3, name: "Full-Time Content Creator", basePay: 1100, minIntel: 30, minAcademic: 0, minLooks: 52, minFollowers: 2500, stress: 7, desc: "Income scales dynamically with your Follower count & viral streaks." },
 { id: 4, name: "Fashion & Creative Director", basePay: 1550, minIntel: 50, minAcademic: 80, minLooks: 68, minFollowers: 800, stress: 5, desc: "Turns style instincts, charm, and industry connections into prestige." },
 { id: 5, name: "Corporate Strategy & Finance", basePay: 2100, minIntel: 74, minAcademic: 210, minLooks: 50, minFollowers: 0, stress: 9, desc: "Top-tier salary ceiling, intense conformity & burnout pressure." },
 { id: 6, name: "Independent Arts & Community Lab", basePay: 980, minIntel: 48, minAcademic: 60, minLooks: 0, minFollowers: 0, stress: 2, desc: "Modest pay, extraordinary authenticity, happiness, and human connection." }]),
 $e = Object.freeze([{ tier: 0, name: "Family Home / Campus Dorm", upkeep: 0, upgradeCost: 0, happyBonus: 0, healthBonus: 1 }, { tier: 1, name: "Shared Walk-Up Studio",
 upkeep: 320, upgradeCost: 600, happyBonus: 1, healthBonus: 0 }, { tier: 2, name: "Sunlit Aesthetic Loft", upkeep: 780, upgradeCost: 2800, happyBonus: 3,
 healthBonus: 2 }, { tier: 3, name: "Architectural Designer Condo", upkeep: 1650, upgradeCost: 9500, happyBonus: 5, healthBonus: 3 }, { tier: 4,
 name: "Skyline Glass Penthouse", upkeep: 3400, upgradeCost: 28e3, happyBonus: 7, healthBonus: 4 }]), Ke = Object.freeze([{ id: "baby_blocks",
 minAge: 0, maxAge: 3, icon: "🧱", title: "Stack Wooden Shapes & Babble", shortDesc: "Spark early curiosity instead of staring at a glowing screen.",
 longTag: "📈 Long-Term: Strong early Intelligence & problem-solving base", deltas: { intelligence: 6, health: 2, happiness: 2, looks: 0, socials: 2,
 conformity: -2 }, npcDeltas: { family: 4 }, moneyDelta: 0, academicDelta: 8 }, { id: "baby_giggle", minAge: 0, maxAge: 3, icon: "🥰", title: "Giggle, Cuddle & Play Peekaboo",
 shortDesc: "Charm every relative in the room and soak up family warmth.", longTag: "📈 Long-Term: High family trust & natural social charm",
 deltas: { happiness: 7, socials: 6, looks: 4, health: 2, intelligence: 1, conformity: 1 }, npcDeltas: { family: 7 }, moneyDelta: 0, academicDelta: 0 },
 { id: "baby_tablet", minAge: 0, maxAge: 3, icon: "📱", title: "Hypnotized by Baby-Stream Tablet", shortDesc: "Instant neon dopamine pacifier while parents film your reaction.",
 longTag: "⚠️ Short-term calm & early screen conformity, −Health/Focus", deltas: { happiness: 5, conformity: 7, health: -3, intelligence: -2,
 looks: 1, socials: -2 }, npcDeltas: { family: 1 }, moneyDelta: 0, academicDelta: 0, followerGain: 25 }, { id: "baby_nap", minAge: 0, maxAge: 3,
 icon: "😴", title: "Deep Nap & Tummy-Time Crawl", shortDesc: "Grow strong lungs, motor skills, and rosy cheeks.", longTag: "📈 Long-Term: Durable physical Health foundation",
 deltas: { health: 8, happiness: 4, intelligence: 2, looks: 2, socials: 1, conformity: 0 }, npcDeltas: { family: 3 }, moneyDelta: 0, academicDelta: 0,
 clearsBurnout: true }, { id: "kid_read", minAge: 4, maxAge: 10, icon: "📚", title: "Devour Library Books & Science Kits", shortDesc: "Skip cartoon talk to build volcanoes and read under the covers.",
 longTag: "📈 Long-Term: High Intelligence & Academic lead, −Recess popularity", deltas: { intelligence: 8, happiness: -2, socials: -3, health: 0,
 looks: 0, conformity: -5 }, npcDeltas: { family: 5, maya: 2, chloe: -3 }, moneyDelta: 0, academicDelta: 18 }, { id: "kid_recess", minAge: 4,
 maxAge: 10, icon: "⚽", title: "Playground Tag & Bestie Adventures", shortDesc: "Run until sunset, scrape your knees, and make real childhood memories.",
 longTag: "📈 Long-Term: Strong Maya bond, Health & genuine Happiness", deltas: { happiness: 8, health: 6, socials: 7, intelligence: 1, looks: 2,
 conformity: -2 }, npcDeltas: { maya: 8, family: 2 }, moneyDelta: 0, academicDelta: 2, clearsBurnout: true }, { id: "kid_trendtoys", minAge: 4,
 maxAge: 10, icon: "✨", title: "Copy Viral Toy & Dance Craze", shortDesc: "Memorize the exact viral dance so the popular lunch table lets you sit down.",
 longTag: "📈 Short-term Clique boost & Charm, +Conformity pressure", deltas: { socials: 6, looks: 5, conformity: 8, happiness: 2, intelligence: -2,
 health: 1 }, npcDeltas: { chloe: 9, maya: -3 }, moneyDelta: 0, academicDelta: 0 }, { id: "kid_art", minAge: 4, maxAge: 10, icon: "🖍️", title: "Sketchbook Comics & Cardboard Fort",
 shortDesc: "Invent your own weird universe instead of watching unboxing videos.", longTag: "📈 Long-Term: Boosts Intelligence, Charm & authentic Happiness",
 deltas: { happiness: 6, intelligence: 4, looks: 3, conformity: -6, health: 1, socials: 2 }, npcDeltas: { maya: 6, family: 4 }, moneyDelta: 0,
 academicDelta: 6 }, { id: "kid_chores", minAge: 6, maxAge: 10, icon: "🧹", title: "Weekend Chores & Lemonade Stand", shortDesc: "Trade Saturday cartoons for your very first crisp dollar bills.",
 longTag: "📈 Long-Term: Early savings for wardrobe upgrades, −Weekend fun", deltas: { happiness: -3, intelligence: 3, socials: 2, health: 1,
 looks: 0, conformity: 1 }, npcDeltas: { family: 6 }, moneyDelta: 35, academicDelta: 4 }, { id: "teen_study_hard", minAge: 11, maxAge: 17, icon: "🎓",
 title: "Grind Honors & AP Exam Cram", shortDesc: "Lock in at your desk all weekend. No time for shifts or mall hangouts.", longTag: "📈 Long-Term: Massive Intel, Scholarship & 2.5× Career Pay — short-term −Happy, −Friends, $0 cash",
 deltas: { intelligence: 9, happiness: -7, socials: -6, health: -3, looks: -1, conformity: -3 }, npcDeltas: { dev: 8, family: 6, chloe: -6, maya: -2,
 partner: -4 }, moneyDelta: 0, academicDelta: 34, requiresNoBurnout: true }, { id: "teen_part_time", minAge: 14, maxAge: 17, icon: "🧋", title: "Work Boba & Mall Sneaker Shift",
 shortDesc: "Clock 16 hours steaming oat milk so you can actually afford trendy clothes.", longTag: "📈 Short-Term: +$190 Cash & street smarts, but −Study time & −Energy",
 deltas: { happiness: -4, health: -3, socials: 3, intelligence: 1, looks: 1, conformity: 3 }, npcDeltas: { family: 2, dev: -2 }, moneyDelta: 190,
 academicDelta: -4, requiresNoBurnout: true }, { id: "teen_clique_party", minAge: 11, maxAge: 17, icon: "🎉", title: "Clique Hangout & Group-Chat Party",
 shortDesc: "Show up, laugh at every inside joke, and take flash selfies for the feed.", longTag: "📈 Short-Term: +Happy, +Friends & +Followers, −$45 & −Academic focus",
 deltas: { happiness: 8, socials: 9, looks: 4, conformity: 8, intelligence: -3, health: -2 }, npcDeltas: { chloe: 10, partner: 6, dev: -3 },
 moneyDelta: -45, academicDelta: -6, followerGain: 140 }, { id: "teen_glowup", minAge: 11, maxAge: 17, icon: "💪", title: "Gym Split, Skincare & Posture Routine",
 shortDesc: "Invest in physical vitality and mirror confidence.", longTag: "📈 Long-Term: Boosts Health, Looks/Charm & dating/creator confidence",
 deltas: { health: 7, looks: 8, happiness: 3, socials: 2, intelligence: 0, conformity: 4 }, npcDeltas: { partner: 5, chloe: 4 }, moneyDelta: -25,
 academicDelta: 0, clearsBurnout: true }, { id: "teen_unplugged", minAge: 11, maxAge: 17, icon: "🌿", title: "Phone-Off Skate & Deep Talk with Maya",
 shortDesc: "Leave your phone on Airplane Mode and breathe real evening air.", longTag: "📈 Restores Burnout, +Happy, +Authenticity, −Clique FOMO clout",
 deltas: { happiness: 10, health: 6, socials: 4, conformity: -9, intelligence: 2, looks: 0 }, npcDeltas: { maya: 11, chloe: -5, family: 3 },
 moneyDelta: 0, academicDelta: 2, clearsBurnout: true }, { id: "ya_uni_grind", minAge: 18, maxAge: 24, icon: "🏛️", title: "University Seminar & Research Sprint",
 shortDesc: "Pay tuition/time now to unlock top-tier Research, Finance & Director roles.", longTag: "📈 Long-Term: +40 Academic & elite salary multiplier, −$240 & −Leisure",
 deltas: { intelligence: 8, happiness: -5, socials: -4, health: -3, looks: 0, conformity: 1 }, npcDeltas: { dev: 8, sloane: 6, family: 5, partner: -3 },
 moneyDelta: -240, academicDelta: 40, requiresNoBurnout: true }, { id: "ya_work_hustle", minAge: 18, maxAge: 24, icon: "💼", title: "Double Shifts & Career Ladder Grind",
 shortDesc: "Take every extra shift and client deck to stack cash and experience fast.", longTag: "📈 Immediate Paycheck & Promotion XP, risks Burnout & lonely nights",
 deltas: { happiness: -6, health: -4, intelligence: 3, socials: -4, looks: 0, conformity: 5 }, npcDeltas: { sloane: 9, partner: -5, maya: -3 },
 moneyDelta: 780, academicDelta: 6, careerXp: 1, requiresNoBurnout: true }, { id: "ya_creator_collab", minAge: 18, maxAge: 24, icon: "🎥", title: "Film Collab Reel at Trendy Rooftop",
 shortDesc: "Network with micro-influencers under ring lights and tag three brands.", longTag: "📈 Grows Followers, Looks & Creator sponsors, +Conformity pressure",
 deltas: { looks: 5, socials: 7, conformity: 8, happiness: 3, health: -2, intelligence: 0 }, npcDeltas: { chloe: 9, sloane: 4, maya: -4 }, moneyDelta: -80,
 academicDelta: 0, followerGain: 650 }, { id: "ya_date_friends", minAge: 18, maxAge: 24, icon: "🕯️", title: "Homemade Pasta Night with Inner Circle",
 shortDesc: "Cheap groceries, zero Instagram stories, real laughter past midnight.", longTag: "📈 Heals Burnout, deepens Maya & Alex bonds, −Conformity stress",
 deltas: { happiness: 11, health: 5, socials: 8, conformity: -7, intelligence: 1, looks: 2 }, npcDeltas: { maya: 9, partner: 10, dev: 5, family: 4 },
 moneyDelta: -45, academicDelta: 0, clearsBurnout: true }, { id: "ya_park_reset", minAge: 18, maxAge: 24, icon: "🌅", title: "Sunset River Run & Unplugged Reset",
 shortDesc: "Zero dollars spent, phone left at home, lungs full of evening air.", longTag: "📈 Free Burnout recovery, +Health, +Happiness & +Authenticity",
 deltas: { health: 8, happiness: 9, conformity: -8, socials: 3, intelligence: 1, looks: 2 }, npcDeltas: { maya: 6, family: 4, chloe: -3 }, moneyDelta: 0,
 academicDelta: 0, clearsBurnout: true }, { id: "adult_exec_push", minAge: 25, maxAge: 64, icon: "📈", title: "Lead High-Stakes Quarter & Pitch",
 shortDesc: "Command the boardroom and turn years of intelligence/network into serious wealth.", longTag: "📈 Major Career Paycheck & Promotion step, −Health & −Family time",
 deltas: { intelligence: 4, happiness: -6, health: -5, socials: -4, looks: 1, conformity: 6 }, npcDeltas: { sloane: 10, dev: 4, partner: -6,
 family: -4 }, moneyDelta: 1650, academicDelta: 10, careerXp: 1, requiresNoBurnout: true }, { id: "adult_status_flex", minAge: 25, maxAge: 64,
 icon: "🥂", title: "Host Curated Dinner & Gala Networking", shortDesc: "Keep up with high-status peers, designer aesthetics, and industry buzz.",
 longTag: "📈 Boosts Socials, Looks, Followers & Sloane/Chloe, costs −$420", deltas: { socials: 9, looks: 6, conformity: 9, happiness: 4, health: -2,
 intelligence: 1 }, npcDeltas: { chloe: 9, sloane: 8, partner: 4, maya: -4 }, moneyDelta: -420, academicDelta: 0, followerGain: 1100 }, { id: "adult_wellness",
 minAge: 25, maxAge: 64, icon: "🧘", title: "Therapy, Strength Training & Boundaries", shortDesc: "Log off Slack at 5pm, lift heavy, cook whole food, and protect your peace.",
 longTag: "📈 Long-Term: Essential longevity, Health, Looks & Burnout recovery", deltas: { health: 10, happiness: 9, looks: 5, conformity: -7,
 intelligence: 2, socials: 3 }, npcDeltas: { partner: 7, family: 6, maya: 6, sloane: -2 }, moneyDelta: -140, academicDelta: 0, clearsBurnout: true },
 { id: "adult_passion", minAge: 25, maxAge: 64, icon: "🎨", title: "Mentor Youth & Build Passion Project", shortDesc: "Create something meaningful that is not optimized for clicks or shareholders.",
 longTag: "📈 High Fulfillment Score, Authenticity & deep Inner Circle respect", deltas: { happiness: 10, intelligence: 5, socials: 7, conformity: -9,
 health: 3, looks: 1 }, npcDeltas: { maya: 9, dev: 7, family: 7, partner: 7 }, moneyDelta: 220, academicDelta: 8, clearsBurnout: true }, { id: "senior_memoir",
 minAge: 65, maxAge: 120, icon: "🖋️", title: "Write Unfiltered Life Memoir", shortDesc: "Share hard-won wisdom about surviving the social-feed century.",
 longTag: "📈 Legacy Fulfillment, Intelligence & viral cross-generational respect", deltas: { intelligence: 6, happiness: 9, socials: 6, conformity: -6,
 health: 2, looks: 2 }, npcDeltas: { family: 8, maya: 7, dev: 6 }, moneyDelta: 450, academicDelta: 10, followerGain: 900, clearsBurnout: true },
 { id: "senior_garden", minAge: 65, maxAge: 120, icon: "🌻", title: "Morning Tai Chi & Conservatory Brunch", shortDesc: "Host lifelong friends and family in golden sunlight without a screen in sight.",
 longTag: "📈 Protects Health longevity & maximizes Inner Circle joy", deltas: { health: 9, happiness: 11, socials: 9, conformity: -5, intelligence: 2,
 looks: 3 }, npcDeltas: { family: 10, maya: 9, partner: 10 }, moneyDelta: -90, academicDelta: 0, clearsBurnout: true }, { id: "senior_foundation",
 minAge: 65, maxAge: 120, icon: "🏛️", title: "Fund Community Scholarship & Arts Grant", shortDesc: "Turn accumulated savings into opportunities for kids who refuse to be clones.",
 longTag: "📈 Converts $1,200 into massive Life Fulfillment & lasting legacy", deltas: { happiness: 12, socials: 10, intelligence: 3, conformity: -4,
 health: 3, looks: 3 }, npcDeltas: { family: 9, dev: 8, sloane: 8, maya: 9 }, moneyDelta: -1200, academicDelta: 0, bonusScore: 4500 }, { id: "senior_mentorship",
 minAge: 65, maxAge: 120, icon: "🌳", title: "Neighborhood Storytelling & Park Strolls", shortDesc: "Swap real-world stories with grandkids, neighbors, and lifelong friends.",
 longTag: "📈 Free recovery, +Health, +Happiness & authentic community legacy", deltas: { health: 7, happiness: 9, socials: 8, conformity: -5,
 intelligence: 2, looks: 1 }, npcDeltas: { family: 9, maya: 8, partner: 8 }, moneyDelta: 0, academicDelta: 0, clearsBurnout: true }]), Ve = Object.freeze([{
 id: 1, age: 6, title: "Lunchbox Envy at Table Four", prompt: "Chloe’s table mocks your homemade lunch because everyone else has viral influencer snack packs.",
 left: { label: "Beg parents for the hype snacks", desc: "+7 Conformity, +8 Chloe, +4 Socials, −$30, −3 Maya", deltas: { conformity: 7, socials: 4,
 happiness: 2, health: -2 }, npcs: { chloe: 8, maya: -3, family: -2 }, money: -30 }, right: { label: "Trade half your lunch with Maya proudly",
 desc: "−6 Conformity (+Authentic), +10 Maya, +4 Health, −5 Chloe", deltas: { conformity: -6, happiness: 5, health: 4, socials: 2 }, npcs: {
 maya: 10, chloe: -5, family: 5 }, money: 0 } }, { id: 2, age: 11, title: "Your First Smartphone & @Handle", prompt: "Middle school begins! Everyone is joining the feed. How do you set up your digital life?",
 left: { label: "Public @MainCharacter account & ring-light", desc: "+300 Followers, +8 Conformity, +7 Chloe, −4 Happiness (comparison)", deltas: {
 conformity: 8, socials: 6, looks: 4, happiness: -4 }, npcs: { chloe: 7 }, followers: 300 }, right: { label: "Private close-friends account & study timer",
 desc: "+6 Intelligence, +6 Happiness, +7 Dev & Maya, +40 Followers", deltas: { intelligence: 6, happiness: 6, conformity: -6, health: 3 }, npcs: {
 maya: 7, dev: 7 }, followers: 40 } }, { id: 3, age: 14, title: "Group-Chat Pile-On", prompt: "A cringe candid photo of Maya wearing rain-soaked thrifted clothes is getting roasted in the 40-person school chat.",
 left: { label: "Drop a laughing skull emoji to blend in", desc: "+10 Conformity, +9 Chloe, −22 Maya (can shatter your oldest friendship!), −6 Happy",
 deltas: { conformity: 10, socials: 3, happiness: -6 }, npcs: { chloe: 9, maya: -22 }, followers: 120 }, right: { label: "Call out the chat & hype Maya up publicly",
 desc: "−12 Conformity, +18 Maya, +8 Happiness, −14 Chloe", deltas: { conformity: -12, happiness: 8, looks: 3, socials: -2 }, npcs: { maya: 18,
 chloe: -14, partner: 6 }, followers: 60 } }, { id: 4, age: 16, title: "Midterms vs. Viral Warehouse Party", prompt: "Tomorrow is the weighted Chemistry exam AND the biggest Friday party of junior year—plus your manager offered a +$180 cover shift.",
 left: { label: "Lock in with Dev for an all-night study cram", desc: "+10 Intelligence, +45 Academic, +10 Dev, −7 Happy, −8 Chloe", deltas: {
 intelligence: 10, happiness: -7, socials: -5, health: -2 }, npcs: { dev: 10, family: 6, chloe: -8 }, academic: 45 }, right: { label: "Split shift (+$140) then hit the party late",
 desc: "+$140 Cash, +8 Socials, +8 Happy, +9 Chloe/Alex, −4 Intel, −10 Academic", deltas: { happiness: 8, socials: 8, conformity: 6, intelligence: -4,
 health: -3 }, npcs: { chloe: 9, partner: 8, dev: -5 }, money: 140, academic: -10, followers: 220 } }, { id: 5, age: 18, title: "Graduation Crossroads: Pick Your Launchpad",
 prompt: "High school is over! Your grades, intelligence, and follower count shape how you enter adulthood.", isCareerChoice: true, left: { label: "Pursue Tech / Corporate University Track",
 desc: "Scholarship if Academic ≥ 160! Unlocks highest long-term Research & Finance salaries.", deltas: { intelligence: 7, happiness: 2, conformity: 3 },
 npcs: { family: 8, dev: 8, sloane: 6 }, academic: 35, preferredCareer: 2 }, right: { label: "Jump Straight into Creator & Brand Studio", desc: "+$600 Signing cash, +1,200 Followers, unlocks Creator/Fashion tracks now!",
 deltas: { looks: 6, socials: 7, happiness: 6, conformity: 4 }, npcs: { chloe: 8, partner: 5 }, money: 600, followers: 1200, preferredCareer: 3 } },
 { id: 6, age: 22, title: "Questionable Brand Sponsorship DM", prompt: "“GlowDetox Tea” offers $1,800 if you tell your followers their chalky powder gave you abs.",
 left: { label: "Take the bag & post the scripted ad", desc: "+$1,800 Cash, +11 Conformity, −15% Followers (unfollows!), −10 Maya, −5 Happy",
 deltas: { conformity: 11, happiness: -5, socials: -4 }, npcs: { maya: -10, sloane: 4 }, money: 1800, followerMult: 0.85 }, right: { label: "Decline & post an honest parody review",
 desc: "−9 Conformity, +850 Followers, +9 Maya & Dev, +7 Happy, $0 ad cash", deltas: { conformity: -9, happiness: 7, intelligence: 3, socials: 5 },
 npcs: { maya: 9, dev: 6 }, followers: 850 } }, { id: 7, age: 27, title: "Destination Influencer Wedding Debt", prompt: "Chloe’s Amalfi Coast wedding requires matching $900 outfits and flights just to stay in the inner photo carousel.",
 left: { label: "Swipe the card & pose on the yacht ($900)", desc: "−$900 (or all cash), +14 Chloe, +9 Conformity, +900 Followers, −4 Happy",
 deltas: { conformity: 9, looks: 5, socials: 6, happiness: -4 }, npcs: { chloe: 14, sloane: 5 }, money: -900, followers: 900 }, right: { label: "Send a thoughtful gift & skip the debt trip",
 desc: "−$120 only, −8 Conformity, −12 Chloe, +8 Partner & Family peace", deltas: { conformity: -8, happiness: 6, health: 4, intelligence: 2 },
 npcs: { chloe: -12, partner: 8, family: 6, maya: 6 }, money: -120 } }, { id: 8, age: 33, title: "Corner-Office Crunch vs. Life Partner", prompt: "Sloane offers a fast-track promotion if you lead 70-hour weeks all year—right when Alex wants real presence at home.",
 left: { label: "Take the promotion & live on espresso", desc: "+$4,200 Bonus, +2 Career Levels, +12 Sloane, −16 Alex, −9 Health, −8 Happy",
 deltas: { happiness: -8, health: -9, conformity: 7, intelligence: 3 }, npcs: { sloane: 12, partner: -16, family: -6 }, money: 4200, careerLevelDelta: 2 },
 right: { label: "Negotiate sustainable hours & prioritize home", desc: "+$1,200, +16 Alex, +10 Happy, +7 Health, −6 Conformity, −5 Sloane",
 deltas: { happiness: 10, health: 7, socials: 6, conformity: -6 }, npcs: { partner: 16, family: 9, maya: 6, sloane: -5 }, money: 1200, careerLevelDelta: 1 } },
 { id: 9, age: 45, title: "Midlife Algorithm Reckoning", prompt: "Twenty years of curated feeds pass in a blink. A younger wave of trends makes everyone feel obsolete overnight.",
 left: { label: "Chase youth trends & luxury status upgrades", desc: "−$2,200, +10 Conformity, +7 Looks, +1,500 Followers, −7 Happy", deltas: {
 conformity: 10, looks: 7, happiness: -7, socials: 4 }, npcs: { chloe: 9, maya: -8 }, money: -2200, followers: 1500 }, right: { label: "Embrace your own era & mentor newcomers",
 desc: "−11 Conformity, +12 Happiness, +8 Intelligence, +10 Inner Circle", deltas: { conformity: -11, happiness: 12, intelligence: 8, health: 5,
 socials: 7 }, npcs: { maya: 10, dev: 9, family: 9, partner: 10 }, money: 800 } }, { id: 10, age: 65, title: "Stepping into the Golden Chapter",
 prompt: "Retirement horizon arrives! How do you shape your final decades?", left: { label: "Advisory Board & Creator Elder Statesperson", desc: "+$3,500 Nest egg boost, +2,000 Followers, +8 Sloane/Dev",
 deltas: { intelligence: 5, socials: 7, happiness: 6, conformity: 2 }, npcs: { sloane: 8, dev: 8 }, money: 3500, followers: 2e3 }, right: { label: "Sunroom Sanctuary with Family & Old Friends",
 desc: "+14 Health, +15 Happiness, −8 Conformity, +14 Family/Maya/Alex", deltas: { health: 14, happiness: 15, socials: 10, conformity: -8 },
 npcs: { family: 14, maya: 14, partner: 14 }, money: 600 } }]), Ue = Object.freeze([{ bit: 1, name: "Authentic Icon", desc: "Thrived with high Happiness & Socials while keeping Conformity below 35." },
 { bit: 2, name: "Algorithm Royalty", desc: "Built an audience past 50,000 Followers on the social feed." }, { bit: 4, name: "Scholar & Visionary",
 desc: "Reached 90+ Intelligence and top-tier Academic/Research excellence." }, { bit: 8, name: "Self-Made Mogul", desc: "Earned over $100,000 in lifetime career & creator income." },
 { bit: 16, name: "Runway Chameleon", desc: "Styled 10+ outfits and mastered Comfort-vs-Fashion diplomacy." }, { bit: 32, name: "Beloved Inner Circle",
 desc: "Maintained 75+ bond across at least four lifelong relationships." }, { bit: 64, name: "Velvet Conformist", desc: "Played the status game to 80+ Conformity and high career rank." },
 { bit: 128, name: "Centenarian Spirit", desc: "Protected Health & joy into a vibrant 80+ year life." }]), Je = Object.freeze([{ id: 0, bit: 1,
 minAge: 0, maxAge: 4, icon: "👶", title: "Bright Baby: Reach 36 Intel", rewardTickets: 1, bonusScore: 450, check: (e) => e.stats.intelligence >= 36 },
 { id: 1, bit: 2, minAge: 4, maxAge: 11, icon: "🎨", title: "Style Sprout: Try Mirror Check Dress-Up", rewardTickets: 1, bonusScore: 500, check: (e) => e.dressCount >= 1 },
 { id: 2, bit: 4, minAge: 4, maxAge: 14, icon: "💚", title: "Ride-or-Die: Reach 72♥ with Maya", rewardTickets: 1, bonusScore: 600, check: (e) => e.npcs.maya >= 72 },
 { id: 3, bit: 8, minAge: 11, maxAge: 19, icon: "📱", title: "Micro-Creator: Hit 500 Followers", rewardTickets: 1, bonusScore: 750, check: (e) => e.peakFollowers >= 500 },
 { id: 4, bit: 16, minAge: 11, maxAge: 21, icon: "🎓", title: "Scholarship Lock: Reach 160 Academic", rewardTickets: 2, bonusScore: 1200, check: (e) => e.academic >= 160 },
 { id: 5, bit: 32, minAge: 11, maxAge: 25, icon: "🔥", title: "Aura Streak: Build a ×5 Streak", rewardTickets: 1, bonusScore: 900, check: (e) => e.streak >= 5 },
 { id: 6, bit: 64, minAge: 13, maxAge: 30, icon: "⚖️", title: "Social Diplomat: Maya & Chloe BOTH 65♥+", rewardTickets: 2, bonusScore: 1500,
 check: (e) => e.npcs.maya >= 65 && e.npcs.chloe >= 65 }, { id: 7, bit: 128, minAge: 15, maxAge: 40, icon: "✓", title: "Verified Checkmark: Hit 5,000 Followers",
 rewardTickets: 2, bonusScore: 1800, check: (e) => e.peakFollowers >= 5e3 }, { id: 8, bit: 256, minAge: 15, maxAge: 50, icon: "💖", title: "Soulmate Era: Reach 85♥ with Alex",
 rewardTickets: 2, bonusScore: 1600, check: (e) => e.npcs.partner >= 85 }, { id: 9, bit: 512, minAge: 18, maxAge: 120, icon: "🏙️", title: "Penthouse Glow-Up: Upgrade Residence",
 rewardTickets: 2, bonusScore: 2e3, check: (e) => e.housingTier >= 2 }]), Qe = Object.freeze([{ minAge: 11, maxAge: 24, text: "🎤 Caught on a Campus Street-Interview TikTok! Your quick wit gained +90 Followers & +3 Aura!",
 followers: 90, deltas: { looks: 2, happiness: 3 } }, { minAge: 11, maxAge: 18, text: "📲 Someone AirDropped a meme of the lunchroom across 60 phones—group chat went wild (+4 Social)!",
 followers: 40, deltas: { socials: 4, happiness: 3 } }, { minAge: 14, maxAge: 28, text: "👀 Alex liked your 38-week-old post at 1:14 AM… heart rate spiked (+6 Alex♥, +5 Happy)!",
 followers: 0, deltas: { happiness: 5 }, npcs: { partner: 6 } }, { minAge: 11, maxAge: 30, text: "🧋 Found a BOGO Brown-Sugar Boba drop with Maya (+5 Happy, +5 Maya♥)!",
 followers: 0, deltas: { happiness: 5, health: 1 }, npcs: { maya: 5 } }, { minAge: 12, maxAge: 26, text: "📸 Accidental background cameo in a viral fit-check reel (+180 Followers)!",
 followers: 180, deltas: { looks: 3, conformity: 2 } }, { minAge: 18, maxAge: 55, text: "💸 Subscription audit! Cancelled 4 forgotten apps and saved +$95!",
 money: 95, deltas: { intelligence: 2, happiness: 3 } }]), Ze = Object.freeze([{ id: "dm_chloe_fit", minAge: 10, npcKey: "chloe", bubble: "“emergency!! rate my new fit 1-10 before I post or I’m archiving everything 😭✨”",
 replies: [{ label: "“11/10 literal runway icon 🔥”", deltas: { conformity: 4, socials: 3 }, npcs: { chloe: 7 }, emote: "💖" }, { label: "“lose the indoor shades bestie 💀”",
 deltas: { conformity: -5, happiness: 3 }, npcs: { chloe: -4, maya: 5 }, emote: "💀" }] }, { id: "dm_maya_thrift", minAge: 7, npcKey: "maya",
 bubble: "“found a secret $5 thrift bin + boba cart, ditch the doomscroll & come thru?? 🧋💚”", replies: [{ label: "“grabbing my shoes rn!! 🏃💨”",
 deltas: { happiness: 5, conformity: -4 }, npcs: { maya: 8 }, emote: "✨" }, { label: "“raincheck, grinding rn 😭”", deltas: { intelligence: 3,
 happiness: -2 }, npcs: { maya: -2, dev: 4 }, emote: "📚" }] }, { id: "dm_alex_crush", minAge: 15, npcKey: "partner", bubble: "“ngl u looked kinda unstoppable today 👀 rooftop smoothies later?”",
 replies: [{ label: "“say less, pick me up at 6 💖”", deltas: { happiness: 6, looks: 2 }, npcs: { partner: 9 }, emote: "😍" }, { label: "“wait 2 hrs to reply for ~mystique~ 💅”",
 deltas: { conformity: 4, looks: 3 }, npcs: { partner: 3, chloe: 4 }, emote: "✨" }] }, { id: "dm_dev_exam", minAge: 11, npcKey: "dev", bubble: "“bro the teacher leaked the study guide format!! hop on voice call?”",
 replies: [{ label: "“LOCKED IN let’s speedrun it 🧠”", deltas: { intelligence: 4 }, npcs: { dev: 8 }, academic: 12, emote: "⚡" }, { label: "“send screenshots I’m at a party lol”",
 deltas: { happiness: 4, socials: 3 }, npcs: { dev: -3, chloe: 5 }, emote: "🎉" }] }, { id: "dm_sloane_pitch", minAge: 19, npcKey: "sloane",
 bubble: "“VIP seat opened at tonight’s creative mixer. Dress sharp if you want the intro.”", replies: [{ label: "“Already steamed my blazer. See you there!”",
 deltas: { conformity: 4, socials: 4 }, npcs: { sloane: 8 }, money: 140, emote: "💼" }, { label: "“Protecting my evening off tonight 🌿”", deltas: {
 happiness: 6, health: 4, conformity: -5 }, npcs: { sloane: -3, partner: 5 }, emote: "🧘" }] }]), Xe = Object.freeze({ id: 11, age: 0, title: "🚨 RECEIPTS RESURFACED ON MAIN!",
 prompt: "Screenshots of your old spicy hot-takes & questionable posts just hit 400K views! Group chats and recruiters are watching.", left: {
 label: "Film a teary Ring-Light Apology Video", desc: "+8 Conformity, keeps career/clique calm (+6 Sloane/Chloe), −8 Maya, −5 Happy", deltas: {
 conformity: 8, happiness: -5, socials: 3 }, npcs: { chloe: 6, sloane: 6, maya: -8 }, followers: 450 }, right: { label: "Own your growth honestly & log off for a week",
 desc: "−10 Conformity (+Authentic!), +12 Maya & Alex, +9 Happy, −10% clout chasers", deltas: { conformity: -10, happiness: 9, health: 5, intelligence: 3 },
 npcs: { maya: 12, partner: 10, chloe: -6 }, followerMult: 0.9 } });
var k = "#43254b", ie = "#6e4378", ae = "#91525c";
function le(e) {
  let o = String(e || "#ff80b5").replace("#", ""), l = o.length === 3 ? o.split("").map((i) => i + i).join("") : o, a = parseInt(l, 16) || 0;
  return [a >> 16 & 255, a >> 8 & 255, a & 255];
}
function $(e, o = 1) {
  let [l, a, i] = le(e);
  return `rgba(${l}, ${a}, ${i}, ${o})`;
}
function B(e, o = 0.22) {
  let [l, a, i] = le(e), t = Math.max(0, Math.round(l * (1 - o * 0.86) + 46 * o * 0.28)), r = Math.max(0, Math.round(a * (1 - o * 1.04) + 18 * o * 0.18)),
 d = Math.max(0, Math.round(i * (1 - o * 0.78) + 68 * o * 0.34));
  return `rgb(${t}, ${r}, ${d})`;
}
function D(e, o = 0.32) {
  let [l, a, i] = le(e), t = Math.min(255, Math.round(l + (255 - l) * o)), r = Math.min(255, Math.round(a + (250 - a) * o)), d = Math.min(255,
 Math.round(i + (255 - i) * o));
  return `rgb(${t}, ${r}, ${d})`;
}
function G(e, o, l, a, i = "#fff7cc", t = 1) {
  a <= 0 || t <= 0 || (e.save(), e.globalAlpha = t, e.fillStyle = i, e.beginPath(), e.moveTo(o, l - a), e.quadraticCurveTo(o + a * 0.17, l - a * 0.17,
 o + a, l), e.quadraticCurveTo(o + a * 0.17, l + a * 0.17, o, l + a), e.quadraticCurveTo(o - a * 0.17, l + a * 0.17, o - a, l), e.quadraticCurveTo(o - a * 0.17,
 l - a * 0.17, o, l - a), e.closePath(), e.fill(), e.restore());
}
function O(e, o, l, a, i = "#ff6ea8", t = k) {
  if (a <= 0) return;
  e.save(), e.translate(o, l);
  let r = e.createLinearGradient(0, -a, 0, a * 0.85);
  r.addColorStop(0, D(i, 0.25)), r.addColorStop(0.65, i), r.addColorStop(1, B(i, 0.22)), e.fillStyle = r, e.strokeStyle = t || k, e.lineWidth = Math.max(1.3,
 a * 0.14), e.lineJoin = "round", e.beginPath(), e.moveTo(0, a * 0.78), e.bezierCurveTo(-a * 1.28, -a * 0.14, -a * 0.66, -a * 1.16, 0, -a * 0.36),
 e.bezierCurveTo(a * 0.66, -a * 1.16, a * 1.28, -a * 0.14, 0, a * 0.78), e.closePath(), e.fill(), t && e.stroke(), e.fillStyle = "rgba(255,255,255,0.75)",
 e.beginPath(), e.ellipse(-a * 0.38, -a * 0.36, a * 0.17, a * 0.09, -0.5, 0, Math.PI * 2), e.fill(), e.beginPath(), e.arc(-a * 0.18, -a * 0.5,
 a * 0.06, 0, Math.PI * 2), e.fill(), e.restore();
}
function X(e, o, l, a = 1, { age: i = 16, avatarStyle: t = 1, hairStyle: r = 0, outfit: d = { head: 0, top: 1, bottom: 2, shoes: 2 }, happiness: h = 80,
 burnout: m = 0, streak: y = 0, pose: s = "idle", emote: f = "", time: n = 0, customHairHex: g = null, customHairHi: u = null } = {}) {
  let b = oe[t] || oe[1], P = z.head[d?.head || 0] || z.head[0], T = z.top[d?.top || 0] || z.top[0], w = z.bottom[d?.bottom || 0] || z.bottom[0],
 R = z.shoes[d?.shoes || 0] || z.shoes[0], M = i <= 2, v = i > 2 && i <= 10, C = i >= 65, p = a * (M ? 0.68 : v ? 0.86 : 1), S = M ? 0.7 : v ? 0.86 : 1,
 A = C ? "#e2e8f0" : g || b.hair, I = C ? "#cbd5e1" : B(A, 0.28), W = C ? "#ffffff" : u || b.hairHi || D(A, 0.45), re = Math.sin(n * 2.7) * 2 * p,
 K = Math.sin(n * 1.8) * 0.025, U = Math.sin(n * 3.1 - 0.5) * 2.4 * p;
  if (e.save(), e.translate(o, l), e.lineJoin = "round", e.lineCap = "round", y >= 3) {
    let L = 1 + Math.sin(n * 3.2) * 0.05, E = 96 * p * L, H = -98 * p, V = e.createRadialGradient(0, H, 16 * p, 0, H, E);
    V.addColorStop(0, "rgba(255, 224, 247, 0.52)"), V.addColorStop(0.55, "rgba(192, 132, 252, 0.22)"), V.addColorStop(1, "rgba(56, 189, 248, 0)"),
 e.fillStyle = V, e.beginPath(), e.arc(0, H, E, 0, Math.PI * 2), e.fill(), e.save(), e.strokeStyle = "rgba(254, 240, 138, 0.42)", e.lineWidth = 1.5 * p,
 e.setLineDash([6 * p, 6 * p]), e.beginPath(), e.arc(0, H, 74 * p * L, n * 0.4, n * 0.4 + Math.PI * 2), e.stroke(), e.restore();
    for (let q = 0; q < 4; q++) {
      let N = n * 1.15 + q * Math.PI / 2;
      G(e, Math.cos(N) * 72 * p, H + Math.sin(N * 1.25) * 48 * p, (7 + q % 2 * 3.5) * p, q % 2 === 0 ? "#fef08a" : "#f9a8d4", 0.92);
    }
  }
  e.fillStyle = "rgba(54, 28, 82, 0.16)", e.beginPath(), e.ellipse(0, 4 * p, 50 * p, 12.5 * p, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "rgba(54, 28, 82, 0.22)",
 e.beginPath(), e.ellipse(0, 3 * p, 35 * p, 8 * p, 0, 0, Math.PI * 2), e.fill(), e.translate(0, re), e.rotate(K);
  let _ = Math.max(1.7, 2.35 * p), se = 45 * S * p, fe = 54 * S * p, j = -se - 13 * p, J = j - fe, c = (M ? 48 : 45) * p, de = J - c * 0.8;
  if (Pe(e, 0, de, c, p, r, A, I, W, _, U), T.index === 6) {
    let L = e.createLinearGradient(0, J, 0, -10 * p);
    L.addColorStop(0, "#7e22ce"), L.addColorStop(1, "#3b0764"), e.fillStyle = L, e.strokeStyle = k, e.lineWidth = _, e.beginPath(), e.moveTo(-24 * p,
 J + 6 * p), e.bezierCurveTo(-48 * p, j + 4 * p, -52 * p, -16 * p, -36 * p, -10 * p), e.quadraticCurveTo(0, -4 * p, 36 * p, -10 * p), e.bezierCurveTo(52 * p,
 -16 * p, 48 * p, j + 4 * p, 24 * p, J + 6 * p), e.closePath(), e.fill(), e.stroke(), G(e, -30 * p, j + 12 * p, 4.5 * p, "#fef08a", 0.85), G(e,
 30 * p, j + 16 * p, 4 * p, "#f9a8d4", 0.85);
  }
  Ae(e, j, se, p, b, w, R, _, M), Me(e, J, j, fe, p, b, T, _, s, n, i), e.save(), e.translate(0, de);
  let be = s === "peace" ? 0.055 : s === "runway" ? -0.045 : Math.sin(n * 2.1) * 0.025;
  e.rotate(be);
  for (let L of [-1, 1]) e.fillStyle = b.skin, e.strokeStyle = k, e.lineWidth = _, e.beginPath(), e.ellipse(L * c * 0.95, c * 0.14, c * 0.17,
 c * 0.22, L * -0.14, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = b.blush, e.globalAlpha = 0.38, e.beginPath(), e.arc(L * c * 0.95,
 c * 0.14, c * 0.08, 0, Math.PI * 2), e.fill(), e.globalAlpha = 1, e.strokeStyle = ae, e.lineWidth = Math.max(1.1, 1.4 * p), e.beginPath(), e.arc(L * c * 0.94,
 c * 0.14, c * 0.07, L === -1 ? -0.8 : 2.3, L === -1 ? 1.2 : 4.2), e.stroke();
  let Z = e.createLinearGradient(0, -c, 0, c);
  Z.addColorStop(0, D(b.skin, 0.12)), Z.addColorStop(0.65, b.skin), Z.addColorStop(1, B(b.skin, 0.08));
  let x = () => {
    e.beginPath(), e.moveTo(0, -c * 0.95), e.bezierCurveTo(c * 0.88, -c * 0.95, c * 1.03, -c * 0.18, c * 0.99, c * 0.25), e.bezierCurveTo(c * 0.95,
 c * 0.74, c * 0.44, c * 0.97, 0, c * 0.99), e.bezierCurveTo(-c * 0.44, c * 0.97, -c * 0.95, c * 0.74, -c * 0.99, c * 0.25), e.bezierCurveTo(-c * 1.03,
 -c * 0.18, -c * 0.88, -c * 0.95, 0, -c * 0.95), e.closePath();
  };
  x(), e.fillStyle = Z, e.fill(), e.save(), x(), e.clip(), e.fillStyle = b.skinShadow, e.globalAlpha = 0.28, e.beginPath(), e.ellipse(0, -c * 0.56,
 c * 0.95, c * 0.34, 0, 0, Math.PI * 2), e.fill();
  for (let L of [-1, 1]) {
    let E = L * c * 0.55, H = c * 0.36, V = h >= 65 || s === "peace" || s === "judge_love" ? 0.56 : 0.36, q = e.createRadialGradient(E, H, 1,
 E, H, c * 0.24);
    q.addColorStop(0, $(b.blush, V)), q.addColorStop(1, $(b.blush, 0)), e.globalAlpha = 1, e.fillStyle = q, e.beginPath(), e.arc(E, H, c * 0.24,
 0, Math.PI * 2), e.fill(), e.strokeStyle = "#ff4d88", e.globalAlpha = 0.42, e.lineWidth = Math.max(1, 1.35 * p);
    for (let N = -1; N <= 1; N++) e.beginPath(), e.moveTo(E + N * 4.4 * p - 1.8 * p, H + 2.8 * p), e.lineTo(E + N * 4.4 * p + 1.8 * p, H - 2.8 * p),
 e.stroke();
    e.globalAlpha = 0.82, e.fillStyle = "#ffffff", e.beginPath(), e.ellipse(E - L * 3 * p, H - 3.5 * p, 2.4 * p, 1.4 * p, L * -0.3, 0, Math.PI * 2),
 e.fill();
  }
  e.restore(), x(), e.strokeStyle = k, e.lineWidth = _, e.stroke();
  let ce = (n + t * 0.7) % 3.8 > 3.64;
  Ce(e, c, p, b, { happiness: h, burnout: m, blinking: ce, pose: s, isBaby: M }), Te(e, c, p, r, A, I, W, _, U), ve(e, c, p, P, _);
  let he = f || (m === 1 ? "💦" : s === "judge_ick" ? "💀" : s === "judge_love" ? "😍" : h >= 82 ? "✨" : "");
  he && we(e, c * 1.04, -c * 0.76, p, he, n), e.restore(), e.restore();
}
function Pe(e, o, l, a, i, t, r, d, h, m, y) {
  if (e.save(), e.translate(o, l), e.strokeStyle = k, e.lineWidth = m, t === 1) for (let s of [-1, 1]) {
    let f = e.createLinearGradient(0, -a * 0.35, 0, a * 1.65);
    f.addColorStop(0, r), f.addColorStop(0.7, d), f.addColorStop(1, D(r, 0.22)), e.fillStyle = f, e.beginPath(), e.moveTo(s * a * 0.74, -a * 0.34),
 e.bezierCurveTo(s * a * 1.72, -a * 0.4, s * a * 1.85, a * 0.85 + y * 0.35, s * a * 1.38, a * 1.62 + y), e.lineTo(s * a * 1.18, a * 1.42 + y * 0.9),
 e.lineTo(s * a * 1.08, a * 1.58 + y), e.bezierCurveTo(s * a * 0.88, a * 1.18, s * a * 0.88, a * 0.52, s * a * 0.72, a * 0.08), e.closePath(),
 e.fill(), e.stroke(), e.strokeStyle = ie, e.lineWidth = m * 0.65, e.beginPath(), e.moveTo(s * a * 1.15, -a * 0.05), e.quadraticCurveTo(s * a * 1.45,
 a * 0.65, s * a * 1.24, a * 1.22 + y * 0.6), e.stroke(), e.strokeStyle = k, e.lineWidth = m * 0.85, e.fillStyle = "#ff6ea8";
    let n = s * a * 0.96, g = -a * 0.26;
    e.beginPath(), e.moveTo(n, g), e.lineTo(n + s * a * 0.26, g - a * 0.16), e.lineTo(n + s * a * 0.22, g + a * 0.12), e.closePath(), e.fill(),
 e.stroke(), e.beginPath(), e.moveTo(n, g), e.lineTo(n - s * a * 0.18, g - a * 0.14), e.lineTo(n - s * a * 0.16, g + a * 0.1), e.closePath(),
 e.fill(), e.stroke(), e.fillStyle = "#fef08a", e.beginPath(), e.arc(n, g, a * 0.07, 0, Math.PI * 2), e.fill(), e.stroke();
  }
  else if (t === 4) {
    let s = e.createLinearGradient(0, -a * 0.3, 0, a * 2.05);
    s.addColorStop(0, r), s.addColorStop(0.65, d), s.addColorStop(1, D(r, 0.28)), e.fillStyle = s, e.beginPath(), e.moveTo(-a * 0.98, -a * 0.22),
 e.bezierCurveTo(-a * 1.42, a * 0.55, -a * 1.32, a * 1.65 + y, -a * 0.92, a * 1.92 + y), e.quadraticCurveTo(-a * 0.45, a * 2.12 + y, 0, a * 1.96 + y),
 e.quadraticCurveTo(a * 0.45, a * 2.12 + y, a * 0.92, a * 1.92 + y), e.bezierCurveTo(a * 1.32, a * 1.65 + y, a * 1.42, a * 0.55, a * 0.98, -a * 0.22),
 e.closePath(), e.fill(), e.stroke(), e.fillStyle = B(r, 0.38), e.beginPath(), e.ellipse(0, a * 0.95, a * 0.72, a * 0.58, 0, 0, Math.PI * 2),
 e.fill();
  } else if (t === 5) {
    e.fillStyle = r, e.beginPath();
    for (let s = 0; s < 9; s++) {
      let f = Math.PI * 0.82 + s / 8 * Math.PI * 1.36, n = Math.cos(f) * a * 1.06, g = Math.sin(f) * a * 1.02 + a * 0.12;
      e.moveTo(n + a * 0.36, g), e.arc(n, g, a * 0.36, 0, Math.PI * 2);
    }
    e.fill(), e.stroke();
  } else t === 2 ? (e.fillStyle = d, e.beginPath(), e.moveTo(-a * 0.94, -a * 0.15), e.lineTo(-a * 1.34, a * 0.18 + y * 0.3), e.lineTo(-a * 1.04,
 a * 0.38), e.lineTo(-a * 1.26, a * 0.76 + y * 0.4), e.lineTo(-a * 0.74, a * 0.82), e.lineTo(a * 0.74, a * 0.82), e.lineTo(a * 1.26, a * 0.76 + y * 0.4),
 e.lineTo(a * 1.04, a * 0.38), e.lineTo(a * 1.34, a * 0.18 + y * 0.3), e.lineTo(a * 0.94, -a * 0.15), e.closePath(), e.fill(), e.stroke()) : (e.fillStyle = d,
 e.beginPath(), t === 3 ? (e.moveTo(-a * 1.02, -a * 0.1), e.quadraticCurveTo(-a * 1.18, a * 0.76, -a * 0.84, a * 0.92), e.lineTo(a * 0.84, a * 0.92),
 e.quadraticCurveTo(a * 1.18, a * 0.76, a * 1.02, -a * 0.1)) : (e.moveTo(-a * 0.98, -a * 0.05), e.quadraticCurveTo(-a * 1.14, a * 0.4, -a * 1.28,
 a * 0.58 + y * 0.3), e.lineTo(-a * 0.98, a * 0.66), e.lineTo(-a * 1.14, a * 0.96 + y * 0.4), e.lineTo(-a * 0.7, a * 0.88), e.lineTo(a * 0.7,
 a * 0.88), e.lineTo(a * 1.14, a * 0.96 + y * 0.4), e.lineTo(a * 0.98, a * 0.66), e.lineTo(a * 1.28, a * 0.58 + y * 0.3), e.quadraticCurveTo(a * 1.14,
 a * 0.4, a * 0.98, -a * 0.05)), e.closePath(), e.fill(), e.stroke());
  e.restore();
}
function Te(e, o, l, a, i, t, r, d, h) {
  e.save();
  let m = e.createLinearGradient(0, -o * 1.18, 0, o * 0.68);
  m.addColorStop(0, D(i, 0.18)), m.addColorStop(0.55, i), m.addColorStop(1, t), e.fillStyle = m, e.strokeStyle = k, e.lineWidth = d, e.beginPath(),
 e.moveTo(-o * 1.05, o * 0.06), e.bezierCurveTo(-o * 1.16, -o * 0.82, -o * 0.58, -o * 1.18, 0, -o * 1.16), e.bezierCurveTo(o * 0.58, -o * 1.18,
 o * 1.16, -o * 0.82, o * 1.05, o * 0.06), a === 3 ? (e.lineTo(o * 0.98, o * 0.76), e.lineTo(o * 0.73, o * 0.7), e.lineTo(o * 0.72, -o * 0.2),
 e.quadraticCurveTo(o * 0.35, -o * 0.14, 0, -o * 0.15), e.quadraticCurveTo(-o * 0.35, -o * 0.14, -o * 0.72, -o * 0.2), e.lineTo(-o * 0.73, o * 0.7),
 e.lineTo(-o * 0.98, o * 0.76)) : (e.quadraticCurveTo(o * 1.02, o * 0.56, o * 0.84, o * 0.64), e.quadraticCurveTo(o * 0.74, o * 0.22, o * 0.76,
 -o * 0.12), e.quadraticCurveTo(o * 0.62, -o * 0.02, o * 0.44, -o * 0.06), e.quadraticCurveTo(o * 0.28, -o * 0.34, o * 0.08, -o * 0.01), e.quadraticCurveTo(-o * 0.1,
 -o * 0.36, -o * 0.32, -o * 0.04), e.quadraticCurveTo(-o * 0.56, -o * 0.3, -o * 0.76, -o * 0.12), e.quadraticCurveTo(-o * 0.74, o * 0.22, -o * 0.84,
 o * 0.64), e.quadraticCurveTo(-o * 1.02, o * 0.56, -o * 1.05, o * 0.06)), e.closePath(), e.fill(), e.stroke(), e.strokeStyle = ie, e.lineWidth = d * 0.55,
 e.beginPath(), e.moveTo(-o * 0.22, -o * 0.82), e.quadraticCurveTo(-o * 0.28, -o * 0.45, -o * 0.24, -o * 0.16), e.moveTo(o * 0.26, -o * 0.78),
 e.quadraticCurveTo(o * 0.32, -o * 0.44, o * 0.26, -o * 0.16), e.stroke(), e.save(), e.globalAlpha = 0.52, e.strokeStyle = r, e.lineWidth = Math.max(3.2,
 6 * l), e.beginPath(), e.arc(0, -o * 0.16, o * 0.68, Math.PI * 1.2, Math.PI * 1.54), e.stroke(), e.beginPath(), e.arc(0, -o * 0.16, o * 0.68,
 Math.PI * 1.62, Math.PI * 1.8), e.stroke(), e.globalAlpha = 0.78, e.fillStyle = "#ffffff", e.beginPath(), e.ellipse(-o * 0.34, -o * 0.68, o * 0.11,
 o * 0.045, -0.35, 0, Math.PI * 2), e.fill(), e.restore(), a === 3 ? (e.strokeStyle = "#fde047", e.lineWidth = 2.6 * l, e.beginPath(), e.moveTo(o * 0.68,
 -o * 0.14), e.lineTo(o * 0.9, -o * 0.2), e.moveTo(o * 0.7, -o * 0.05), e.lineTo(o * 0.92, -o * 0.11), e.stroke()) : (a === 4 || a === 5) && G(e,
 -o * 0.72, -o * 0.24, o * 0.16, "#fef08a", 0.95), e.fillStyle = D(i, 0.14), e.strokeStyle = k, e.lineWidth = d * 0.88, e.beginPath(), e.moveTo(-o * 0.04,
 -o * 1.1), e.quadraticCurveTo(o * 0.18, -o * 1.56 + h * 0.55, o * 0.45, -o * 1.3 + h), e.quadraticCurveTo(o * 0.16, -o * 1.28 + h * 0.4, o * 0.08,
 -o * 1.08), e.closePath(), e.fill(), e.stroke(), e.restore();
}
function Ce(e, o, l, a, { happiness: i, burnout: t, blinking: r, pose: d, isBaby: h }) {
  let m = o * 0.13, y = o * 0.38, s = (h ? 0.255 : 0.24) * o, f = (h ? 0.285 : 0.27) * o;
  for (let g of [-1, 1]) {
    let u = g * y;
    if (t === 1 || d === "judge_ick") {
      e.strokeStyle = k, e.lineWidth = Math.max(2.2, 3 * l), e.beginPath(), g === -1 ? (e.moveTo(u - s * 0.82, m - f * 0.46), e.lineTo(u + s * 0.65,
 m), e.lineTo(u - s * 0.82, m + f * 0.46)) : (e.moveTo(u + s * 0.82, m - f * 0.46), e.lineTo(u - s * 0.65, m), e.lineTo(u + s * 0.82, m + f * 0.46)),
 e.stroke();
      continue;
    }
    if (r || g === 1 && d === "peace") {
      e.strokeStyle = k, e.lineWidth = Math.max(2.3, 3.2 * l), e.beginPath(), e.arc(u, m + f * 0.22, s * 0.88, Math.PI * 1.12, Math.PI * 1.88),
 e.stroke(), e.beginPath(), e.moveTo(u + g * s * 0.82, m + f * 0.02), e.lineTo(u + g * s * 1.05, m - f * 0.14), e.stroke();
      continue;
    }
    e.save(), e.fillStyle = "#fffcfd", e.beginPath(), e.ellipse(u, m, s, f, 0, 0, Math.PI * 2), e.fill(), e.clip(), e.fillStyle = "rgba(139, 92, 246, 0.18)",
 e.fillRect(u - s, m - f, s * 2, f * 0.52);
    let P = e.createLinearGradient(u, m - f * 0.85, u, m + f * 0.95);
    P.addColorStop(0, "#1a0f2e"), P.addColorStop(0.35, B(a.eyes, 0.25)), P.addColorStop(0.68, a.eyes), P.addColorStop(1, "#fbcfe8"), e.fillStyle = P,
 e.beginPath(), e.ellipse(u, m + f * 0.04, s * 0.82, f * 0.89, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = D(a.eyes, 0.55), e.globalAlpha = 0.65,
 e.beginPath(), e.ellipse(u, m + f * 0.46, s * 0.52, f * 0.24, 0, 0, Math.PI * 2), e.fill(), e.globalAlpha = 1, e.fillStyle = "#180d29", e.beginPath(),
 e.ellipse(u, m + f * 0.04, s * 0.39, f * 0.45, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "#ffffff", e.beginPath(), e.ellipse(u - s * 0.32,
 m - f * 0.34, s * 0.3, f * 0.24, -0.35, 0, Math.PI * 2), e.fill(), e.beginPath(), e.arc(u + s * 0.3, m + f * 0.34, s * 0.14, 0, Math.PI * 2),
 e.fill(), (i >= 75 || d === "judge_love" || d === "peace" || d === "runway") && G(e, u + s * 0.18, m - f * 0.12, s * 0.34, "#fffef0", 0.96),
 e.restore(), e.strokeStyle = "#32183a", e.lineWidth = Math.max(2.5, 3.8 * l), e.beginPath(), e.arc(u, m + f * 0.14, s * 1.02, Math.PI * 1.07,
 Math.PI * 1.93), e.stroke(), e.lineWidth = Math.max(1.8, 2.6 * l), e.beginPath(), e.moveTo(u + g * s * 0.94, m - f * 0.24), e.lineTo(u + g * s * 1.15,
 m - f * 0.38), e.stroke(), e.strokeStyle = ae, e.lineWidth = Math.max(1.1, 1.5 * l), e.beginPath(), e.arc(u, m - f * 0.05, s * 0.92, Math.PI * 0.32,
 Math.PI * 0.68), e.stroke(), e.beginPath(), e.arc(u, m + f * 0.02, s * 0.95, Math.PI * 1.22, Math.PI * 1.78), e.stroke(), e.strokeStyle = k,
 e.lineWidth = Math.max(1.4, 1.9 * l), e.beginPath(), e.arc(u, m - f * 0.72, s * 0.68, Math.PI * 1.2, Math.PI * 1.8), e.stroke();
  }
  e.fillStyle = ae, e.beginPath(), e.arc(0, o * 0.31, Math.max(1.3, 1.8 * l), 0, Math.PI * 2), e.fill();
  let n = o * 0.53;
  e.strokeStyle = k, e.lineWidth = Math.max(1.7, 2.2 * l), t === 1 || i < 36 || d === "judge_ick" ? (e.beginPath(), e.arc(0, n + o * 0.14, o * 0.14,
 Math.PI * 1.18, Math.PI * 1.82), e.stroke()) : i >= 66 || d === "peace" || d === "judge_love" || d === "runway" ? (e.save(), e.fillStyle = "#9f1239",
 e.beginPath(), e.moveTo(-o * 0.18, n - o * 0.03), e.quadraticCurveTo(0, n - o * 0.01, o * 0.18, n - o * 0.03), e.bezierCurveTo(o * 0.17, n + o * 0.24,
 -o * 0.17, n + o * 0.24, -o * 0.18, n - o * 0.03), e.closePath(), e.fill(), e.clip(), e.fillStyle = "#ffffff", e.fillRect(-o * 0.16, n - o * 0.04,
 o * 0.32, o * 0.065), e.fillStyle = "#fb7185", e.beginPath(), e.ellipse(0, n + o * 0.14, o * 0.13, o * 0.09, 0, 0, Math.PI * 2), e.fill(), e.restore(),
 e.beginPath(), e.moveTo(-o * 0.18, n - o * 0.03), e.quadraticCurveTo(0, n - o * 0.01, o * 0.18, n - o * 0.03), e.bezierCurveTo(o * 0.17, n + o * 0.24,
 -o * 0.17, n + o * 0.24, -o * 0.18, n - o * 0.03), e.closePath(), e.stroke()) : (e.beginPath(), e.moveTo(-o * 0.15, n), e.quadraticCurveTo(-o * 0.075,
 n + o * 0.1, 0, n + o * 0.02), e.quadraticCurveTo(o * 0.075, n + o * 0.1, o * 0.15, n), e.stroke());
}
function ve(e, o, l, a, i) {
  if (!(!a || a.index === 0)) {
    if (e.save(), e.strokeStyle = k, e.lineWidth = i, a.index === 1) {
      for (let r of [-1, 1]) e.fillStyle = a.color, e.beginPath(), e.arc(r * o * 0.68, -o * 0.98, o * 0.25, 0, Math.PI * 2), e.fill(), e.stroke(),
 e.fillStyle = "#fbcfe8", e.beginPath(), e.arc(r * o * 0.68, -o * 0.98, o * 0.12, 0, Math.PI * 2), e.fill();
      let t = e.createLinearGradient(0, -o * 1.25, 0, -o * 0.2);
      t.addColorStop(0, D(a.color, 0.22)), t.addColorStop(1, a.color), e.fillStyle = t, e.beginPath(), e.arc(0, -o * 0.24, o * 1.06, Math.PI * 1.04,
 Math.PI * 1.96), e.closePath(), e.fill(), e.stroke(), e.fillStyle = a.accent, e.beginPath(), e.roundRect(-o * 1.08, -o * 0.43, o * 2.16, o * 0.27,
 8 * l), e.fill(), e.stroke(), e.strokeStyle = B(a.color, 0.35), e.lineWidth = i * 0.6;
      for (let r = -0.8; r <= 0.8; r += 0.32) e.beginPath(), e.moveTo(o * r, -o * 0.41), e.lineTo(o * r, -o * 0.18), e.stroke();
    } else if (a.index === 2) {
      e.strokeStyle = D(a.color, 0.2), e.lineWidth = 6.5 * l, e.beginPath(), e.arc(0, 0, o * 1.1, Math.PI * 1.06, Math.PI * 1.94), e.stroke(),
 e.strokeStyle = k, e.lineWidth = i;
      for (let t of [-1, 1]) e.fillStyle = a.color, e.beginPath(), e.moveTo(t * o * 0.44, -o * 0.98), e.lineTo(t * o * 0.75, -o * 1.46), e.lineTo(t * o * 0.92,
 -o * 0.8), e.closePath(), e.fill(), e.stroke(), e.fillStyle = a.accent, e.beginPath(), e.moveTo(t * o * 0.53, -o * 0.98), e.lineTo(t * o * 0.73,
 -o * 1.28), e.lineTo(t * o * 0.83, -o * 0.86), e.closePath(), e.fill(), e.fillStyle = "#fff1f8", e.beginPath(), e.ellipse(t * o * 1.02, o * 0.11,
 o * 0.14, o * 0.26, 0, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = a.color, e.beginPath(), e.ellipse(t * o * 1.1, o * 0.11, o * 0.15,
 o * 0.28, 0, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = a.accent, e.lineWidth = 2 * l, e.beginPath(), e.ellipse(t * o * 1.12, o * 0.11,
 o * 0.07, o * 0.16, 0, 0, Math.PI * 2), e.stroke(), e.strokeStyle = k, e.lineWidth = i;
    } else if (a.index === 3) {
      e.strokeStyle = "#fde047", e.lineWidth = 2.6 * l, e.beginPath(), e.moveTo(-o * 0.14, o * 0.08), e.quadraticCurveTo(0, o * 0.02, o * 0.14,
 o * 0.08), e.stroke();
      for (let t of [-1, 1]) O(e, t * o * 0.4, o * 0.13, o * 0.35, "rgba(255, 77, 148, 0.86)", "#fffef0");
    } else if (a.index === 4) {
      let t = e.createLinearGradient(0, -o * 1.2, 0, -o * 0.2);
      t.addColorStop(0, D(a.color, 0.22)), t.addColorStop(1, a.color), e.fillStyle = t, e.beginPath(), e.arc(0, -o * 0.24, o * 1.06, Math.PI * 1.04,
 Math.PI * 1.96), e.fill(), e.stroke(), e.fillStyle = B(a.color, 0.18), e.beginPath(), e.ellipse(o * 0.18, -o * 0.28, o * 1.16, o * 0.19, 0.05,
 0, Math.PI * 2), e.fill(), e.stroke(), G(e, -o * 0.42, -o * 0.58, o * 0.21, a.accent, 1), G(e, -o * 0.14, -o * 0.66, o * 0.13, "#ffffff", 0.95);
    } else if (a.index === 5) {
      let t = e.createLinearGradient(-o, -o * 1.2, o, -o * 0.4);
      t.addColorStop(0, D(a.color, 0.26)), t.addColorStop(0.6, a.color), t.addColorStop(1, B(a.color, 0.24)), e.fillStyle = t, e.beginPath(),
 e.ellipse(o * 0.08, -o * 0.8, o * 1.08, o * 0.44, -0.14, 0, Math.PI * 2), e.fill(), e.stroke(), e.beginPath(), e.moveTo(o * 0.04, -o * 1.22),
 e.lineTo(o * 0.1, -o * 1.32), e.stroke(), G(e, -o * 0.5, -o * 0.72, o * 0.23, a.accent, 1);
    }
    e.restore();
  }
}
function Me(e, o, l, a, i, t, r, d, h, m, y) {
  e.save(), e.strokeStyle = k, e.lineWidth = d, e.fillStyle = t.skinShadow, e.beginPath(), e.roundRect(-7.5 * i, o - 9 * i, 15 * i, 14 * i, 5 * i),
 e.fill(), e.stroke();
  let f = (r.index === 1 || r.index === 4 ? 68 : 56) * i, n = r.index === 4 ? a * 0.84 : a + 4 * i;
  (r.index === 1 || r.index === 6) && (e.fillStyle = r.index === 6 ? "#fff9fc" : B(r.color, 0.12), e.beginPath(), e.ellipse(0, o + 3 * i, 28 * i,
 12 * i, 0, 0, Math.PI * 2), e.fill(), e.stroke());
  let g = e.createLinearGradient(-f * 0.5, o, f * 0.5, o + n);
  if (g.addColorStop(0, D(r.color, 0.2)), g.addColorStop(0.55, r.color), g.addColorStop(1, B(r.color, 0.2)), e.fillStyle = g, e.beginPath(),
 e.moveTo(-21 * i, o), e.quadraticCurveTo(-f * 0.55, o + n * 0.45, -f * 0.5, o + n), e.quadraticCurveTo(0, o + n + 5.5 * i, f * 0.5, o + n),
 e.quadraticCurveTo(f * 0.55, o + n * 0.45, 21 * i, o), e.closePath(), e.fill(), e.stroke(), r.index === 0) e.strokeStyle = r.accent, e.lineWidth = 3.2 * i,
 e.beginPath(), e.arc(0, o + 2 * i, 11 * i, 0.1 * Math.PI, 0.9 * Math.PI), e.stroke(), G(e, 0, o + n * 0.52, 9.5 * i, "#fef08a", 0.96);
  else if (r.index === 1) {
    e.fillStyle = r.accent, e.strokeStyle = k, e.lineWidth = d * 0.78, e.beginPath(), e.moveTo(-16 * i, o + n * 0.55), e.lineTo(16 * i, o + n * 0.55),
 e.lineTo(20 * i, o + n * 0.88), e.lineTo(-20 * i, o + n * 0.88), e.closePath(), e.fill(), e.stroke(), e.strokeStyle = "#ffffff", e.lineWidth = 2.4 * i;
    for (let b of [-6, 6]) e.beginPath(), e.moveTo(b * i, o + 6 * i), e.lineTo(b * 1.15 * i, o + 23 * i), e.stroke();
    G(e, 11 * i, o + 18 * i, 4.5 * i, "#fef08a", 0.9);
  } else if (r.index === 2) {
    e.fillStyle = r.accent, e.strokeStyle = k, e.lineWidth = d * 0.78, e.beginPath(), e.moveTo(-9 * i, o), e.lineTo(-6 * i, o + n), e.lineTo(6 * i,
 o + n), e.lineTo(9 * i, o), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#78350f";
    for (let b of [0.35, 0.58, 0.8]) e.beginPath(), e.arc(-8.5 * i, o + n * b, 2 * i, 0, Math.PI * 2), e.fill();
  } else if (r.index === 3) e.strokeStyle = r.accent, e.lineWidth = 3.2 * i, e.beginPath(), e.moveTo(0, o + 2 * i), e.lineTo(0, o + n), e.stroke(),
 G(e, 12 * i, o + 18 * i, 6.5 * i, "#fef08a", 1);
  else if (r.index === 4) {
    e.strokeStyle = ie, e.lineWidth = d * 0.65;
    for (let b of [0.34, 0.67]) e.beginPath(), e.moveTo(-f * 0.46, o + n * b), e.quadraticCurveTo(0, o + n * b + 3 * i, f * 0.46, o + n * b),
 e.stroke();
    e.strokeStyle = "rgba(255,255,255,0.65)", e.lineWidth = 2.4 * i, e.beginPath(), e.moveTo(-14 * i, o + 8 * i), e.lineTo(-18 * i, o + n * 0.72),
 e.stroke();
  } else (r.index === 5 || r.index === 6) && (e.fillStyle = "#ffffff", e.strokeStyle = k, e.lineWidth = d * 0.8, e.beginPath(), e.moveTo(-12 * i,
 o), e.lineTo(0, o + n * 0.62), e.lineTo(12 * i, o), e.closePath(), e.fill(), e.stroke(), r.index === 5 ? (O(e, 0, o + 12 * i, 7 * i, r.accent,
 k), G(e, 13 * i, o + 22 * i, 5 * i, "#fde047", 1)) : (G(e, 0, o + 14 * i, 7 * i, "#fde047", 1), e.strokeStyle = "#fde047", e.lineWidth = 2.2 * i,
 e.beginPath(), e.moveTo(-10 * i, o + 26 * i), e.quadraticCurveTo(0, o + 31 * i, 10 * i, o + 26 * i), e.stroke()));
  let u = r.index === 3 ? r.accent : r.index === 0 ? t.skin : r.color;
  for (let b of [-1, 1]) {
    e.save(), e.translate(b * 22 * i, o + 6 * i);
    let P = b === 1 && h === "peace", T = b === 1 && h === "phone" && y >= 11, w = b === -1 && (h === "runway" || h === "peace"), R = Math.sin(m * 2.2 + b) * 0.06,
 M = P ? -2.42 + R : T ? -0.78 : w ? -b * 0.44 : -b * 0.28 + R;
    e.rotate(M);
    let v = (r.index === 1 ? 9.2 : 7.4) * i, C = a * 0.76, F = e.createLinearGradient(-8 * i, 0, 8 * i, C);
    if (F.addColorStop(0, D(u, 0.16)), F.addColorStop(1, B(u, 0.14)), e.fillStyle = F, e.strokeStyle = k, e.lineWidth = d, e.beginPath(), e.moveTo(-6.5 * i,
 0), e.quadraticCurveTo(-v * 1.08, C * 0.55, -v, C), e.quadraticCurveTo(0, C + 3 * i, v, C), e.quadraticCurveTo(v * 1.08, C * 0.55, 6.5 * i,
 0), e.closePath(), e.fill(), e.stroke(), e.fillStyle = t.skin, e.beginPath(), e.arc(0, C + 4 * i, 6.4 * i, 0, Math.PI * 2), e.fill(), e.stroke(),
 e.beginPath(), e.arc(-b * 5.2 * i, C + 2.5 * i, 2.8 * i, 0, Math.PI * 2), e.fill(), e.stroke(), P) {
      e.fillStyle = t.skin, e.lineWidth = d * 0.82;
      for (let p of [-0.28, 0.28]) e.save(), e.translate(0, C + 7 * i), e.rotate(p), e.beginPath(), e.roundRect(-2.3 * i, 0, 4.6 * i, 11 * i,
 2.3 * i), e.fill(), e.stroke(), e.restore();
    } else T && (e.fillStyle = "#38bdf8", e.beginPath(), e.roundRect(-6.5 * i, C - 3 * i, 14 * i, 22 * i, 3.5 * i), e.fill(), e.stroke(), O(e,
 0.5 * i, C + 8 * i, 4 * i, "#ff6ea8", null));
    e.restore();
  }
  e.restore();
}
function Ae(e, o, l, a, i, t, r, d, h) {
  e.save(), e.strokeStyle = k, e.lineWidth = d;
  let m = 14.5;
  if (t.index === 4 && !h) {
    for (let n of [-1, 1]) {
      let g = n * m * a;
      e.fillStyle = i.skin, e.beginPath(), e.moveTo(g - 6 * a, o), e.lineTo(g - 5 * a, o + l), e.lineTo(g + 5 * a, o + l), e.lineTo(g + 6 * a,
 o), e.closePath(), e.fill(), e.stroke(), e.fillStyle = i.blush, e.globalAlpha = 0.32, e.beginPath(), e.ellipse(g, o + l * 0.62, 3.8 * a, 2.2 * a,
 0, 0, Math.PI * 2), e.fill(), e.globalAlpha = 1, e.fillStyle = "#ffffff", e.beginPath(), e.roundRect(g - 5.5 * a, o + l * 0.74, 11 * a, l * 0.26,
 3 * a), e.fill(), e.stroke();
    }
    let f = e.createLinearGradient(-30 * a, o, 30 * a, o + l * 0.58);
    f.addColorStop(0, D(t.color, 0.18)), f.addColorStop(1, B(t.color, 0.18)), e.fillStyle = f, e.beginPath(), e.moveTo(-24 * a, o - 2 * a), e.lineTo(-34 * a,
 o + l * 0.58), e.quadraticCurveTo(0, o + l * 0.64, 34 * a, o + l * 0.58), e.lineTo(24 * a, o - 2 * a), e.closePath(), e.fill(), e.stroke(),
 e.strokeStyle = t.accent, e.lineWidth = 2.2 * a, e.beginPath(), e.moveTo(-31 * a, o + l * 0.48), e.quadraticCurveTo(0, o + l * 0.54, 31 * a,
 o + l * 0.48), e.stroke(), e.strokeStyle = k, e.lineWidth = d * 0.65;
    for (let n of [-17, -6, 6, 17]) e.beginPath(), e.moveTo(n * 0.75 * a, o + 3 * a), e.lineTo(n * a, o + l * 0.57), e.stroke();
  } else {
    let f = (t.index === 2 || t.index === 5 ? 19.5 : 16) * a, n = t.index === 0 ? l * 0.54 : l;
    for (let g of [-1, 1]) {
      let u = g * m * a;
      t.index === 0 && (e.fillStyle = i.skin, e.beginPath(), e.roundRect(u - 5.5 * a, o, 11 * a, l, 5.5 * a), e.fill(), e.stroke());
      let b = e.createLinearGradient(u - f * 0.5, o, u + f * 0.5, o + n);
      b.addColorStop(0, D(t.color, 0.16)), b.addColorStop(1, B(t.color, 0.18)), e.fillStyle = b, e.beginPath(), e.roundRect(u - f * 0.5, o - 2 * a,
 f, n, 7 * a), e.fill(), e.stroke(), t.index === 2 ? (e.strokeStyle = t.accent, e.lineWidth = 2.4 * a, e.beginPath(), e.moveTo(u + g * 2 * a,
 o + n * 0.34), e.quadraticCurveTo(u + g * 12 * a, o + n * 0.55, u + g * 4 * a, o + n * 0.76), e.stroke(), e.strokeStyle = k, e.lineWidth = d) : t.index === 3 ? (e.fillStyle = t.accent,
 e.beginPath(), e.roundRect(u - f * 0.52, o + n - 9.5 * a, f * 1.04, 8 * a, 3 * a), e.fill(), e.stroke()) : t.index === 5 && (e.strokeStyle = t.accent,
 e.lineWidth = 2.2 * a, e.beginPath(), e.moveTo(u + g * f * 0.34, o), e.lineTo(u + g * f * 0.34, o + n - 2 * a), e.stroke(), e.strokeStyle = k,
 e.lineWidth = d);
    }
  }
  let y = (r.index === 1 || r.index === 3 ? 24 : 20.5) * a, s = (r.index === 3 || r.index === 4 ? 17.5 : 14) * a;
  for (let f of [-1, 1]) {
    let n = f * m * a - y * 0.5 + f * 1.5 * a, g = -s - 1 * a, u = e.createLinearGradient(n, g, n, 0);
    if (u.addColorStop(0, D(r.color, 0.22)), u.addColorStop(1, r.color), e.fillStyle = u, e.lineWidth = d, e.beginPath(), e.roundRect(n, g, y,
 s, [8 * a, 8 * a, 5 * a, 5 * a]), e.fill(), e.stroke(), e.fillStyle = r.accent, e.beginPath(), e.roundRect(n - 1.5 * a, -6 * a, y + 3 * a, 6 * a,
 3 * a), e.fill(), e.stroke(), r.index === 1) for (let b of [n + y * 0.32, n + y * 0.68]) e.fillStyle = r.color, e.beginPath(), e.arc(b, g, 3.2 * a,
 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = k, e.beginPath(), e.arc(b, g, 1.3 * a, 0, Math.PI * 2), e.fill();
    else r.index === 2 || r.index === 3 ? (e.strokeStyle = "#ffffff", e.lineWidth = 1.8 * a, e.beginPath(), e.moveTo(n + y * 0.3, g + 4 * a),
 e.lineTo(n + y * 0.7, g + 4 * a), e.moveTo(n + y * 0.28, g + 7.5 * a), e.lineTo(n + y * 0.72, g + 7.5 * a), e.stroke(), e.strokeStyle = k) : (r.index === 4 || r.index === 5) && G(e,
 n + y * 0.5, g + 5 * a, 3.8 * a, r.accent, 1);
  }
  e.restore();
}
function we(e, o, l, a, i, t) {
  let r = Math.sin(t * 4) * 3.5 * a;
  e.save(), e.translate(o, l + r), e.fillStyle = "rgba(42, 18, 68, 0.22)", e.beginPath(), e.roundRect(-19 * a, -16 * a, 38 * a, 33 * a, 15 * a),
 e.fill(), e.fillStyle = "#fffcfd", e.strokeStyle = k, e.lineWidth = Math.max(1.6, 2 * a), e.beginPath(), e.roundRect(-19 * a, -19 * a, 38 * a,
 33 * a, 15 * a), e.fill(), e.stroke(), e.beginPath(), e.moveTo(-12 * a, 11 * a), e.lineTo(-17 * a, 18 * a), e.lineTo(-5 * a, 13 * a), e.closePath(),
 e.fill(), e.stroke(), e.font = `${Math.round(17.5 * a)}px system-ui, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.fillText(i,
 0, -2 * a), e.restore();
}
var ye = Object.freeze({ family: { style: 1, hair: 3, hairHex: "#7c564c", outfit: { head: 0, top: 2, bottom: 3, shoes: 2 } }, maya: { style: 1,
 hair: 3, hairHex: "#6b4c3a", outfit: { head: 5, top: 2, bottom: 4, shoes: 2 } }, chloe: { style: 4, hair: 4, hairHex: "#d4a373", outfit: { head: 3,
 top: 4, bottom: 4, shoes: 3 } }, dev: { style: 0, hair: 2, hairHex: "#1e1b2e", outfit: { head: 2, top: 1, bottom: 2, shoes: 2 } }, partner: {
 style: 5, hair: 0, hairHex: "#6d5dfc", outfit: { head: 0, top: 3, bottom: 3, shoes: 3 } }, sloane: { style: 2, hair: 3, hairHex: "#2e1f27",
 outfit: { head: 0, top: 5, bottom: 5, shoes: 5 } } });
function Q(e, o, l, a, i = 0.72, { mood: t = "happy", emoji: r = "", time: d = 0 } = {}) {
  let h = ye[o] || ye.maya, m = t === "love" ? "judge_love" : t === "ick" ? "judge_ick" : "idle";
  X(e, l, a, i, { age: 17, avatarStyle: h.style, hairStyle: h.hair, customHairHex: h.hairHex, outfit: h.outfit, happiness: t === "ick" ? 22 : t === "love" ? 94 : 76,
 pose: m, emote: r, time: d + o.charCodeAt(0) % 5 });
}
var ge = Object.freeze([{ wallTop: "#fde8f3", wallBot: "#e2f2fe", leftWall: "#f5d8ec", trim: "#fff7fb", floorTop: "#f5d8b8", floorBot: "#dda982",
 skyTop: "#7dd3fc", skyMid: "#bae6fd", skyBot: "#fef3c7", rug: "#fffbeb", rugTrim: "#fbcfe8", led: "#f472b6", curtain: "#fbcfe8", daytime: true },
 { wallTop: "#e0f2fe", wallBot: "#fef3c7", leftWall: "#d1e6fb", trim: "#fffdf7", floorTop: "#efd0ba", floorBot: "#d3a389", skyTop: "#60a5fa",
 skyMid: "#93c5fd", skyBot: "#fde68a", rug: "#ecfdf5", rugTrim: "#6ee7b7", led: "#38bdf8", curtain: "#bae6fd", daytime: true }, { wallTop: "#e4d4ff",
 wallBot: "#fce2f1", leftWall: "#d5c1f7", trim: "#fff5fb", floorTop: "#ebc7b2", floorBot: "#c99982", skyTop: "#2a1f5d", skyMid: "#83499c", skyBot: "#f9a8d4",
 rug: "#fff7fb", rugTrim: "#f9a8d4", led: "#ff6ea8", curtain: "#e9d5ff", daytime: false }, { wallTop: "#ffedd5", wallBot: "#f3e8ff", leftWall: "#f3d8c7",
 trim: "#fffaf5", floorTop: "#dfa989", floorBot: "#bc8162", skyTop: "#1e1b4b", skyMid: "#6d28d9", skyBot: "#fb923c", rug: "#fef9c3", rugTrim: "#fdba74",
 led: "#f59e0b", curtain: "#fed7aa", daytime: false }, { wallTop: "#e0e7ff", wallBot: "#fae8ff", leftWall: "#cfd8fa", trim: "#f8fafc", floorTop: "#d6b29b",
 floorBot: "#b0876f", skyTop: "#0f172a", skyMid: "#4c1d95", skyBot: "#ec4899", rug: "#f5f3ff", rugTrim: "#c4b5fd", led: "#38bdf8", curtain: "#ddd6fe",
 daytime: false }, { wallTop: "#fef3c7", wallBot: "#ffedd5", leftWall: "#f5e1b5", trim: "#fffbeb", floorTop: "#c99b78", floorBot: "#9e6f4d",
 skyTop: "#312e81", skyMid: "#9a3412", skyBot: "#fbbf24", rug: "#fffbeb", rugTrim: "#fcd34d", led: "#fbbf24", curtain: "#fde68a", daytime: false },
 { wallTop: "#dcfce7", wallBot: "#fef9c3", leftWall: "#c7f2d8", trim: "#f7fee7", floorTop: "#e2c2a2", floorBot: "#be9776", skyTop: "#38bdf8",
 skyMid: "#bae6fd", skyBot: "#fef08a", rug: "#f0fdf4", rugTrim: "#86efac", led: "#10b981", curtain: "#bbf7d0", daytime: true }]);
function pe(e, o, l, { stageId: a = 2, housingTier: i = 1, time: t = 0, cameraMode: r = "room" } = {}) {
  if (r === "dress") {
    _e(e, o, l, t);
    return;
  }
  let d = ge[a] || ge[2], h = l * 0.56, m = Math.max(44, o * 0.16), y = h + (l - h) * 0.48;
  e.fillStyle = d.floorBot, e.fillRect(0, 0, o, l);
  let s = e.createLinearGradient(0, 0, 0, h);
  s.addColorStop(0, d.wallTop), s.addColorStop(1, d.wallBot), e.fillStyle = s, e.fillRect(m, 0, o - m, h), e.fillStyle = "rgba(255, 255, 255, 0.18)";
  let f = 52;
  for (let S = m + 20; S < o; S += f) e.fillRect(S, 0, 14, h);
  let n = e.createLinearGradient(0, 0, m, h);
  n.addColorStop(0, B(d.leftWall, 0.08)), n.addColorStop(1, d.leftWall), e.fillStyle = n, e.beginPath(), e.moveTo(0, 0), e.lineTo(m, 0), e.lineTo(m,
 h), e.lineTo(0, y), e.closePath(), e.fill();
  let g = e.createLinearGradient(0, h, 0, l);
  g.addColorStop(0, d.floorTop), g.addColorStop(1, d.floorBot), e.fillStyle = g, e.beginPath(), e.moveTo(0, y), e.lineTo(m, h), e.lineTo(o, h),
 e.lineTo(o, l), e.lineTo(0, l), e.closePath(), e.fill(), e.save(), e.beginPath(), e.moveTo(0, y), e.lineTo(m, h), e.lineTo(o, h), e.lineTo(o,
 l), e.lineTo(0, l), e.closePath(), e.clip(), e.strokeStyle = "rgba(92, 54, 44, 0.16)", e.lineWidth = 1.4;
  let u = o * 0.44, b = h - 120;
  for (let S = -5; S <= 11; S++) {
    let A = S / 9 * o;
    e.beginPath(), e.moveTo(u + (A - u) * 0.35, h), e.lineTo(A + (A - u) * 0.55, l), e.stroke();
  }
  for (let S of [0.16, 0.36, 0.62, 0.86]) {
    let A = h + (l - h) * S;
    e.beginPath(), e.moveTo(0, A), e.lineTo(o, A), e.stroke();
  }
  e.restore(), e.fillStyle = d.trim, e.strokeStyle = "rgba(67, 37, 75, 0.34)", e.lineWidth = 2, e.beginPath(), e.moveTo(m, h - 11), e.lineTo(o,
 h - 11), e.lineTo(o, h), e.lineTo(m, h), e.closePath(), e.fill(), e.stroke(), e.beginPath(), e.moveTo(0, y - 12), e.lineTo(m, h - 11), e.lineTo(m,
 h), e.lineTo(0, y), e.closePath(), e.fill(), e.stroke(), e.beginPath(), e.moveTo(m, 0), e.lineTo(m, h), e.stroke();
  let P = 66, T = e.createLinearGradient(0, P - 6, 0, P + 46);
  T.addColorStop(0, $(d.led, 0.36)), T.addColorStop(1, $(d.led, 0)), e.fillStyle = T, e.fillRect(0, P - 6, o, 52), e.strokeStyle = $(d.led, 0.82),
 e.lineWidth = 3, e.beginPath(), e.moveTo(0, P + 14), e.lineTo(m, P), e.lineTo(o, P), e.stroke(), e.save(), e.strokeStyle = "rgba(67, 37, 75, 0.38)",
 e.lineWidth = 1.6, e.beginPath(), e.moveTo(m, 72), e.quadraticCurveTo(o * 0.37, 106, o * 0.61, 72), e.quadraticCurveTo(o * 0.81, 102, o, 70),
 e.stroke();
  let w = Math.min(15, Math.max(7, Math.floor(o / 86)));
  for (let S = 1; S < w; S++) {
    let A = S / w, I = m + (o - m) * A, W = A < 0.52 ? A / 0.52 : (A - 0.52) / 0.48, K = 72 + Math.sin(W * Math.PI) * (A < 0.52 ? 17 : 15), U = 0.72 + 0.28 * Math.sin(t * 3.1 + S * 1.1),
 _ = e.createRadialGradient(I, K, 1, I, K, 15);
    _.addColorStop(0, S % 2 === 0 ? `rgba(254, 240, 138, ${0.55 * U})` : `rgba(249, 168, 212, ${0.5 * U})`), _.addColorStop(1, "rgba(255,255,255,0)"),
 e.fillStyle = _, e.beginPath(), e.arc(I, K, 15, 0, Math.PI * 2), e.fill(), e.fillStyle = S % 2 === 0 ? "#fef9c3" : "#fbcfe8", e.beginPath(),
 e.arc(I, K, 4.4, 0, Math.PI * 2), e.fill();
  }
  e.restore();
  let R = Math.min(255, Math.max(115, o * 0.25)), M = Math.min(198, Math.max(85, (h - 82) * 0.8)), v = o - R - Math.max(20, o * 0.055), C = Math.max(76,
 h - M - 22);
  if (M >= 56) {
    Re(e, v, C, R, M, d, a, i, t);
    let S = e.createLinearGradient(v + R * 0.5, C + M, v - 140, l * 0.85);
    S.addColorStop(0, d.daytime ? "rgba(255, 251, 220, 0.24)" : "rgba(244, 180, 255, 0.16)"), S.addColorStop(1, "rgba(255, 255, 255, 0)"), e.fillStyle = S,
 e.beginPath(), e.moveTo(v, h), e.lineTo(v + R, h), e.lineTo(v + R - 95, l * 0.88), e.lineTo(v - 155, l * 0.88), e.closePath(), e.fill();
  }
  o >= 640 && De(e, m, h, a, t), o >= 920 && a >= 2 && a <= 5 && Ge(e, v - 134, h + 8);
  let F = o * 0.5, p = h + (l - h) * 0.25;
  Le(e, F, p + 8, Math.min(205, o * 0.34), 38, d), o >= 560 && Be(e, F + Math.min(138, o * 0.23), p + 14, t), o >= 620 && Fe(e, m, h, o, a, t);
  for (let S = 0; S < 10; S++) {
    let A = (S * 137 + t * (8 + S % 3 * 4)) % o, I = 80 + (S * 79 - t * 11) % Math.max(120, h + 40), W = 0.22 + 0.18 * Math.sin(t * 2 + S);
    e.fillStyle = S % 2 === 0 ? `rgba(255, 250, 210, ${W})` : `rgba(255, 196, 235, ${W})`, e.beginPath(), e.arc(A, Math.abs(I), 2.2 + S % 3,
 0, Math.PI * 2), e.fill();
  }
}
function Re(e, o, l, a, i, t, r, d, h) {
  e.save();
  let m = e.createLinearGradient(o, l, o, l + i);
  if (m.addColorStop(0, t.skyTop), m.addColorStop(0.55, t.skyMid), m.addColorStop(1, t.skyBot), e.beginPath(), e.roundRect(o, l, a, i, 10), e.fillStyle = m,
 e.fill(), e.save(), e.beginPath(), e.roundRect(o, l, a, i, 10), e.clip(), t.daytime) {
    let f = e.createRadialGradient(o + a * 0.76, l + 30, 3, o + a * 0.76, l + 30, 36);
    f.addColorStop(0, "rgba(255, 253, 224, 0.95)"), f.addColorStop(1, "rgba(255, 253, 224, 0)"), e.fillStyle = f, e.beginPath(), e.arc(o + a * 0.76,
 l + 30, 36, 0, Math.PI * 2), e.fill(), te(e, o + (26 + h * 5) % (a + 40) - 20, l + i * 0.48, 0.85, "#ffffff"), te(e, o + (115 + h * 3.5) % (a + 40) - 20,
 l + i * 0.65, 0.7, "#fff1f8"), e.fillStyle = "#86efac", e.beginPath(), e.ellipse(o + a * 0.35, l + i + 6, a * 0.55, 26, 0, 0, Math.PI * 2),
 e.ellipse(o + a * 0.8, l + i + 4, a * 0.48, 22, 0, 0, Math.PI * 2), e.fill();
  } else {
    e.fillStyle = "#fef9c3", e.beginPath(), e.arc(o + a * 0.78, l + 28, 12, 0, Math.PI * 2), e.fill(), e.fillStyle = t.skyTop, e.beginPath(),
 e.arc(o + a * 0.78 + 5, l + 25, 10.5, 0, Math.PI * 2), e.fill();
    for (let g = 0; g < 6; g++) {
      let u = 0.45 + 0.55 * Math.sin(h * 2.4 + g * 1.6);
      G(e, o + 18 + g * 43 % Math.max(24, a - 36), l + 16 + g * 21 % Math.max(18, i * 0.42), 4.5 + g % 2 * 2, "#fffbeb", u);
    }
    te(e, o + a * 0.34, l + i * 0.48, 0.75, "rgba(244, 180, 232, 0.45)");
    let f = 6 + Math.min(3, d), n = a / f;
    for (let g = 0; g < f; g++) {
      let u = 30 + g * 31 % 52 + d * 9, b = o + g * n + 1.5, P = l + i - u;
      e.fillStyle = g % 2 === 0 ? "rgba(34, 22, 66, 0.78)" : "rgba(52, 31, 88, 0.72)", e.fillRect(b, P, n - 3, u);
      for (let T = P + 6; T < l + i - 12; T += 9) for (let w = b + 4; w < b + n - 7; w += 7) (Math.floor(w + T) + g) % 3 !== 0 && (e.fillStyle = (w + T) % 2 === 0 ? "rgba(254, 240, 138, 0.78)" : "rgba(249, 168, 212, 0.72)",
 e.fillRect(w, T, 3.2, 4.2));
    }
  }
  e.strokeStyle = "rgba(46, 26, 71, 0.48)", e.lineWidth = 2;
  let y = l + i - 18;
  e.beginPath(), e.moveTo(o, y), e.lineTo(o + a, y);
  for (let f = o + 10; f < o + a; f += 14) e.moveTo(f, y), e.lineTo(f, l + i);
  e.stroke(), e.restore(), e.strokeStyle = k, e.lineWidth = 2.6, e.beginPath(), e.roundRect(o, l, a, i, 10), e.stroke(), e.strokeStyle = "#fff5fb",
 e.lineWidth = 3.5, e.beginPath(), e.moveTo(o + a * 0.5, l + 2), e.lineTo(o + a * 0.5, l + i - 2), e.stroke(), e.strokeStyle = k, e.lineWidth = 1.6,
 e.stroke();
  let s = Math.sin(h * 1.4) * 2.5;
  e.strokeStyle = k, e.lineWidth = 2.6, e.beginPath(), e.moveTo(o - 18, l - 6), e.lineTo(o + a + 18, l - 6), e.stroke();
  for (let f of [-1, 1]) {
    let n = f === -1 ? o - 10 : o + a + 10;
    e.fillStyle = $(t.curtain, 0.88), e.strokeStyle = k, e.lineWidth = 2, e.beginPath(), e.moveTo(n - f * 12, l - 5), e.lineTo(n + f * 16, l - 5),
 e.quadraticCurveTo(n + f * 6 + s, l + i * 0.52, n + f * 14 + s, l + i + 14), e.lineTo(n - f * 12, l + i + 14), e.closePath(), e.fill(), e.stroke(),
 e.fillStyle = "#ff6ea8", e.beginPath(), e.ellipse(n + s * 0.6, l + i * 0.62, 9, 4, 0, 0, Math.PI * 2), e.fill(), e.stroke();
  }
  e.restore();
}
function te(e, o, l, a, i) {
  e.save(), e.fillStyle = i, e.beginPath(), e.arc(o, l, 14 * a, 0, Math.PI * 2), e.arc(o + 13 * a, l - 4 * a, 17 * a, 0, Math.PI * 2), e.arc(o + 28 * a,
 l, 13 * a, 0, Math.PI * 2), e.fill(), e.restore();
}
function De(e, o, l, a, i) {
  e.save();
  let t = o + 32, r = Math.max(108, l - 155);
  if (a >= 2 && a <= 3) {
    e.strokeStyle = "rgba(67, 37, 75, 0.45)", e.lineWidth = 1.5, e.beginPath(), e.moveTo(t, r), e.quadraticCurveTo(t + 56, r + 16, t + 112, r - 2),
 e.stroke();
    let d = ["#f9a8d4", "#93c5fd", "#fde047"];
    for (let h = 0; h < 3; h++) {
      let m = t + 16 + h * 34, y = r + 7 + (h === 1 ? 5 : 0);
      e.save(), e.translate(m, y), e.rotate((h - 1) * 0.08 + Math.sin(i * 1.8 + h) * 0.02), e.fillStyle = "#ffffff", e.strokeStyle = k, e.lineWidth = 1.6,
 e.fillRect(-10, 0, 20, 24), e.strokeRect(-10, 0, 20, 24), e.fillStyle = d[h], e.fillRect(-7, 3, 14, 14), e.restore();
    }
  } else e.fillStyle = "#fff9fc", e.strokeStyle = k, e.lineWidth = 2, e.beginPath(), e.roundRect(t + 18, r - 6, 54, 44, 6), e.fill(), e.stroke(),
 O(e, t + 45, r + 16, 10, "#f9a8d4", null);
  e.restore();
}
function Ge(e, o, l) {
  e.save(), e.strokeStyle = k, e.lineWidth = 2.1, e.beginPath(), e.moveTo(o, l), e.lineTo(o, l - 106), e.lineTo(o + 94, l - 106), e.lineTo(o + 94,
 l), e.moveTo(o - 6, l), e.lineTo(o + 100, l), e.stroke(), e.fillStyle = "#deb896", e.beginPath(), e.roundRect(o - 4, l - 118, 102, 8, 3), e.fill(),
 e.stroke(), e.fillStyle = "#fbcfe8", e.beginPath(), e.roundRect(o + 14, l - 134, 24, 16, 3), e.fill(), e.stroke();
  let a = [[18, "#c084fc", 46], [39, "#fde68a", 42], [60, "#6ee7b7", 46], [79, "#f9a8d4", 40]];
  for (let [i, t, r] of a) e.beginPath(), e.moveTo(o + i, l - 106), e.lineTo(o + i, l - 98), e.stroke(), e.fillStyle = t, e.beginPath(), e.moveTo(o + i - 6,
 l - 98), e.lineTo(o + i - 12, l - 82), e.lineTo(o + i - 8, l - 80), e.lineTo(o + i - 8, l - 98 + r), e.lineTo(o + i + 8, l - 98 + r), e.lineTo(o + i + 8,
 l - 80), e.lineTo(o + i + 12, l - 82), e.lineTo(o + i + 6, l - 98), e.closePath(), e.fill(), e.stroke();
  for (let i of [o + 22, o + 40]) e.fillStyle = "#fb7185", e.beginPath(), e.roundRect(i, l - 10, 14, 9, 4), e.fill(), e.stroke();
  e.restore();
}
function Le(e, o, l, a, i, t) {
  e.save(), e.fillStyle = "rgba(58, 32, 82, 0.14)", e.beginPath(), e.ellipse(o, l + 5, a + 5, i + 3, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = t.rug,
 e.strokeStyle = k, e.lineWidth = 2.2, e.beginPath(), e.ellipse(o, l, a, i, 0, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = t.rugTrim,
 e.lineWidth = 2.5, e.setLineDash([8, 6]), e.beginPath(), e.ellipse(o, l, a * 0.85, i * 0.76, 0, 0, Math.PI * 2), e.stroke(), e.restore();
}
function Be(e, o, l, a) {
  let i = Math.sin(a * 2.2) * 1.1;
  e.save(), e.translate(o, l), e.strokeStyle = k, e.lineWidth = 1.9, e.fillStyle = "#fff7ed", e.beginPath(), e.ellipse(0, 0, 20, 12 + i * 0.4,
 0, 0, Math.PI * 2), e.fill(), e.save(), e.clip(), e.fillStyle = "#fb923c", e.beginPath(), e.arc(7, -5, 9, 0, Math.PI * 2), e.fill(), e.fillStyle = "#6b4c3a",
 e.beginPath(), e.arc(-4, -7, 7, 0, Math.PI * 2), e.fill(), e.restore(), e.beginPath(), e.ellipse(0, 0, 20, 12 + i * 0.4, 0, 0, Math.PI * 2),
 e.stroke(), e.fillStyle = "#fff7ed", e.beginPath(), e.moveTo(-19, -4), e.lineTo(-22, -14), e.lineTo(-13, -10), e.moveTo(-8, -10), e.lineTo(-4,
 -15), e.lineTo(-3, -5), e.fill(), e.stroke(), e.beginPath(), e.arc(-12, -2, 10, 0, Math.PI * 2), e.fill(), e.stroke(), e.beginPath(), e.arc(-13,
 -1, 3.5, 0.1 * Math.PI, 0.9 * Math.PI), e.stroke(), e.beginPath(), e.moveTo(18, 2), e.quadraticCurveTo(26, 6, 18, 9), e.stroke(), e.restore();
}
function Fe(e, o, l, a, i, t) {
  e.save(), e.strokeStyle = k, e.lineWidth = 2.2;
  let r = Math.max(16, o - 24), d = l - 58;
  e.fillStyle = "#d6a988", e.beginPath(), e.roundRect(r, d - 28, 152, 42, 9), e.fill(), e.stroke(), e.fillStyle = "#fff1f8", e.beginPath(), e.roundRect(r + 12,
 d - 14, 56, 24, 8), e.roundRect(r + 76, d - 14, 56, 24, 8), e.fill(), e.stroke(), ne(e, r + 36, d - 12, "#86efac", "frog"), ne(e, r + 76, d - 14,
 "#fff1f2", "bunny"), ne(e, r + 114, d - 11, "#fde68a", "cat");
  let h = i >= 4 ? "#c4b5fd" : i === 6 ? "#a7f3d0" : "#fbcfe8", m = e.createLinearGradient(r, d, r, d + 64);
  m.addColorStop(0, D(h, 0.22)), m.addColorStop(1, h), e.fillStyle = m, e.beginPath(), e.roundRect(r - 4, d + 2, 166, 62, 14), e.fill(), e.stroke(),
 e.fillStyle = i >= 4 ? "#e9d5ff" : "#fde68a", e.beginPath(), e.roundRect(r + 8, d + 34, 150, 22, 7), e.fill(), e.stroke(), e.fillStyle = "#ddd6fe",
 e.beginPath(), e.ellipse(r + 36, d + 84, 28, 12, -0.08, 0, Math.PI * 2), e.fill(), e.stroke();
  let y = a - 196, s = l - 44;
  if (i <= 1) {
    let f = ["#fda4af", "#93c5fd", "#fde047"];
    for (let n = 0; n < 3; n++) e.fillStyle = f[n], e.beginPath(), e.roundRect(y + 24 + n * 30, l - 10, 26, 26, 6), e.fill(), e.stroke();
    e.fillStyle = "#fcd34d", e.beginPath(), e.roundRect(y + 42, l - 36, 26, 26, 6), e.fill(), e.stroke();
  } else if (i === 6) {
    e.fillStyle = "#d97706", e.beginPath(), e.moveTo(y + 54, l + 8), e.lineTo(y + 62, l + 42), e.lineTo(y + 94, l + 42), e.lineTo(y + 102, l + 8),
 e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#10b981";
    for (let [f, n, g] of [[60, -14, -0.5], [78, -24, 0], [96, -12, 0.5]]) e.beginPath(), e.ellipse(y + f, l + n, 16, 24, g, 0, Math.PI * 2),
 e.fill(), e.stroke();
  } else {
    e.fillStyle = "#cfa07e", e.beginPath(), e.moveTo(y, s + 26), e.lineTo(y + 22, s + 8), e.lineTo(y + 162, s + 8), e.lineTo(y + 148, s + 26),
 e.closePath(), e.fill(), e.stroke(), e.fillStyle = "#b0805e", e.fillRect(y + 8, s + 26, 7, 36), e.strokeRect(y + 8, s + 26, 7, 36), e.fillRect(y + 136,
 s + 26, 7, 36), e.strokeRect(y + 136, s + 26, 7, 36);
    let f = ["#a78bfa", "#f472b6", "#67e8f9"];
    for (let b = 0; b < 3; b++) e.fillStyle = f[b], e.beginPath(), e.roundRect(y + 78, s + 4 - b * 8, 42, 8, 2), e.fill(), e.stroke();
    Ie(e, y + 36, s + 14);
    let n = y + 132, g = s - 46;
    e.strokeStyle = k, e.lineWidth = 2.8, e.beginPath(), e.moveTo(n, g + 22), e.lineTo(n, s + 16), e.moveTo(n, s + 4), e.lineTo(n - 15, s + 18),
 e.moveTo(n, s + 4), e.lineTo(n + 15, s + 18), e.stroke();
    let u = e.createRadialGradient(n, g, 10, n, g, 38);
    u.addColorStop(0, "rgba(255, 240, 250, 0.55)"), u.addColorStop(1, "rgba(255, 110, 168, 0)"), e.fillStyle = u, e.beginPath(), e.arc(n, g,
 38, 0, Math.PI * 2), e.fill(), e.fillStyle = "#38bdf8", e.strokeStyle = k, e.lineWidth = 1.8, e.beginPath(), e.roundRect(n - 7, g - 12, 14,
 24, 3), e.fill(), e.stroke(), e.strokeStyle = "#fffef0", e.lineWidth = 6.5, e.beginPath(), e.arc(n, g, 22, 0, Math.PI * 2), e.stroke(), e.strokeStyle = "#ff6ea8",
 e.lineWidth = 2, e.stroke();
    for (let b = 0; b < 3; b++) {
      let P = (t * 0.52 + b * 0.33) % 1;
      O(e, n + Math.sin(t * 2.2 + b * 1.4) * 14, g - 18 - P * 56, 7.5 * (1 - P * 0.32), b % 2 === 0 ? "#ff6ea8" : "#c084fc", null);
    }
  }
  e.restore();
}
function ne(e, o, l, a, i) {
  if (e.save(), e.fillStyle = a, e.strokeStyle = k, e.lineWidth = 1.9, i === "bunny") for (let t of [-6.5, 6.5]) e.beginPath(), e.ellipse(o + t,
 l - 15, 4.2, 10.5, t * 0.03, 0, Math.PI * 2), e.fill(), e.stroke();
  else if (i === "frog") for (let t of [-7.5, 7.5]) e.beginPath(), e.arc(o + t, l - 10.5, 5.2, 0, Math.PI * 2), e.fill(), e.stroke();
  else if (i === "cat") for (let t of [-8, 8]) e.beginPath(), e.moveTo(o + t - 4, l - 6), e.lineTo(o + t, l - 16), e.lineTo(o + t + 4, l - 6),
 e.closePath(), e.fill(), e.stroke();
  e.beginPath(), e.ellipse(o, l, 15, 12.5, 0, 0, Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#ff80b5", e.globalAlpha = 0.45, e.beginPath(),
 e.arc(o - 8, l + 2, 2.6, 0, Math.PI * 2), e.arc(o + 8, l + 2, 2.6, 0, Math.PI * 2), e.fill(), e.globalAlpha = 1, e.fillStyle = k, e.beginPath(),
 e.arc(o - 5.2, l - 1, 1.9, 0, Math.PI * 2), e.arc(o + 5.2, l - 1, 1.9, 0, Math.PI * 2), e.fill(), e.restore();
}
function Ie(e, o, l, a = 1) {
  e.save(), e.translate(o, l), e.scale(a, a), e.strokeStyle = k, e.lineWidth = 2, e.fillStyle = "#f472b6", e.fillRect(-2.2, -35, 4.8, 16), e.strokeRect(-2.2,
 -35, 4.8, 16);
  let i = e.createLinearGradient(0, -20, 0, 7);
  i.addColorStop(0, "#fef3c7"), i.addColorStop(1, "#d97706"), e.fillStyle = i, e.beginPath(), e.moveTo(-11, -20), e.lineTo(-8, 7), e.lineTo(8,
 7), e.lineTo(11, -20), e.closePath(), e.fill(), e.stroke(), e.fillStyle = "rgba(255,255,255,0.68)", e.beginPath(), e.arc(0, -20, 11, Math.PI,
 Math.PI * 2), e.fill(), e.stroke(), e.fillStyle = "#3b1c47";
  for (let [t, r] of [[-4.5, 2.5], [0, 3.2], [4.5, 2.5], [-2.2, -1.2], [2.4, -1.2]]) e.beginPath(), e.arc(t, r, 2.1, 0, Math.PI * 2), e.fill();
  e.restore();
}
function _e(e, o, l, a) {
  let i = o >= 820, t = i ? o * 0.23 : o * 0.5, r = i ? l * 0.63 : l * 0.34, d = i ? l * 0.56 : l * 0.31, h = e.createLinearGradient(0, 0, 0,
 d);
  h.addColorStop(0, "#361c5c"), h.addColorStop(0.55, "#6b2f7a"), h.addColorStop(1, "#f5c2e7"), e.fillStyle = h, e.fillRect(0, 0, o, d);
  let m = e.createLinearGradient(0, d, 0, l);
  m.addColorStop(0, "#eac4d5"), m.addColorStop(0.5, "#cfa0be"), m.addColorStop(1, "#8d5b8c"), e.fillStyle = m, e.fillRect(0, d, o, l - d);
  for (let T = 0; T < 9; T++) {
    let w = T * 119 % Math.max(300, i ? o * 0.5 : o), R = 40 + T * 53 % Math.max(80, d - 60);
    e.fillStyle = T % 2 === 0 ? "rgba(254, 240, 138, 0.14)" : "rgba(255, 182, 230, 0.16)", e.beginPath(), e.arc(w, R, 18 + T % 3 * 10, 0, Math.PI * 2),
 e.fill();
  }
  let y = i ? Math.min(186, o * 0.22) : Math.min(132, o * 0.34), s = i ? Math.min(285, l * 0.44) : Math.min(156, l * 0.22), f = t - y * 0.5,
 n = r - s - (i ? 10 : 2);
  if (s > 70) {
    e.save();
    let T = e.createLinearGradient(f, n, f + y, n + s);
    T.addColorStop(0, "#fdf2f8"), T.addColorStop(0.5, "#e9d5ff"), T.addColorStop(1, "#fbcfe8"), e.fillStyle = T, e.strokeStyle = "#fde047", e.lineWidth = 6,
 e.beginPath(), e.roundRect(f, n, y, s, [y * 0.5, y * 0.5, 10, 10]), e.fill(), e.stroke(), e.save(), e.clip(), e.fillStyle = "rgba(255, 255, 255, 0.42)",
 e.beginPath(), e.moveTo(f - 20, n + s * 0.55), e.lineTo(f + y + 20, n + s * 0.18), e.lineTo(f + y + 20, n + s * 0.34), e.lineTo(f - 20, n + s * 0.71),
 e.closePath(), e.fill(), e.restore();
    let w = 9;
    for (let R = 0; R <= w; R++) {
      let M = Math.PI + R / w * Math.PI, v = t + Math.cos(M) * (y * 0.5), C = n + y * 0.5 + Math.sin(M) * (y * 0.5), F = 0.75 + 0.25 * Math.sin(a * 4 + R);
      e.fillStyle = `rgba(255, 252, 220, ${F})`, e.beginPath(), e.arc(v, C, 4, 0, Math.PI * 2), e.fill();
    }
    e.restore();
  }
  let g = e.createLinearGradient(t, 0, t, r + 20);
  g.addColorStop(0, "rgba(255, 236, 252, 0.28)"), g.addColorStop(1, "rgba(255, 110, 168, 0.02)"), e.fillStyle = g, e.beginPath(), e.moveTo(t - 56,
 0), e.lineTo(t + 56, 0), e.lineTo(t + 165, r + 14), e.lineTo(t - 165, r + 14), e.closePath(), e.fill();
  let u = i ? Math.min(155, o * 0.19) : Math.min(126, o * 0.34), b = i ? 31 : 22;
  e.save(), e.fillStyle = "rgba(42, 18, 68, 0.36)", e.beginPath(), e.ellipse(t, r + 14, u + 10, b + 5, 0, 0, Math.PI * 2), e.fill();
  let P = e.createRadialGradient(t, r + 6, 10, t, r + 8, u);
  P.addColorStop(0, "#4c1d95"), P.addColorStop(0.7, "#28124d"), P.addColorStop(1, "#1a0a36"), e.fillStyle = P, e.strokeStyle = "#ff6ea8", e.lineWidth = 3.5,
 e.beginPath(), e.ellipse(t, r + 8, u, b, 0, 0, Math.PI * 2), e.fill(), e.stroke(), e.strokeStyle = "rgba(254, 240, 138, 0.65)", e.lineWidth = 1.6,
 e.beginPath(), e.ellipse(t, r + 8, u * 0.76, b * 0.72, 0, 0, Math.PI * 2), e.stroke(), e.restore();
}
var Y = class {
  constructor(o, l) {
    this.canvas = o, this.ctx = o.getContext("2d"), this.overlay = l, this.octx = l?.getContext("2d") || null, this.kind = "kawaii-cel-2d", this.poseTimer = 0,
 this.poseKind = "idle", this.jumpOffset = 0, this.jumpVel = 0, this.sparkles = [], this.popups = [], this.popupSlot = 0, this.resize(window.innerWidth,
 window.innerHeight);
  }
  resize(o, l) {
    let a = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, Math.floor(o)), this.height = Math.max(1, Math.floor(l)), this.canvas.width = Math.floor(this.width * a), this.canvas.height = Math.floor(this.height * a),
 this.ctx.setTransform(a, 0, 0, a, 0, 0), this.overlay && this.octx && (this.overlay.width = Math.floor(this.width * a), this.overlay.height = Math.floor(this.height * a),
 this.octx.setTransform(a, 0, 0, a, 0, 0));
  }
  addOrbit() {
  }
  spinAvatar() {
    this.triggerPose("peace", 0.9);
  }
  triggerPose(o = "peace", l = 1.1) {
    this.poseKind = o, this.poseTimer = l, this.jumpVel = -155;
  }
  spawnFloatingText(o, l = "#fef08a") {
    this.popups.length >= 4 && this.popups.shift();
    let a = this.popupSlot++ % 4, i = [-128, 128, -148, 148], t = [0, -8, -32, -38], r = this.width * (this.lastCameraMode === "dress" && this.width >= 820 ? 0.23 : 0.5),
 d = Math.max(88, Math.min(this.width - 88, r + i[a] * Math.min(1, this.width / 520)));
    this.popups.push({ x: d, y: this.height * 0.34 + t[a], vy: -42, text: o, color: l, life: 1.45, maxLife: 1.45 });
  }
  spawnBurst(o = "celebrate") {
    this.triggerPose("peace", 1.25);
    let l = o === "viral" ? ["#ff6ea8", "#c084fc", "#38bdf8", "#fef08a"] : o === "gacha" ? ["#fde047", "#f472b6", "#67e8f9", "#c084fc"] : ["#ff80b5",
 "#fde047", "#6ee7b7", "#93c5fd"], a = this.width * (this.lastCameraMode === "dress" && this.width >= 820 ? 0.23 : 0.5), i = this.height * 0.38;
    for (let t = 0; t < 26; t++) {
      let r = Math.PI * 2 * t / 26 + (Math.random() - 0.5) * 0.22, d = 62 + Math.random() * 20, h = 85 + Math.random() * 185;
      this.sparkles.push({ x: a + Math.cos(r) * d, y: i + Math.sin(r) * d * 0.7, vx: Math.cos(r) * h, vy: Math.sin(r) * h - 85, size: 6.5 + Math.random() * 7.5,
 color: l[t % l.length], shape: t % 2 === 0 ? "star" : "heart", life: 1.25 + Math.random() * 0.4, maxLife: 1.65 });
    }
  }
  render(o, { time: l = 0, cameraMode: a = "room", draftOutfit: i = null, draftHairStyle: t = null, previewStyle: r = 2, previewHair: d = 0,
 judges: h = [], particles: m = true } = {}) {
    this.lastCameraMode = a;
    let y = 0.016;
    this.poseTimer > 0 && (this.poseTimer = Math.max(0, this.poseTimer - y), this.poseTimer === 0 && (this.poseKind = "idle")), (this.jumpOffset < 0 || this.jumpVel !== 0) && (this.jumpVel += 520 * y,
 this.jumpOffset += this.jumpVel * y, this.jumpOffset >= 0 && (this.jumpOffset = 0, this.jumpVel = 0));
    let s = o?.run, f = s ? s.age : 16, n = me(f), g = s ? s.housingTier : 2, u = s ? s.avatarStyle : r, b = t ?? (s ? s.hairStyle : d), P = i || (s ? s.outfit : {
 head: 2, top: 1, bottom: 2, shoes: 3 }), T = s ? s.stats.happiness : 86, w = s ? s.burnout : 0, R = s ? s.streak : 3;
    pe(this.ctx, this.width, this.height, { stageId: n.id, housingTier: g, time: l, cameraMode: a });
    let M = this.width >= 820, v = a === "dress" && M ? this.width * 0.23 : this.width * 0.5, C = (a === "dress" ? M ? this.height * 0.63 : this.height * 0.34 : this.height * 0.58) + this.jumpOffset,
 F = a === "dress" && !M ? Math.min(0.84, this.height / 820) : Math.min(1.22, Math.max(0.78, this.height / 610));
    if (a === "dress" && h.length > 0) {
      let S = M ? [-134, 134] : [-104, 104], A = Math.min(2, h.length);
      for (let I = 0; I < A; I++) {
        let W = h[I];
        Q(this.ctx, W.npcKey, v + S[I], C - 14, F * 0.66, { mood: W.mood, emoji: W.emoji, time: l });
      }
    } else s && M && ((s.npcMet & 2) !== 0 && s.npcs.maya >= 66 && Q(this.ctx, "maya", v - 168, C - 14, F * 0.68, { mood: "happy", emoji: "💚",
 time: l }), (s.npcMet & 16) !== 0 && s.npcs.partner >= 70 && Q(this.ctx, "partner", v + 168, C - 14, F * 0.68, { mood: "love", emoji: "💖",
 time: l }));
    let p = this.poseTimer > 0 ? this.poseKind : a === "dress" ? "runway" : a === "feed" || s && s.stats.conformity >= 72 && f >= 11 ? "phone" : "idle";
    X(this.ctx, v, C, F, { age: f, avatarStyle: u, hairStyle: b, outfit: P, happiness: T, burnout: w, streak: R, pose: p, time: l }), this.renderOverlayFX(m,
 y);
  }
  renderOverlayFX(o, l) {
    let a = this.octx || this.ctx;
    if (this.octx && this.octx.clearRect(0, 0, this.width, this.height), o) for (let i = this.sparkles.length - 1; i >= 0; i--) {
      let t = this.sparkles[i];
      if (t.life -= l, t.life <= 0) {
        this.sparkles.splice(i, 1);
        continue;
      }
      t.vy += 225 * l, t.x += t.vx * l, t.y += t.vy * l;
      let r = Math.max(0, Math.min(1, t.life / (t.maxLife * 0.45)));
      t.shape === "heart" ? (a.save(), a.globalAlpha = r, O(a, t.x, t.y, t.size * 0.62, t.color, null), a.restore()) : G(a, t.x, t.y, t.size,
 t.color, r);
    }
    for (let i = this.popups.length - 1; i >= 0; i--) {
      let t = this.popups[i];
      if (t.life -= l, t.life <= 0) {
        this.popups.splice(i, 1);
        continue;
      }
      t.y += t.vy * l;
      let r = Math.max(0, Math.min(1, t.life / 0.45));
      a.save(), a.globalAlpha = r, a.font = "800 14.5px Inter, system-ui, sans-serif";
      let h = a.measureText(t.text).width + 22, m = 27;
      a.fillStyle = "rgba(31, 16, 56, 0.88)", a.strokeStyle = t.color, a.lineWidth = 1.8, a.beginPath(), a.roundRect(t.x - h * 0.5, t.y - m * 0.5,
 h, m, 999), a.fill(), a.stroke(), a.textAlign = "center", a.textBaseline = "middle", a.fillStyle = t.color, a.fillText(t.text, t.x, t.y + 0.5),
 a.restore();
    }
  }
};
var ue = class extends Y {
  constructor(o, l) {
    super(o, l), this.kind = "kawaii-cel-2d";
  }
};
export { ue as Renderer3D };
