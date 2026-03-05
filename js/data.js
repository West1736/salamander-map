// ─── Salamander Species Data ───────────────────────────────────────────────
// Each species has: id, name, scientific, family, length, habitat,
// description, funFact, conservationStatus, imageUrl, imageCredit,
// states[], finding{}

const SPECIES = [
  {
    id: "spotted_salamander",
    name: "Spotted Salamander",
    scientific: "Ambystoma maculatum",
    family: "Ambystomatidae",
    length: "15–25 cm",
    habitat: "Deciduous forests near vernal pools",
    description: "One of the most recognizable salamanders in eastern North America, the Spotted Salamander is named for the two rows of bright yellow or orange spots running down its blue-black body. Despite their striking colors, they are seldom seen because they spend most of the year underground in mammal burrows and leaf litter. Each spring, on the first warm rainy nights, hundreds emerge to migrate to the same vernal pools where they were born.",
    funFact: "Spotted Salamanders have a remarkable symbiotic relationship with green algae (Oophila amblystomatis) that lives inside their eggs — and even inside the cells of developing embryos — providing extra oxygen through photosynthesis. This is one of the only known examples of photosynthetic algae living inside vertebrate cells.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_maculatum.jpg",
    imageCredit: "Photo via Wikimedia Commons / Public Domain",
    states: ["AL","AR","CT","DE","GA","IL","IN","KY","MA","MD","ME","MI","MN","MO","MS","NC","NH","NJ","NY","OH","PA","RI","SC","TN","TX","VA","VT","WI","WV"],
    finding: {
      season:    "Late February – April (breeding migration); otherwise underground",
      timeOfDay: "Night",
      weather:   "First warm rainy night of late winter above 7 °C (45 °F)",
      locations: "Vernal pool edges, flooded forest roads, woodland pond margins",
      tip:       "Walk forest roads near ponds on the first warm, rainy night of late winter — known as 'Big Night' — when hundreds may be crossing simultaneously."
    }
  },
  {
    id: "blue_spotted_salamander",
    name: "Blue-spotted Salamander",
    scientific: "Ambystoma laterale",
    family: "Ambystomatidae",
    length: "10–14 cm",
    habitat: "Moist deciduous and mixed forests near vernal pools and wetlands",
    description: "The Blue-spotted Salamander is a slender, dark blue-black mole salamander adorned with vivid blue-white flecks and spots along its sides and tail — a pattern that gives it its striking, jewel-like appearance. It inhabits the moist forests of the Great Lakes region and northeastern United States, breeding in early spring, often while snow still lingers. Like other mole salamanders, it spends the majority of the year underground and is rarely encountered outside of breeding migrations. It is an important and charismatic resident of northern forest ecosystems.",
    funFact: "The Blue-spotted Salamander is a key participant in one of the most bizarre reproductive systems in vertebrate biology: 'kleptogenesis.' It frequently hybridizes with the Jefferson Salamander and Small-mouthed Salamander, producing all-female triploid populations that must mate with males of other species to trigger egg development — but they don't pass on the stolen genes. These hybrid lineages have persisted for millions of years without true sexual reproduction.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_laterale.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["CT","IL","IN","IA","MA","ME","MI","MN","NH","NJ","NY","OH","VT","WI"],
    finding: {
      season:    "March – April (breeding); otherwise underground",
      timeOfDay: "Night (breeding migrations) / Day (under cover)",
      weather:   "Warm, rainy nights; high humidity",
      locations: "Under flat rocks and rotting logs in mesic forest, edges of vernal pools",
      tip:       "Search under logs and rocks in birch-maple forest near seasonal wetlands in April — these jewel-like salamanders are worth the effort, and are often found alongside Spotted Salamanders."
    }
  },
  {
    id: "marbled_salamander",
    name: "Marbled Salamander",
    scientific: "Ambystoma opacum",
    family: "Ambystomatidae",
    length: "9–12 cm",
    habitat: "Upland forests, floodplains, and pond edges",
    description: "The Marbled Salamander is a stocky, boldly patterned species with white or silver crossbands on a jet-black body. Unlike most mole salamanders that breed in late winter, the Marbled Salamander breeds in autumn. Females lay eggs under leaf litter near dried-up vernal pools and guard them until fall rains flood the area, triggering hatching. Their larvae thus have a head start over competitors, emerging weeks before other species begin breeding.",
    funFact: "Female Marbled Salamanders are devoted mothers who coil around their eggs for weeks, protecting them from desiccation and predators. If the nest dries out before flooding, the female may abandon it — but if she stays, her body moisture can help keep eggs viable.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_opacum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AL","AR","CT","DE","FL","GA","IL","IN","KY","LA","MA","MD","MI","MO","MS","NC","NH","NJ","NY","OH","PA","RI","SC","TN","TX","VA","WI","WV"],
    finding: {
      season:    "September – November (breeding); larvae visible winter–spring",
      timeOfDay: "Night",
      weather:   "Cool, rainy autumn nights (10–18 °C / 50–65 °F)",
      locations: "Dry floodplain forests, basin edges of vernal pools, under leaf litter",
      tip:       "Unlike most salamanders, search in autumn — walk dry pond basins before winter rains arrive and look for adults guarding egg clutches under fallen leaves."
    }
  },
  {
    id: "tiger_salamander",
    name: "Tiger Salamander",
    scientific: "Ambystoma tigrinum",
    family: "Ambystomatidae",
    length: "17–33 cm",
    habitat: "Grasslands, forests, farmland near ponds and lakes",
    description: "The Tiger Salamander is one of the largest land-dwelling salamanders in the world, with bold yellow blotches or bars on a dark brown or black background. Highly adaptable, Tiger Salamanders inhabit a vast range from the Atlantic coast to the Rockies. They are burrowers by nature, spending most of their lives underground and only emerging to breed. In some lake populations, larvae may become paedomorphic — retaining larval features into adulthood and never fully transforming.",
    funFact: "Tiger Salamanders are sometimes sold as 'waterdogs' by fishing bait shops across the Midwest. Bait-shop releases have introduced them into ecosystems where they don't belong, threatening native species.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_tigrinum_tigrinum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","CO","DE","FL","GA","IL","IN","IA","KS","KY","LA","MD","MI","MN","MO","MS","NE","NJ","NY","NC","ND","OH","OK","PA","SC","SD","TN","TX","VA","WI","WV"],
    finding: {
      season:    "February – April (breeding); otherwise underground",
      timeOfDay: "Night",
      weather:   "First warm, rainy nights of early spring above 5 °C (41 °F)",
      locations: "Fishless ponds, stock tanks, road crossings near breeding ponds",
      tip:       "Check fishless farm ponds on warm spring nights — Tiger Salamander road crossings can be spectacular, and larvae ('waterdogs') are visible in shallow pond margins during the day."
    }
  },
  {
    id: "blotched_tiger_salamander",
    name: "Blotched Tiger Salamander",
    scientific: "Ambystoma mavortium",
    family: "Ambystomatidae",
    length: "15–30 cm",
    habitat: "Prairies, open woodlands, and high-elevation meadows",
    description: "The Blotched Tiger Salamander is the western counterpart of the Tiger Salamander, ranging across the Great Plains and into the Rocky Mountains and Southwest. Its yellow or olive blotches on a dark background provide a distinctive barred pattern. Like its eastern relative, it is a powerful burrower and opportunistic predator, eating worms, insects, small frogs, and even other salamander larvae. Some populations in arid regions complete their entire life cycle in temporary pools.",
    funFact: "In drought years, Blotched Tiger Salamander larvae can become 'cannibal morphs' — developing larger, wider heads with extra teeth specifically adapted for eating other salamander larvae, including members of their own species.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_mavortium.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AZ","CO","ID","KS","MT","NE","NM","ND","OK","SD","TX","UT","WY"],
    finding: {
      season:    "February – May (varies by elevation and latitude)",
      timeOfDay: "Night (breeding migrations)",
      weather:   "First warm rains of spring; active at lower temperatures than eastern species",
      locations: "Prairie stock tanks, mountain lakes, irrigation ponds, roadside ditches",
      tip:       "Visit stock ponds on the Great Plains on warm spring nights — larvae ('waterdogs') are easy to spot in shallow, clear water during the day and are sometimes extremely numerous."
    }
  },
  {
    id: "eastern_newt",
    name: "Eastern Newt",
    scientific: "Notophthalmus viridescens",
    family: "Salamandridae",
    length: "7–14 cm",
    habitat: "Ponds, lakes, swamps, and moist forests",
    description: "The Eastern Newt is one of the most familiar salamanders in North America, known for its fascinating three-stage life cycle. Aquatic larvae transform into bright red-orange terrestrial juveniles called 'red efts,' which wander forests for 2–7 years before returning to water as olive-green adults. Adults are permanently aquatic, spending their lives in ponds and lakes. The red eft stage is toxic and advertises this with vivid warning coloration — predators learn to leave them alone.",
    funFact: "Eastern Newts produce tetrodotoxin (TTX), the same neurotoxin found in puffer fish. A single newt contains enough toxin to be lethal to a small predator. Some rough-skinned newts and Eastern Newts have evolved garter snake populations in an arms race of resistance and toxicity.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Notophthalmus_viridescens_on_rock.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","CT","DE","FL","GA","IL","IN","KY","LA","MA","MD","ME","MI","MN","MO","MS","NC","NH","NJ","NY","OH","PA","RI","SC","TN","TX","VA","VT","WI","WV"],
    finding: {
      season:    "Red efts: April – October; Aquatic adults: year-round",
      timeOfDay: "Day (red efts are diurnal — unusual for salamanders!)",
      weather:   "After rain, or on cool overcast days; efts often walk boldly in mist",
      locations: "Moist forest floor (efts); ponds and quiet streams (adults)",
      tip:       "Red efts are one of the easiest salamanders to find — look on forest trails after autumn rain for their vivid orange color; aquatic adults can be spotted with a flashlight in shallow ponds at night."
    }
  },
  {
    id: "red_backed_salamander",
    name: "Red-backed Salamander",
    scientific: "Plethodon cinereus",
    family: "Plethodontidae",
    length: "6–10 cm",
    habitat: "Moist deciduous and mixed forests under rocks and logs",
    description: "One of the most abundant vertebrates in northeastern forests, the Red-backed Salamander is a slender, lungless salamander that breathes entirely through its moist skin. It comes in two color morphs: the 'red-back' with a distinct reddish stripe, and the all-gray 'lead-back.' Entirely terrestrial, it skips the aquatic larval stage entirely — eggs hatch directly into tiny but fully formed salamanders. A single female may own and aggressively defend a territory of several square meters.",
    funFact: "Red-backed Salamanders are so numerous in northeastern forests that their combined biomass exceeds that of all the birds and small mammals in the same area combined. They play a critical role in forest nutrient cycling.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Plethodon_cinereus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["CT","DE","IL","IN","KY","MA","MD","ME","MI","MN","MO","NC","NH","NJ","NY","OH","PA","RI","TN","VA","VT","WI","WV"],
    finding: {
      season:    "March – November (most active April – October)",
      timeOfDay: "Night (foraging) / Day (under cover objects)",
      weather:   "High humidity; most active after rain; retreats in dry or freezing conditions",
      locations: "Under flat rocks, logs, and bark in moist deciduous and mixed forest",
      tip:       "The most beginner-friendly salamander to find — flip rocks and logs in any moist northeastern hardwood forest almost any time of year outside of deep freezes, and you will almost certainly find one."
    }
  },
  {
    id: "slimy_salamander",
    name: "Slimy Salamander",
    scientific: "Plethodon glutinosus",
    family: "Plethodontidae",
    length: "11–21 cm",
    habitat: "Moist deciduous forests on hillsides and ravines",
    description: "The Slimy Salamander earns its name from the sticky white mucus it secretes when handled — a glue-like defense that is nearly impossible to wash off and extremely effective at gumming up a predator's mouth. It is jet black with numerous silver-white flecks and spots. Like all Plethodon salamanders, it is lungless and entirely terrestrial, laying eggs in moist crevices that hatch directly into miniature adults.",
    funFact: "The sticky skin secretion of the Slimy Salamander is so adhesive that it can glue a predator's jaws shut temporarily. When scientists first studied these secretions, they found no good organic solvent — the mucus had to simply wear off on its own.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Plethodon_glutinosus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","DE","FL","GA","IL","IN","KY","LA","MD","MI","MO","MS","NC","NJ","NY","OH","PA","SC","TN","TX","VA","WV"],
    finding: {
      season:    "April – October (surface active)",
      timeOfDay: "Night (foraging) / Day (under cover objects)",
      weather:   "Humid nights and days after rain",
      locations: "Under rocks and logs on wooded hillsides, ravine slopes, and forest ravines",
      tip:       "Check rocky outcrops on forested hillsides at night with a headlamp — when you find one, admire it without picking it up: the white sticky mucus is virtually impossible to remove from your hands."
    }
  },
  {
    id: "hellbender",
    name: "Hellbender",
    scientific: "Cryptobranchus alleganiensis",
    family: "Cryptobranchidae",
    length: "30–74 cm",
    habitat: "Clear, fast-flowing rocky streams and rivers",
    description: "The Hellbender is North America's largest salamander and one of the largest in the world, reaching over 70 cm in length. Fully aquatic and permanently neotenic, Hellbenders never fully metamorphose — they retain their external features and spend their entire lives under large flat rocks in clean, well-oxygenated rivers. Their wrinkled, flattened bodies maximize surface area for cutaneous respiration. They are apex invertebrate predators, feeding mainly on crayfish. Populations have declined severely due to habitat degradation and disease.",
    funFact: "Hellbenders have a remarkable set of regional nicknames: 'snot otter,' 'devil dog,' 'mud devil,' and 'Allegheny alligator.' Despite looking fearsome, they are harmless to humans and actually indicate excellent water quality wherever they live.",
    conservationStatus: "Near Threatened",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cryptobranchus_alleganiensis.jpg",
    imageCredit: "Photo via Wikimedia Commons / USFWS",
    states: ["AL","AR","GA","IL","IN","KY","MD","MO","NC","NY","OH","PA","TN","VA","WV"],
    finding: {
      season:    "Year-round (aquatic); most visible during breeding (August – September)",
      timeOfDay: "Night (most active); sometimes visible under rocks by day",
      weather:   "Best visibility in clear-water conditions after settled weather",
      locations: "Under large flat rocks (30+ cm) in clean, swift, well-oxygenated rocky rivers",
      tip:       "Snorkel clear Appalachian rivers in late summer and look under the largest flat boulders in swift sections — Hellbenders need excellent water quality, so their presence means the river is healthy. Never move or lift rocks, as this can dislodge nests."
    }
  },
  {
    id: "mudpuppy",
    name: "Mudpuppy",
    scientific: "Necturus maculosus",
    family: "Proteidae",
    length: "20–49 cm",
    habitat: "Lakes, rivers, and streams — permanently aquatic",
    description: "The Mudpuppy is a permanently aquatic, neotenic salamander instantly recognizable by its bushy, maroon-red external gills, which it retains throughout its entire life. Found in a wide range of aquatic habitats from quiet ponds to fast rivers, the Mudpuppy never leaves the water. It is active year-round, even under ice in winter. Its name comes from a folk belief that it barks like a dog — it does not. It is nocturnal and secretive, hiding under rocks and logs during the day.",
    funFact: "Mudpuppies are unusual in that they are one of only a few salamanders that are vocal — they can produce a faint squeaky sound. Despite the myth, they cannot actually bark, but the sound probably contributed to their colorful name.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Necturus_maculosus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","CT","GA","IL","IN","IA","KS","KY","LA","MA","MD","MI","MN","MO","MS","NC","NH","NJ","NY","ND","OH","OK","PA","SC","SD","TN","VA","VT","WI","WV"],
    finding: {
      season:    "Year-round (active even under ice in winter)",
      timeOfDay: "Night (nocturnal)",
      weather:   "Active in cold water — most accessible in autumn and winter when water is clear",
      locations: "Under flat rocks and debris in lakes, rivers, and streams",
      tip:       "Use a dip net or flashlight in shallow lake margins in cold months, lifting flat stones — Mudpuppies are more active and easier to find in autumn and winter than summer, which surprises most people."
    }
  },
  {
    id: "cave_salamander",
    name: "Cave Salamander",
    scientific: "Eurycea lucifuga",
    family: "Plethodontidae",
    length: "10–18 cm",
    habitat: "Cave entrances, limestone caves, and rocky stream banks",
    description: "The Cave Salamander is a slender, bright orange or red salamander with bold black spots, found in and around limestone caves throughout the Ozark Plateau and Cumberland Plateau. Despite its name, it rarely ventures deep into caves — it prefers the twilight zone near cave entrances and cool rocky stream banks. Its long, prehensile tail (60% of total body length) helps it grip cave walls and rock surfaces. It is a lungless plethodontid that breathes through its skin.",
    funFact: "The Cave Salamander's long prehensile tail makes it an accomplished climber. It has been found clinging to vertical cave walls and stalactites many feet above the ground, hunting for invertebrate prey in places few predators can reach.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Eurycea_lucifuga.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","GA","IL","IN","KY","MO","NC","OH","TN","VA","WV"],
    finding: {
      season:    "Year-round (temperature-stable cave environments)",
      timeOfDay: "Any time — often visible in the twilight zone without a light",
      weather:   "Independent of outside weather — caves maintain constant cool temperatures",
      locations: "Twilight zone of limestone cave entrances, walls and ceilings of cave mouths, rocky stream banks near springs",
      tip:       "Scan the walls and ceiling of limestone cave entrances above eye level — Cave Salamanders use their prehensile tail to cling to vertical surfaces and are often right there at the entrance without needing to go deep into the cave."
    }
  },
  {
    id: "dusky_salamander",
    name: "Dusky Salamander",
    scientific: "Desmognathus fuscus",
    family: "Plethodontidae",
    length: "6–14 cm",
    habitat: "Seeps, stream banks, and moist forest floor",
    description: "The Dusky Salamander is one of the most widespread members of the genus Desmognathus, a group remarkably diverse in Appalachian streams. It is stocky and variable in color — often brown or gray with a pale lateral stripe and a distinctive line from eye to jaw. Females guard their egg clusters under rocks or logs near seeps. Dusky Salamanders are aggressive biters for their size and can deliver a surprisingly strong nip. They occupy an important ecological position as both predators of invertebrates and prey for larger animals.",
    funFact: "Dusky Salamanders are exceptional jumpers for a salamander — when threatened, they can launch themselves several body lengths in a single leap, often landing in a nearby stream or leaf pile to escape predators.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Desmognathus_fuscus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AL","CT","DE","GA","IL","IN","KY","MA","MD","ME","MI","MO","MS","NC","NH","NJ","NY","OH","PA","RI","SC","TN","VA","VT","WI","WV"],
    finding: {
      season:    "March – October (most active April – September)",
      timeOfDay: "Night (most active) / Day (under rocks near water)",
      weather:   "After rain; high humidity; active on moist nights",
      locations: "Banks of small, clear streams and seeps; under flat rocks along the water's edge",
      tip:       "Lift flat rocks along the margin of any small, clear stream — Dusky Salamanders are often the most common salamander in suitable stream habitats and will be found right at the water's edge."
    }
  },
  {
    id: "red_salamander",
    name: "Red Salamander",
    scientific: "Pseudotriton ruber",
    family: "Plethodontidae",
    length: "10–18 cm",
    habitat: "Cool mountain springs, seeps, and stream banks",
    description: "The Red Salamander is one of the most brilliantly colored salamanders in North America — brilliant scarlet or crimson with irregular black spots. Its vivid coloration is thought to be Batesian mimicry of the toxic Eastern Newt red eft stage, deterring predators that have learned to avoid newts. Younger individuals are more intensely red; older adults often fade to a duller purplish-brown. They favor cold, spring-fed streams and seeps in hilly terrain.",
    funFact: "The Red Salamander is a master of mimicry. Studies have shown that predators that have learned to avoid the toxic red eft of the Eastern Newt will also avoid Red Salamanders — even though Red Salamanders are not toxic at all. This free-riding on another species' warning is called Batesian mimicry.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Pseudotriton_ruber.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","DE","GA","IL","IN","KY","MD","MI","MO","MS","NC","NJ","NY","OH","PA","SC","TN","VA","WV"],
    finding: {
      season:    "Year-round near cold springs; surface-active March – October",
      timeOfDay: "Night (foraging) / Day (under cover near cold springs)",
      weather:   "Cool, humid conditions; most active after spring and autumn rains",
      locations: "Cold spring seep headwaters, banks of cold spring-fed streams in hilly terrain",
      tip:       "Look in the source areas of cold springs and seeps in hilly country — the brilliant scarlet color is unmistakable. Check under flat rocks and leaf litter where groundwater seeps from hillsides."
    }
  },
  {
    id: "spring_salamander",
    name: "Spring Salamander",
    scientific: "Gyrinophilus porphyriticus",
    family: "Plethodontidae",
    length: "12–22 cm",
    habitat: "Cold mountain springs, headwater streams, and caves",
    description: "The Spring Salamander is a large, robust plethodontid with a distinctive salmon-pink to pinkish-brown coloration and an intricate pattern of darker reticulations. It is one of the larger lungless salamanders and is adapted to the cold, clear headwater streams of the Appalachian highlands. Larvae take 3–4 years to transform. Adults are aggressive predators that will eat other salamanders, including members of their own species — particularly the smaller Dusky Salamander which shares its habitat.",
    funFact: "Spring Salamanders are cannibals — adults routinely consume juvenile salamanders of their own and related species. In some mountain streams, they are the top invertebrate predator and significantly shape the community of smaller salamanders around them.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Gyrinophilus_porphyriticus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","CT","DE","GA","KY","MA","MD","ME","NH","NJ","NY","NC","OH","PA","SC","TN","VA","VT","WV"],
    finding: {
      season:    "Year-round in cold headwater streams; most surface-active April – October",
      timeOfDay: "Night (foraging above water)",
      weather:   "Best during and after heavy rain when they emerge to forage",
      locations: "Under rocks in cold, clear headwater streams; cave streams; spring seep channels in mountain forest",
      tip:       "Use a headlamp to scan rocky headwater stream beds at night — look for the distinctive salmon-pink body wedged under boulders in cold, swift water in mountain forests."
    }
  },
  {
    id: "four_toed_salamander",
    name: "Four-toed Salamander",
    scientific: "Hemidactylium scutatum",
    family: "Plethodontidae",
    length: "5–10 cm",
    habitat: "Sphagnum moss bogs, wooded swamps, and vernal pools",
    description: "The Four-toed Salamander is a small, delicate plethodontid immediately identifiable by its four hind toes (most salamanders have five) and the distinctive constriction at the base of its tail. This constriction is a weak point — if grabbed by a predator, the tail breaks off easily (autotomy), allowing the salamander to escape. The bright white belly is dotted with bold black spots. Females often nest communally, with several sharing a single moss clump above a pool.",
    funFact: "When threatened, the Four-toed Salamander will drop its tail, which continues to wriggle on the ground to distract the predator while the salamander escapes. The tail regenerates, though the replacement is made of cartilage rather than bone.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Hemidactylium_scutatum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AL","AR","CT","DE","FL","GA","IL","IN","KY","MA","MD","ME","MI","MN","MO","MS","NC","NH","NJ","NY","OH","PA","RI","SC","TN","VA","VT","WI","WV"],
    finding: {
      season:    "March – May (breeding); highly secretive otherwise",
      timeOfDay: "Night (breeding) / Day (under sphagnum moss)",
      weather:   "Moist conditions; most likely after spring rains near wetlands",
      locations: "Sphagnum moss hummocks at the edges of wooded swamps, bogs, and vernal pools",
      tip:       "Gently part sphagnum moss clumps at the edge of a wooded swamp in spring — you may find a female guarding eggs, or spot the white-and-black-spotted belly as one flips away. Four toes on the hind foot are the giveaway."
    }
  },
  {
    id: "rough_skinned_newt",
    name: "Rough-skinned Newt",
    scientific: "Taricha granulosa",
    family: "Salamandridae",
    length: "11–22 cm",
    habitat: "Forests, grasslands, and ponds of the Pacific Northwest",
    description: "The Rough-skinned Newt is the most toxic salamander in North America. Its granular, rough skin is olive-brown on top with a vivid orange-yellow belly — a warning to predators. When threatened, it arches its back in a 'unken reflex' to display its bright underside. Its skin produces tetrodotoxin (TTX) in concentrations high enough to kill an adult human. Despite this, the Common Garter Snake has evolved near-immunity to TTX and is the Rough-skinned Newt's main predator in many areas.",
    funFact: "The arms race between Rough-skinned Newts and garter snakes is one of biology's most dramatic co-evolutionary battles. Some newt populations have evolved toxicity levels 10 times what is needed to kill any other predator — all because garter snakes in that area evolved stronger resistance, forcing the newts to escalate.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Taricha_granulosa.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AK","CA","OR","WA"],
    finding: {
      season:    "October – April (terrestrial rainy season); aquatic adults year-round",
      timeOfDay: "Day (unusually active in daylight due to their toxicity)",
      weather:   "After rain; overcast days; active at lower temperatures than most salamanders",
      locations: "Along forest trails, pond edges, and meadows in the Pacific Northwest",
      tip:       "One of the easiest North American salamanders to find — Rough-skinned Newts walk boldly in daylight on any rainy Pacific Northwest trail because their toxin deters virtually all predators. Never put one near your mouth."
    }
  },
  {
    id: "pacific_giant_salamander",
    name: "Pacific Giant Salamander",
    scientific: "Dicamptodon tenebrosus",
    family: "Dicamptodontidae",
    length: "17–34 cm",
    habitat: "Cold mountain streams in old-growth and mature forests",
    description: "The Pacific Giant Salamander is the largest terrestrial salamander in the world and one of the few salamanders that can vocalize — producing a low rattling sound or bark when handled. Its large, muscular body is brown or purplish with a marbled pattern. It inhabits cold, clear mountain streams in the Pacific Northwest, where it is a powerful predator feeding on large invertebrates, small fish, snakes, mice, and other salamanders. Some populations are paedomorphic, remaining permanently aquatic.",
    funFact: "Pacific Giant Salamanders have been documented eating adult garter snakes, mice, and even small birds. One of the most voracious predators among amphibians, their large jaw muscles can deliver a painful bite that has drawn blood from researchers.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dicamptodon_tenebrosus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["CA","ID","MT","OR","WA"],
    finding: {
      season:    "Year-round (aquatic); terrestrial adults most active September – April",
      timeOfDay: "Night",
      weather:   "After heavy rain in cool months; found in cold streams year-round",
      locations: "Under large boulders along cold, clear mountain streams in old-growth and mature conifer forest",
      tip:       "Search old-growth Pacific Northwest stream banks at night, lifting large boulders at stream edges — if you disturb one, listen for the low rattling vocalization, which is unlike anything else in the forest."
    }
  },
  {
    id: "california_slender_salamander",
    name: "California Slender Salamander",
    scientific: "Batrachoseps attenuatus",
    family: "Plethodontidae",
    length: "7–12 cm",
    habitat: "Chaparral, oak woodland, and coastal forest",
    description: "The California Slender Salamander is an extraordinarily worm-like salamander with a tiny head, very short limbs, and an extremely elongated body. It occupies California's coastal ranges and foothills, sheltering under logs, bark, and stones in habitats that are moist enough during the rainy season. It is entirely terrestrial, laying eggs in moist soil that hatch directly into miniature adults — no aquatic larval stage at all. Despite its fragile appearance, it is surprisingly abundant in suitable habitat.",
    funFact: "The California Slender Salamander is so thin-bodied that it can pass through surprisingly small crevices. When threatened, it coils its body into a tight corkscrew spring and may roll away down slopes — a unique escape behavior among salamanders.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Batrachoseps_attenuatus.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["CA","OR"],
    finding: {
      season:    "October – April (California's rainy season only — completely inactive in summer)",
      timeOfDay: "Night (foraging) / Day (under cover objects)",
      weather:   "During and after winter rains; completely inactive in dry conditions",
      locations: "Under rocks, bark slabs, and logs in chaparral and oak woodland",
      tip:       "Search only during winter and early spring — California Slender Salamanders are dormant underground during California's long dry summers. On the first autumn rains, flip any rock or log in coastal foothill habitat and you may find several."
    }
  },
  {
    id: "northwestern_salamander",
    name: "Northwestern Salamander",
    scientific: "Ambystoma gracile",
    family: "Ambystomatidae",
    length: "14–22 cm",
    habitat: "Forests, meadows, and ponds of the Pacific Northwest",
    description: "The Northwestern Salamander is a robust, brown to grayish-black mole salamander with a distinctive raised glandular ridge (the parotoid gland) along the neck and tail that secretes toxic, sticky secretions. It breeds in lakes, ponds, and slow streams in late winter. Many populations are paedomorphic — larvae metamorphose in some lakes while others remain gilled and aquatic their entire lives. The species ranges from coastal lowlands to high mountain elevations.",
    funFact: "Northwestern Salamander larvae produce a sticky, mildly toxic skin secretion from their tails that can irritate the mouth of predatory fish. This gives them a survival advantage over other amphibian larvae sharing the same water.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_gracile.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AK","CA","OR","WA"],
    finding: {
      season:    "January – April (breeding); otherwise underground",
      timeOfDay: "Night (breeding migrations)",
      weather:   "Rainy winter nights; mild temperatures above 3 °C (37 °F)",
      locations: "Ponds, lakes, and slow streams in Pacific Northwest forest; larvae visible from bank",
      tip:       "Check Pacific Northwest ponds on rainy January and February nights — gilled larvae and egg masses are also easy to spot from the bank during the day in fish-free mountain lakes throughout spring."
    }
  },
  {
    id: "long_toed_salamander",
    name: "Long-toed Salamander",
    scientific: "Ambystoma macrodactylum",
    family: "Ambystomatidae",
    length: "10–17 cm",
    habitat: "High mountain lakes, forest ponds, and sagebrush flats",
    description: "The Long-toed Salamander is a slender mole salamander named for the exceptionally long fourth toe on its hind foot. It has a yellowish-green or tan dorsal stripe on a dark background, and is one of the most cold-tolerant salamanders, breeding in snowmelt pools at elevations up to 2,700 meters. Its range extends from Alaska to California and east to Montana. Like other ambystomatids, it is a burrower that only surfaces to breed.",
    funFact: "Long-toed Salamanders are among the earliest amphibians to breed each spring, sometimes mating while ice still covers parts of their breeding pools. They have been observed breeding at water temperatures just above freezing.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_macrodactylum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AK","CA","CO","ID","MT","NV","OR","UT","WA","WY"],
    finding: {
      season:    "February – May (breeding; timing varies by elevation — June at high altitude)",
      timeOfDay: "Night (breeding migrations)",
      weather:   "First warm, rainy nights; breeds in near-freezing water near snowmelt",
      locations: "Mountain ponds, snowmelt pools, high-elevation lakes, and sagebrush flats",
      tip:       "Visit mountain ponds at snowmelt time — Long-toed Salamanders breed in pools that still have ice around the edges, making them one of the first signs of spring in western mountain ranges."
    }
  },
  {
    id: "coeur_dalene_salamander",
    name: "Coeur d'Alene Salamander",
    scientific: "Plethodon idahoensis",
    family: "Plethodontidae",
    length: "7–13 cm",
    habitat: "Spray zones near waterfalls and wet cliff faces in conifer forests",
    description: "The Coeur d'Alene Salamander is a secretive, lungless plethodontid restricted to a narrow range in the northern Rocky Mountains of Idaho, Montana, and northeastern Washington. It lives in one of the most specialized microhabitats of any salamander — the perpetually moist spray zones around waterfalls, seeps, and wet cliff faces in dense coniferous forest. Its dark brown or gray body is flecked with lighter spots. Very little is known about its ecology and life history due to its remote, specialized habitat.",
    funFact: "The Coeur d'Alene Salamander was only formally described as a distinct species in 1990, though it had been noted by naturalists for decades. Its restricted habitat makes it vulnerable to logging and water diversions that alter the spray zones it depends on.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Plethodon_idahoensis.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["ID","MT","WA"],
    finding: {
      season:    "March – October (most surface-active in moist spring and autumn conditions)",
      timeOfDay: "Night (most active) / Day (in moist crevices of wet cliff faces)",
      weather:   "Moist conditions; active regardless of rain due to perpetually humid spray zone microclimate",
      locations: "Spray zones directly around waterfalls, seeping north-facing cliff faces, and mossy rock walls in dense conifer forest",
      tip:       "A specialist find requiring targeted effort — locate steep, north-facing canyons with seeping cliffs or cascades in Idaho's Clearwater drainage, and scan wet rock faces at night with a headlamp. A very rewarding challenge."
    }
  },
  {
    id: "small_mouthed_salamander",
    name: "Small-mouthed Salamander",
    scientific: "Ambystoma texanum",
    family: "Ambystomatidae",
    length: "11–18 cm",
    habitat: "Floodplain forests, prairies, and farmland near ponds",
    description: "The Small-mouthed Salamander is a dark brown or grayish salamander with a distinctly narrow, small mouth that gives it its name. It is a habitat generalist among mole salamanders, frequenting floodplain forests, grasslands, and agricultural areas. It breeds in late winter in flooded ditches, temporary pools, and fish-free ponds. In parts of Ohio and Michigan, it forms hybridogenetic complexes with the Blue-spotted Salamander, producing all-female hybrid populations that use stored sperm from other salamander species.",
    funFact: "All-female hybrid populations of Small-mouthed Salamanders use a form of reproduction called kleptogenesis — they mate with males of other species and steal their genetic material to trigger egg development, but don't actually pass on the stolen genes to their offspring.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_texanum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AL","AR","IL","IN","IA","KS","KY","MI","MO","MS","NE","OH","OK","TN","TX"],
    finding: {
      season:    "January – March (early breeding); otherwise underground",
      timeOfDay: "Night",
      weather:   "Cool, rainy nights; first warm rains of late winter",
      locations: "Flooded ditches, shallow ponds, and vernal pools in floodplain forests and agricultural areas",
      tip:       "One of the earliest breeding salamanders — search flooded roadside ditches and temporary ponds in floodplain forests on mild nights as early as January in the southern part of its range."
    }
  },
  {
    id: "mole_salamander",
    name: "Mole Salamander",
    scientific: "Ambystoma talpoideum",
    family: "Ambystomatidae",
    length: "7–12 cm",
    habitat: "Floodplain forests, pine flatwoods, and bottomland ponds",
    description: "The Mole Salamander is a compact, stout species with a proportionally large head and distinctive costal grooves. Its name reflects its burrowing lifestyle — like a mole, it spends most of the year underground. Found across the southeastern Coastal Plain and up through the lower Mississippi Valley, it breeds in winter in fishless ponds and Carolina Bays. Unusually, paedomorphic adults are common in many populations, remaining permanently aquatic with functional external gills.",
    funFact: "Mole Salamanders are one of the most paedomorphic-prone ambystomatids — in many southern coastal plain ponds, the majority of adults never fully metamorphose and remain permanently gilled and aquatic. Paedomorphs can reproduce normally alongside metamorphosed adults.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_talpoideum.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","AR","FL","GA","IL","KY","LA","MO","MS","NC","OK","SC","TN","TX"],
    finding: {
      season:    "November – February (winter breeding); otherwise underground",
      timeOfDay: "Night",
      weather:   "Cool, rainy winter nights (10–18 °C / 50–65 °F)",
      locations: "Edges of isolated woodland ponds, Carolina Bays, and roadside ditches in pine flatwoods",
      tip:       "Mole Salamanders breed in midwinter — search the edges of isolated woodland ponds in the Coastal Plain on cool, wet nights from December through February; the compact, large-headed body is distinctive."
    }
  },
  {
    id: "flatwoods_salamander",
    name: "Reticulated Flatwoods Salamander",
    scientific: "Ambystoma bishopi",
    family: "Ambystomatidae",
    length: "8–13 cm",
    habitat: "Longleaf pine flatwoods with seasonal wetlands",
    description: "The Reticulated Flatwoods Salamander is a rare and imperiled species of the Gulf Coastal Plain, found only in the longleaf pine flatwoods of the Florida Panhandle, southern Georgia, and South Carolina. It has a striking reticulated (net-like) pattern of silvery-gray on a black body. Its habitat — longleaf pine ecosystems with seasonal ponds — has been reduced to less than 3% of its historical extent. It breeds in the brief window when autumn rains flood ephemeral ponds, making it highly vulnerable to drought.",
    funFact: "The Reticulated Flatwoods Salamander's entire reproductive cycle is timed to longleaf pine ecosystem dynamics, including fire. Periodic prescribed burning is now a key conservation tool for maintaining the open-canopy pine flatwoods this species requires.",
    conservationStatus: "Critically Endangered",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ambystoma_bishopi.jpg",
    imageCredit: "Photo via Wikimedia Commons / USFWS",
    states: ["AL","FL","GA","SC"],
    finding: {
      season:    "October – January (breeding triggered by first heavy autumn rains)",
      timeOfDay: "Night",
      weather:   "First heavy rains of autumn (October – November)",
      locations: "Ephemeral ponds and wet depressions in longleaf pine flatwoods",
      tip:       "Extremely rare and localized — visit known longleaf pine flatwood preserve sites in the Florida Panhandle on the first heavy October rains; contact local herpetological societies for current site information, and always stay on designated paths as the habitat is critically fragile."
    }
  },
  {
    id: "greater_siren",
    name: "Greater Siren",
    scientific: "Siren lacertina",
    family: "Sirenidae",
    length: "50–97 cm",
    habitat: "Shallow, weedy ponds, lakes, and slow streams in the Southeast",
    description: "The Greater Siren is one of the most unusual salamanders in the world — a permanently aquatic, eel-like creature that retains external gills throughout life and completely lacks hind limbs. With only tiny front limbs near its head, it navigates muddy bottoms using undulating body movements. It can reach nearly a meter in length, making it one of North America's largest salamanders. During droughts, Sirens burrow into mud and secrete a cocoon of mucus and shed skin to survive dormancy for months.",
    funFact: "Greater Sirens are among the few amphibians capable of vocalizing: they produce yelping or clicking sounds when handled or during social interactions, which is extraordinary for an animal without lungs in the traditional sense. They breathe through both their external gills and the lining of the mouth.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Siren_lacertina.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY-SA",
    states: ["AL","FL","GA","LA","MD","MS","NC","SC","TN","TX","VA"],
    finding: {
      season:    "Year-round (aquatic); most active and accessible April – October",
      timeOfDay: "Night (most active nocturnally)",
      weather:   "Active year-round in warm-water habitats; most detectable in warm months",
      locations: "Shallow, heavily vegetated ponds, drainage ditches, and slow streams with muddy bottoms",
      tip:       "Use a dip net in shallow, weedy pond margins and roadside ditches at night — Greater Sirens are more common in roadside drainage ditches than most people realize, and pulling up a near-meter-long 'eel' is a genuinely startling experience."
    }
  },
  {
    id: "lesser_siren",
    name: "Lesser Siren",
    scientific: "Siren intermedia",
    family: "Sirenidae",
    length: "18–68 cm",
    habitat: "Swamps, ditches, ponds, and slow streams",
    description: "The Lesser Siren is a slender, permanently aquatic salamander that, like its larger relative, lacks hind limbs entirely and retains external gills throughout its life. Despite its name, it is still a large animal by salamander standards, reaching nearly 70 cm in the largest subspecies. It is highly adapted to warm, shallow, often stagnant water bodies across the southeastern US and up the Mississippi Valley. It feeds on small invertebrates, worms, and snails, which it draws in by suction feeding.",
    funFact: "When its pond dries up, the Lesser Siren can survive for extended periods by burrowing into the mud and encasing itself in a parchment-like cocoon made from hardened skin secretions — essentially entering suspended animation until water returns, sometimes for over a year.",
    conservationStatus: "Least Concern",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Siren_intermedia.jpg",
    imageCredit: "Photo via Wikimedia Commons / CC BY",
    states: ["AL","AR","FL","GA","IL","IN","KY","LA","MO","MS","NC","OK","SC","TN","TX"],
    finding: {
      season:    "Year-round (aquatic)",
      timeOfDay: "Night",
      weather:   "Active year-round; most accessible in warm months",
      locations: "Shallow swamps, marshy pond margins, muddy-bottomed drainage ditches",
      tip:       "Use a fine-mesh dip net to scoop through aquatic vegetation and submerged leaf litter in slow, muddy ditches and swamps — Lesser Sirens hide in debris and may surprise you with their size and eel-like writhing."
    }
  }
];

// ─── FIPS code → State abbreviation ────────────────────────────────────────
const FIPS_TO_STATE = {
  "01":"AL","02":"AK","04":"AZ","05":"AR","06":"CA","08":"CO","09":"CT",
  "10":"DE","11":"DC","12":"FL","13":"GA","15":"HI","16":"ID","17":"IL",
  "18":"IN","19":"IA","20":"KS","21":"KY","22":"LA","23":"ME","24":"MD",
  "25":"MA","26":"MI","27":"MN","28":"MS","29":"MO","30":"MT","31":"NE",
  "32":"NV","33":"NH","34":"NJ","35":"NM","36":"NY","37":"NC","38":"ND",
  "39":"OH","40":"OK","41":"OR","42":"PA","44":"RI","45":"SC","46":"SD",
  "47":"TN","48":"TX","49":"UT","50":"VT","51":"VA","53":"WA","54":"WV",
  "55":"WI","56":"WY"
};

// ─── State full names ───────────────────────────────────────────────────────
const STATE_NAMES = {
  "AL":"Alabama","AK":"Alaska","AZ":"Arizona","AR":"Arkansas","CA":"California",
  "CO":"Colorado","CT":"Connecticut","DE":"Delaware","FL":"Florida","GA":"Georgia",
  "HI":"Hawaii","ID":"Idaho","IL":"Illinois","IN":"Indiana","IA":"Iowa",
  "KS":"Kansas","KY":"Kentucky","LA":"Louisiana","ME":"Maine","MD":"Maryland",
  "MA":"Massachusetts","MI":"Michigan","MN":"Minnesota","MS":"Mississippi",
  "MO":"Missouri","MT":"Montana","NE":"Nebraska","NV":"Nevada","NH":"New Hampshire",
  "NJ":"New Jersey","NM":"New Mexico","NY":"New York","NC":"North Carolina",
  "ND":"North Dakota","OH":"Ohio","OK":"Oklahoma","OR":"Oregon","PA":"Pennsylvania",
  "RI":"Rhode Island","SC":"South Carolina","SD":"South Dakota","TN":"Tennessee",
  "TX":"Texas","UT":"Utah","VT":"Vermont","VA":"Virginia","WA":"Washington",
  "WV":"West Virginia","WI":"Wisconsin","WY":"Wyoming"
};

// ─── Build STATE_SPECIES index from species data ────────────────────────────
const STATE_SPECIES = {};
SPECIES.forEach(sp => {
  sp.states.forEach(st => {
    if (!STATE_SPECIES[st]) STATE_SPECIES[st] = [];
    STATE_SPECIES[st].push(sp.id);
  });
});

// Quick lookup: id → species object
const SPECIES_BY_ID = {};
SPECIES.forEach(sp => { SPECIES_BY_ID[sp.id] = sp; });

// ─── State Finding Tips ─────────────────────────────────────────────────────
// hotspots: 1-2 named locations | bestMonths | access | tip
const STATE_TIPS = {
  "AL": {
    hotspots:   ["Bankhead National Forest", "Sipsey Wilderness"],
    bestMonths: "February – May",
    access:     "Easy trails + roadside",
    tip:        "Alabama's Appalachian foothills and Cumberland Plateau host outstanding stream salamander diversity. Walk moist ravines and creek banks in the Sipsey Wilderness in spring — a single night survey can turn up five or more species."
  },
  "AK": {
    hotspots:   ["Tongass National Forest (SE Alaska)", "Haines State Forest"],
    bestMonths: "May – September",
    access:     "Roadside + trails",
    tip:        "Alaska's salamanders are limited to the southeast coastal strip and interior valleys. Rough-skinned Newts and Long-toed Salamanders are the most accessible; check pond edges and moist forest trails in Southeast Alaska's temperate rainforests."
  },
  "AZ": {
    hotspots:   ["Apache-Sitgreaves National Forest (White Mountains)", "Fort Apache Reservation lakes"],
    bestMonths: "March – May",
    access:     "Roadside + short hikes",
    tip:        "Arizona's only salamander, the Blotched Tiger Salamander, breeds in mountain lakes and stock tanks above 1,500 m. Visit high-elevation ponds in the White Mountains during spring — larvae are often visible in shallow water during the day."
  },
  "AR": {
    hotspots:   ["Ozark National Forest", "Buffalo National River corridor"],
    bestMonths: "March – May",
    access:     "Trails + roadside",
    tip:        "The Arkansas Ozarks are superb for cave-associated and stream salamanders. Walk along clear rocky streams and visit limestone cave entrances in spring for Cave Salamanders, with Spotted and Marbled Salamanders in the upland forests."
  },
  "CA": {
    hotspots:   ["Point Reyes National Seashore", "Henry Cowell Redwoods SP (Santa Cruz Mtns)"],
    bestMonths: "November – April (rainy season)",
    access:     "Roadside + easy trails",
    tip:        "California's salamander season is dictated by winter rain — the coastal foothill species are completely inactive in summer. Visit during the rainy season when California Slender Salamanders emerge and Rough-skinned Newts walk openly on forest trails."
  },
  "CO": {
    hotspots:   ["Grand Mesa National Forest", "San Isabel National Forest (eastern foothills)"],
    bestMonths: "March – June",
    access:     "Roadside + short hikes",
    tip:        "Colorado's Tiger and Blotched Tiger Salamanders breed in stock ponds on the plains and mountain lakes. Check temporary pools on the Eastern Plains after spring rains, and visit mountain ponds at mid-elevations after snowmelt."
  },
  "CT": {
    hotspots:   ["White Memorial Conservation Center (Litchfield)", "Nehantic State Forest"],
    bestMonths: "March – April",
    access:     "Easy trails",
    tip:        "Connecticut's vernal pool system is outstanding for spring salamander migrations. Many local herp societies organize 'Big Night' road walks — the first warm, rainy night in late February or early March brings spectacular mass movements across forest roads."
  },
  "DE": {
    hotspots:   ["White Clay Creek State Park", "Brandywine Creek State Park"],
    bestMonths: "February – April",
    access:     "Easy trails",
    tip:        "Delaware's piedmont and coastal streams support a surprising variety of salamanders. Scan rocky stream banks for Dusky Salamanders and Red-backed Salamanders year-round; check vernal pools in the piedmont on warm rainy nights in early spring."
  },
  "FL": {
    hotspots:   ["Apalachicola National Forest", "Fakahatchee Strand Preserve SP"],
    bestMonths: "December – March",
    access:     "Roadside + boardwalks + easy trails",
    tip:        "Florida's salamander season runs through the mild winter months. Drive back roads in the Apalachicola flatwoods during warm January rains; check drainage ditches for Sirens with a dip net — they are far more common in roadside ditches than most visitors expect."
  },
  "GA": {
    hotspots:   ["Cohutta Wilderness (Chattahoochee NF)", "Okefenokee National Wildlife Refuge"],
    bestMonths: "March – May",
    access:     "Trails + canoe in Okefenokee",
    tip:        "Georgia spans mountains to coastal plain and has spectacular salamander diversity throughout. The Cohutta Wilderness offers dense stream salamander communities; paddle the Okefenokee's blackwater channels at night for siren and Amphiuma encounters."
  },
  "HI": {
    hotspots:   [],
    bestMonths: "N/A",
    access:     "N/A",
    tip:        "Hawaii has no native salamander species. The state's isolation in the mid-Pacific Ocean prevented colonization by any mainland amphibians — only a handful of introduced frog species occur there."
  },
  "ID": {
    hotspots:   ["Clearwater National Forest (Coeur d'Alene Salamander)", "Selway-Bitterroot Wilderness"],
    bestMonths: "April – June",
    access:     "Backcountry required for Coeur d'Alene; roadside/trails for others",
    tip:        "Idaho is one of only three states with the rare Coeur d'Alene Salamander — seek steep, mossy canyon walls and waterfall spray zones in the Clearwater drainage. Pacific Giant Salamanders inhabit cold mountain streams in the same region."
  },
  "IL": {
    hotspots:   ["Shawnee National Forest (Garden of the Gods)", "Cache River State Natural Area"],
    bestMonths: "February – April",
    access:     "Easy trails + roadside",
    tip:        "Illinois' best salamander habitat is concentrated in the southern Shawnee Hills. The sandstone bluffs and cave entrances near Garden of the Gods are excellent; visit floodplain forests along the Cache River on warm February nights for breeding migrations."
  },
  "IN": {
    hotspots:   ["Brown County State Park", "Hoosier National Forest (Charles C. Deam Wilderness)"],
    bestMonths: "February – April",
    access:     "Easy to moderate trails",
    tip:        "Indiana's best salamander habitat is in the south-central hills. Walk moist forest ravines in Brown County on warm March nights; Eastern Newt efts are common on forest trails after spring rain, and vernal pools host multiple breeding species."
  },
  "IA": {
    hotspots:   ["Yellow River State Forest (NE Iowa)", "Effigy Mounds National Monument area"],
    bestMonths: "March – May",
    access:     "Easy trails",
    tip:        "Iowa's salamander diversity is modest but Blue-spotted Salamanders can be found in northeastern forested areas. Check fish-free ponds for Tiger Salamanders in spring; Mudpuppies inhabit the clearer Iowa rivers and can be netted in shallow sections."
  },
  "KS": {
    hotspots:   ["Cimarron National Grassland", "Clinton State Park (NE Kansas)"],
    bestMonths: "March – April",
    access:     "Roadside + easy trails",
    tip:        "Kansas Tiger Salamanders breed in stock tanks and seasonal prairie ponds — look for adults crossing roads toward ponds on warm spring nights; larvae are often visible in very shallow water. Mudpuppies can be found in the cleaner Kansas rivers."
  },
  "KY": {
    hotspots:   ["Red River Gorge (Daniel Boone NF)", "Mammoth Cave NP region"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "Kentucky has superb Appalachian stream salamanders in the Red River Gorge and excellent cave-associated species near Mammoth Cave. The Cave Salamander is reliably found at limestone cave entrances throughout the Knobs and Pennyroyal regions."
  },
  "LA": {
    hotspots:   ["Atchafalaya Basin", "Kisatchie National Forest"],
    bestMonths: "December – March",
    access:     "Roadside + boat access for Atchafalaya",
    tip:        "Louisiana's mild winters are salamander season. Paddle Atchafalaya Basin channels at night for Greater and Lesser Sirens; drive back roads in Kisatchie National Forest during warm December–January rains for Marbled and Mole Salamanders on the move."
  },
  "ME": {
    hotspots:   ["Acadia National Park", "Baxter State Park"],
    bestMonths: "April – June",
    access:     "Easy trails (Acadia); moderate backcountry (Baxter)",
    tip:        "Maine's cold climate delays salamander season until well into spring. Red-backed Salamanders are found under virtually every rock in Acadia's forests; Eastern Newt red efts are iconic along rainy trails. Check vernal pools in May for Spotted Salamander egg masses."
  },
  "MD": {
    hotspots:   ["Catoctin Mountain Park", "Savage River State Forest"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "Maryland's western mountains host Hellbenders in the clearest rivers (a rare and lucky find) and abundant stream salamanders in spring seeps. Catoctin Mountain's rocky seeps are reliable for Red and Spring Salamanders on cool, moist nights."
  },
  "MA": {
    hotspots:   ["Quabbin Reservoir watershed", "Wachusett Mountain State Reservation"],
    bestMonths: "March – April",
    access:     "Easy trails + roadside",
    tip:        "Massachusetts has more salamander activity than most residents realize. Suburban forests have abundant Red-backed Salamanders year-round under logs; local herp societies organize 'Big Night' road walks each March that are excellent for beginners."
  },
  "MI": {
    hotspots:   ["Porcupine Mountains Wilderness SP (UP)", "Sleeping Bear Dunes NL"],
    bestMonths: "April – May",
    access:     "Easy to moderate trails",
    tip:        "Michigan's Upper Peninsula and northern Lower Peninsula have excellent salamander habitat. Blue-spotted Salamanders can be found by flipping logs near vernal pools in April; check the shallow margins of UP lakes at night for Mudpuppies using a flashlight."
  },
  "MN": {
    hotspots:   ["Itasca State Park", "Superior National Forest (NE Minnesota)"],
    bestMonths: "April – May",
    access:     "Easy trails",
    tip:        "Minnesota's cold climate means salamander activity peaks in late spring. Blue-spotted Salamanders breed in April and May in the north woods; Eastern Newt red efts are common on Superior Hiking Trail sections after early summer rain."
  },
  "MS": {
    hotspots:   ["Homochitto National Forest", "De Soto National Forest"],
    bestMonths: "December – March",
    access:     "Roadside + easy trails",
    tip:        "Mississippi's salamander season peaks in mild winter months. Drive forest roads in the hill country during warm January and February rains for multiple mole salamander species; check slow bayous and drainage canals for Greater and Lesser Sirens."
  },
  "MO": {
    hotspots:   ["Ozark National Scenic Riverways (Current River)", "Mark Twain National Forest"],
    bestMonths: "February – April",
    access:     "Easy trails + canoe",
    tip:        "Missouri's Ozarks are exceptional for salamanders. Snorkel or float the crystal-clear Current River in late summer for a chance at Hellbenders; visit cave entrances in spring for Cave Salamanders, and walk forest roads in February for breeding migrations."
  },
  "MT": {
    hotspots:   ["Glacier National Park (west side)", "Clearwater drainage (NW Montana)"],
    bestMonths: "May – July",
    access:     "Trails + some backcountry",
    tip:        "Montana salamanders are concentrated in the northwest where Pacific species reach the edge of their range. Visit fish-free mountain lakes in Glacier NP after snowmelt for Long-toed Salamanders; check spray zones of Clearwater canyon falls for the rare Coeur d'Alene Salamander."
  },
  "NE": {
    hotspots:   ["Valentine National Wildlife Refuge (Sandhills)", "Fontenelle Forest (Omaha)"],
    bestMonths: "March – May",
    access:     "Roadside + easy trails",
    tip:        "Nebraska's salamanders are largely aquatic or fossorial. The Sandhills lakes complex near Valentine NWR supports Tiger Salamanders in excellent numbers; Mudpuppies can be found in the Platte and Niobrara rivers in the eastern part of the state."
  },
  "NV": {
    hotspots:   ["Ruby Mountains Wilderness", "Jarbidge Wilderness (NE Nevada)"],
    bestMonths: "April – June",
    access:     "Backcountry hike required",
    tip:        "Nevada has very limited salamander presence — only the Long-toed Salamander in the far north. This is a specialist find requiring effort: visit high-elevation mountain lakes in the Ruby Mountains or Jarbidge after snowmelt, checking pond edges at night."
  },
  "NH": {
    hotspots:   ["White Mountain National Forest", "Pawtuckaway State Park"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "New Hampshire's White Mountains and southern forests offer excellent salamander habitat. Red-backed Salamanders are under virtually every suitable rock; check vernal pools in the lower elevations on warm March nights, and scan mountain streams for Spring Salamanders."
  },
  "NJ": {
    hotspots:   ["Delaware Water Gap NRA (Worthington SF)", "Wharton State Forest (Pine Barrens)"],
    bestMonths: "February – April",
    access:     "Easy trails",
    tip:        "New Jersey's salamander diversity is surprisingly rich. The Delaware Water Gap highlands host spring migrations across back roads; the Pine Barrens' acid-water bogs and cedar swamps support Four-toed Salamanders in sphagnum moss along stream margins."
  },
  "NM": {
    hotspots:   ["Valles Caldera National Preserve", "Lincoln National Forest (Sacramento Mtns)"],
    bestMonths: "April – June",
    access:     "Roadside + short hikes",
    tip:        "New Mexico's only salamander, the Blotched Tiger Salamander, is found in mountain ponds above 2,000 m. Visit high-elevation natural lakes and stock ponds in the Jemez or Sacramento mountains in spring — larvae are often visible in shallow water during the day."
  },
  "NY": {
    hotspots:   ["Catskill Mountains (Slide Mountain area)", "Adirondack Park"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "New York's Catskills and Adirondacks are prime salamander territory. Hellbenders still persist in a few clear Catskill rivers — a bucket-list find. Vernal pool migrations on warm March nights are spectacular, and Catskill stream banks host excellent assemblages of Desmognathus species."
  },
  "NC": {
    hotspots:   ["Great Smoky Mountains NP", "Linville Gorge Wilderness"],
    bestMonths: "March – June",
    access:     "Easy to moderate trails",
    tip:        "Western North Carolina is arguably the world's richest temperate salamander area. The Smokies alone host 30+ species — walk any moist stream or trail at night after April rain and you are virtually guaranteed to encounter multiple species. A lifetime destination for herp enthusiasts."
  },
  "ND": {
    hotspots:   ["Sheyenne National Grassland", "Missouri Coteau wetlands (NE ND)"],
    bestMonths: "April – May",
    access:     "Roadside + easy trails",
    tip:        "North Dakota's salamander diversity is low but Tiger Salamanders are present in the prairie pothole region. Drive country roads on warm spring nights near wetlands of the Missouri Coteau; check stock ponds at dusk and you will likely encounter these large, impressive burrowers."
  },
  "OH": {
    hotspots:   ["Hocking Hills State Park", "Shawnee State Forest"],
    bestMonths: "February – April",
    access:     "Easy trails + roadside",
    tip:        "Ohio's sandstone gorges and limestone karst offer superb salamander habitat. Hocking Hills' cave entrances and seeps are excellent for Cave, Spring, and Dusky Salamanders; join a 'Big Night' walk in southern Ohio in late February for mass mole salamander migrations."
  },
  "OK": {
    hotspots:   ["Ouachita National Forest (SE Oklahoma)", "Chickasaw National Recreation Area"],
    bestMonths: "February – April",
    access:     "Roadside + easy trails",
    tip:        "Oklahoma's best salamander habitat is in the Ouachita Mountains. Walk moist stream valleys and check under flat rocks along clear creeks after rain; Tiger Salamanders breed in prairie ponds across the state and can be found on roads during spring rains."
  },
  "OR": {
    hotspots:   ["Columbia River Gorge National Scenic Area", "Willamette National Forest (Cascades)"],
    bestMonths: "October – April (rainy season)",
    access:     "Roadside + easy trails",
    tip:        "Oregon's rainy season is salamander season. Rough-skinned Newts walk openly in daylight along Columbia Gorge trails after rain; Pacific Giant Salamanders inhabit cold Cascade mountain streams; California Slender Salamanders can be found under rocks and bark in the Rogue Valley in winter."
  },
  "PA": {
    hotspots:   ["Ricketts Glen State Park", "Delaware Water Gap NRA (PA side)"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "Pennsylvania has outstanding salamander diversity in its stream valleys and forested hills. Ricketts Glen's tiered rocky streams host Spring, Dusky, and Red Salamanders; the Pocono Plateau's vernal pools and forested wetlands support multiple mole salamander species during spring migrations."
  },
  "RI": {
    hotspots:   ["George Washington Management Area", "Arcadia Management Area"],
    bestMonths: "March – April",
    access:     "Easy trails",
    tip:        "Rhode Island is small but has quality salamander habitat in its large forested management areas. Red-backed Salamanders are under nearly every suitable log; look for Spotted Salamander egg masses in vernal pools in late March, and scan stream banks for Dusky Salamanders."
  },
  "SC": {
    hotspots:   ["Congaree National Park", "Francis Marion National Forest"],
    bestMonths: "November – April",
    access:     "Easy boardwalk trails (Congaree) + roadside",
    tip:        "South Carolina spans mountains to coast and has notable salamanders in both zones. Congaree's floodplain pools and backwater channels harbor Greater Sirens accessible by canoe; longleaf pine ponds in Francis Marion are some of the last strongholds of the Critically Endangered Flatwoods Salamander."
  },
  "SD": {
    hotspots:   ["Black Hills National Forest", "Coteau lakes (NE South Dakota)"],
    bestMonths: "April – May",
    access:     "Roadside + easy trails",
    tip:        "South Dakota's salamanders are sparse but present. Tiger and Blotched Tiger Salamanders breed in prairie potholes across the state; Mudpuppies can be found in clear rivers in the Black Hills region. Drive country roads near wetlands on warm April nights."
  },
  "TN": {
    hotspots:   ["Great Smoky Mountains NP", "Cherokee National Forest"],
    bestMonths: "March – May",
    access:     "Roadside + easy trails",
    tip:        "Tennessee rivals any state for salamander diversity, with the Smokies hosting over 30 species. Hike any moist mountain trail at night after spring rain and you will encounter multiple species; the Hellbender can be found in clear mountain rivers, and every stream bank seems to have a Dusky Salamander."
  },
  "TX": {
    hotspots:   ["Big Thicket National Preserve (SE Texas)", "Lost Maples State Natural Area"],
    bestMonths: "February – April (East Texas); November – March (Hill Country springs)",
    access:     "Easy trails + roadside",
    tip:        "Texas salamander diversity spans eastern forest species and unique Hill Country cave dwellers. The Big Thicket's moist pine-hardwood forest has eastern species including Sirens in its wetlands; the Edwards Plateau's spring outlets harbor endemic blind cave Eurycea species visible in clear spring pools."
  },
  "UT": {
    hotspots:   ["Uinta Mountains (Ashley NF)", "Fish Lake Plateau"],
    bestMonths: "May – July",
    access:     "Roadside near mountain lakes + short hikes",
    tip:        "Utah salamanders are confined to high-elevation mountain habitats. Visit alpine lakes and meadow ponds in the Uinta Mountains after snowmelt for Long-toed Salamanders; Blotched Tiger Salamanders breed in stock ponds on the Colorado Plateau in spring."
  },
  "VT": {
    hotspots:   ["Green Mountain National Forest", "Groton State Forest"],
    bestMonths: "March – May",
    access:     "Easy trails + roadside",
    tip:        "Vermont's moist forests have excellent salamander habitat. Spotted Salamanders make impressive mass migrations on the first warm rainy nights in late March — check back roads near forested wetlands; Red-backed Salamanders are common under virtually any flat rock or log in the forest."
  },
  "VA": {
    hotspots:   ["Shenandoah NP", "Jefferson National Forest (Grayson Highlands)"],
    bestMonths: "March – June",
    access:     "Easy to moderate trails",
    tip:        "Virginia's Appalachian highlands rival the Smokies for stream salamander diversity. Shenandoah's rocky stream banks host Spring, Dusky, and Red Salamanders; the Grayson Highlands and surrounding national forest have some of the densest lungless salamander communities in the world."
  },
  "WA": {
    hotspots:   ["Hoh Rainforest, Olympic NP", "Mount Rainier NP"],
    bestMonths: "October – April (rainy season)",
    access:     "Roadside + day hikes",
    tip:        "Washington's temperate rainforests are outstanding for Pacific salamanders. Rough-skinned Newts walk openly on any rainy Hoh Rainforest trail; Pacific Giant Salamanders inhabit cold Cascade streams; check waterfall spray zones in the northeast corner of the state for the rare Coeur d'Alene Salamander."
  },
  "WV": {
    hotspots:   ["Monongahela National Forest", "New River Gorge NP"],
    bestMonths: "March – May",
    access:     "Easy to moderate trails",
    tip:        "West Virginia's mountain streams are an Appalachian salamander hotspot. The Cheat and Greenbrier river drainages still support Hellbenders in the clearest sections; every rocky stream bank in the Monongahela offers Spring, Dusky, Red, and Slimy Salamanders within a short walk."
  },
  "WI": {
    hotspots:   ["Chequamegon-Nicolet National Forest", "Devil's Lake State Park"],
    bestMonths: "April – May",
    access:     "Easy trails + roadside",
    tip:        "Wisconsin's north woods are excellent for Blue-spotted and Spotted Salamanders in April and May. Check birch-maple forest near vernal pools; Eastern Newt red efts are common on forest trails after summer rain, and Mudpuppies can be found in shallow lake margins with a flashlight at night."
  },
  "WY": {
    hotspots:   ["Bighorn Mountains (Bighorn NF)", "Yellowstone NP (Madison River drainage)"],
    bestMonths: "May – July",
    access:     "Roadside + trails",
    tip:        "Wyoming salamanders are found mainly in the west and northwest. Visit fish-free mountain ponds in the Bighorn Mountains after snowmelt for Blotched Tiger Salamanders; check the Yellowstone plateau's smaller, warmer lakes for tiger salamander larvae visible in the shallows."
  }
};
