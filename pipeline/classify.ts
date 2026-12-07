import type { Flag, Topic } from "./types.ts";

/** The science beat's own subjects. Named here so a guard can reuse it. */
const SCIENCE_SUBJECT =
  /\b((?:19|20)\d{2} (?!ps\d)[a-z]{2}\d{1,3}|dark matter|dark energy|black holes?|event horizons?|neutron stars?|magnetars?|pulsars?|quasars?|supernovae?\b(?=[^.]{0,45}\b(?:stars?|stellar|explos\w+|exploded|remnants?|progenitors?|galax\w+|astronom\w+|telescopes?|cosmic|dark energy|light curves?|type ia|neutron|dataset|impostors?|universe|ever recorded)\b)|(?<=\b(?:brightest|distant|nearby|exploding|ancient|bright|massive|powerful|rare|type ia|type 1a|closest|nearest)\s)supernovae?|(?<=\b(?:hubble|webb|jwst|telescopes?|astronomers?|astrophysicists?|spotted|discovered|observed|detected|imaged|nasa|esa|chandra)\b[^.]{0,30})supernovae?|kilonovae?|gravitational waves?|gravitational lens\w+|neutrinos?|antimatter|cosmic rays?|fast radio bursts?|gamma[- ]ray bursts?|exoplanets?|habitable zones?|protoplanetary|accretion discs?|solar flares?|coronal mass ejections?|aurora (?:borealis|australis)|northern lights\b(?=[^.]{0,50}\b(?:visible|visibility|forecast|tonight|tomorrow|alert|seen|spotted|storms?|geomagnetic|solar|dazzl\w+|chance|states|activity)\b)|(?<=\b(?:see|seeing|watch|catch|spot|photograph\w*|chance of|forecast for)\b[^.]{0,30})northern lights|geomagnetic storms?|meteors?|meteorites?|meteor showers?|bolides?|(?:meteor|sky|green|blue|bright|massive|brilliant|giant) fireballs?|fireballs? (?:over|above|across|streak\w*|light\w* up|spotted|seen|captured|filmed)|asteroids?|comets?\b(?=[^.]{0,45}\b(?:sky|skies|orbits?|orbiting|tail|nucleus|solar system|sun|earth|telescopes?|astronomers?|observ\w+|visible|spotted|approach\w*|flyby|rendezvous|interstellar|meteors?|perihelion|coma|rising|streak\w*)\b)|comets?\s+(?:neowise|atlas|borisov|halley|encke|leonard|lovejoy|hale)|(?<=\b(?:interstellar|periodic|halley'?s|encke|neowise|hale[- ]bopp|lovejoy|leonard|borisov|3i\/atlas)\b[^.]{0,25})comets?|near[- ]earth objects?|particle accelerators?|large hadron collider|cern|higgs boson|standard model|string theory|quantum (?:mechanics|entanglement|gravity|physics|tunnell?ing|states?|theory|supremacy|sensors?|materials?)|qubits?|superconduct\w+|(?:nuclear fusion|fusion reactors?)(?=[^.]{0,60}\b(?:tokamaks?|stellarators?|plasma|ignition|hydrogen-boron|net energy|energy gain|breakeven|the sun|stars?)\b)|(?<=\b(?:physics behind|tokamaks?|stellarators?|plasma|ignition|lasers?|deuterium)\b[^.]{0,40})nuclear fusion|tokamaks?|stellarators?|james webb|jwst|hubble (?:telescope|images?)|ligo|simulation (?:theory|hypothesis)|fermi paradox|drake equation|great filter|cosmic myster\w+|panspermia|astrobiolog\w+|hydrothermal vents?|extremophiles?|tardigrades?|bioluminescen\w+|mass extinctions?|supervolcano|geomagnetic reversals?|magnetic pole (?:reversal|flip)|deep[- ](?:sea|ocean) (?:creatures?|discover\w+|expeditions?|spiders?|life)|sea spiders?|midnight (?:zone|ocean)|abyssal (?:plain|zone|depths?)|hadal zone|astronomers?|astrophysicists?|cosmologists?|galax(?:y|ies)|nebulae?|milky way|space telescopes?|solar storms?|solar winds?|earth'?s magnetic field|magnetosphere|ionosphere|interstellar (?:comets?|objects?|visitors?)|3i\/atlas|oumuamua|dwarf planets?|kuiper belt|oort cloud|trans-?neptunian|beyond pluto|magellanic clouds?|dawn of (?:the )?universe|(?:search|searching|searches|hunt|hunting)\w* for (?:extraterrestrial|alien|intelligent|non-?human)|extraterrestrial (?:life|intelligence|civili[sz]ations?|artificial intelligence|microbes?|biolog\w+)|alien life|biosignatures?|\bseti\b|second earth)\b/i;

/**
 * The room science is reported from: an observatory, a particle lab, a
 * research vessel. Never assigns a beat on its own — it only withholds one,
 * which is why it may be broader than the subjects above.
 *
 * Working science writes in exactly the register the Fortean beats were tuned
 * for. "Astronomers detect 84 mysterious objects in nearby galaxies", "a
 * strange signal keeps turning up in Earth's magnetic field", "strange
 * creatures seen riding giant sea spiders": read as wording, all three are
 * high strangeness; read as subjects, they are astronomy, geophysics and
 * marine biology. The subject wins, because Keel's beat is place-bound and
 * witnessed, and a galaxy is neither.
 *
 * The subjects are folded in so the two can never drift apart: "Scientists
 * Detect a Mysterious Signal That Could Be Dark Matter" named no observatory
 * and kept its Fortean tag until they were.
 */
const SCIENCE_AMBIENT =
  /\b(?:astronomers?|astrophysicists?|cosmologists?|physicists?|seismologists?|volcanolog\w+|pal(?:a)?eontolog\w+|marine biolog\w+|telescopes?|observator(?:y|ies)|galax(?:y|ies)|galactic|nebulae?|cosmic|cosmos|the universe|interstellar|solar system|milky way|(?:in|from|outer|deep) space|orbit(?:s|ing|al)?|spacecraft|space probes?|mars rovers?|light[- ]years?|star systems?|exoplanets?|magnetic fields?|magnetosphere|ionosphere|solar winds?|deep[- ](?:sea|ocean)|sea spiders?|midnight ocean|sea ?floor|ocean floor|midnight zone|abyssal|hadal|submersibles?|research vessels?|particle (?:accelerators?|physics|collisions?|colliders?)|collider|quantum|peer[- ]reviewed|magellanic|dwarf planets?|kuiper|oort cloud|pluto|universe|million years ago|fossils?|dinosaurs?|prehistoric|hurtl\w+ toward(?:s)? earth)\b/i;

const SCIENCE_CONTEXT = new RegExp(`${SCIENCE_SUBJECT.source}|${SCIENCE_AMBIENT.source}`, "i");

/**
 * A boom with a named cause is an accident report. "Loud boom: birthday horror
 * as explosion kills mum and son" ran on the Fortean beat for a week.
 */
const NAMED_CAUSE =
  /\b(?:gas explosions?|explosions? (?:kill|injur|destroy|level)\w*|blasts? (?:kill|injur)\w*|plane crash|air ?strikes?|missiles?|shelling|car bombs?|pipeline blasts?|controlled (?:detonation|explosion)|sonic booms? from|quarry blast|emergency slides?|object \d{1,3}|light tank|pranks?|don'?t be alarmed)\b/i;

/**
 * What a boom turns out to have been. Broader than NAMED_CAUSE because it
 * guards only booms: aircraft, flights and jets are here, and must not be on
 * any list that guards lights, objects or figures.
 */
const BOOM_CAUSE =
  /\b(?:explosions?|explod\w+|blasts?|refiner(?:y|ies)|chemical plant|transformers?|power (?:outage|cut|failure)s?|substation|fires?|flames?|blaze|ablaze|burn(?:s|ed|ing)?|earthquakes?|quakes?|seismic|volcan\w+|erupt\w*|spacex|starship|rockets?|re-?entry|re-?entering|sonic booms?|military (?:aircraft|jets?|planes?|exercises?|training)|fighter jets?|jets?|aircraft|flights?|planes?|declares? (?:an? )?emergency|emergency (?:landing|slides?)|air ?strikes?|missiles?|drones?|shelling|bombs?|gunfire|gunshots?|fireworks?|demolition|collaps\w+|crumbl\w+|thunder(?:storms?)?|lightning|construction|quarry|mining|chemical|industrial|reports? (?:an? )?incident|smoke|plumes?|grenades?|flash-?bangs?|shootings?|ordnance|detonat\w+|engines? fail\w*|engine (?:failure|trouble|fire))\b/i;

/** The cause is named only to be dismissed, or the boom is still being chased. */
const BOOM_UNRESOLVED =
  /\b(?:mysterious|unexplained|unknown|unidentified|mystery|cause (?:unclear|unknown|undetermined|not known)|no (?:explosion|earthquake|known cause|fire|gunfire)|rul(?:e|es|ed|ing) out|seek(?:s|ing)? (?:help|answers|source)|still investigating|what (?:was|caused) (?:it|that|the)|baffl\w+|puzzl\w+)\b/i;

/*
 * "Near-death experience" is also English for a close call. A Welsh party
 * leader who "survived two near-death experiences", twelve metal musicians, a
 * WWE Hall of Famer's 31 days in the ICU and a professor who "recounts 18" are
 * brushes with death, not the phenomenon. Counts, survival and celebrity
 * gossip mark the idiom; anything about what was seen, studied or believed
 * keeps the beat, so "Analysis of 50 near-death experiences" stays.
 */
const NDE_CLOSE_CALL =
  /^(?=.*\bnear[- ]death\b)(?!.*\b(?:stud(?:y|ies)|scien\w+|research\w*|analy[sz]\w+|patterns?|brains?|consciousness|afterlife|patients?|tunnels?|shapes?|colou?rs?|drawings?|sketch\w*|what happens|life after death|out-of-body|veridical|heaven|hell|god|jesus|angels?|souls?|spirits?|other side|saw|met|visions?|describes|encounters?|dying)\b).*\b(?:surviv\w+|overcom\w+|survival|life support|icu|(?:\d+|two|three|four|five|six|seven|eight|nine|ten|multiple|several|many|numerous) near[- ]death|musicians?|athletes?|recounts?|wwe|shoot|backstage|deadliest|bounced? back)\b/i;

// "Fighting for her life after death by hanging sentence" is a sentence, not the afterlife.
const FORTEAN_IDIOM = new RegExp(`${NDE_CLOSE_CALL.source}|\\blife after death (?:by|sentence)\\b|\\bnear[- ]death\\b.{0,80}\\b(?:economic|economy|markets?|investors?|stocks?)\\b`, "i");

const BOOM_EXPLAINED = new RegExp(`^(?!.*(?:${BOOM_UNRESOLVED.source})).*(?:${BOOM_CAUSE.source})`, "i");

/**
 * What the science beat refuses, in three parts. Commerce and the UFO-politics
 * vocabulary are the guard that has always been there.
 */
const SCIENCE_COMMERCE = /\b(?:invests? in|investments?|funding rounds?|series [a-e] rounds?|acquires?|acquisitions?|joint ventures?|partnerships?|joins? forces|memorand(?:um|a) of understanding|signs? (?:an? )?(?:mou|agreement|deal)|go[- ]to[- ]market|commerciali[sz]\w+|startups?|shareholders?|ipo|roadmaps?|ufos?|uaps?|pentagon|department of war|disclosure|whistleblowers?|abduct\w+|crash retrievals?|grusch|elizondo|coulthart|sparks (?:theor\w+|speculation)|sells?|orders|plans to scale|manufacturing|scaling support|awarded [^.]{0,40}contracts?|contracts? to supply|pdk|digital twin framework|wafer fabrication|advanced packaging|leads national mission|to install [^.]{0,30}quantum computer|cleanroom|x-ray tubes?)\b/i;

/*
 * The quantum-computing industry's announcements: a system "selected for" a
 * national programme, a computer "delivered" or "commissioned", a GPU
 * decoder, a listicle of companies. Qubit physics keeps the beat; these are
 * procurement.
 */
const QC_COMMERCE =
  /^(?=.*\b(?:qubits?|quantum comput\w+|quantum computers?|quantum (?:circuits|processors?|machines|hardware)|superconducting testbed)\b).*\b(?:selected for|delivers? (?:a |an )?\d+-qubit|commission(?:s|ed)?|companies|production lines?|control layer|program to (?:build|deploy)|testbed|nvqlink|integration unit|launches)\b/i;

/*
 * "Black hole" is a British and Australian budget idiom, and on the science
 * beat it was the largest leak left once quantum computing went: 87 headlines
 * — York council's £32m black hole, Labor's $170bn one, Man City's £300m,
 * "Healey left £49bn black hole in Britain's finances". The telescope rule
 * cannot tell them apart; money and public finance next to the phrase can.
 * A headline that also names astronomy keeps the beat, because "$50,000
 * scholarship for supermassive black hole research" is the real thing.
 */
const BUDGET_BLACK_HOLE =
  /\bblack holes?\b[^.]{0,45}\b(?:budget|funding|financ\w+|pensions?|council|tax|deficit|spending|accounts|treasury|economy|bailout|debt|accountability|surveillance|indemnity|chancellor|nhs|infra\w*)\b|\b(?:budget|funding|financ\w+|pensions?|council|tax|deficit|spending|accounts|treasury|economy|bailout|debt|accountability|surveillance|indemnity|chancellor|nhs|infra\w*)\b[^.]{0,45}\bblack holes?\b|[£$€]\s?\d[\d.,]*\s*(?:k|m|bn|million|billion)?\b[^.]{0,30}\bblack holes?\b|[‘'"“]black hole[’'"”]/i;
const ASTRONOMY =
  /\b(?:telescopes?|astronom\w+|galax\w+|solar[- ]mass|supermassive|stars?|event horizon|jwst|webb|euclid|nasa|esa|chandra|hubble|cosmic|universe|gravitational|quasars?)\b/i;

/*
 * The other idioms the big words lend themselves to. A "referral black hole",
 * Amazon's "account recovery black hole", immigration judges' "First
 * Amendment black hole", Russia's "Black Hole" Kilo-class submarine; "political
 * dark matter"; Democrats' "absolute asteroid" of a midterm and a court's
 * "'Asteroid' to hit short-staffed" warning; the ASTEROID immunotherapy trial.
 * A quoted phrase that ends in the term is how a headline borrows it.
 */
const SCIENCE_IDIOM =
  /\b(?:referral|account recovery|internet|first amendment|hiring|capital|information|data|legal|bureaucra\w+|customer service)\s+black holes?\b|^(?!.*\b(?:scien\w+|physic\w+|research\w*|stud(?:y|ies)|discover\w*|detect\w*|observ\w+|spacetime|merg\w+|spin\w*|orbit\w*|massive|monster|impossible|hungry|giant)\b).*[‘'"“][^‘'"“’”]{0,40}\bblack hole[’'"”]|\bkind of a black hole\b|\bbigger black hole\b|\b(?:political|regulatory|corporate|institutional)\s+dark matter\b|[‘'"“]dark matter[’'"”]\s+(?:decisions?|deals?|moves?)|\bblue asteroid\b(?=[^.]{0,60}\b(?:republicans?|democrats?|gop|maga|trump|midterms?|county|north carolina)\b)|\babsolute asteroid\b|[‘'"“]asteroid!?[’'"”]|\basteroid hit takes out\b|\basteroid trial\b|\bai asteroid\b|^(?!.*\b(?:scien\w+|physic\w+|research\w*|stud(?:y|ies)|desi|cosmolog\w+|expan\w+|weaken\w*|evolv\w+|survey|measure\w*|accelerat\w+)\b).*[‘'"“]dark energy[’'"”]|\b(?:gut|gut's|microbial|microbiome|genomic|genetic|biological|nutritional|dietary|cancer|cellular|protein|dna|food|immune)\s+[‘'"“]?dark matter\b|\bdark matter\b[’'"”]?\s+(?:cancer|immunotherapy|of the (?:genome|gut|cell|immune)|in your (?:dinner|food|gut|diet|body))|\bblack hole in (?:history|transparency|democracy|the record|records)\b|^(?=.*\b(?:humans? (?:are|driving|degrading|have)|human impacts?|species (?:are )?(?:now )?at risk|biodiversity)\b).*\b(?:mass extinctions?|biosphere)\b/i;

const SCIENCE_NOT = new RegExp(
  `${SCIENCE_COMMERCE.source}|${QC_COMMERCE.source}|^(?!.*(?:${ASTRONOMY.source})).*(?:${BUDGET_BLACK_HOLE.source}|${SCIENCE_IDIOM.source})`,
  "i",
);

/** Either disqualifier, for the beats whose loose wording both of them reach. */
const MUNDANE_OR_SCIENCE = new RegExp(`${NAMED_CAUSE.source}|${SCIENCE_CONTEXT.source}`, "i");

/**
 * Keyword classification runs on the headline only. Used for "auto" sources
 * (multi-beat genre feeds, filtered science feeds) and to add secondary
 * topics to Google News items. Tuned for precision over recall: a wrong topic
 * is worse than a missed one because the source's default topic still applies.
 */
export const TOPIC_RULES: readonly { topic: Topic; re: RegExp; unless?: RegExp }[] = [
  {
    topic: "ufo",
    // "Close encounters of the X kind" is a headline formula the wire uses for
    // anything — golf, moose, bears, the AfD. Only the numbered kinds are the
    // Spielberg reference, so any other kind is somebody else's story; a bare
    // "close encounters" still counts, and "up-close encounters" never does.
    re: /\b(ufos?|uaps?|unidentified (?:aerial|anomalous|flying)|flying saucers?|aaro|alien (?:spacecraft|craft|abduction|encounter|contact|bod(?:y|ies)|mummies|technology)|space aliens?|roswell(?:'s|’s)?\s+(?:incident|crash|ufo|uap|slides?|debris|1947|aliens?|wreckage|coverups?|cover-ups?|mania|myster\w+|saucers?|recovery|witness\w*|files?|museum|festival)|(?:[a-z]+(?:'s|’s)|the [a-z]+)\s*['"‘’“”]?\s*roswell\b|area 51|close encounters? of the (?:first|second|third|fourth|fifth|3rd|4th|5th) kind|(?<!up[- ])close encounters(?! of the )(?! with\b(?![^.]{0,30}\b(?:drones?|unidentified|ufos?|uaps?|aliens?|craft|objects?|orbs?|extraterrestrials?)\b))|tic[- ]tac|(?:bright|glowing|mysterious|orange|white|red|multiple|strange|anomalous) orbs?|orbs? (?:over|above|in the sky)|giant disc|(?:disc|saucer|cigar)[- ]shaped|black triangles?|triangular (?:craft|object)|drone sightings?|disclosure|elizondo|grusch|coulthart|avi loeb|fravor|uap task force|galileo project|skinwalker|alien ships?|non-?human (?:intelligence|biologics?|craft)|nhi|crashed (?:craft|saucer)|crash retrievals?|reverse[- ]engineer\w*)\b/i,
    // A drone in a war is not a UAP. "Unidentified aerial object enters Polish
    // airspace during massive Russian attack on Ukraine" and an Indian vessel
    // struck near Oman are the Ukraine war and the Red Sea, and the beat's own
    // vocabulary is the only thing they share with it.
    unless: /\b(?:russian (?:attack|drones?|missiles?)|attack on ukraine|houthis?|massive (?:russian )?attack|vessel near oman|zmiinyi|snake island|flying saucer moon|ai teams up)\b|^(?!.*\b(?:ufos?|uaps?|aliens?|unidentified|craft)\b).*(?:\b(?:moons?|orbits?|orbiting|planets?|asteroids?|comets?|flyby|rings)\b[^.]{0,80}\bclose encounters?\b|\bclose encounters?\b[^.]{0,40}\b(?:asteroids?|comets?|moons?|flyby|marine life|wildlife|dolphins?|sharks?|whales?|bears?)\b)|\bwind turbines?\b|\bblamed on a ufo\b|\binside a [‘'"“]flying saucer|\bride out\b[^.]{0,80}\bflying saucer/i,
  },
  {
    /*
     * The search for life is not the same story as the claim that it is here.
     * Astrobiology and SETI file "Search for Extraterrestrial Life", a paper
     * on organic carbon in a Martian riverbed, an SKA radio-telescope
     * programme — mainstream science with the beat's vocabulary, and eight of
     * them were on the UFO front page. The beat keeps the words when the
     * headline makes a claim: aliens that are here, visiting, or in contact.
     */
    topic: "ufo",
    re: /\b(extraterrestrials?|alien life|the aliens|aliens (?:are|exist|among|visit\w*|contact\w*))\b/i,
    unless: /\b(?:search(?:ing|es|ed)? for|hunt(?:ing)? for|look(?:ing)? for|astrobiolog\w+|biosignatures?|technosignatures?|microb\w+|organic (?:carbon|molecules?|matter|chemistry)|habitable|drake equation|radio telescopes?|\bseti\b|exoplanets?|origins? of life|finding life)\b/i,
  },
  {
    /*
     * The interstellar visitors are an astronomy story that became a UFO story
     * because Avi Loeb said the word. The composition papers — methanol,
     * nitrogen, where it formed, how old it is — never stopped being astronomy,
     * and nine of them ran on this beat. Science holds them by default; the
     * beat takes one back only when the headline argues it was made.
     */
    topic: "ufo",
    re: /\b(interstellar (?:object|visitor)s?|3i\/atlas|oumuamua)\b/i,
    unless: /^(?!.*\b(?:aliens?|extraterrestrials?|artificial|probes?|spacecraft|technolog\w+|loeb|ufos?|uaps?|nhi|non-?human|motherships?|intelligent|not natural)\b)/i,
  },
  {
    topic: "ghosts",
    // "Ghost" is physics' favourite metaphor and none of it is haunted: ghost
    // galaxies, the ghost particle and "ghost-like particles" (neutrinos),
    // ghost imaging, phantom energy, Maxwell's demon. And in French an
    // apparition is an appearance: six Quebec celebrities making "une rare
    // apparition" on a red carpet reached the Hauntings beat.
    // Ghost voters and ghost workers are payroll and ballot fraud, a "ghost
    // poop" is a gut-health column, and a cosmic ghost is a nebula.
    unless: /\bghost(?:[- ]?like)? (?:galax\w+|particles?|imaging|nuclei|nucleus|peaks?|branch(?:es)?|stars?)\b|\bphantom energy\b|\bmaxwell'?s demons?\b|\bghost (?:poops?|voters?|workers?|employees?|payroll|guns?|kitchens?|flights?)\b|\bcosmic (?:ghosts?|poltergeists?|spectres?|specters?|phantoms?)\b|\bbetelgeuse\b[^.]{0,40}\bhaunted\b|\b(?:une|la|l'|chaque|son|sa|ses|leur|cette|nouvelle|dernière|première|rare|très rare|courte|brève|fait une) apparitions?\b|\bapparitions? (?:publiques?|télévisées?|remarquées?|de|du|des|sur|au|à|aux)\b|\b(?:asteroids?|nebulae?|stellar|galax\w+|telescopes?|webb(?! city)|hubble|jwst|supernovae?|quasars?|pulsars?)\b|\bhaunted by (?:\w+ ){0,2}(?:words|memories|regrets?|guilt|debts?|the past|his past|her past|mistakes?|decisions?|loss(?:es)?)\b|\bwarren collection\b[^.]{0,80}\b(?:work permits?|staff|recruit\w*|belfast|malta|jobs?)\b|\bspirit of (?:service|christmas|the season|giving|community|adventure|competition|cooperation|innovation|the game|sportsmanship|aloha|halloween)\b|\bghosts? of christmas (?:past|present|future|yet to come)\b(?![^.]*\bparanormal\b)|\braises? (?:the )?spect(?:er|re) of\b|\bnamed (?:\w+ and )?ghost\b|\bghostly presence floating\b|\bjupiter'?s apparition\b|\bapparition near\b|\b(?:neutrinos?|comets?|meteors?)\b|\bapparitions? of (?:our lady|the (?:blessed )?virgin|mary|st\.? joseph|saint joseph)\b|\bour lady of\b|\bmarian apparitions?\b|\bflood defences?\b|\bdefence works\b/i,
    re: /\b(ghosts?|ghostly(?=\s+(?:figures?|presences?|apparitions?|shapes?|forms?|entit(?:y|ies)|voices?|footsteps?|footprints?|woman|women|man|men|child|children|monk|nun|face|faces|image|images|encounters?|activity|possessions?|rituals?|attacks?|forces?|beings?|happenings?|goings?|tales?|stor(?:y|ies)|legends?|hauntings?|spirits?)\b)|haunted|hauntings\b|haunting\b(?=\s+(?:at|in|of|on|near|inside|that|which|was|is|began|continues|reported|claims?)\b|[.,;:!?"'\)]|$)|poltergeists?|paranormal|apparitions?|spirits? (?:of|in|at)|s[eé]ances?|exorcis(?:m|t|ts)|(?:something|someone|anything)\s+(?:demonic|ghostly|unholy)|demonic(?=\s+(?:figures?|presences?|apparitions?|shapes?|forms?|entit(?:y|ies)|voices?|footsteps?|footprints?|woman|women|man|men|child|children|monk|nun|face|faces|image|images|encounters?|activity|possessions?|rituals?|attacks?|forces?|beings?|happenings?|goings?|tales?|stor(?:y|ies)|legends?|hauntings?|spirits?)\b)|possession|ouija|medium(?:s|ship)?|afterlife|phantoms?|spectres?|specters?|shadow (?:people|figures?)|conjuring house|annabelle|warren collection|amityville|enfield (?:poltergeist|haunting)|most haunted|ghost hunters?|ghost hunting|(?:inhuman|evil|malevolent) spirits?|haunted dolls?|possessed dolls?|spirit box|met the devil|the devil at|satan(?:ic)?|demons?|overnight investigation|paranormal (?:investigat\w+|research\w+|group|team|society|activity))\b/i,
  },
  {
    topic: "cryptids",
    // "yeti" (coolers), "dogman" (children's books) and "jersey devil" (NHL) need context.
    re: /\b(bigfoot|sasquatch|cryptids?|cryptozoolog(?:y|ist|ists)|yeti (?:footprints?|sightings?|legend|myth|hunt|expedition|dna|scalp|creature)|abominable snowman|loch ness (?:monster|witness|sighting|creature|hunter|footage)s?|(?:in|on|at|over|from) loch ness|nessie|lake monsters?|sea (?:monsters?|serpents?)|dogman (?:sightings?|encounters?|attacks?|legend|chases|stalks|pursued|spotted|stares)|(?:michigan|ohio|illinois|wisconsin|north carolina|pennsylvania|ny)(?:'s)? dogman|(?<!besson'?s? )['‘"“]dogman['’"”](?! (?:live|obituary))|(?:bigfoot|sasquatch) (?:&|and) dogman|dogman (?:&|and) (?:bigfoot|sasquatch)|(?:shoot|shot|saw|spotted) a dogman|mothman|chupacabras?|skinwalkers?|wendigo|yowie|thunderbird sightings?|jersey devil sightings?|goatman|woodbooger|ogopogo|mokele|thylacine|living dinosaurs?)\b/i,
  },
  {
    /*
     * High Strangeness, held to Keel. Not "anything odd": the beat is the
     * phenomenon Keel described — place-bound, deceptive, and indifferent to
     * which category it is supposed to belong to. Men in black, window areas
     * and flaps, phantom vehicles and callers, mutilations, falls of fish,
     * synchronicity, the ambient skyquakes and earth lights, and the psi and
     * survival research that reads the same terrain from the other end.
     *
     * Three things that used to live here have their own beats now: time
     * (temporal), the cosmos and the physics (science), and the loose
     * "unsolved mystery / mysterious remains" copy, which was archaeology's
     * or nobody's. That drift is why this beat needed tightening — an
     * atmospheric adjective is not high strangeness.
     *
     * Two of Keel's own terms cannot stand alone. One live pull of the new
     * query returned 21 headlines carrying "men in black" — a Fijian football
     * club, the film, the Will Smith single, an anti-migrant march — and not
     * one of them was MIB. "Window area" is glazing. Both need the phenomenon
     * named within a clause of them.
     */
    topic: "fortean",
    re: /\b(high strangeness|high weirdness|fortean|ultraterrestrials?|superspectrum|men in black\b(?=[^.]{0,40}\b(?:ufos?|uaps?|witness\w*|encounters?|encountered|visit\w*|sightings?|phenomen\w+|abduct\w+|mothman|contactees?|silenc\w+|paranormal|paranormal)\b)|(?<=\b(?:ufos?|uaps?|witness\w*|encounters?|encountered|visit\w*|sightings?|phenomen\w+|abduct\w+|mothman|contactees?|silenc\w+|paranormal|paranormal)\b[^.]{0,40})men in black|window areas?\b(?=[^.]{0,40}\b(?:ufos?|uaps?|witness\w*|encounters?|encountered|visit\w*|sightings?|phenomen\w+|abduct\w+|mothman|contactees?|silenc\w+|paranormal|paranormal)\b)|(?<=\b(?:ufos?|uaps?|witness\w*|encounters?|encountered|visit\w*|sightings?|phenomen\w+|abduct\w+|mothman|contactees?|silenc\w+|paranormal|paranormal)\b[^.]{0,40})window areas?|contactees?|indrid cold|crop circles?|cattle mutilations?|animal mutilations?|livestock mutilations?|black[- ]eyed (?:children|kids)|phantom (?:hitchhikers?|callers?|clowns?|vehicles?|aircraft|helicopters?|cars?|trains?)|black helicopters?|skyquakes?|earth ?lights|ley lines?|tree knocks?|wood knocks?|synchronicit(?:y|ies)|(?:ufo|sighting) flaps?|rains? of (?:fish|frogs)|rain(?:ed|ing) (?:fish|frogs)|(?:fish|frogs) (?:fell|falling|rained) from the sky|near[- ]death experiences?|shared death experiences?|terminal lucidity|out[- ]of[- ]body|reincarnation|past[- ]life (?:memor\w+|regression|recall)|past lives (?:research|memor\w+|stud\w+|regression|recall)|(?:recall\w*|remember\w*|stud(?:y|ies) of|research into) past lives|premonitions?|psychic|telepath(?:y|ic)|clairvoyan\w+|precognition|extrasensory perception|remote viewing|parapsycholog\w+|survival of consciousness|spontaneous human combustion|bermuda triangle|missing 411|dyatlov|skinwalker ranch|virgin mary|weeping (?:statue|madonna)|marian apparitions?|apparitions? of (?:our lady|the (?:blessed )?virgin|mary|st\.? joseph|saint joseph)|approved miracles|miracle (?:healing|cure)s?|lourdes|consciousness (?:exists )?beyond|life after death|the other side\b(?! of ))\b/i,

    unless: FORTEAN_IDIOM,
  },
  {
    /*
     * The atmospheric half of High Strangeness: the wording rather than the
     * named phenomenon. "Mysterious object", "strange lights", "unexplained
     * howls" are how a witness account reads, and they are also how a press
     * release from an observatory reads, so this half of the beat yields —
     * to a named mundane cause, and to science's own subjects.
     *
     * Kept apart from the rule above rather than guarded with it, because
     * Mothman does not stop being Mothman in a headline that mentions a
     * telescope. Only the wording defers.
     */
    topic: "fortean",
    re: /\b(anomalous (?:phenomen\w+|experiences?|objects?|craft|signals?|readings?)|unexplained (?:phenomen\w+|activity|noises?|sounds?|lights?|objects?|howls?|footage|video|events?|deaths?|disappearances?|marks?)|mysterious(?:ly)? (?:light|sound|object|signal|creature|figure|craft)\w*|strange (?:noises?|sounds?|creatures?|lights?|objects?|figures?|animals?|signals?)|mystery (?:creatures?|objects?|lights?|animals?|noises?|sounds?|signals?))\b/i,
    unless: MUNDANE_OR_SCIENCE,
  },
  {
    /*
     * A boom is the beat's one piece of atmospheric wording that almost always
     * has an answer by the second paragraph. Of 43 visible boom headlines, 30
     * named the cause in the headline itself — two earthquakes in Lancashire,
     * a refinery blast in Mangaluru, Clean Harbors in Deer Park, a burning
     * catamaran, a transformer, Mayon erupting, Starship re-entering, a
     * military jet over DeWitt County, a flight declaring an emergency over
     * Scotland. The skyquake is the boom nobody can account for: the Burgas
     * districts "cause unclear", New Holstein police asking for help, West
     * Hills where 911 found "no explosion or gunfire".
     *
     * So booms have their own rule and their own, much broader, list of
     * causes. Aircraft and flights are causes here and nowhere else: a jet
     * explains a boom, but a pilot who sees strange lights is a witness.
     * And a cause the headline rules out is not a cause — "experts rule out
     * major earthquake" leaves the boom on the beat.
     */
    topic: "fortean",
    re: /\b(?:(?:loud|mysterious|mystery|unexplained|strange|unidentified|huge|massive) (?:booms?|bangs?)|booms? (?:heard|reported|rattl\w+|shak\w+|startl\w+|jolt\w+))\b/i,
    unless: BOOM_EXPLAINED,
  },
  {
    /*
     * Temporal anomalies. Time as the thing that has gone wrong, not time as
     * a figure of speech: slips and loops, the people who claim to have been
     * to 2198, the paradoxes physics argues about, and the Mandela effect,
     * where the past is what changed. Split out of High Strangeness, where
     * fifteen archived headlines were sitting under an unrelated label.
     *
     * "Timeline" is not here on purpose — every news explainer has one, and
     * neither is a bare "time travel": measured against one live pull of the
     * new queries, 67 of 91 headlines said it and most meant a heritage column
     * ("Time Travel Tuesday"), a guided walk, an aircraft parts firm called
     * Time Traveler, or "real-time travel data". So the two promiscuous terms
     * need a claim, a physicist or a year next to them; the distinctive ones —
     * slip, loop, Mandela — stand on their own.
     */
    topic: "temporal",
    re: /\b(time slips?|(?<!screen[- ])time loops?|time anomal\w+|temporal anomal\w+|chrononauts?|retrocausal\w+|closed timelike curves?|chronology protection|grandfather paradox|bootstrap paradox|causal loops?|mandela effect|glitch in the matrix|arrow of time|(?<!real[- ])time[- ]travell?(?:ers?|ing)?\b(?=[^.]{0,45}\b(?:real|really|proof|proves?|proven|evidence|claims?|claiming|hoax|debunk\w*|physics|scientific|science|theor(?:y|ies)|paradox|possible|impossible|machines?|experiments?|relativity|wormholes?|conspirac\w+|warns?|predicts?|reveals?|insists?|visited|year \d{3,4}|from \d{3,4}|from the year)\b)|(?<=\b(?:real|really|proof|proves?|proven|evidence|claims?|claiming|hoax|debunk\w*|physics|scientific|science|theor(?:y|ies)|paradox|possible|impossible|machines?|experiments?|relativity|wormholes?|conspirac\w+|warns?|predicts?|reveals?|insists?|visited|year \d{3,4}|from \d{3,4}|from the year)\b[^.]{0,45})(?<!real[- ])time[- ]travell?(?:ers?|ing)?)\b/i,
    // "The Mandela Effect and why it matters in business"; a gummy pack's "time loop".
    unless: /\bmandela effect\b[^.]{0,40}\b(?:business|marketing|brands?|sales)\b|\bgummy\b|\bchiikawa\b/i,
  },
  {
    /*
     * Science: the real thing, at the end of it that a Fortean reader turns
     * to first. Dark matter, what the sky drops, the physics that sounds
     * invented. The point of the beat is that a fireball which turns out to
     * be a fireball is still worth the front page — and that saying so is
     * the site's job as much as carrying the sighting was.
     *
     * Astronomy, physics and cosmology, plus the handful of earth and life
     * sciences with the same strangeness. Deliberately not everything a
     * science desk files: "study finds" is not a beat.
     *
     * Quantum computing is not here, and that is the single biggest thing the
     * beat gives up: 891 archived headlines say "quantum" and 784 of them say
     * nothing else a physicist would recognise — a Qatar university buying
     * access to a machine, NVIDIA's orchestration layer, IBM's fridges, a
     * grant programme, a cryptography product. It is an industry, and an
     * industry is not "the physics that sounds invented". What stays is the
     * physics the industry is built on, which these headlines name when they
     * are really about it: entanglement, tunnelling, qubits, superconductors,
     * quantum materials, and the dark-matter searches that use them. The
     * remaining 107 keep the beat on exactly that test.
     *
     * "Comet" and "northern lights" are brands as often as they are objects.
     * One live pull returned a defence contract called COMET, a band called
     * Comet, a school team called the Comets, a Northern Lights EP and a
     * Northern Lights illumination display. Both terms need the sky nearby.
     */
    topic: "science",
    re: SCIENCE_SUBJECT,
    /*
     * A vendor's roadmap is commerce, not physics, and an energy MOU is
     * policy. Both arrive on the quantum and fusion queries every week —
     * "Mitsubishi Electric Invests In Optical Quantum Computer Hardware
     * Developer OptQC", "Tennessee, United Kingdom announce nuclear fusion
     * partnership". No vendor is named here: IonQ publishes real results too.
     */
    unless: SCIENCE_NOT,
  },
  {
    topic: "archaeology",
    // Anomalous archaeology, not archaeology. A Roman villa is a dig; a
    // structure nobody can explain, a chamber found by radar, or a site that
    // does not fit the timeline is this beat. Named sites are listed because
    // the anomaly is in the site, not in the wording of the headline.
    re: /\b(anomalous archaeolog\w+|forbidden archaeolog\w+|g[oö]bekli tepe|gunung padang|yonaguni(?=[^.]{0,30}\b(?:monument|ruins?|pyramids?|structures?|underwater|megalith\w*|stones?|man-made|terraces?|ancient)\b)|(?<=\b(?:monument|ruins?|pyramids?|underwater|megalith\w*|ancient)\b[^.]{0,30})yonaguni|nan madol|puma ?punku|bimini road|derinkuyu|karahan tepe|elongated skulls?|paracas skulls?|giant skeletons?|nephilim|underwater (?:ruins?|cit(?:y|ies)|pyramids?|structures?)|sunken (?:cit(?:y|ies)|ruins?)|submerged (?:cit(?:y|ies)|ruins?)|hidden (?:chambers?|voids?)|(?:radar|lidar|sonar|scans?)[^.]{0,24}anomal\w+|subsurface anomal\w+|lost civili[sz]ation|lost city of|el dorado|percy fawcett|ancient (?:aliens|astronauts)|ancient astronaut theor\w+|mysterious (?:inscriptions?|monoliths?|ruins?|structures?)|unexplained (?:inscriptions?|ruins?|structures?)|megalithic (?:myster|anomal)\w*|impossible (?:engineering|masonry|geometry)|atlantis)\b/i,
    /*
     * Yonaguni is also a Japanese island with a radar station, an earthquake
     * zone and a Bad Bunny song; only the monument is the beat, so it needs
     * the monument nearby. And a hidden chamber is as often in a lorry as in
     * a pyramid: Assam police find heroin, cash and smuggled buffalo in them.
     */
    unless: /\bhidden chambers?\b[^.]{0,40}\b(?:truck|lorry|dumper|vehicle|car|van|bus|container)\b|\b(?:smuggl\w+|seized|arrested|heroin|drugs|contraband|buffalo\w*|cash found)\b[^.]{0,60}\bhidden chambers?\b|\bhidden chambers?\b[^.]{0,60}\b(?:arrested|seized|smuggl\w+)\b/i,
  },
  {
    topic: "exoarchaeology",
    // Evidence of manufacture off Earth — which is not the same thing as the
    // search for life off Earth. Carbon chemistry on Mars is astrobiology and
    // belongs to no beat here; a monolith on Phobos is this one. Measured over
    // the archive, that line splits 22 off-world headlines 12 to 10 with
    // nothing ambiguous left over.
    re: /\b(exo[- ]?archaeolog\w+|xeno[- ]?archaeolog\w+|space archaeolog\w+|(?:lunar|martian) (?:anomal\w+|ruins?|artifacts?|monoliths?|structures?|towers?|obelisks?|pyramids?|domes?|bridges?|cit(?:y|ies)|bases?|walls?|roads?|machinery|spires?)|(?:anomal\w+|ruins?|artifacts?|monoliths?|structures?|towers?|obelisks?|pyramids?|domes?|bridges?|cit(?:y|ies)|bases?|walls?|roads?|machinery|spires?) on (?:the )?(?:moon|lunar surface|mars|martian surface|phobos|deimos|ceres|europa|titan|mercury|venus)|(?:traces?|signs?|remnants?) of (?:\w+ )?(?:extraterrestrial|alien|non-?human)[^.]{0,40}(?:moon|lunar|mars|martian|phobos|deimos)|(?:moon|lunar surface|mars|martian surface|phobos|deimos)[^.]{0,40}(?:traces?|signs?|remnants?) of (?:\w+ )?(?:extraterrestrial|alien|non-?human)|face on mars|cydonia (?:mensae|region|face|mesa)|blair cuspids|(?:phobos|mars|martian|lunar|moon) monoliths?|alien (?:megastructures?|artifacts?|probes?|machines?)|dyson (?:spheres?|swarms?)|technosignatures?|von neumann probes?|tabby'?s star|boyajian'?s star|nasa[^.]{0,16}(?:photo|image)[^.]{0,44}(?:spark\w*|theor\w*|alien|mysterious|anomal\w*|spot\w*|track\w*|footprint\w*)|(?:moon|lunar surface|mars|martian surface|phobos|deimos|ceres|europa|titan|mercury|venus)[^.]{0,16}(?:photo|image)[^.]{0,36}(?:spark\w*|theor\w*|mysterious|anomal\w*|spot\w*)|(?:moon|lunar surface|mars|martian surface|phobos|deimos|ceres|europa|titan|mercury|venus)[^.]{0,34}(?:alien|extraterrestrial|non-?human) technolog\w+|(?:alien|extraterrestrial|non-?human) technolog\w+[^.]{0,34}(?:moon|lunar surface|mars|martian surface|phobos|deimos|ceres|europa|titan|mercury|venus)|(?:not|may not) be of natural origin|artificial(?:ly)? origin|not natural in origin|martian sky|moon towers?|(?:moon|lunar surface|mars|martian surface|phobos)[^.]{0,26}(?:built by|artificially built|alien-built))\b/i,
    // Probed before it was built, and the probe killed two obvious terms.
    // "Structures on the moon" is mostly people planning to build them — laser
    // origami, spider robots, Artemis habitats — and "lunar anomaly detection"
    // is a machine-learning paper about craters. Neither is an artefact
    // somebody else left. An alien claim in the same headline overrides the
    // guard, so "Aliens Built Moon Towers" still counts.
    unless: /^(?!.*\b(?:aliens?|extraterrestrial|non-?human|ufos?|artificial origin)\b).*\b(?:astronauts?|artemis|regolith|3d[- ]print\w+|habitats?|colonis\w+|coloniz\w+|anomaly detection|machine learning|neural network|could help|could build|to build|will build|plans to build|could support|extract(?:ing|s)? oxygen|oxygen from (?:lunar|moon|martian))\b/i,
  },
  {
    topic: "ooparts",
    // Out-of-place artifacts: an object in a context it should not be in.
    // Every name is qualified. Bare "oopart" is a Korean mobile game, bare
    // "antikythera" is a shipwreck dive site, and "crystal skull" without
    // "Indiana Jones" is still usually the film — which the entertainment
    // filter catches separately.
    re: /\b(out[- ]of[- ]place artifacts?|ooparts?|antikythera (?:mechanism|device|fragment)s?|baghdad batter(?:y|ies)|london hammer|coso artifact|klerksdorp spheres?|dorchester pot|aiud (?:wedge|aluminium|aluminum)|piri reis map|voynich manuscript|ica stones?|saqqara bird|dendera light|baigong pipes?|kensington runestone|bat creek stone|los lunas inscription|fuente magna|quimbaya (?:artifacts?|figurines?|aeroplanes?|airplanes?)|nazca (?:lines|mummies)|crystal skulls?|anachronistic (?:artifacts?|objects?|technolog\w+)|impossible artifacts?|anomalous artifacts?)\b/i,
  },
];

export function classifyTopics(title: string): Topic[] {
  /*
   * A hashtag is something a poster added for reach, not something the
   * headline says. "#jesus #god #islam #muslim #allah #ufo #instagram" was on
   * the UFO beat on the strength of #ufo alone, and "Trump said what? #fyp
   * #usa" on others. Classify the words; a clip that only reaches the beat
   * through its tags names no beat, and is hidden as a weak match.
   */
  title = title.replace(/#[\p{L}\p{N}_-]+/gu, " ");
  const out: Topic[] = [];
  // A beat can have more than one rule — a strict half and a half that yields
  // to another beat — so the same topic can match twice. Order is TOPICS order.
  for (const r of TOPIC_RULES) if (r.re.test(title) && !r.unless?.test(title) && !out.includes(r.topic)) out.push(r.topic);
  return out;
}

/**
 * Entertainment: fiction and its promotion — films, television, games, books,
 * stage and music — plus the merchandise and fandom around them. Clusters
 * carrying this flag are hidden from the site (pipeline/visibility.ts), so
 * every pattern is deliberately contextual. Real stories say "witness films
 * three orbs", "investigation at the Opera House", "Victory Theatre claims
 * mysterious footage", "study shows", "hearing recap", "stranger things have
 * happened" and "real-life Ghostbusters"; none of those may match.
 */
const ENTERTAINMENT: RegExp[] = [
  // Screen
  /\bmovies?\b/i,
  /\b(?:horror|new|upcoming|indie|feature|short|sci-?fi|found[- ]footage|animated|monster|korean|japanese|bollywood|hollywood|hindi|tamil|telugu|malayalam|kannada|cult|classic|iconic) films?\b/i,
  /\bfilms? (?:reviews?|festivals?|adaptations?|franchises?|trailers?|premieres?|starring|directors?|studios?|releases?|posters?|universe)\b/i,
  // "A film about Bigfoot" names no genre, so the adjective rule above misses it.
  // "films about" is never a verb phrase, so this cannot catch "witness films three orbs".
  /\bfilms? about\b/i,
  // Promotion told through a performer: casting, roles, and what an actor "did
  // for" a production. A performer describing their own sighting is not this,
  // and does not match — that is a real claim and stays.
  /\b(?:next role|role will be|cast as|reprises?|portrayals?|studied\b[^.]{0,40}\bfor ['"‘’“”]|for (?:the )?(?:upcoming )?(?:film|movie|series))\b/i,
  /\b(?:frightfest|fantastic fest|sitges|sundance|cannes|tiff)\b/i,
  /*
   * Criticism. The geocoder has refused these since the beginning — a review
   * names places it is not reporting from — but the entertainment classifier
   * never got the same rules, so "A Haunting in Venice 2023 REVIEW" ran as news.
   * The year anchor on the trailing form matters: a bare /review$/ would hide
   * "Congress orders UFO review".
   */
  /\breview\b\s*[–—|:-]/i,
  /[–—|]\s*review\b/i,
  /\b(?:19|20)\d{2}\s+review\s*$/i,
  /\bsendup\b/i,
  // Games. A cryptid is a mascot in half of them.
  /\b(?:apple arcade|steam page|xbox|playstation|nintendo|dlc|battle pass|gacha|azur lane|castlevania|5e supplements?|ttrpg|board game|tabletop|cooperative [\w-]+ game|detective game)\b/i,
  // Music and club nights: Ben UFO is a DJ, Poltergeist 9000 a band.
  /\b(?:ben ufo|making music|open-air showcase|dj sets?|club night|residency|percussion)\b/i,
  /\b(?:tv|television|netflix|hulu|hbo|apple tv|streaming|animated|anthology|limited|drama|comedy|horror|reality|sci-?fi|hit|popular|paranormal tv) (?:shows?|series|specials?)\b/i,
  /\b(?:hulu|netflix|hbo|amazon|apple tv|paramount|disney|peacock|shudder)(?:'s)? (?:new |hit |original |upcoming |latest )?(?:shows?|series|specials?|movies?|films?|documentar(?:y|ies)|lineup|collection)\b/i,
  /\b(?:netflix|hulu|hbo|hbo max|apple tv|prime video|peacock tv|shudder|tubi|crunchyroll)\b/i,
  /(?:^|[^a-z0-9])(?:disney\+|paramount\+|apple tv\+|disney plus|paramount plus)(?![a-z])/i,
  /\bseason (?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|finale|premiere)\b/i,
  /\bs\d{1,2}e\d{1,2}\b/i,
  /\bepisodes? (?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|recaps?|guides?|reviews?|titles?|ranked)\b/i,
  /\bnew episodes?\b/i,
  /\bseries (?:finale|premiere|regulars?|creators?|renewed|cancell?ed|order)\b/i,
  /\b(?:showrunners?|screenwriters?|screenplays?|scripts?)\b/i,
  /\b(?:official|new|teaser|first|full|final|red[- ]band|debut|launch|overview) trailers?\b/i,
  /\btrailer (?:drops|dropped|released|reveals|for|debuts|teases|breakdown)\b/i,
  /\(trailer\)/i,
  // "'On the Last Day of Christmas' Trailer: Demons in Baton Rouge", "Amityville
  // Horror: The House That Wouldn't Let Go–Trailer". Never a bare "trailer":
  // somebody's haunted trailer is a home.
  /\btrailer\s*[:|]|[|–—]\s*trailer\b/i,
  /*
   * A title and a year and nothing else is a listing: "Assault of the
   * Sasquatch (2009)", "Most Haunted (2002)", "Paranormal Activity 8 (2027)".
   * Seven words at most, because "When a UFO Dogfought an RAF Fighter (1956)"
   * is a historical case and keeps its year.
   */
  /^(?:\S+\s+){0,6}\S+\s*\(\s*(?:19|20)\d{2}\s*\)\s*$/,
  /\bending explained\b/i,
  /\bdramati[sz](?:e|es|ing|ed)\b|\bbest looks\b|\bred carpet\b|\btable read\b/i,
  // UFO Robot Grendizer is a 1975 anime whose figures still sell by the dozen.
  /\bgrendizer\b|\bdante ufo robot\b/i,
  /\b(?:tv tonight|sky history)\b|\btime,? (?:and )?channel\b|\bwhat to expect as\b/i,
  // Not "what time is": that is how a meteor-shower viewing guide begins.
  // Spielberg's film, which ran fifty headlines on the UFO beat.
  /\bdisclosure day\b/i,
  // Not "Star Trek-style": a government plan for Star Trek-style warp drives
  // is a disclosure story.
  /\bstar trek\b(?!-style)/i,
  /\b(?:the bachelor(?:ette)?|love island|real housewives|rhol|rhony|rhoa|rhobh)\b/i,
  // A press-release book launch: "Recent Release, '46,' from Page Publishing".
  /^recent release\b|\b(?:page publishing|christian faith publishing)\b/i,
  /\bsophomore album\b/i,
  // The cast of the classic films, who keep the films in the news.
  /\b(?:james brolin|dominique dunne|heather o'?rourke|zelda rubinstein)\b/i,
  // The time loop as a plot device.
  /\btime loop\b[^.]{0,50}\b(?:film|movie|series|show|novel|book|musical|anime|k-?drama|episode|season|starring|director|actor|rom-?com|marks \d+ years)\b|\b(?:film|movie|series|show|novel|book|musical|anime|k-?drama|episode|starring|director|actor|rom-?com|marks \d+ years inside)\b[^.]{0,50}\btime loop\b/i,
  /\bfirst look\b/i,
  // A bare "Teaser" is promotion in every one of the twelve headlines the
  // archive holds. The qualified rule above wanted the word "trailer", so six
  // members of one "Capturing Bigfoot" cluster went unflagged and the cluster
  // stayed under the half-entertainment threshold.
  /\bteasers?\b/i,
  /\bbox office\b/i,
  /\bopening weekend\b/i,
  /\brotten tomatoes\b/i,
  /\bimdb\b/i,
  /\bpremieres?\b/i,
  /\bhow to watch\b/i,
  /\bwhere to (?:watch|stream)\b/i,
  /\bwatch (?:online|free|now|it here)\b/i,
  /\bstreaming (?:now|on|guide|service|lineup|release|debut|documentary|premiere)\b/i,
  /\bnow streaming\b/i,
  /\bhits? (?:theaters|theatres|cinemas|screens|streaming)\b/i,
  /\bin (?:theaters|theatres|cinemas)\b/i,
  /\b(?:to|will) release in\b/i,
  /\b(?:sequels?|prequels?|spin-?offs?|reboots?|remakes?|franchises?|biopics?|docuseries|miniseries)\b/i,
  /\b(?:tv|film|movie|screen|stage|musical|series|feature) adaptations?\b/i,
  /\badaptation of\b/i,
  /\bhorror (?:films?|movies?|flicks?|scripts?|series|anthology|franchise|games?|novels?|comics?|icons?|directors?|classics?|thrillers?|comed(?:y|ies)|hits?|high jinks)\b/i,
  /\b(?:new|upcoming|indie|found[- ]footage|folk|supernatural|psychological|slasher|body|cosmic|gothic|a24|blumhouse|wild|religious|fantasy|korean) horror\b/i,
  /\bthrillers?\b/i,
  /\bblockbusters?\b/i,
  /\b(?:film|movie|special|advance|free|public|sneak) screenings?\b/i,
  /\bcinemas?\b/i,
  // A projection format is only ever a distribution story. Not a bare "HDR":
  // astronomers image in it too.
  /\b(?:4dx|imax|35mm|70mm|dolby cinema|premium hdr|screenx)\b/i,
  /\bsci-?fi\b/i,
  /\bscience fiction\b/i,
  /\b(?:rom-?coms?|romantic comed(?:y|ies)|sitcoms?|comed(?:y|ies))\b/i,
  /\b(?:cast members?|casting (?:news|call|announcement)|joins? the cast|the cast of|starring|to star in|co-?stars?|star of (?:the )?(?:film|movie|show|series)|onscreen performance)\b/i,
  /\b(?:film|movie|tv|show|series|franchise|executive|blumhouse) producers?\b/i,
  /\b(?:jason blum|blumhouse|a24|lionsgate|warner bros|universal pictures|paramount pictures|sony pictures|pixar|dreamworks|marvel studios|dc studios)\b/i,
  // Books, comics, games
  /\b(?:new|debut|latest|horror|graphic|first|upcoming|his|her|their) novels?\b/i,
  /\bnovelists?\b/i,
  /\bbook (?:reviews?|excerpts?|clubs?)\b/i,
  /\b(?:new|best|upcoming|top) (?:kids'?|ya|children's|horror|fiction|fantasy) books\b/i,
  /\bbooks: week of\b/i,
  /\breprints?\b/i,
  /\bcomics?\b/i,
  /\bcomic[- ]?books?\b/i,
  /\bgraphic novels?\b/i,
  /\b(?:manga|anime|isekai|manhwa|webtoon|light novels?|english dub)\b/i,
  /\bvideo ?games?\b/i,
  // Strategy and card games, playtests, and the Roblox location guides
  // ("All 6 Mystery Creature Piece Locations in Driving Empire").
  /\b(?:strategy game|card game|party game|exploding kittens|simulator|piece locations|part locations|playtest)\b/i,
  /*
   * Grand Theft Auto. GTA 6 shipped with a Skunk Ape in its swamps, a UFO
   * abduction quest and a haunted hotel, and the wire answered with 146
   * headlines of location guides and easter-egg lists in a fortnight. Two of
   * them were the front page's second and third stories. No headline naming
   * the game is ever a report of anything.
   */
  /\b(?:gta\s*(?:6|vi|v|5|iv|online)|grand theft auto)\b/i,
  /\bgameplay\b/i,
  /\bdlc\b/i,
  /\b(?:playstation|ps[1-5]|xbox|nintendo|roblox|fortnite|minecraft|square enix|ubisoft|capcom|bethesda|rockstar games|epic games|steam deck|game pass|fallout \d+|until dawn)\b/i,
  /\bgame (?:shows?|trailers?|reviews?|releases?|devs?|developers?|studios?)\b/i,
  /\b(?:tokyo game show|gamescom|comic-?con|fan expo)\b/i,
  // Stage and music
  /\b(?:broadway|off-broadway|west end)\b/i,
  /\b(?:theatre|theater|stage|dance|puppet) (?:shows?|productions?|reviews?|compan(?:y|ies)|adaptations?|plays?|tickets)\b/i,
  /\bstage (?:play|musical|version)\b/i,
  /*
   * A staged production, as against a haunted building. The distinction
   * matters because a theatre is one of the most reliably haunted places
   * there is: "Historic Wilson Theatre paranormal investigation", "Edinburgh
   * is home to the UK's top three most haunted theatres" and the Fox
   * Theatre's ghost tours are all this site's beat, and none of them says
   * matinee, press night or Theatre Royal.
   */
  /\b(?:matinee|box office|curtain call|final curtain|standing ovation|press night|extends? (?:its )?run|run (?:through|until) \w+ ?\d*|touring production|stage adaptation|theatre royal|playhouse|dinner theat(?:re|er)|(?:immersive|interactive) (?:paranormal )?theat(?:re|er))\b/i,
  // A title playing at a named venue on named dates: "…at Soho Theatre 7-26
  // Sept". An investigation at the Colonial Theater carries no run.
  /\bat (?:the )?[\w'’-]+ theat(?:re|er)\b[^.]{0,22}\d/i,
  /*
   * Paranormal Activity went to Broadway and then on tour, and the quoted
   * form above only ever caught the film. 296 headlines carry the name; the
   * production is the ones that also name a stage, a house or an audience,
   * which is what keeps "residents report paranormal activity at the old
   * mill" — the phenomenon the site exists for — out of it.
   */
  /paranormal activity\b[^.]{0,45}\b(?:theatres?|theaters?|broadway|west end|playhouse|the lowry|on stage|live on stage|audiences?|matinee|box office|touring production|stage adaptation|previews?|gala (?:night|opening)|curtain)\b/i,
  /\b(?:theatres?|theaters?|broadway|west end|playhouse|the lowry|on stage|live on stage|audiences?|matinee|box office|touring production|stage adaptation|previews?|gala (?:night|opening)|curtain)\b[^.]{0,45}\bparanormal activity/i,
  /\bplaywrights?\b/i,
  /\bballets?\b/i,
  /\b(?:the|new|romance|rock|jukebox|stage|a) musical\b(?! instrument)/i,
  /\bmusical (?:opens|premieres?|reviews?|adaptations?|version|comedy|in london)\b/i,
  /\bopera (?:reviews?|premieres?|compan(?:y|ies)|singers?|productions?)\b/i,
  /\b(?:new|debut|latest) (?:single|album|ep|record|song|track)s?\b/i,
  /\balbum (?:reviews?|releases?)\b/i,
  /\b(?:rock|metal|punk|indie|hardcore|folk|jazz|pop|country|dark folk) bands?\b/i,
  /\bband spotlight\b/i,
  // A record release. UFO is a band as well as the beat, and "UFO 'Mechanix'
  // Expanded, Remastered & Reissued On Double CD & Triple Vinyl" reached the
  // front page. None of these words has a second life off the sleeve.
  /\b(?:remaster(?:s|ed|ing)?|reissue(?:s|d)?|expanded edition|double cd|vinyl|box sets?)\b/i,
  /\btour dates\b/i,
  /\bsetlists?\b/i,
  /\bsoundtracks?\b/i,
  /\bmusic videos?\b/i,
  /\bsingle slam\b/i,
  // Merchandise and fandom
  /\b(?:animatronics?|lego|funko|merch|collectibles?|action figures?|toy lines?|cosplay)\b/i,
  /\b(?:halloween|scary|animatronic) (?:props?|decorations?|decor|costumes?)\b/i,
  /\b(?:spoilers?|fan theor(?:y|ies))\b/i,
  /\b(?:movies|films|episodes|games|characters|villains|scenes|performances) (?:ranked|that|you|we)\b/i,
  /\bbest (?:horror|scary|scariest|paranormal|ghost|alien|ufo|sci-?fi|monster|creature|religious|exorcist-themed) (?:movies|films|shows|series|games|books|episodes)\b/i,
  /\b(?:movie|film|book|game|album|episode|season|series|dub|theatre|theater|tv|play) reviews?\b/i,
  // "Review finds…" and "Review into…" are an inquiry reporting, not a critic.
  /^review\b(?! (?:finds|found|says|shows|reveals|into|concludes|recommends|calls|urges|board|panel)\b)/i,
  // "Paranormal Activity at The Alexandra: Review" is the stage show, reviewed.
  /[:|–—-]\s*review\s*$/i,
  /\breview ?[|:]/i,
  // Named franchises and shows. The quoted form keeps "reports of paranormal
  // activity" (the phenomenon) apart from 'Paranormal Activity' (the franchise).
  /['"]paranormal activity['"]/i,
  /\b(?:the conjuring(?! house)|(?<!real-life |real life )ghostbusters|beetlejuice|x-files|twilight zone|doctor who|skinwalker ranch|ancient aliens|expedition bigfoot|finding bigfoot|mountain monsters|paranormal caught on camera|kindred spirits|the dead files|ghost files|ghost adventures|john wick|sasquatch sunset|alien: earth)\b/i,
  /*
   * Games, books and boxed sets that borrow the beat. A cryptid-collecting
   * auto battler on Early Access, a Bigfoot picture book, paranormal romance
   * (a shelf, not a phenomenon), a Blu-ray unboxing, "Bigfoot, I Love You
   * (2026) Review", the Mothman in a Roblox farming game.
   */
  /\b(?:adventure|horror|indie|video|survival|puzzle|deck-?building|roguelike|roguelite|co-?op|action|rpg|mobile) games?\b|\bearly access\b|\bauto[- ]battler\b|\bgame announces\b|\bgrow a garden\b/i,
  /\bpicture books?\b|\bchildren'?s books?\b|\byoung readers\b|\bgraphic novels?\b|\boni press\b|^available now\b|\bdebut (?:\w+ ){0,2}novel\b|\bparanormal romance\b/i,
  /\(\s*(?:19|20)\d{2}\s*\)\s*(?:review|trailer|film|movie|explained)\b/i,
  /\bblu-?ray\b|\bunboxing\b|\b4k ultra ?hd\b|\bsteelbook\b/i,
  // "Uncanny X-Men #36 Preview", "Ghost Adventures Season 31 Finale Preview".
  /(?<![\w&])#\d{1,3}\b[^.]{0,40}\bpreview\b|\b(?:fall|season|finale|game|episode)\s+preview\b|[”"]\s+preview\b/i,
  /\b(?:action|articulated|vinyl|collectible) figures?\b|\breaction\+|\bfunko\b/i,
  /\b(?:male|female) lead'?s?\b/i,
  // An art marketplace listing: "Deep Blue Bigfoot (2026) by Tomas Dauksa - For Sale".
  /^.{3,80}\((?:19|20)\d{2}\) by [A-Z]/,
  // Luc Besson's Dogman (2023) and the King's X song share a cryptid's name.
  /\bluc besson\b|\bcaleb landry jones\b|\bking's x\b|\bkamal haasan\b|\bstuck in a time loop for [‘'\"“]|\bshorts? video\b/i,
  // Curry Barker's Anything But Ghosts (2027) and Phasmophobia's Resonance update filed 40 stories between them.
  /\banything but ghosts\b|\bcurry barker\b|\bphasmophobia\b|\blove ghost\b|\btheatrical release\b|\bsteam (?:preview|page|demo|release|next fest)\b|\bhorror highlights\b|\b1979'?s [“"']?the amityville horror\b|#kmjs\b|\bgabi ng lagim\b/i,
  // TV listings ("UFO Chronicles on Blaze: full details and when it's on"), music videos, a mobile racing game.
  /\bofficial (?:visualizer|audio|music video|lyric video)\b|\(official (?:video|visualizer)\)|\bhill climb racing\b|\bwhen it'?s on\b|\btechno\b/i,
  // Roblox and Fisch event guides, short-drama sites, "what to watch" columns, a Close Encounters cast retrospective.
  /\bclose encounters (?:of the third kind )?cast\b|\bwhere the stars landed\b|\bshort drama\b|\bplot summary\b|\bwatch this fan story\b|\bwatchflick\b|\b(?:adopt me|fisch|steal an egg)\b|\b(?:companion|event|box|mutation|variants?) guide\b|\bwhat to watch (?:on|friday|saturday|sunday|tonight|today|this (?:week|weekend))\b|\bwhat to watch\s*$|\bhalloween watch\b|\bkids'? show\b/i,
  /*
   * Paranormal Activity is a film franchise and, this autumn, a stage show on
   * a UK tour: the Lowry, York's Grand Opera House, Norwich, Bristol, then
   * Australia. The phenomenon is written in lower case in a sentence-case
   * headline ("paranormal activity found at abandoned CT hospital"); the
   * title keeps its capitals among lower-case words ("Paranormal Activity
   * brings supernatural scares to Salford's Lowry"). Title-case headlines
   * cannot be told apart that way, so they need the production's own words.
   */
  /^(?=.*\bParanormal Activity\b)(?=(?:.*?\s(?!(?:a|an|the|of|in|on|at|to|for|and|or|but|with|by|from|as|vs|is|are|was|del|de|la|le)\b)[a-z][\w'’-]*){2})/,
  /\bparanormal activity (?:\d+\b|review\b|game\b|is coming to|coming to|to hit|brings supernatural|extends|delayed|moves to|turned a|now a|production photos|[–—-] grand opera house)|^paranormal activity\s*[:|]|\bjames wan\b|\boren peli\b|\bthe marked ones\b|\bparanormal activity\b[^.]{0,40}\b(?:musical|stages|lowry|opera house|(?:uk|first ever|national|australian) tour)\b/i,
  // A journal's book reviews: "Unseen Thing: The Mulmur Hills Poltergeist, by Christopher Dodd".
  /,\s+(?:by|edited by)\s+[A-Z][\w.'’-]+(?:\s+[A-Z][\w.'’-]+){1,3}(?:,.*)?\s*$/,
  /\btrailers? (?:&|and) (?:videos|release details)\b|\(\s*(?:19|20)\d{2}\s*\)\s*trailers?\b/i,
  /\bkids'? shows?\b|\bseries opener\b|\bgladiators\b|\b'?70s action show\b|\bandre the giant\b|(?<!real ghost hunter in )\bthe witch farm\b|\bbig laughs\b|\bspeculative fiction\b|\bspec ad\b|\beditorial cartoon\b|\bjokes,? explained\b|\balpha test\b|\bbeta test\b|\brecruits players\b|\bbest film\b|\bblackmagic\b|\bso long to film\b/i,
  /\b(?:fantasy|horror|thriller|mystery|ya|paranormal|gothic|supernatural) novels?\b/i,
  // A music blog's "Artist :: Title"; the Amityville remake's cast anecdotes.
  /\s::\s|\bryan reynolds\b|\bhorror crew\b|\bparanormal prison\b/i,
  /\btime loop\b[^.]{0,60}\b(?:stars? as|stars in|drama|debut)\b|\b(?:stars? as|drama)\b[^.]{0,60}\btime loop\b/i,
  // Netflix's In a Holidaze: "a Christmas time loop romance" is a genre, not a claim.
  /\b(?:christmas|holiday) time loop\b|\btime loop (?:romance|romcom|rom-com|comedy)\b|\bin a holidaze\b/i,
  /*
   * Apple TV's Dark Matter ran its second season through the archive window:
   * 97 recaps, finale explainers and cast interviews, every one of them filed
   * under physics. Cassini's "Grand Finale" is the only finale that is science.
   */
  /\bdark matter\b(?=[^.]{0,40}\b(?:(?<!grand )finales?|seasons?|s\d\b|episodes?|apple tv)\b)|\b(?:(?<!grand )finales?|apple tv)\b[^.]{0,60}\bdark matter\b|\bstream dark matter\b|\bdaniela'?s death\b/i,
  /(?<!grand )\bfinales?\b/i,
  /\basteroid city\b|[‘'"“]asteroid[’'"”] world premiere\b|\basteroid lily\b|\btank-vs-asteroid\b|\bpreuzmite\b|\bfree download and play\b|\bballad of\b|\btype beat\b|\bmutation guide\b/i,
];

/**
 * Off-beat: the beat word belongs to something else, or the beat is being
 * sold rather than reported. "Procure Space ETF (NASDAQ: UFO)", "Norco
 * Bigfoot 2 for sale", "Raleigh Aaro girls soccer" — and a drinks brand's
 * million-dollar bounty, a tourism board's trail. Hidden from the site.
 */
const OFFBEAT: RegExp[] = [
  /\b(?:stock|share) prices?\b/i,
  /\bstocks?\b(?! footage)/i,
  /\b(?:etfs?|nasdaq|nyse|tsx|asx|lse|otc markets?|market cap|dividends?|earnings|valuation|financial ratios?|analyst (?:blog|ratings?|forecast)|price (?:forecast|target)|should you buy|buy or sell|ticker)\b/i,
  /\b(?:ltd|inc|corp|plc|gmbh|llc)\.?\b/i,
  /\b(?:digital marketing|press release|investor relations|quarterly results|q[1-4] results|ipo)\b/i,
  /\bfor sale\b/i,
  /\b(?:deal alert|coupon|discount code|promo code|% off|lowest price|price drop|black friday|prime day|labor day (?:sale|deals?)|best deals?)\b/i,
  /\b(?:smartphone|camera module|device design|leaked design|specs? leak|firmware|android devices?|iphone \d+|galaxy s\d+|iqoo|xiaomi|oneplus|realme|patch \d|patch notes|mmr|meta guide|codes \(|\(codes\)|redeem codes?|cards? guide|tier list)\b/i,
  /*
   * Sport. Golf borrows the beat harder than the rest of it: a Solheim Cup
   * preview ran as "Close encounters of the golfing kind", GolfWRX files
   * "WITB" gear posts, and the Thunderbird Collegiate is a college fixture.
   * The tournament names are here because those headlines need not say golf.
   * "Bogey" is not, and must not be: on this beat it is a radar contact.
   */
  /\b(?:wrestling|folkstyle|soccer|football|basketball|hockey|baseball|volleyball|lacrosse|rugby|cricket|golf(?:ers?|ing)?|dinghy|dinghies|regattas?|sailing club|yacht club|nfl|nba|nhl|mlb|ncaa|pga|lpga|ryder cup|solheim cup|witb|tee times?|bullpups|varsity|junior varsity|prep (?:girls|boys)|high school (?:girls|boys)|box score|final score|touchdown|playoffs?)\b/i,
  // Crypto spam rides any phrase with a future in it. "Time Traveler: If You
  // Don't Have An XRP Wallet, You Have Less Than 72 Hours" arrived on the new
  // temporal query the first time it ran. "blockchain" and "nft" are not
  // here: they are policy words too, and cost a real US disclosure story.
  /\b(?:crypto|bitcoin|ethereum|xrp|solana|dogecoin|altcoins?|memecoins?|token presale|airdrops?)\b/i,
  /*
   * Enterprise technology PR. The science beat's quantum query is 45 of its
   * first 235 headlines and about half were commerce rather than physics:
   * IonQ's Superion product line, D-Wave's definitive agreement with the
   * Commerce Department, an IBM innovation hub, "for banks, quantum computing
   * is both a threat to security and a chance to build resilience". The
   * physics keeps its own vocabulary — qubit, superconductor, tunneling,
   * dilution fridge — so this only has to name the commerce, and no vendor is
   * listed by name: IonQ publishes real results too.
   */
  /\b(?:product lines?|definitive agreements?|go[- ]to[- ]market|enterprise customers?|innovation hubs?|business value|expensive guesswork|whether to invest|q-day|data breach|cybersecurity|smart buildings?|tech boom|patenting|threat to security|data cent(?:er|re)s?|defen[cs]e deals?)\b/i,
  // A supernova is also a yacht, a trainer and an energy drink — and, on the
  // first live ingest, a sailing dinghy class racing at Loch Lomond. The star
  // is qualified in TOPIC_RULES; these are the objects that borrow the name.
  /\b(?:yachts?|superyachts?|trainers? \(|energy drinks?)\b/i,
  /\b(?:cabin crew|flight attendants?|pilots?) union\b/i,
  /\blufthansa\b/i,
  /\b(?:coolers?|tumblers?|drinkware|water bottles?|rambler)\b/i,
  /*
   * A beat word that is a company. UAP is a Bangladeshi university and a Kenyan
   * insurer, Yowie is an ASX confectioner, UFO is two separate tickers. Their
   * results announcements arrive on the beat every quarter, forever.
   */
  /\b(?:revenue|net loss|net income|full[- ]year results|fy\d{2}\b|h[12] results|narrows loss|shareholders?|price dynamics|execution-aware)\b/i,
  /\bsecures?\s+(?:a\$|us\$|\$|£|€)?[\d.]+\s*(?:million|billion|m\b|bn\b)/i,
  /*
   * UAP is a busy acronym. It is UAP Inc in Canada and UAP-Old Mutual in
   * Kenya, the United Architects of the Philippines in Bacolod and in Oman, a
   * pharmacy school, India's Unlawful Activities Prevention Act, and the
   * Uzbekistan-Afghanistan-Pakistan railway. AARO likewise is a Canadian
   * automotive association, a UK accounting firm, a Nigerian politician and
   * at least four Finnish footballers.
   */
  /\buap[\s-](?:old mutual|holdings|group|insurance|towers|railway|act\b|reach\b|inc\b|bacolod|azucar|oman)\b|\buap\b[^.]{0,45}\b(?:architects?|pharmacists?|hospital planning|heritage foundation|healthcare rates|lease reporting|accounting|marks (?:a )?decade|anniversary)\b/i,
  /^uap\s+(?:honours?|honors?|celebrates?|announces?|launches?|partners?|reports?|appoints?)/i,
  /\baaro[\s-](?:meta|canada|group|angerpuro|hakulinen|heiskanen|nyholm|t[öo]rnblom|joonatan)\b|\bby aaro\b/i,
  // A sports-statistics page. These arrive by the dozen when a player shares
  // a name with the beat.
  /\bplayer profile\b|\bstats by competition\b|\bpenalty goals\b|\(detailed view\)|\bibjjf\b|\bno-?gi\b/i,
  /\b(?:betting odds|sportsbook|wagers?|payouts?)\b|\bodds\b[^.]{0,20}\bbets?\b/i,
  /*
   * A beat word that is a product. Ritchey's Bigfoot is a bicycle, Squier's
   * Paranormal a guitar, Rocket Lab's GHOST a launcher, and a Thunderbird is
   * usually a motorbike.
   */
  /\b(?:pedals?|handlebars?|drivetrain|groupset|derailleur|seatpost|frameset|crankset|hardtail)\b/i,
  /\b(?:squier|telecaster|stratocaster|signature guitar|fender launches)\b/i,
  // A colourway. New Balance's 990v4 "Navy/Meteorite" reached the science beat
  // four times; the shoe is the only thing in the archive made of nubuck.
  /\b(?:new balance|sneakers?|colou?rways?|nubuck)\b/i,
  /\b(?:royal enfield|harley davidson|bobber|thunderbird \d{3}|\d{3,4}\s?cc)\b/i,
  /\b(?:launch system|launch vehicle|portable launch)\b/i,
  /*
   * A cash offer to the public. Hard Mountain Dew's $1M for proof of Bigfoot
   * ran on 33 outlets in two days and outscored every sighting on the site —
   * and only three of the 33 headlines said "bounty", so the rule has to
   * catch the offer rather than the word. The amount and what it is for are
   * the only things every version of it shares. Matched against the whole
   * archive it finds that campaign and nothing else.
   */
  /(?:(?:\$|£|€|us\$|a\$)\s?[\d.,]+\s*(?:million|billion|m\b|bn\b|k\b)?|\b[\d.,]+\s*(?:million|billion)\s*dollars?)[^.]{0,60}\b(?:proofs?|proves?|proving|prove|bount(?:y|ies)|rewards?|evidence|find|finding|catch|capture)\b/i,
  /\b(?:proofs?|proves?|proving|prove|bount(?:y|ies)|rewards?|evidence|find|finding|catch|capture)\b[^.]{0,60}(?:(?:\$|£|€|us\$|a\$)\s?[\d.,]+\s*(?:million|billion|m\b|bn\b|k\b)?|\b[\d.,]+\s*(?:million|billion)\s*dollars?)/i,
  /\b(?:sweepstakes?|giveaways?|prize draws?|enter to win|(?:new|cash|free|more) prizes|fun and prizes)\b/i,
  /*
   * A tourism trail is an itinerary a visitors bureau is marketing, not a
   * place something happened. One West Virginia Paranormal Trail produced
   * seventeen stories about its own new stop, and Connecticut's Haunted
   * History Trail a dozen more about its launch. A haunted hayride stays an
   * `attraction` and stays visible; this is the campaign around one.
   */
  /\b(?:paranormal|haunted history|ghost|ghost[- ]hunting|cryptid|folklore) trails?\b/i,
  /\b(?:ghost|cryptid|paranormal|dark|spooky) tourism\b/i,
  /\bdigital passports?\b/i,
  // A beat word that is a building. Fort Worth's convention centre arena has
  // been the "Flying Saucer" for 58 years, and its demolition surfaced as a
  // UFO story the moment the promotions above stopped outranking it.
  /\b(?:arena|coliseum|amphitheat(?:er|re)|convention cent(?:er|re)|civic cent(?:er|re))\b/i,
  // Ogopogo is a ski patrol zone at Big White as well as a lake monster, and
  // the zone wins its division awards every year. A patrol is not a sighting.
  /\bski patrol(?:s|lers?)?\b/i,
  /*
   * More beat words over doors and in other people's names. Yowie is an ASX
   * company, a Sydney suburb and a Canberra columnist (Tim the Yowie Man);
   * Flying Saucer is a Texas beer hall and a Houston pie company; the Bigfoot
   * Trail is a hiking route through the Klamath Mountains; Clairvoyance is a
   * Stardock AI product and a pair of THIEAUDIO earphones; Telepathy is
   * Neuralink's brain chip; Time Slip is a Louisville theatre company.
   */
  /\byowie (?:group|bay|man)\b|\btim the yowie\b/i,
  /\bflying saucer (?:pie|draught|emporium|presents|bar|restaurant|beer|pizza|cafe|diner|company)\b/i,
  /\bbigfoot trail\b/i,
  /\b(?:stardock|thieaudio|clairvoyance ai|clairvoyance mk\s?\w*)\b|\biems\b/i,
  /\bneuralink\b/i,
  /\btime slip (?:theatre|theater)\b/i,
  /\bbugatti\b/i,
  // Merchandise: a library card, a pop-up store, a fridge-magnet set, a gadget
  // with a price on it.
  /\blibrary cards?\b|\bpop-?up (?:store|shop|cafe)\b|\bmagnet set\b|\(\d+ designs?\b/i,
  /[£$€]\d+(?:\.\d+)?\s+(?:[\w-]+\s+){0,3}(?:gadgets?|kits?|toys?|backpacks?|lamps?)\b/i,
  // Weather pages for Sasquatch Mountain Resort and Wendigo Lake.
  /\bcurrent weather\b/i,
  // Racing: Wendigo runs over fences, Kid in The Meteorite on the flat.
  /\b(?:raceday|race day|feature race|grand national|sky sports racing|four-timer|lowers? (?:the )?colours|ownership shares|racing post|third time luck\w*)\b/i,
  // Sport by its metaphors: Duke's "exorcism" of UConn, a comet win streak.
  /\bgame day\s*#?\s*\d+\b|\bexacts? revenge\b|\brejuvenat\w+ (?:its |their )?season\b|\bwin(?:ning)? streak\b/i,
  /\bmarket data\b/i,
  // A token's price page: Cryptid (CID/USD), Neutrino Index (XTN/USD), UFO Gaming.
  /\bprice today\b|\(\w+\/usd\)/i,
  /*
   * UFO as a shape, a style or a brand rather than a sighting: Bob Hope's UFO
   * House, an Amazon UFO cat bed, UFO Jeans, a UFO-themed mural in Salina,
   * UFO-shaped burgers, a UFO-inspired e-SUV, and UFO Moviez, an Indian cinema
   * chain whose share price files every trading day. "Mysterious UFO shaped
   * like a pill" is a sighting and is untouched: the shape has to belong to a
   * house, a burger or a cloud.
   */
  /\bufo[- ](?:style|styled|themed|inspired)\b/i,
  /\bufo[- ]shaped (?:house|homes?|mansion|building|burgers?|sandwich|restaurant|cafe|bed|lamp|car|e?-?suv|cloud|supercell|thunderstorm|structure|pastry|tarts?|bowl|chair|pool)\b/i,
  /\bufo (?:jeans|cat beds?|gaming|moviez|multiplexes|php|system aims|tarts|circus|installation)\b|['‘]?\bufo house\b/i,
  /*
   * Viral family-drama copy, syndicated by the hundred: "My Mother-Law Ruined
   * Our Honeymoon, Then a Strange Noise Upstairs…", "Teen's Secret Gets
   * Exposed After Parent Finds A Strange Object". The strange noise is the
   * hook, not the subject.
   */
  /\b(?:ruined (?:our|my) (?:honeymoon|wedding)|teen'?s secret|baby suddenly|parent finds|mom shares what|dad shares what)\b/i,
  /*
   * Merchandise. West Virginia's DMV put the Mothman and the Flatwoods
   * Monster on a licence plate and the USPS is putting cryptids on stamps in
   * 2027; between them that is 73 headlines about plate sales and stamp
   * designs, two of which reached the front page. A plate is not a sighting.
   * Bare "DMV" is not here: in American weather copy it is Washington,
   * Maryland and Virginia, and a meteor shower is visible over it.
   */
  /\b(?:licen[cs]e|number|vanity|sample) plates?\b|\bplate (?:sales|design)\b/i,
  /\b(?:postage|postal|usps|forever) stamps?\b|\bstamps?\b[^.]{0,30}\b(?:usps|postal service|philatel\w+)\b|\b(?:usps|postal service)\b[^.]{0,30}\bstamps?\b/i,
  // Wendigo is a steeplechaser with a Coral Gold Cup entry. Racecourse is not
  // here: Chepstow is Wales' most haunted one, and that is a real story.
  /\b(?:coral gold cup|handicap chase|jockey|racecard|steeplechase|gelding|bookmakers?|handicapper)\b/i,
  // A beat word that is a company name. Sasquatch Resources buying a mineral
  // property on Vancouver Island filed eleven times. Not "capital", "group"
  // or "media": Washington is America's Bigfoot capital and that is beat news.
  /\b(?:bigfoot|sasquatch|yeti|mothman|nessie|ufo|uap|aaro|poltergeist|apparition|phantom|thunderbird|wendigo|cryptid|skinwalker)\s+(?:resources|minerals|mining|logistics|technologies|industries|holdings|ventures|partners|labs|systems|solutions|enterprises)\b/i,
  // A seismograph bulletin. Yonaguni-jima is the island off the underwater
  // monument, and Bigfoot is a town in Texas; a bot files every tremor near
  // either of them.
  /\bmag\.?\s*\d\.\d\b|\bmagnitude \d(?:\.\d)? earthquake\b/i,
  // An obituary. The archive holds three for a James Webb who was not a
  // telescope, two for a Duane Stout nicknamed Bigfoot, one for an Anissa
  // Hamrick called Nessie, and one filed from Bigfoot, Texas.
  /\bobituar(?:y|ies)\b/i,
  /\bon sale for\s*[$£€]\d/i,
  /\b(?:bet365|draftkings|fanduel|paddy power|william hill|ladbrokes|betfair)\b/i,
  // A beat word over a door. Sunken City Brewery, Bigfoot Bakery, Apparition
  // Coffee — the same failure as Sasquatch Resources, one street down.
  /\b(?:bigfoot|sasquatch|yeti|mothman|nessie|sunken city|poltergeist|apparition|phantom|thunderbird|wendigo|cryptid|skinwalker|atlantis)\s+(?:brewing|brewer(?:y|ies)|distiller(?:y|ies)|taproom|winery|cider|coffee|bakery|diner|tavern|inn|motel)\b/i,
  /\b(?:ad|advert|commercial) (?:campaigns?|films?|spots?|brings?|features?|stars)\b/i,
  // AARO is the Pentagon office and also a Canadian trade association that runs
  // a charity golf day. A fundraising total is never a beat story.
  /\brais(?:e|es|ed|ing) (?:a\$|us\$|\$|£|€)[\d,.]+/i,
  /*
   * Round two of names that are not the beat. Wendigo is a Jamie Snowden
   * chaser bound for the Coral Gold Cup; the Northwest Bigfoot Battle is a
   * folkstyle wrestling tour stop whose mat-by-mat replays arrive twenty at a
   * time; Yowie Group is an ASX chocolate company; Mount Chiliad is a GTA
   * map; Bigfoot RV, Bigfoot Culture and Bigfoot Books and Brews are shops.
   */
  /\bwendigo\b(?=[^.]{0,60}\b(?:snowden|carlisle|newbury|gold cup|hurdles?|handicap chase|novice|trainer|jockey|raceday|colin parker|cheltenham|haydock)\b)|\b(?:snowden|carlisle)\b[^.]{0,40}\bwendigo\b/i,
  /\bbigfoot battle\b|^replay: mat \d+/i,
  /\byowie\b[^.]{0,60}\b(?:placement|lead managers|a\$|asx|quarterly|half[- ]year|annual report|chocolate)\b/i,
  /\bmount chiliad\b|\bgta'?s (?:oddest |weirdest |strangest |biggest )?(?:myths?|mysteries|easter eggs?|secrets)\b/i,
  /\bbigfoot (?:books and brews|rv|culture|brewing|brewery|coffee|bbq|bar|tavern|pizza|outfitters|lodge)\b|\bbigfoot erotica\b|\bgolden wrench\b|\bcurling\b|\bbonspiel\b|\bcanelo\b/i,
  /\bsmall business\b|\bstorefront\b|\bskate ?decks?\b|\bcostume ever\b|\bmedicare\b|\bword of the day\b|\bmorning bid\b|\b[a-z0-9-]+\.(?:io|app)\b/i,
  /\b(?:kittens?|puppies|puppy)\b|\bfurry friday\b|\bmeet \w+ the (?:cat|dog)\b/i,
  // A social profile or post rather than a story: "Professor Avi Loeb (@ProfAviLoeb) on X".
  /\(@\w+\)/,
  /*
   * Products and companies named for the sky. Meteorite is a watch dial (Armin
   * Strom, Davosa, Knis, Rolex), an Air Jordan colourway and a Group 1 race at
   * Cranbourne; Black Hole is a trance label, a Patagonia duffel and a Peacock
   * tourbillon; Dark Matter Technologies writes mortgage software; Antimatter
   * is an Armada ski, a keyboard switch and a token with a price page.
   */
  /\bmeteorite[- ]dials?\b|\bmeteorite watch(?:es)?\b|\b(?:its|a|the) dial\b[^.]{0,40}\bmeteorite\b|\bmeteorite\b[^.]{0,80}\b(?:gmt|calibre|automatic watch|inlays?|limited[- ]edition|collector pieces|knife|release date)\b|\b(?:watchmaker|gmt|calibre|limited[- ]edition|collector pieces|air jordan|rolex|armin strom|guerlain|davosa|formex|knis|caviar|torch lighter)\b[^.]{0,80}\bmeteorite\b/i,
  /\btourbillon\b|\bguilloch\w+|\bduffel\b|\bformex\b|\bessence ceramica\b|\bmuc-off\b|\bchain lube\b|\bhoka\b|\bair jordan\b|\barmada antimatter\b|\bantimatter by flux\b|\bmissile switch\b|\bblack hole recordings\b|\bout on black hole\b|\bblack hole of joy\b|\bnordvpn\b/i,
  /\bkid in the meteorite\b|\bjigsaw meteorite\b|\bmeteorite glory\b|\bthe meteorite 20\d\d\b|\bmeteorite 20\d\d:|\b(?:off to|field for) the meteorite\b|\bmeteorite in first of three\b|\bcan rock meteorite\b|\bmeteorite\b[^.]{0,50}\b(?:horse betting|cranbourne)\b|\bcranbourne\b[^.]{0,50}\bmeteorite\b|\barkansaw kid\b|\$1 ?m(?:illion)? meteorite\b|\bthird time'?s? (?:a charm|lucky|luck) for [^.]{0,30}\bmeteorite\b/i,
  /\bdark matter (?:buys|technologies|and servicelink)\b|\bdark matter,\s*servicelink\b|\bservicelink\b|\bdark matter berlin\b/i,
  /\btokenomics\b|\bmarket ?cap\b|\bprice prediction\b|\blive charts\b/i,
  /*
   * UFO as a brand, a pun or an acronym, round three: GravaStar's "UFO Hall
   * Effect" keyboard switches, Anker's MagSafe UFO charger, a Ludwig UFO snare
   * case, MicroPort's UFO Spark neurostimulator, Ghana's UFO party president,
   * Nissin's Black UFO noodles, "uniformed flying officer", a Futuro house for
   * sale, a Speke pub called the Flying Saucer going under the hammer.
   */
  /\bkeyboards?\b|\bhall effect\b|\bchargers?\b|\bmagsafe\b|\banker\b|\bsnare drum\b|\bdrum case\b|\bhardshell\b|\butility club\b|\bgolfwrx\b|\bufo lamp\b/i,
  /\bufo spark\b|\bufo (?:president|commends)\b|\(ufo\) movements?\b|\bufo eric-atuanya\b|\bwinding-uap\b|\buniformed flying officer\b|\btaste test\b|\byakisoba\b|[‘'"“]black ufo\b|\bsomething offbeat\b/i,
  /['‘]flying saucer['’] (?:airship|project)\b|\bflying saucer pub\b|\bflying saucer[- ](?:style|styled|themed|inspired)\b|\bfuturo house\b|\bsleep inside a ufo\b|\bglamping\b|\bufo mural\b|\b(?:pub|house|home|mansion|coupe|thunderbird|car|cruise)\b[^.]{0,60}\b(?:under the hammer|up for auction)\b/i,
  /\bclouds? that (?:can )?looks? like a ufo\b|\blens-shaped cloud\b/i,
  // Ford's Bronco Sasquatch package, and the Jeep built to answer it.
  /\bbronco\b|\btrailhawk\b|\bjeep\b|\bafter reconciling with\b/i,
  // A prediction market's page on whether aliens will be confirmed is a betting line.
  /\bprediction markets?\b|\bodds & prediction\b|\bpolymarket\b|\bkalshi\b|\bbetting odds\b/i,
  /*
   * The week of 30 November: a UFO synth, UFO running shoes, a UFO lighting
   * truss and high-bay fixture, the Bigfoot monster truck and travel trailer,
   * UFO Ghana and the United Filipino Organizations, Dark Matter's mortgage
   * software again, a Wendigo who is a Gold Cup chaser again, the Yowie on
   * the Loose column, "5 Things To Know In East Haven", a clairvoyance
   * evening's charity total, Baba Vanga's monthly prophecy, a Peruvian
   * restaurant called The Nazca Lines, northern-lights hotels and cruises.
   */
  /\bhigh bay\b|\bright fixture\b|\bpre-rig\b|\btruss\b|\bsynth(?:esizer)?s?\b|\b(?:running|trail|road trainer) shoes?\b|\bran in \d+ shoes\b|\$\d+ off\b|\bop-?amps?\b|\bhifi\b|\bbundle offer\b|\bmonster trucks?\b|\btravel trailers?\b|\bbigfoot trailer\b|\bbigfoot (?!(?:19|20)\d{2}\b)\d+\w*\b|\bbigfoot books\b/i,
  /\bufo (?:urges|ghana|calls on|demands)\b|\buap bpc\b|\bwad 20\d\d\b|\bkey4050\b|\bnoon year'?s eve\b|\bcotality\b|\bempower los\b|\bmortgage\b|\blenders?\b/i,
  // Thailand's UFO-shaped pulpit. A monk with a crash fragment is a claim and stays.
  /^(?=.*\bufo\b)(?!.*\b(?:crash|object|sighting|spotted|claims?)\b).*\b(?:monks?|buddha|buddhis\w+|temple|dharma|sermons?|pulpit)\b/i,
  /\bthings to know in\b|\bpostcard from\b|\bwhat'?s on in\b|\byowie on the loose\b|\bweather alert\b|\bbaba vanga\b/i,
  /\bculinary\b|\bperuvian kitchen\b|\bcuisine\b|\bfamiliar flavou?rs\b|\bgetting there\b|\bwhat to see\b|\bnorthern lights\b[^.]{0,60}\b(?:hotels?|cruises?|resorts?|lodges?|igloos?|vacations?|trips?)\b|\b(?:hotels?|cruises?|resorts?)\b[^.]{0,60}\bnorthern lights\b|\bbest places to (?:go|stay|travel|visit)\b|\bbucket[- ]list\b|\bwhere to stay\b/i,
  /\brais\w* (?:a )?(?:record |over |more than |nearly |almost )(?:a\$|us\$|\$|£|€)[\d,.]+|\b(?:annual|holiday) donation\b|\bmakes (?:a |an )?donation\b|\bfor (?:\w+ )?charity\b|\bcharity (?:night|evening|event|walk|ball)\b/i,
  /\bwendigo\b[^.]{0,60}\b(?:aintree|racing|owners|primed|gold standard|under the spotlight)\b|\b(?:what we learned|racing)\b[^.]{0,60}\bwendigo\b/i,
  // "Bigfoot" as a nickname, and as newsroom slang for a star reporter.
  /\b[A-Z][a-z]+(?: [A-Z]\.)? ["“]Bigfoot["”] [A-Z][a-z]+/,
  /\bwashington post bigfoot\b|\bbigfoot bob woodward\b|\breform uk\b|\bkemi badenoch\b/i,
  // Digests and columns that list the week: "From Bigfoot files to a bestseller, a SWAT standoff and a 42-mile chase".
  /^from [^,]{3,40} to [^,]{3,40}, (?:a|an) |\bpublisher'?s commentary\b|\bmobile studio\b|\btom friedman'?s ufo\b|\bstudio detritus\b|\bface of halloween\b/i,
  /^(?!.*\b(?:claims?|speculation|aliens?|craft|cloaked|sightings?|theor\w+)\b).*\bsaucer of a cloud\b/i,
  // "Police Log Highlights: Wu-Tang claims, Cheesed Cars and Ghost Hunting" lists the week;
  // a blotter item about ghost hunters in a cemetery is a story and stays.
  /\bpolice (?:log|blotter) highlights\b/i,
  // A competition: "Win £200 of M&S Christmas goodies with The Warren Collection" (a Belfast recruiter).
  /^win (?:a |an |£|\$|€)|\bgiveaway\b|\bgoodies\b/i,
  // A digest of a dozen items mentions an exorcism the way it mentions Puebla.
  /^(?:[^,]+,){8,}/,
  /\brolls-royce\b|\bgolden retrievers?\b|\bregulatory dark matter\b/i,
  // Two hashtags make a clip caption: "Orb ufo uap takes off at high rate of speed #uap #uaps".
  /#[\p{L}\p{N}_]+[^#]*#[\p{L}\p{N}_]+/u,
  /*
   * Market copy. UFO is a ticker three times over (Procure Space ETF, Alien
   * Metals on AIM, UFO Moviez on the NSE) and quantum computing is a sector
   * with ETFs, so share moves, results and "seasonal returns charts" file
   * daily under beat words.
   */
  /\b(?:q[1-4]\s?fy\d{2}|h[12]\s?fy\d{2}|h[12] (?:loss|profit|results)|net (?:profit|loss)|seasonal returns|trading window|stake (?:falls|rises)|lead managers|proposed placement)\b|\b(?:nse|asx|nyse|nasdaq|lse|tsx):\s?[a-z]{2,5}\b|\(\w{2,6}\.(?:ns|l|ax|to|bo)\)/i,
  /\bsamsung\b|\bgalaxy (?:a|s|z)\d{1,3}\b|\bgalaxy (?:watch|tab|buds|fold|flip|ring|phones?)\b/i,
  // Sport that names nothing: the Raiders' "Black Hole" end zone, Austin
  // Riley's three-run homer "exorcism", a Patriots QB's favourite cryptid.
  /\b(?:qb|quarterbacks?|nlwcs?|nlcs|alcs|nlds|alds|inactives|big ten|broncos|seahawks|49ers|dodgers|phillies)\b|\b(?:\d-run|two-run|three-run|solo|huge|go-ahead|walk-off|leadoff) homers?\b|(?<!tomb |grave )\braiders\b/i,
  // A lenticular cloud is weather. One that "sparks claims of a cloaked alien
  // craft" is a UFO story and stays.
  /^(?!.*\b(?:claims?|speculation|aliens?|craft|cloaked|sightings?|theor\w+)\b).*\b(?:flying saucer|ufo|ufo-like|saucer-shaped|lenticular) clouds?\b/i,
];

export function isOffbeat(title: string): boolean {
  return OFFBEAT.some((re) => re.test(title));
}

/**
 * Which rules a headline trips, for auditing: each entertainment and offbeat
 * pattern that matches, as its source. Not used by the pipeline.
 */
export function explainFlags(title: string): { flag: "entertainment" | "offbeat"; rule: string }[] {
  return [
    ...ENTERTAINMENT.filter((re) => re.test(title)).map((re) => ({ flag: "entertainment" as const, rule: re.source })),
    ...(OFF_TOPIC.test(title) ? [{ flag: "entertainment" as const, rule: OFF_TOPIC.source }] : []),
    ...OFFBEAT.filter((re) => re.test(title)).map((re) => ({ flag: "offbeat" as const, rule: re.source })),
  ];
}

const ATTRACTION =
  /\b(haunted (?:house|houses|attraction|attractions|trail|trails|hayride|maze|mansion tickets)|halloween (?:event|events|attraction|attractions)|ghost tours?|escape rooms?|theme parks?|scare (?:zone|zones|actors?)|fright fest|spirit halloween|halloween horror nights)\b/i;

/**
 * A convention, festival, expo or contest about the beat.
 *
 * These are the single most repetitive thing on the wire: one Exeter UFO
 * Festival generated eight separate stories about its own schedule. The event
 * is not a report from the event.
 *
 * The exception is a headline that carries an actual claim rather than
 * logistics — a witness account given at a festival is still a witness
 * account, and the niece of the Hill abduction couple speaking about 1961 is
 * worth more than the vendor list that surrounds it.
 */
const GATHERING =
  /\b(?:festival|fest|convention|expo|symposium|conclave|jamboree|comic[- ]?con|parade|gala|county fair|state fair|meet-?up|camp-?out|calling contest|conference|vendors?|tickets?|line-?up|registration|attendees?|keynote|speaks at|guest speakers?|cirque|horror-themed circus|las vegas show|touring show|immersive (?:event|experience)|(?:cryptid|bigfoot|ufo|paranormal|ghost|monster|para|scare|mysti)[- ]?con|(?:speech|lecture|talk) (?:titled|entitled)|chapter meetings?|monthly meetings?|ufo days|(?:bigfoot|ufo|ghost|monster|cryptid) bash|star part(?:y|ies)|astronomy night|stargazing (?:night|event|party)|workshop)\b/i;

/** A claim reported from the event, rather than the event's own housekeeping. */
const GATHERING_NEWSWORTHY =
  /\b(?:sighting|encounter(?:ed|s)?|spotted|saw\b|witness(?:ed|es)?|footage|new evidence|testimon\w+|reveals?|claim(?:s|ed)|hearings?|congress|senate|subcommittee|committee|pentagon)\b/i;

export function isGathering(title: string): boolean {
  if (!GATHERING.test(title)) return false;
  // A book launched at the event is the event's merchandise. "Turns her Bigfoot
  // sighting into books" names a sighting but is reporting a book.
  if (/\binto (?:a )?books?\b|\bbook (?:launch|signing)\b/i.test(title)) return true;
  return !GATHERING_NEWSWORTHY.test(title);
}

/**
 * Perennial service copy: "The 10 most haunted hotels in America, ranked",
 * "5 Haunted Places to Visit". Genuinely about the beat, and genuinely not
 * news — the same listicles are rewritten every autumn and, being fresh and
 * widely syndicated, they crowd out actual events.
 *
 * A contest, award or nomination is an event even when its name is a
 * superlative, so EVENT_TITLE clears them first: a hotel *nominated* for "Best
 * Haunted Hotel" is a story. The digit guard keeps "1,000 Haunted Objects"
 * from reading as a listicle of 1,000 items.
 */
const EVENT_TITLE = /\b(?:nominat\w*|contest|awards?|wins|won|voted|shortlist\w*|finalists?|crowned|named)\b/i;

const ROUNDUP: RegExp[] = [
  /(?<![\d,])\d{1,2}(?![\d,])\s+(?:of\s+the\s+)?(?:most|best|worst|scariest|creepiest|spookiest|weirdest|strangest|eeriest|haunted|creepy|spooky|terrifying|chilling|bizarre|unexplained|mysterious)\b/i,
  /\b(?:top|best)\s+(?<![\d,])\d{1,2}(?![\d,])\b/i,
  /\b(?:the\s+)?(?:most|best|scariest|creepiest|spookiest)\s+haunted\s+(?:places?|spots?|hotels?|towns?|cities|roads?|destinations?|pubs?|castles?|buildings?|houses?)\b/i,
  /\b(?:places?|spots?|destinations?|towns?|hotels?|sites?|ruins?)\s+(?:to\s+(?:visit|stay|explore|see)|you\s+(?:can|should|must)|(?:that\s+)?every[^.]{0,28}?(?:should|must|need to)\s+(?:visit|see|explore))\b/i,
  /,\s*ranked\b/i,
];

export function isRoundup(title: string): boolean {
  return !EVENT_TITLE.test(title) && ROUNDUP.some((r) => r.test(title));
}

/**
 * An organisation talking about itself: a researcher's podcast appearance, a
 * webinar, a call for papers, an artist talk. Scholarly feeds carry a lot of
 * this, and it was three of the seven official-tier stories on the site.
 *
 * Deliberately narrow. "to speak at" is NOT here: "Niece of N.H. couple famous
 * for alien abduction story to speak at Exeter UFO Festival" is a real story,
 * and it was a front-page one.
 */
const NOTICE =
  /\b(?:featured on|appears? on|presents? (?:on|at)\b|podcast feature|artist talk|webinar|call for papers|registration (?:is )?open|save the date|annual (?:meeting|conference)|newsletter|now accepting|join us|tickets? (?:are )?(?:on sale|available)|in memoriam)\b/i;

export function isNotice(title: string): boolean {
  return NOTICE.test(title);
}

/**
 * Not paranormal news under any reading: serialized fiction and its fandom.
 * "reincarnation" and "possession" alone pull in whole anime seasons. Dropped
 * at ingest so they never reach the archive.
 */
const OFF_TOPIC = /\b(anime|manga|isekai|manhwa|webtoon|light novel|k-?drama|episode \d+|ep\.? ?\d+|chapter \d+|season \d+ episode)\b/i;

export function isOffTopic(title: string): boolean {
  return OFF_TOPIC.test(title);
}

export function isEntertainmentTitle(title: string): boolean {
  return ENTERTAINMENT.some((re) => re.test(title));
}

/** Headline-only flags. Publisher-based signals are added in normalize.ts. */
/**
 * A headline that names nothing from any beat. The story reached the site
 * because a search matched its body, or because its source declares a beat for
 * everything it publishes — neither of which is evidence about this headline.
 */
export function namesNoBeat(title: string): boolean {
  return classifyTopics(title).length === 0;
}

export function classifyFlags(title: string): Flag[] {
  const out: Flag[] = [];
  if (isEntertainmentTitle(title) || isOffTopic(title)) out.push("entertainment");
  if (isOffbeat(title)) out.push("offbeat");
  if (ATTRACTION.test(title)) out.push("attraction");
  if (isGathering(title)) out.push("gathering");
  if (isRoundup(title)) out.push("roundup");
  if (isNotice(title)) out.push("notice");
  return out;
}
