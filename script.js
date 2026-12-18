(() => {
  const DINOSAURS = [
    {
      id: "01",
      name: "Rajasaurus narmadensis",
      shortName: "Rajasaurus",
      group: "Abelisaurid Theropod",
      era: "Late Cretaceous (~67 Ma)",
      eraKey: "cretaceous",
      region: "Narmada Valley, Gujarat",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~6.6 – 9 m",
      weight: "~1.5 – 3 tons",
      named: "Wilson et al., 2003",
      fossils: "Partial skull, braincase, vertebrae, hip & hind limbs",
      mapPos: { x: 24.5, y: 49.5 },
      image: "assets/dinosaurs/01-rajasaurus-narmadensis.jpg",
      story:
        "Meaning 'king lizard of the Narmada', Rajasaurus was a stocky apex abelisaurid predator crowned by a single low horn on its nasal-frontal crest. Unearthed between 1982 and 1984 in Rahioli, its short deep jaws, thick neck, and heavily muscled hind limbs were built to ambush large titanosaurs.",
      habitat:
        "Semi-arid river floodplains and chalky nesting terraces along the ancient Narmada drainage, bordered by early Deccan volcanic lava flows, ferns, and palms alongside Jainosaurus, Isisaurus, and Rahiolisaurus.",
      discovery:
        "Excavated in 1982–1984 by Suresh Srivastava (GSI) at Rahioli, Gujarat; formally named in 2003 by Jeffrey Wilson, Paul Sereno, and colleagues. Status: Valid genus.",
    },
    {
      id: "02",
      name: "Barapasaurus tagorei",
      shortName: "Barapasaurus",
      group: "Early Sauropod",
      era: "Early Jurassic (~190 Ma)",
      eraKey: "jurassic",
      region: "Pranhita-Godavari Basin, Telangana",
      formation: "Kota Formation",
      diet: "Herbivore",
      length: "~12 – 14 m",
      weight: "~7 tons",
      named: "Jain et al., 1975",
      fossils: "Over 300 bones from multiple individuals (no skull)",
      mapPos: { x: 43.2, y: 61.5 },
      image: "assets/dinosaurs/02-barapasaurus-tagorei.jpg",
      story:
        "Meaning 'big-legged lizard' and honoring Nobel laureate Rabindranath Tagore, Barapasaurus is one of the earliest well-preserved true sauropods on Earth. Its pillar-like limbs and hollowed dorsal vertebrae show how giant sauropods reduced weight long before the Late Jurassic.",
      habitat:
        "Lush Early Jurassic freshwater river basins and limestone-rich lakebeds surrounded by fossilized tree trunks, cycads, conifers, and ferns, shared with Kotasaurus and Dandakosaurus.",
      discovery:
        "First excavated in 1961 near Pochampalli by the Indian Statistical Institute; formally described in 1975 by Sohan Lal Jain, T.S. Kutty, Tapan Roy-Chowdhury, and Sankar Chatterjee. Status: Valid genus.",
    },
    {
      id: "03",
      name: "Isisaurus colberti",
      shortName: "Isisaurus",
      group: "Titanosaurian Sauropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Dongargaon, Maharashtra",
      formation: "Lameta Formation",
      diet: "Herbivore",
      length: "~18 m",
      weight: "~14 tons",
      named: "Jain & Bandyopadhyay, 1997",
      fossils: "Well-preserved postcranial skeleton & fossilized dung",
      mapPos: { x: 40.2, y: 57.2 },
      image: "assets/dinosaurs/03-isisaurus-colberti.jpg",
      story:
        "Named after the Indian Statistical Institute (ISI) and paleontologist Edwin Colbert, Isisaurus stood out for its tall muscular shoulders, unusually long forelimbs, and shorter, steeply angled neck. Fossilized dung (coprolites) found nearby preserves leaf fragments and ancient fungi.",
      habitat:
        "Warm seasonal lakes, horsetail marshes, and alluvial floodplains across Maharashtra and central India during the waning days of the Cretaceous, alongside Titanosaurus blanfordi.",
      discovery:
        "Recovered from Dongargaon Hill in Chandrapur district, Maharashtra; initially assigned to Titanosaurus in 1997 before receiving its own genus name in 2003. Status: Valid genus.",
    },
    {
      id: "04",
      name: "Kotasaurus yamanpalliensis",
      shortName: "Kotasaurus",
      group: "Basal Sauropod",
      era: "Early Jurassic (~195 Ma)",
      eraKey: "jurassic",
      region: "Yamanpalli, Telangana",
      formation: "Kota Formation",
      diet: "Herbivore",
      length: "~9 m",
      weight: "~2.5 tons",
      named: "Yadagiri, 1988",
      fossils: "Over 840 skeletal elements from ~12 individuals",
      mapPos: { x: 46.2, y: 62.8 },
      image: "assets/dinosaurs/04-kotasaurus-yamanpalliensis.jpg",
      story:
        "Representing a pivotal evolutionary link between slender prosauropods and towering sauropods, Kotasaurus walked on four sturdy pillar legs while retaining a relatively narrow torso, primitive hip structure, and broad spoon-shaped browsing teeth.",
      habitat:
        "Braided Early Jurassic river channels and lush tree-fern valleys of the Pranhita-Godavari trough, coexisting with Barapasaurus, early gliding lizards, and archaic mammals.",
      discovery:
        "Collected in the late 1970s near Yamanpalli, Telangana by the Geological Survey of India; formally described by P. Yadagiri in 1988 (skeleton mounted at Birla Science Museum, Hyderabad). Status: Valid genus.",
    },
    {
      id: "05",
      name: "Indosuchus raptorius",
      shortName: "Indosuchus",
      group: "Abelisaurid Theropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~7 m",
      weight: "~1.2 tons",
      named: "Huene & Matley, 1933",
      fossils: "Three partial skulls & cranial bones from Bara Simla Hill",
      mapPos: { x: 41.5, y: 46.8 },
      image: "assets/dinosaurs/05-indosuchus-raptorius.jpg",
      story:
        "Meaning 'Indian crocodile', Indosuchus featured a flattened skull roof, narrow temporal openings, and curved serrated teeth adapted for tearing flesh. Originally compared to North American tyrannosaurs in 1933, later anatomical studies linked it to Gondwanan abelisaurids.",
      habitat:
        "Wooded river valleys and titanosaur nesting grounds around ancient Jabalpur, sharing the Late Cretaceous ecosystem with Indosaurus, Laevisuchus, and Jainosaurus.",
      discovery:
        "Collected by Charles Alfred Matley between 1917 and 1922 at Bara Simla Hill, Jabalpur; named by Friedrich von Huene and Matley in 1933. Status: Historical genus (under taxonomic review).",
    },
    {
      id: "06",
      name: "Indosaurus matleyi",
      shortName: "Indosaurus",
      group: "Abelisaurid Theropod",
      era: "Late Cretaceous (~69 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~6 m",
      weight: "~700 kg",
      named: "Huene & Matley, 1933",
      fossils: "Braincase & thickened skull roof fragments",
      mapPos: { x: 44.5, y: 47.4 },
      image: "assets/dinosaurs/06-indosaurus-matleyi.jpg",
      story:
        "Distinguished by thickened orbital bones suggesting paired bony brow ridges or small horns above its eyes, Indosaurus possessed a deep, heavily reinforced braincase—showing close evolutionary ties to South America's Carnotaurus and Madagascar's Majungasaurus.",
      habitat:
        "Semi-arid floodplains and seasonal river basins punctuated by early Deccan volcanic eruptions across central India.",
      discovery:
        "Discovered in the Lameta beds of Jabalpur by C.A. Matley in the 1920s and formally described in 1933 by Huene & Matley. Status: Historical abelisaurid genus.",
    },
    {
      id: "07",
      name: "Jainosaurus septentrionalis",
      shortName: "Jainosaurus",
      group: "Titanosaurian Sauropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur & Rahioli, MP / Gujarat",
      formation: "Lameta Formation",
      diet: "Herbivore",
      length: "~18 m",
      weight: "~15 tons",
      named: "Hunt et al., 1994",
      fossils: "Braincase, humerus, ribs, and limb elements",
      mapPos: { x: 38.6, y: 48.2 },
      image: "assets/dinosaurs/07-jainosaurus-septentrionalis.jpg",
      story:
        "Named in honor of pioneering Indian paleontologist Sohan Lal Jain, Jainosaurus was a broad-chested titanosaur with massive upper arm bones and a wide-gauge stance. Its remains were originally assigned to South America's Antarctosaurus in 1933 before being recognized as distinctly Indian.",
      habitat:
        "Open riverside savannas and palm-lined floodplains stretching from Madhya Pradesh to Gujarat, where titanosaurs laid thousands of spherical Megaloolithus eggs.",
      discovery:
        "Collected at Bara Simla Hill in 1917–1920; reclassified as a separate genus by Adrian Hunt and colleagues in 1994 and revised by Wilson et al. in 2009. Status: Valid genus.",
    },
    {
      id: "08",
      name: "Alwalkeria maleriensis",
      shortName: "Alwalkeria",
      group: "Basal Saurischian",
      era: "Late Triassic (~225 Ma)",
      eraKey: "triassic",
      region: "Godavari Valley, Telangana",
      formation: "Lower Maleri Formation",
      diet: "Omnivore",
      length: "~1.5 m",
      weight: "~5 – 10 kg",
      named: "Chatterjee & Creisler, 1994",
      fossils: "Partial skull, vertebrae, femur & ankle bones",
      mapPos: { x: 41.2, y: 63.8 },
      image: "assets/dinosaurs/08-alwalkeria-maleriensis.jpg",
      story:
        "One of the oldest dinosaurs ever discovered in India, Alwalkeria was a nimble, lightweight biped whose varied front and back tooth shapes indicate an omnivorous diet of insects, small reptiles, and soft foliage. Originally named Walkeria in 1987, it was renamed to honor British paleontologist Alick Walker.",
      habitat:
        "Red-bed river floodplains of Late Triassic Gondwana long before flowering plants existed, shared with early herrerasaurians like Maleriraptor and giant amphibians.",
      discovery:
        "Collected in 1974 near Godavari Valley, Telangana by Sankar Chatterjee; named in 1987 and renamed Alwalkeria in 1994. Status: Valid (though sometimes debated as composite).",
    },
    {
      id: "09",
      name: "Laevisuchus indicus",
      shortName: "Laevisuchus",
      group: "Noasaurid Theropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~2 m",
      weight: "~25 kg",
      named: "Huene & Matley, 1933",
      fossils: "Three cervical and one dorsal vertebra",
      mapPos: { x: 43.2, y: 50.4 },
      image: "assets/dinosaurs/09-laevisuchus-indicus.jpg",
      story:
        "Meaning 'light crocodile', Laevisuchus was a swift, long-necked small predator closely allied to Madagascar's Masiakasaurus. Long thought to be a coelurid, modern comparisons of its elongated neck vertebrae revealed its true identity as a Gondwanan noasaurid.",
      habitat:
        "Dry shrubland edges, sandy river terraces, and open woodland around central India's Lameta basins beneath towering sauropods.",
      discovery:
        "Recovered from Bara Simla Hill, Jabalpur in the 1920s; named by Huene & Matley in 1933 and reidentified as a noasaurid in 2004. Status: Historically named (fragmentary).",
    },
    {
      id: "10",
      name: "Jaklapallisaurus asymmetrica",
      shortName: "Jaklapallisaurus",
      group: "Basal Sauropodomorph",
      era: "Late Triassic (~208 Ma)",
      eraKey: "triassic",
      region: "Jaklapalli, Telangana",
      formation: "Lower Dharmaram Formation",
      diet: "Herbivore",
      length: "~4 – 5 m",
      weight: "~250 kg",
      named: "Novas et al., 2011",
      fossils: "Hind limb, ankle, pelvic fragments & tail vertebrae",
      mapPos: { x: 44.8, y: 65.4 },
      image: "assets/dinosaurs/10-jaklapallisaurus-asymmetrica.jpg",
      story:
        "Named after Jaklapalli village in Telangana and its asymmetrical ankle bone, this plateosaurid-grade plant-eater could rear onto two legs to reach high conifer needles while walking comfortably on all fours when browsing low ferns.",
      habitat:
        "Conifer-shaded Late Triassic river valleys of southern India alongside Nambalia, early turtles, and predatory archosaurs.",
      discovery:
        "Excavated in the Pranhita-Godavari Basin by the Indian Statistical Institute team; formally named in 2011 by Fernando Novas, Martín Ezcurra, Sankar Chatterjee, and T.S. Kutty. Status: Valid genus.",
    },
    {
      id: "11",
      name: "Rahiolisaurus gujaratensis",
      shortName: "Rahiolisaurus",
      group: "Abelisaurid Theropod",
      era: "Late Cretaceous (~67 Ma)",
      eraKey: "cretaceous",
      region: "Rahioli, Gujarat",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~6 – 8 m",
      weight: "~1.5 – 2 tons",
      named: "Novas et al., 2010",
      fossils: "Multiple disassociated skeletons (at least 7 individuals)",
      mapPos: { x: 21.8, y: 47.4 },
      image: "assets/dinosaurs/11-rahiolisaurus-gujaratensis.jpg",
      story:
        "Discovered in a remarkable bonebed at Rahioli preserving at least seven individuals of varying ages, Rahiolisaurus was taller and more slender-limbed than its cousin Rajasaurus. Its multi-individual burial suggests possible group hunting or seasonal gathering.",
      habitat:
        "Prolific dinosaur nesting grounds and sandy riverbanks across eastern Gujarat, teeming with titanosaur eggs and hatchlings.",
      discovery:
        "Excavated in 1995–1997 in Kheda/Mahisagar district, Gujarat; described in 2010 by Fernando Novas, Sankar Chatterjee, Dhiraj Rudra, and P.M. Datta. Status: Valid genus.",
    },
    {
      id: "12",
      name: "Tharosaurus indicus",
      shortName: "Tharosaurus",
      group: "Dicraeosaurid Sauropod",
      era: "Middle Jurassic (~167 Ma)",
      eraKey: "jurassic",
      region: "Jaisalmer, Rajasthan",
      formation: "Jaisalmer Formation",
      diet: "Herbivore",
      length: "~10 – 12 m",
      weight: "~4 tons",
      named: "Bajpai et al., 2023",
      fossils: "Cervical, dorsal & caudal vertebrae and rib fragments",
      mapPos: { x: 17.5, y: 37.8 },
      image: "assets/dinosaurs/12-tharosaurus-indicus.jpg",
      story:
        "Named after the Thar Desert, Tharosaurus was described in 2023 as India's first dicraeosaurid—characterized by shorter necks and tall neural-spine crests along the back. Its discovery indicates diplodocoid sauropods evolved early along India's western margin.",
      habitat:
        "Warm Middle Jurassic coastal lagoons, shallow estuaries, and fern-lined shorelines bordering the ancient Tethys Ocean in western Rajasthan.",
      discovery:
        "Discovered in 2018 near Jethwai village, Jaisalmer by GSI and IIT Roorkee researchers; named in 2023 by Sunil Bajpai et al. Status: Recent discovery (taxonomic placement debated).",
    },
    {
      id: "13",
      name: "Maleriraptor kuttyi",
      shortName: "Maleriraptor",
      group: "Herrerasaurian Theropod",
      era: "Late Triassic (~220 Ma)",
      eraKey: "triassic",
      region: "Adilabad / Pranhita-Godavari, Telangana",
      formation: "Upper Maleri Formation",
      diet: "Carnivore",
      length: "~2 – 2.5 m",
      weight: "~30 – 45 kg",
      named: "Ezcurra et al., 2025",
      fossils: "Vertebrae, sacrum, ilium & pelvic remains",
      mapPos: { x: 42.5, y: 59.6 },
      image: "assets/dinosaurs/13-maleriraptor-kuttyi.jpg",
      story:
        "Named in 2025 after the Maleri Formation and Indian paleontologist T.S. Kutty, Maleriraptor was an agile, bipedal early carnivore with grasping three-fingered hands and a stiffened tail—bridging early South American herrerasaurians and later Triassic predators.",
      habitat:
        "Seasonally wet Late Triassic riverbanks and mudflats populated by early reptiles, phytosaurs, and primitive plant-eaters.",
      discovery:
        "Originally collected decades earlier near Annaram in Telangana and re-examined in 2025 by Martín Ezcurra, Saswati Bandyopadhyay, and Fernando Novas. Status: Valid genus.",
    },
    {
      id: "14",
      name: "Nambalia roychowdhurii",
      shortName: "Nambalia",
      group: "Basal Sauropodomorph",
      era: "Late Triassic (~210 Ma)",
      eraKey: "triassic",
      region: "Nambal, Telangana",
      formation: "Upper Maleri / Dharmaram Fm",
      diet: "Herbivore",
      length: "~4 m",
      weight: "~200 kg",
      named: "Novas et al., 2011",
      fossils: "Articulated hind limbs, pelvic girdle & vertebrae",
      mapPos: { x: 46.8, y: 64.5 },
      image: "assets/dinosaurs/14-nambalia-roychowdhurii.jpg",
      story:
        "Named for Nambal village and geologist Tapan Roy-Chowdhury, this basal sauropodomorph stood upright on muscular hind legs while wielding large curved thumb claws to pull down tough cycad fronds and defend against early predators.",
      habitat:
        "Subtropical Late Triassic conifer and cycad woodlands bordering braided river channels alongside Jaklapallisaurus.",
      discovery:
        "Excavated in Telangana by the Indian Statistical Institute; formally described in 2011 by Fernando Novas, Martín Ezcurra, Sankar Chatterjee, and T.S. Kutty. Status: Valid genus.",
    },
    {
      id: "15",
      name: "Lamplughsaura dharmaramensis",
      shortName: "Lamplughsaura",
      group: "Basal Sauropod",
      era: "Early Jurassic (~198 Ma)",
      eraKey: "jurassic",
      region: "Dharmaram, Telangana",
      formation: "Upper Dharmaram Formation",
      diet: "Herbivore",
      length: "~10 m",
      weight: "~3 – 4 tons",
      named: "Kutty et al., 2007",
      fossils: "Several partial skeletons including skull & limb bones",
      mapPos: { x: 40.4, y: 66.2 },
      image: "assets/dinosaurs/15-lamplughsaura-dharmaramensis.jpg",
      story:
        "Honoring British-Indian paleontology pioneer Pamela Lamplugh Robinson, Lamplughsaura was a heavily built Early Jurassic herbivore with thick column-like legs and large curved thumb claws, representing one of the earliest fully quadrupedal sauropod pioneers.",
      habitat:
        "Early Jurassic floodplains and conifer river valleys recovering in the aftermath of the end-Triassic extinction, shared with Pradhania.",
      discovery:
        "Collected in the Pranhita-Godavari Valley in the 1960s; formally named in 2007 by T.S. Kutty, Sankar Chatterjee, Peter Galton, and Paul Upchurch. Status: Valid genus.",
    },
    {
      id: "16",
      name: "Dandakosaurus indicus",
      shortName: "Dandakosaurus",
      group: "Early Theropod",
      era: "Early Jurassic (~185 Ma)",
      eraKey: "jurassic",
      region: "Yamanpalli (Dandakaranya), Telangana",
      formation: "Kota Formation",
      diet: "Carnivore",
      length: "~6 – 8 m",
      weight: "~1 ton",
      named: "Yadagiri, 1982",
      fossils: "Pubis & partial pelvic/vertebral remains",
      mapPos: { x: 45.4, y: 60.2 },
      image: "assets/dinosaurs/16-dandakosaurus-indicus.jpg",
      story:
        "Named after the ancient Dandakaranya forest region of central-south India, Dandakosaurus was a substantial Early Jurassic meat-eater—one of the very few Jurassic theropods documented from the Indian subcontinent.",
      habitat:
        "Lush Early Jurassic riverine forests and limestone-rich lake margins of the Kota basin, hunting young Kotasaurus and Barapasaurus.",
      discovery:
        "Recovered from the Kota Formation near Yamanpalli, Telangana and described in 1982 by P. Yadagiri. Status: Historically named (fragmentary; debated as ceratosaur/averostran).",
    },
    {
      id: "17",
      name: "Titanosaurus indicus",
      shortName: "Titanosaurus indicus",
      group: "Titanosaurian Sauropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Herbivore",
      length: "~12 – 15 m",
      weight: "~10 – 13 tons",
      named: "Lydekker, 1877",
      fossils: "Caudal vertebrae & femur (collected in 1828)",
      mapPos: { x: 46.2, y: 49.4 },
      image: "assets/dinosaurs/17-titanosaurus-indicus.jpg",
      story:
        "The very first dinosaur species ever scientifically named from India—and the namesake of the entire global Titanosauria group. Its ball-and-socket tail vertebrae fascinated Victorian scientists, though modern studies treat the genus itself as too fragmentary to diagnose cleanly.",
      habitat:
        "Bara Simla Hill floodplains and palm-dotted Late Cretaceous riverbanks in central India, browsed alongside Jainosaurus and hunted by Indosuchus.",
      discovery:
        "Discovered in 1828 by Captain William Henry Sleeman at Jabalpur and formally named in 1877 by Richard Lydekker. Status: Historic type species (Nomen dubium).",
    },
    {
      id: "18",
      name: "Titanosaurus blanfordi",
      shortName: "Titanosaurus blanfordi",
      group: "Titanosaurian Sauropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Pisdura, Maharashtra",
      formation: "Lameta Formation",
      diet: "Herbivore",
      length: "~14 – 16 m",
      weight: "~12 tons",
      named: "Lydekker, 1879",
      fossils: "Distinctive elongated caudal vertebrae",
      mapPos: { x: 42.4, y: 55.2 },
      image: "assets/dinosaurs/18-titanosaurus-blanfordi.jpg",
      story:
        "Named after Geological Survey of India pioneer William Thomas Blanford, this Late Cretaceous sauropod is known from distinctive elongated tail vertebrae found at Pisdura. Its fossils occur together with freshwater shells, turtle bones, and dinosaur egg fragments.",
      habitat:
        "Broad alluvial river systems and tranquil oxbow lakes of the Wardha-Pranhita valley in eastern Maharashtra prior to peak Deccan volcanism.",
      discovery:
        "Collected by W.T. Blanford at Pisdura, Maharashtra in the 1860s–1870s and named by Richard Lydekker in 1879. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "19",
      name: "Pradhania gracilis",
      shortName: "Pradhania",
      group: "Massospondylid Sauropodomorph",
      era: "Early Jurassic (~198 Ma)",
      eraKey: "jurassic",
      region: "Pranhita-Godavari Basin, Telangana",
      formation: "Upper Dharmaram Formation",
      diet: "Herbivore",
      length: "~4 – 5 m",
      weight: "~250 – 350 kg",
      named: "Kutty et al., 2007",
      fossils: "Partial skull, maxilla, teeth, vertebrae & limb elements",
      mapPos: { x: 43.0, y: 64.8 },
      image: "assets/dinosaurs/19-pradhania-gracilis.jpg",
      story:
        "Named after fossil collector D. Pradhan, this slender, agile Early Jurassic herbivore was closely related to South Africa's Massospondylus. Its elongated neck vertebrae and lightly built limbs reflect the last flourish of prosauropods before giant sauropods took over.",
      habitat:
        "Fern-carpeted Early Jurassic river valleys and conifer woodlands alongside early quadrupedal sauropods such as Lamplughsaura.",
      discovery:
        "Excavated in Telangana by the Indian Statistical Institute; formally described in 2007 by T.S. Kutty, Sankar Chatterjee, Peter Galton, and Paul Upchurch. Status: Valid genus.",
    },
    {
      id: "20",
      name: "Ceratocaudia antiqua",
      shortName: "Ceratocaudia",
      group: "Basal Macronarian Sauropod",
      era: "Early-Mid Jurassic (~175 Ma)",
      eraKey: "jurassic",
      region: "Kutch (Khadir Uplift), Gujarat",
      formation: "Kaladongar Formation",
      diet: "Herbivore",
      length: "~7 m",
      weight: "~2 – 3 tons",
      named: "Natarajan et al., 2026",
      fossils: "Over 180 bone elements (IITBR3–IITBR59) including vertebrae & limbs",
      mapPos: { x: 16.5, y: 47.0 },
      image: "assets/dinosaurs/20-ceratocaudia-antiqua.jpg",
      story:
        "Meaning 'ancient horned tail', this diminutive Jurassic macronarian sauropod possessed a unique curved horn-like crest atop its front tail vertebrae and ball-and-socket tail joints—biomechanical adaptations that enabled rapid defensive tail-whipping.",
      habitat:
        "Calm estuarine channels, coastal mudflats, and cycad-lined islands of the ancient Kachchh Basin bordering the Tethys Ocean.",
      discovery:
        "Discovered in the Khadir Uplift of Kutch, Gujarat and formally described in 2026 by Abhishek Natarajan, Suraj Bhosale, Nibedita Rakshit, and Sudipta Dasgupta (IIT Bombay). Status: Valid genus.",
    },
    {
      id: "21",
      name: "Bruhathkayosaurus matleyi",
      shortName: "Bruhathkayosaurus",
      group: "Titanosaurian Sauropod (Debated)",
      era: "Late Cretaceous (~70 Ma)",
      eraKey: "cretaceous",
      region: "Ariyalur, Tamil Nadu",
      formation: "Kallamedu Formation",
      diet: "Herbivore",
      length: "~30 – 35 m (disputed)",
      weight: "~60+ tons (disputed)",
      named: "Yadagiri & Ayyasami, 1989",
      fossils: "Giant limb & pelvic elements (weathered/lost; widely debated)",
      mapPos: { x: 41.2, y: 81.8 },
      image: "assets/dinosaurs/21-bruhathkayosaurus-matleyi.jpg",
      story:
        "Derived from Sanskrit for 'huge-bodied lizard', Bruhathkayosaurus became world-famous after a 2-meter-long reported shin bone sparked estimates rivaling the largest sauropods ever. Extreme weathering and loss of the specimen leave its exact size and identity hotly debated.",
      habitat:
        "Southern Indian coastal floodplains, braided deltas, and palm-fringed shorelines near the Late Cretaceous Bay of Bengal.",
      discovery:
        "Found in 1978 near Kallamedu village, Ariyalur, Tamil Nadu; named in 1989 by P. Yadagiri and K. Ayyasami. Status: Disputed / Nomen dubium.",
    },
    {
      id: "22",
      name: "Brachypodosaurus gravis",
      shortName: "Brachypodosaurus",
      group: "Armored Thyreophoran (Nomen Dubium)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Chota Simla, Jabalpur, MP",
      formation: "Lameta Formation",
      diet: "Herbivore",
      length: "~4 – 5 m (est.)",
      weight: "~1.5 tons (est.)",
      named: "Chakravarti, 1934",
      fossils: "Isolated heavy humerus bone from Chota Simla Hill",
      mapPos: { x: 40.4, y: 45.2 },
      image: "assets/dinosaurs/22-brachypodosaurus-gravis.jpg",
      story:
        "Meaning 'heavy short-footed lizard', Brachypodosaurus was described from a thick, stocky forelimb bone initially interpreted as an Indian stegosaur or ankylosaur. Although too fragmentary to confirm its exact family, it remains a rare clue to armored dinosaurs in India.",
      habitat:
        "Lowland cycad scrub and forested river margins around Jabalpur, sharing territory with titanosaurs and abelisaurids.",
      discovery:
        "Found at Chota Simla Hill, Jabalpur and named by D.K. Chakravarti in 1934 (revised in 1935). Status: Nomen dubium.",
    },
    {
      id: "23",
      name: "Jubbulpuria tenuis",
      shortName: "Jubbulpuria",
      group: "Noasaurid / Ceratosaurian Theropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~1.2 – 1.8 m",
      weight: "~10 – 15 kg",
      named: "Huene & Matley, 1933",
      fossils: "Two slender dorsal vertebrae from Bara Simla Hill",
      mapPos: { x: 44.8, y: 45.4 },
      image: "assets/dinosaurs/23-jubbulpuria-tenuis.jpg",
      story:
        "Named after the colonial spelling of Jabalpur, Jubbulpuria was one of India's tiniest known predatory dinosaurs—a quick, lightweight hunter built for chasing lizards, early mammals, and large insects beneath the feet of towering titanosaurs.",
      habitat:
        "Dry grassland edges, sandy river terraces, and scrubland around central India's Lameta basins alongside Laevisuchus and Compsosuchus.",
      discovery:
        "Excavated by C.A. Matley at Bara Simla Hill, Jabalpur in the 1920s; named by Friedrich von Huene and Matley in 1933. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "24",
      name: "Compsosuchus solus",
      shortName: "Compsosuchus",
      group: "Abelisauroid Theropod",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~2 m",
      weight: "~20 – 30 kg",
      named: "Huene & Matley, 1933",
      fossils: "Isolated axis (neck) vertebra",
      mapPos: { x: 47.8, y: 47.0 },
      image: "assets/dinosaurs/24-compsosuchus-solus.jpg",
      story:
        "Meaning 'pretty solitary crocodile', Compsosuchus was described from a remarkably well-sculpted neck vertebra found in Jabalpur. Initially grouped with tiny Jurassic compsognathids, modern researchers place it among small Gondwanan abelisauroids.",
      habitat:
        "Warm seasonal floodplains and sandstone riverbanks populated by small reptiles, frogs, and diverse Cretaceous theropods.",
      discovery:
        "Collected at Bara Simla Hill, Jabalpur by C.A. Matley and described by Huene & Matley in 1933. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "25",
      name: "Coeluroides largus",
      shortName: "Coeluroides",
      group: "Abelisauroid Theropod (Nomen Dubium)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Bara Simla Hill, Jabalpur, MP",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~2 – 3 m",
      weight: "~40 kg",
      named: "Huene & Matley, 1933",
      fossils: "Three isolated dorsal vertebrae",
      mapPos: { x: 39.2, y: 50.8 },
      image: "assets/dinosaurs/25-coeluroides-largus.jpg",
      story:
        "Meaning 'large Coelurus-like form', Coeluroides was an athletic medium-small theropod known from hollow-walled dorsal vertebrae. Modern re-evaluations indicate it belongs to India's radiation of Late Cretaceous ceratosaurs and abelisauroids.",
      habitat:
        "Open fern-dotted riverbanks and seasonal mudflats along the ancient Narmada-Lameta drainage.",
      discovery:
        "Excavated at Bara Simla Hill, Jabalpur by C.A. Matley in the 1920s and named in 1933 by Huene & Matley. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "26",
      name: "Dryptosauroides grandis",
      shortName: "Dryptosauroides",
      group: "Abelisaurid Theropod (Nomen Dubium)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~6 – 7 m",
      weight: "~1 ton",
      named: "Huene & Matley, 1933",
      fossils: "Six dorsal vertebrae from Bara Simla Hill",
      mapPos: { x: 45.6, y: 51.6 },
      image: "assets/dinosaurs/26-dryptosauroides-grandis.jpg",
      story:
        "Named for a perceived similarity to North America's Dryptosaurus, these six large, robustly built back vertebrae belonged to a formidable Indian carnivore—now recognized as a large abelisaurid closely related to Indosuchus and Rajasaurus.",
      habitat:
        "Sandstone ridges, open woodlands, and river valleys frequented by nesting titanosaurs such as Titanosaurus indicus and Jainosaurus.",
      discovery:
        "Collected at Bara Simla Hill, Jabalpur by C.A. Matley in 1917–1922 and formally named by Huene & Matley in 1933. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "27",
      name: "Ornithomimoides mobilis",
      shortName: "Ornithomimoides",
      group: "Ceratosaurian Theropod (Nomen Dubium)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Bara Simla Hill, Jabalpur, MP",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~2 – 3 m",
      weight: "~35 kg",
      named: "Huene & Matley, 1933",
      fossils: "Five dorsal vertebrae",
      mapPos: { x: 47.8, y: 49.8 },
      image: "assets/dinosaurs/27-ornithomimoides-mobilis.jpg",
      story:
        "Originally named for a supposed resemblance to swift 'ostrich-mimic' ornithomimids, Ornithomimoides is now interpreted as a fast-running Gondwanan abelisauroid theropod—showing how diverse small predators were in Cretaceous India.",
      habitat:
        "Semi-arid alluvial flats and scrubland of Late Cretaceous central India beneath dry seasonal skies.",
      discovery:
        "Recovered from Bara Simla Hill, Jabalpur by C.A. Matley and described in 1933 by Huene & Matley alongside a second species, O. barasimlensis. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "28",
      name: "Orthogoniosaurus matleyi",
      shortName: "Orthogoniosaurus",
      group: "Theropod (Nomen Dubium)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Jabalpur, Madhya Pradesh",
      formation: "Lameta Formation",
      diet: "Carnivore",
      length: "~5 – 6 m (est.)",
      weight: "~600 kg (est.)",
      named: "Das-Gupta, 1931",
      fossils: "Single serrated theropod tooth",
      mapPos: { x: 41.8, y: 52.2 },
      image: "assets/dinosaurs/28-orthogoniosaurus-matleyi.jpg",
      story:
        "Meaning 'right-angled lizard' for its straight, steep-edged serrated blade, Orthogoniosaurus was named in 1931 by pioneering Indian geologist Hem Chandra Das-Gupta—one of the earliest dinosaur genera named by an Indian scientist.",
      habitat:
        "Dry riverbanks and Deccan volcanic-margin floodplains across central India during the Maastrichtian stage.",
      discovery:
        "Described by H.C. Das-Gupta (Presidency College, Calcutta) in 1931 from a Lameta Formation tooth in Jabalpur. Status: Historical taxon (Nomen dubium).",
    },
    {
      id: "29",
      name: "Lametasaurus indicus",
      shortName: "Lametasaurus",
      group: "Historical Chimera (Abelisaurid / Armored)",
      era: "Late Cretaceous (~68 Ma)",
      eraKey: "cretaceous",
      region: "Bara Simla Hill, Jabalpur, MP",
      formation: "Lameta Formation",
      diet: "Debated",
      length: "~5 – 7 m (est.)",
      weight: "~1 – 2 tons (est.)",
      named: "Matley, 1923",
      fossils: "Pelvis, sacrum, tibia & osteoderm armor scutes",
      mapPos: { x: 37.2, y: 46.2 },
      image: "assets/dinosaurs/29-lametasaurus-indicus.jpg",
      story:
        "Named in 1923 as an armored dinosaur because bony armor scutes were found alongside pelvic and shin bones, Lametasaurus was later recognized as a classic fossil 'chimera'—a natural mix of abelisaurid predator bones with titanosaur or crocodilian armor.",
      habitat:
        "Bara Simla Hill's dense mixed fossil bonebeds where seasonal floods washed multiple species together.",
      discovery:
        "Excavated in 1917–1919 at Bara Simla Hill and named by Charles Alfred Matley in 1923. Status: Historical composite / Nomen dubium.",
    },
    {
      id: "30",
      name: "Dravidosaurus blanfordi",
      shortName: "Dravidosaurus",
      group: "Historical Taxon (Stegosaur vs. Plesiosaur)",
      era: "Late Cretaceous (~89 Ma)",
      eraKey: "cretaceous",
      region: "Ariyalur, Tamil Nadu",
      formation: "Trichinopoly Group",
      diet: "Debated",
      length: "~3 m (historical)",
      weight: "~250 kg (historical)",
      named: "Yadagiri & Ayyasami, 1979",
      fossils: "Weathered skull, sacrum & plate-like bones",
      mapPos: { x: 38.8, y: 83.8 },
      image: "assets/dinosaurs/30-dravidosaurus-blanfordi.jpg",
      story:
        "Described in 1979 and long celebrated in textbooks as the last surviving stegosaur from southern India, Dravidosaurus sparked major debate when later re-examinations of its weathered bones and marine limestone rocks suggested it may actually have been a plesiosaur.",
      habitat:
        "Shallow coastal marine limestones and estuarine sediments along Tamil Nadu's Late Cretaceous shoreline.",
      discovery:
        "Found near Siruganur/Ariyalur, Tamil Nadu and named by P. Yadagiri & K. Ayyasami in 1979; reassessed as a possible plesiosaur in 1996. Status: Debated.",
    },
  ];

  const heroZone = document.getElementById("heroZone");
  const trailStage = document.getElementById("trailStage");
  const toggleTrailBtn = document.getElementById("toggleTrailBtn");
  const cursorHint = document.getElementById("cursorHint");

  const mapPinsLayer = document.getElementById("mapPinsLayer");
  const eraPills = document.querySelectorAll(".era-pill");
  const spotImg = document.getElementById("spotImg");
  const spotPlate = document.getElementById("spotPlate");
  const spotEraBadge = document.getElementById("spotEraBadge");
  const spotName = document.getElementById("spotName");
  const spotGroup = document.getElementById("spotGroup");
  const spotRegion = document.getElementById("spotRegion");
  const spotFormation = document.getElementById("spotFormation");
  const spotLength = document.getElementById("spotLength");
  const spotDiet = document.getElementById("spotDiet");
  const spotSummary = document.getElementById("spotSummary");
  const spotOpenBookBtn = document.getElementById("spotOpenBookBtn");
  const spotDownloadBtn = document.getElementById("spotDownloadBtn");

  const plateGrid = document.getElementById("plateGrid");

  const plateModal = document.getElementById("plateModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalCaptionBar = document.getElementById("modalCaptionBar");
  const modalIndex = document.getElementById("modalIndex");
  const modalStatusTag = document.getElementById("modalStatusTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalGroup = document.getElementById("modalGroup");
  const modalEra = document.getElementById("modalEra");
  const modalRegion = document.getElementById("modalRegion");
  const modalFormation = document.getElementById("modalFormation");
  const modalDiet = document.getElementById("modalDiet");
  const modalLength = document.getElementById("modalLength");
  const modalWeight = document.getElementById("modalWeight");
  const modalNamed = document.getElementById("modalNamed");
  const modalFossils = document.getElementById("modalFossils");
  const modalStory = document.getElementById("modalStory");
  const modalHabitat = document.getElementById("modalHabitat");
  const modalDiscovery = document.getElementById("modalDiscovery");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalDownloadBtn = document.getElementById("modalDownloadBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  let activeSpotlightIndex = 0;
  let activeModalIndex = 0;
  let activeEraFilter = "all";

  // Pre-build & pre-decode trail cards once for smooth compositor animation
  const trailPool = DINOSAURS.map((dino) => {
    const card = document.createElement("div");
    card.className = "trail-card";

    const img = document.createElement("img");
    img.src = dino.image;
    img.alt = "";
    img.decoding = "async";
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }

    const caption = document.createElement("div");
    caption.className = "trail-caption";
    caption.textContent = `${dino.id} · ${dino.shortName}`;

    card.append(img, caption);
    trailStage.appendChild(card);
    return { card, anim: null, active: false };
  });

  // Render Interactive India Map Pins & Spotlight
  function renderMapPins() {
    mapPinsLayer.innerHTML = "";
    DINOSAURS.forEach((dino, index) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "map-pin";
      pin.dataset.era = dino.eraKey;
      pin.style.left = `${dino.mapPos.x}%`;
      pin.style.top = `${dino.mapPos.y}%`;
      pin.setAttribute("aria-label", `${dino.name} — ${dino.region}`);

      const numSpan = document.createElement("span");
      numSpan.textContent = String(index + 1);

      const tooltip = document.createElement("span");
      tooltip.className = "pin-tooltip";
      tooltip.textContent = `${dino.shortName} · ${dino.region.split(",")[0]}`;

      pin.append(numSpan, tooltip);
      pin.addEventListener("click", () => selectSpotlight(index));
      mapPinsLayer.appendChild(pin);
    });
    updatePinStates();
  }

  function updatePinStates() {
    const pins = mapPinsLayer.querySelectorAll(".map-pin");
    pins.forEach((pin, idx) => {
      const dino = DINOSAURS[idx];
      const matchesEra = activeEraFilter === "all" || dino.eraKey === activeEraFilter;
      pin.classList.toggle("dimmed", !matchesEra);
      pin.classList.toggle("active", idx === activeSpotlightIndex);
    });
  }

  function selectSpotlight(index) {
    activeSpotlightIndex = index;
    const dino = DINOSAURS[index];
    spotImg.src = dino.image;
    spotImg.alt = `${dino.name} watercolor plate`;
    spotPlate.textContent = `Plate ${dino.id}`;
    spotEraBadge.textContent = dino.era;
    spotName.textContent = dino.name;
    spotGroup.textContent = dino.group;
    spotRegion.textContent = dino.region;
    spotFormation.textContent = dino.formation;
    spotLength.textContent = dino.length;
    spotDiet.textContent = dino.diet;
    spotSummary.textContent = dino.story;
    updatePinStates();
  }

  eraPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeEraFilter = pill.dataset.era;
      eraPills.forEach((p) => p.classList.toggle("active", p === pill));
      // If current spotlight doesn't match the chosen era, jump to first match
      if (
        activeEraFilter !== "all" &&
        DINOSAURS[activeSpotlightIndex].eraKey !== activeEraFilter
      ) {
        const firstMatch = DINOSAURS.findIndex((d) => d.eraKey === activeEraFilter);
        if (firstMatch !== -1) selectSpotlight(firstMatch);
      } else {
        updatePinStates();
      }
    });
  });

  spotOpenBookBtn.addEventListener("click", () => {
    openModal(activeSpotlightIndex);
  });

  spotDownloadBtn.addEventListener("click", () => {
    downloadDinoCard(DINOSAURS[activeSpotlightIndex], spotDownloadBtn);
  });

  // Canvas Field-Card Poster Generator (Name + Plate, Pinned India Map, Full Details)
  function loadImageAsync(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load ${src}`));
      img.src = src;
    });
  }

  function traceRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
    const words = String(text).split(/\s+/);
    let line = "";
    let currentY = y;
    let linesDrawn = 0;

    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        linesDrawn++;
        if (linesDrawn >= maxLines) {
          ctx.fillText(`${line}...`, x, currentY);
          return currentY + lineHeight;
        }
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    }
    return currentY;
  }

  async function downloadDinoCard(dino, triggerBtn) {
    const originalLabel = triggerBtn ? triggerBtn.textContent : "";
    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.textContent = "Rendering...";
    }

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const [dinoImg, mapImg] = await Promise.all([
        loadImageAsync(dino.image),
        loadImageAsync("assets/india-map-watercolor.jpg"),
      ]);

      const W = 1400;
      const H = 1740;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Background parchment & outer frame
      ctx.fillStyle = "#f6f1e6";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(44, 39, 33, 0.18)";
      ctx.lineWidth = 2;
      traceRoundRect(ctx, 28, 28, W - 56, H - 56, 22);
      ctx.stroke();

      // Header bar
      ctx.fillStyle = "#597058";
      ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("ANCIENT FOG  ·  PREHISTORIC INDIA ARCHIVE", 68, 86);

      ctx.textAlign = "right";
      ctx.fillStyle = "#a96749";
      ctx.fillText(`PLATE ${dino.id}  ·  ${dino.diet.toUpperCase()}`, W - 68, 86);
      ctx.textAlign = "left";

      ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(68, 104);
      ctx.lineTo(W - 68, 104);
      ctx.stroke();

      // TOP-LEFT PANEL: Name + Dinosaur Watercolor Plate
      const leftX = 68;
      const topY = 124;
      const leftW = 760;
      const topH = 668;

      ctx.fillStyle = "#fcf9f2";
      traceRoundRect(ctx, leftX, topY, leftW, topH, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
      ctx.stroke();

      ctx.fillStyle = "#2c2721";
      ctx.font = '500 42px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(dino.name, leftX + 26, topY + 54);

      ctx.fillStyle = "#a96749";
      ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(dino.group, leftX + 26, topY + 86);

      const dinoImgX = leftX + 24;
      const dinoImgY = topY + 108;
      const dinoImgW = 712;
      const dinoImgH = 534; // Exact 4:3

      ctx.save();
      traceRoundRect(ctx, dinoImgX, dinoImgY, dinoImgW, dinoImgH, 12);
      ctx.clip();
      ctx.drawImage(dinoImg, dinoImgX, dinoImgY, dinoImgW, dinoImgH);
      ctx.restore();

      ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
      traceRoundRect(ctx, dinoImgX, dinoImgY, dinoImgW, dinoImgH, 12);
      ctx.stroke();

      // TOP-RIGHT PANEL: Pinned Watercolor Map ("Where It Was Found")
      const rightX = 852;
      const rightW = 480;

      ctx.fillStyle = "#fcf9f2";
      traceRoundRect(ctx, rightX, topY, rightW, topH, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
      ctx.stroke();

      ctx.fillStyle = "#597058";
      ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("WHERE IT WAS FOUND", rightX + 26, topY + 40);

      ctx.fillStyle = "#2c2721";
      ctx.font = '500 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(dino.region, rightX + 26, topY + 72);

      const mapW = 372;
      const mapH = 496; // Exact 3:4
      const mapX = rightX + (rightW - mapW) / 2;
      const mapY = topY + 96;

      ctx.save();
      traceRoundRect(ctx, mapX, mapY, mapW, mapH, 12);
      ctx.clip();
      ctx.drawImage(mapImg, mapX, mapY, mapW, mapH);

      // Pin on India map
      const pinX = mapX + (dino.mapPos.x / 100) * mapW;
      const pinY = mapY + (dino.mapPos.y / 100) * mapH;

      ctx.fillStyle = "rgba(169, 103, 73, 0.28)";
      ctx.beginPath();
      ctx.arc(pinX, pinY, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#a96749";
      ctx.beginPath();
      ctx.arc(pinX, pinY, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#fdfaf3";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Pin label tag
      const tagText = dino.region.split(",")[0];
      ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
      const tagW = ctx.measureText(tagText).width + 20;
      const tagH = 26;
      const tagX = Math.max(mapX + 8, Math.min(mapX + mapW - tagW - 8, pinX - tagW / 2));
      const tagY = pinY > mapY + 48 ? pinY - 40 : pinY + 18;

      ctx.fillStyle = "#2c2721";
      traceRoundRect(ctx, tagX, tagY, tagW, tagH, 6);
      ctx.fill();
      ctx.fillStyle = "#f6f1e6";
      ctx.fillText(tagText, tagX + 10, tagY + 17);
      ctx.restore();

      ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
      ctx.lineWidth = 1.5;
      traceRoundRect(ctx, mapX, mapY, mapW, mapH, 12);
      ctx.stroke();

      ctx.fillStyle = "#6a6154";
      ctx.font = 'italic 400 20px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = "center";
      ctx.fillText(dino.formation, rightX + rightW / 2, topY + topH - 28);
      ctx.textAlign = "left";

      // BOTTOM WIDE PANEL: Full Details
      const detX = 68;
      const detY = 816;
      const detW = 1264;
      const detH = 824;

      ctx.fillStyle = "#fcf9f2";
      traceRoundRect(ctx, detX, detY, detW, detH, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
      ctx.stroke();

      ctx.fillStyle = "#597058";
      ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("FIELD SPECIMEN DETAILS", detX + 34, detY + 44);

      const specs = [
        ["GEOLOGICAL ERA", dino.era],
        ["FOSSIL REGION", dino.region],
        ["FORMATION", dino.formation],
        ["DIET", dino.diet],
        ["EST. LENGTH", dino.length],
        ["EST. WEIGHT", dino.weight],
        ["NAMED BY", dino.named],
        ["FOSSIL MATERIAL", dino.fossils],
      ];

      const colW = (detW - 68) / 4;
      specs.forEach(([label, value], i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const sx = detX + 34 + col * colW;
        const sy = detY + 86 + row * 94;

        ctx.fillStyle = "#597058";
        ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(label, sx, sy);

        ctx.fillStyle = "#2c2721";
        ctx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
        drawWrappedText(ctx, value, sx, sy + 27, colW - 22, 24, 2);
      });

      const divY = detY + 266;
      ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
      ctx.beginPath();
      ctx.moveTo(detX + 34, divY);
      ctx.lineTo(detX + detW - 34, divY);
      ctx.stroke();

      ctx.fillStyle = "#597058";
      ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("FIELD NOTES & ANATOMY", detX + 34, divY + 38);

      ctx.fillStyle = "#3f3830";
      ctx.font = '400 20.5px "Plus Jakarta Sans", system-ui, sans-serif';
      let nextY = drawWrappedText(
        ctx,
        dino.story,
        detX + 34,
        divY + 68,
        detW - 68,
        30,
        5
      );

      nextY += 18;
      ctx.fillStyle = "#597058";
      ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("PREHISTORIC HABITAT & COEXISTING FAUNA", detX + 34, nextY);

      ctx.fillStyle = "#3f3830";
      ctx.font = '400 20.5px "Plus Jakarta Sans", system-ui, sans-serif';
      const habitatEndY = drawWrappedText(
        ctx,
        dino.habitat,
        detX + 34,
        nextY + 30,
        detW - 68,
        30,
        4
      );

      // Highlighted Discovery & Significance Callout Box
      const boxY = Math.max(detY + 644, habitatEndY + 14);
      const boxH = detY + detH - 24 - boxY;
      if (boxH >= 96) {
        ctx.fillStyle = "#f3ede0";
        traceRoundRect(ctx, detX + 34, boxY, detW - 68, boxH, 12);
        ctx.fill();
        ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
        ctx.stroke();

        ctx.fillStyle = "#a96749";
        ctx.font = '600 13.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText("DISCOVERY & SCIENTIFIC SIGNIFICANCE", detX + 54, boxY + 30);

        ctx.fillStyle = "#2c2721";
        ctx.font = '500 18.5px "Plus Jakarta Sans", system-ui, sans-serif';
        drawWrappedText(
          ctx,
          dino.discovery,
          detX + 54,
          boxY + 58,
          detW - 108,
          26,
          3
        );
      }

      // Footer attribution
      ctx.fillStyle = "#6a6154";
      ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText("Ancient Fog  ·  Indian Dinosaur Field Archive", 68, H - 56);

      ctx.textAlign = "right";
      ctx.fillText("Curated by Md Arman Alam", W - 68, H - 56);
      ctx.textAlign = "left";

      const slug = dino.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const filename = `${dino.id}-${slug}-field-card.png`;

      const blob = await new Promise((resolve, reject) => {
        try {
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), "image/png");
        } catch (err) {
          reject(err);
        }
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      if (triggerBtn) {
        triggerBtn.textContent = "Saved!";
        setTimeout(() => {
          triggerBtn.textContent = originalLabel;
          triggerBtn.disabled = false;
        }, 1200);
        return;
      }
    } catch {
      // Fallback on restricted file:// origins where canvas export is blocked
      const link = document.createElement("a");
      link.href = dino.image;
      link.download = `${dino.id}-${dino.shortName.toLowerCase().replace(/\s+/g, "-")}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    if (triggerBtn) {
      triggerBtn.textContent = originalLabel;
      triggerBtn.disabled = false;
    }
  }

  // Render Bigger, Richer Archive Cards
  function renderGrid() {
    plateGrid.innerHTML = "";
    DINOSAURS.forEach((dino, index) => {
      const card = document.createElement("article");
      card.className = "plate-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open field journal for ${dino.name}`);

      card.innerHTML = `
        <img src="${dino.image}" alt="${dino.name} watercolor plate" loading="lazy" />
        <div class="plate-meta">
          <span>Plate ${dino.id} &middot; ${dino.era}</span>
          <span>${dino.diet}</span>
        </div>
        <h3 class="plate-name">${dino.name}</h3>
        <p class="plate-clade">${dino.group}</p>
        <div class="plate-stats-row">
          <div class="plate-stat-cell">
            <span>Length</span>
            <strong>${dino.length}</strong>
          </div>
          <div class="plate-stat-cell">
            <span>Weight</span>
            <strong>${dino.weight}</strong>
          </div>
          <div class="plate-stat-cell">
            <span>Formation</span>
            <strong>${dino.formation.replace(" Formation", "")}</strong>
          </div>
        </div>
        <p class="plate-excerpt">${dino.story}</p>
        <div class="plate-card-footer">
          <div class="plate-region-row">
            <span>${dino.region}</span>
          </div>
          <div class="plate-card-actions">
            <button type="button" class="plate-open-btn">Open Journal &rarr;</button>
            <button type="button" class="plate-download-btn">Download Card</button>
          </div>
        </div>
      `;

      const openBtn = card.querySelector(".plate-open-btn");
      const downloadBtn = card.querySelector(".plate-download-btn");

      openBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openModal(index);
      });

      downloadBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        downloadDinoCard(dino, downloadBtn);
      });

      card.addEventListener("click", () => openModal(index));
      card.addEventListener("keydown", (event) => {
        if (event.target === card && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          openModal(index);
        }
      });

      plateGrid.appendChild(card);
    });
  }

  // Big Book-Style Modal Controls
  function openModal(index) {
    activeModalIndex = (index + DINOSAURS.length) % DINOSAURS.length;
    const dino = DINOSAURS[activeModalIndex];

    modalImg.src = dino.image;
    modalImg.alt = `${dino.name} watercolor illustration`;
    modalCaptionBar.textContent = `Plate ${dino.id} — ${dino.name} (${dino.named})`;
    modalIndex.textContent = `PLATE ${dino.id} OF ${DINOSAURS.length}`;
    modalStatusTag.textContent = dino.diet;
    modalTitle.textContent = dino.name;
    modalGroup.textContent = dino.group;
    modalEra.textContent = dino.era;
    modalRegion.textContent = dino.region;
    modalFormation.textContent = dino.formation;
    modalDiet.textContent = dino.diet;
    modalLength.textContent = dino.length;
    modalWeight.textContent = dino.weight;
    modalNamed.textContent = dino.named;
    modalFossils.textContent = dino.fossils;
    modalStory.textContent = dino.story;
    modalHabitat.textContent = dino.habitat;
    modalDiscovery.textContent = dino.discovery;

    plateModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    plateModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  modalBackdrop.addEventListener("click", closeModal);
  modalCloseBtn.addEventListener("click", closeModal);
  modalPrevBtn.addEventListener("click", () => openModal(activeModalIndex - 1));
  modalDownloadBtn.addEventListener("click", () => {
    downloadDinoCard(DINOSAURS[activeModalIndex], modalDownloadBtn);
  });
  modalNextBtn.addEventListener("click", () => openModal(activeModalIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (plateModal.classList.contains("hidden")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") openModal(activeModalIndex - 1);
    if (event.key === "ArrowRight") openModal(activeModalIndex + 1);
  });

  // Hero Mouse Trail (slightly more lively: 8 max cards, 118px spacing, crisp 980ms fade)
  const SPAWN_DISTANCE_PX = 118;
  const MIN_SPAWN_INTERVAL_MS = 85;
  const MAX_ACTIVE_CARDS = 8;
  const CARD_DURATION_MS = 980;

  let trailEnabled = true;
  let dinoCursorIndex = 0;
  let zStackCounter = 1;
  let lastX = null;
  let lastY = null;
  let lastSpawnTime = 0;
  let hasMovedOnce = false;
  const activeQueue = [];

  function clearTrail() {
    activeQueue.length = 0;
    trailPool.forEach((slot) => {
      if (slot.anim) {
        slot.anim.cancel();
        slot.anim = null;
      }
      slot.active = false;
      slot.card.style.visibility = "hidden";
      slot.card.style.opacity = "0";
    });
  }

  toggleTrailBtn.addEventListener("click", () => {
    trailEnabled = !trailEnabled;
    toggleTrailBtn.setAttribute("aria-pressed", String(trailEnabled));
    toggleTrailBtn.textContent = trailEnabled ? "Trail: On" : "Trail: Off";
    if (!trailEnabled) {
      clearTrail();
    }
  });

  function spawnTrailCard(localX, localY, dx, dy) {
    if (!trailEnabled || !plateModal.classList.contains("hidden")) return;

    if (activeQueue.length >= MAX_ACTIVE_CARDS) {
      const oldest = activeQueue.shift();
      if (oldest && oldest.anim) {
        oldest.anim.cancel();
        oldest.anim = null;
      }
      if (oldest) {
        oldest.active = false;
        oldest.card.style.visibility = "hidden";
        oldest.card.style.opacity = "0";
      }
    }

    const slot = trailPool[dinoCursorIndex];
    dinoCursorIndex = (dinoCursorIndex + 1) % trailPool.length;

    if (slot.anim) {
      slot.anim.cancel();
      slot.anim = null;
    }

    const cardWidth = window.innerWidth <= 720 ? 132 : 164;
    const cardHeight = cardWidth * 0.88;
    const startX = localX - cardWidth / 2;
    const startY = localY - cardHeight / 2;
    const tilt = (Math.random() - 0.5) * 12;
    const driftX = Math.max(-22, Math.min(22, dx * 0.14));
    const driftY = Math.max(-18, Math.min(18, dy * 0.14)) + 10;

    slot.card.style.zIndex = String(++zStackCounter);
    slot.card.style.visibility = "visible";
    slot.active = true;
    activeQueue.push(slot);

    const anim = slot.card.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${startX}px, ${startY}px, 0) scale(0.82) rotate(${tilt * 0.5}deg)`,
        },
        {
          opacity: 1,
          offset: 0.18,
          transform: `translate3d(${startX + driftX * 0.35}px, ${startY + driftY * 0.25}px, 0) scale(1) rotate(${tilt}deg)`,
        },
        {
          opacity: 0.92,
          offset: 0.55,
          transform: `translate3d(${startX + driftX * 0.7}px, ${startY + driftY * 0.65}px, 0) scale(0.98) rotate(${tilt * 1.05}deg)`,
        },
        {
          opacity: 0,
          transform: `translate3d(${startX + driftX}px, ${startY + driftY + 12}px, 0) scale(0.9) rotate(${tilt * 1.12}deg)`,
        },
      ],
      {
        duration: CARD_DURATION_MS,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "none",
      }
    );

    slot.anim = anim;
    anim.onfinish = () => {
      slot.active = false;
      slot.anim = null;
      slot.card.style.visibility = "hidden";
      slot.card.style.opacity = "0";
      const idx = activeQueue.indexOf(slot);
      if (idx !== -1) activeQueue.splice(idx, 1);
    };
  }

  function handleHeroPointerMove(clientX, clientY, target) {
    if (!trailEnabled) return;
    if (!plateModal.classList.contains("hidden")) return;
    if (target && target.closest("a, button")) return;

    const rect = heroZone.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    if (!hasMovedOnce && cursorHint) {
      hasMovedOnce = true;
      cursorHint.style.opacity = "0.55";
    }

    const now = performance.now();
    if (lastX === null || lastY === null) {
      lastX = localX;
      lastY = localY;
      lastSpawnTime = now;
      spawnTrailCard(localX, localY, 0, 0);
      return;
    }

    const dx = localX - lastX;
    const dy = localY - lastY;
    const dist = Math.hypot(dx, dy);

    if (dist >= SPAWN_DISTANCE_PX && now - lastSpawnTime >= MIN_SPAWN_INTERVAL_MS) {
      lastX = localX;
      lastY = localY;
      lastSpawnTime = now;
      spawnTrailCard(localX, localY, dx, dy);
    }
  }

  heroZone.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      handleHeroPointerMove(event.clientX, event.clientY, event.target);
    },
    { passive: true }
  );

  heroZone.addEventListener("pointerleave", () => {
    lastX = null;
    lastY = null;
  });

  heroZone.addEventListener(
    "touchmove",
    (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;
      handleHeroPointerMove(touch.clientX, touch.clientY, event.target);
    },
    { passive: true }
  );

  renderMapPins();
  selectSpotlight(0);
  renderGrid();
})();
