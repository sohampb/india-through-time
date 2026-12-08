const scenes = [
  {
    file: 'calcutta 2',
    modern: 'Ferries and small boats cross the Hooghly beside a landing pier.',
    title: 'Calcutta · Waterfront',
    earlier: 'Sailing boats pass a riverside fort with scaffolding along the wall.',
    later: 'A paddle steamer passes sailing boats, piers and the fort.',
    earlierNote: 'A brown sail bellies over a boat piled with cargo. Behind it, scaffolding clings to the Company’s new fort. Only in August, at Allahabad, Shah Alam II had granted these merchants the right to collect revenues in Bengal, Bihar and Orissa. In the months ahead, the Company would collect through Indian officials, whose familiar faces could make the change of master seem slight. To the boatman, the immediate business was still the tide.',
    laterNote: 'Smoke hangs over the Hooghly. A paddle steamer shares the water with the old cargo boats, nearly a quarter-century after the Company began regular steam runs upriver to carry officials and stores. The river still makes a living for its boatmen. It has also become an artery of the Company’s war. After a summer when frightened Europeans took refuge aboard ships, Lord Canning still governs from Calcutta. In 1858 the Crown will take over, and the steamers will keep running.',
    modernNote: 'There are two ways to cross this stretch of water. The Metro has run beneath the Hooghly since 2024, joining Howrah to Kolkata without a change of weather. The ferry above brings you alongside the landing, where the gangway has to meet the boat at whatever height the river happens to be. In the old pictures the tide is a condition of doing business. From the train it has disappeared from the journey altogether.'
  },
  {
    file: 'calcutta 1',
    modern: 'Taxis and cars pass blue awnings beneath an elevated roadway.',
    title: 'Calcutta · Avenue',
    earlier: 'People, bullock carts and a palanquin travel past colonnades and scaffolding.',
    later: 'Horse-drawn carriages pass completed buildings and street lamps.',
    earlierNote: 'The men beneath the colonnade have the shade. The palanquin bearers have the road. Around the unfinished Fort William, the Company is clearing ground so no building can shelter an attacker. Calcutta has already been lost and retaken once. In 1766 the General Hospital will move south as the European quarter spreads towards Chowringhee. For the people displaced by the works, the making of a safer city means finding somewhere else to live.',
    laterNote: 'The scaffolds have given way to façades and lamps. Carriages and palanquins share the avenue that grew as the Company’s capital drew clerks, merchants and labourers. This June, rumours of an advance from Barrackpore sent people scrambling for the fort and the river. Canning still governs from this city. Within a year he will be the Crown’s first viceroy. A man can hire a carriage on this street again, though he may remember how hard it was to find one that Sunday.',
    modernNote: 'Seen from a taxi, this is a road through town. Seen from behind one of those blue tarpaulins, it is an address at which customers have to be able to find you. The colonnades once gave the avenue its scale. That job now belongs to the concrete span. Kolkata’s vending committee has to decide where a stall can legally stand. The distance between one permitted pitch and the next can be the difference between keeping your customers and starting over.'
  },
  {
    file: 'calcutta 3',
    modern: 'Shoppers fill the street between densely packed storefronts.',
    title: 'Calcutta · Market',
    earlier: 'Vendors display textiles and baskets of produce in a crowded street.',
    later: 'People gather near textile crates and shopfronts along a paved street.',
    earlierNote: 'A trader bends over his ledger while a length of cloth hangs above the crowd. The Company’s ships owe much of their cargo to people working handlooms far from this street. Bengal’s cloth has buyers across the seas. Now that the Company can collect the province’s taxes, revenue can help pay for what it buys. In the coming trading seasons a merchant will still bargain for a bolt of cotton, with the weight of a government behind his side of the bargain.',
    laterNote: 'Read the crate at the left. Manchester has arrived in a market that once sent its cottons to Britain. Mechanised mills have spent decades cutting the cost of cloth, and an imported bolt can mean a bargain for a shopper and a lost sale for a weaver. The stalls are still open after the year’s alarms, and the Company still rules Bengal. Next year the Crown will take its place. The people who live by their looms will still have to find a buyer.',
    modernNote: 'The upstairs windows are easy to miss in this market. In all three pictures they overlook the stalls, close enough for someone in a room upstairs to follow an argument over the price of a basket. Today the shop signs climb towards the balconies, and stock spills almost as far as the traffic. The convenience of buying so much on one street comes from fitting a great deal of work into a very small frontage.'
  },
  {
    file: 'allahabad',
    modern: 'Pedestrians and scooters pass shopfronts along the lane to the gateway.',
    title: 'Allahabad',
    earlier: 'Red-coated men walk down an unpaved lane toward an arched gateway.',
    later: 'People pass shop signs, raised pavements and a drain on the same lane.',
    earlierNote: 'Three red coats pass under the carved balconies. Near the junction of the Ganga and Yamuna, the defeated Mughal emperor has found a place to live. In August, Shah Alam II turned over the eastern provinces’ revenues to the Company in the settlement that followed Buxar. In the coming months he will keep his court here, far from Delhi, while the Company begins spending the income his seal has given it. He keeps the title of emperor. Anyone watching the lane can see whose soldiers walk it.',
    laterNote: 'A woman and children walk past the open drain. In June, Maulvi Liaquat Ali led a rising here while the Company held the fort. Its troops retook the town, and reprisals fell on people in the streets and villages around it. The merchants who once sought a grant from a Mughal emperor now command the crossing. In November 1858, Canning will proclaim the Queen’s rule at Allahabad. There will be ceremony again in this city, within a short walk of people who have someone to mourn.',
    modernNote: 'In the city now called Prayagraj, you can arrive for a dip at the Sangam on a special train and find your party again by phone. Both mattered at the 2025 Maha Kumbh. A year later, this lane is back on the scale of a scooter and a person carrying the shopping. The arch makes the turn of the road recognisable across the three views. The shopfronts are more revealing about who the lane is for on an ordinary day.'
  },
  {
    file: 'bangalore',
    modern: 'Scooters and auto-rickshaws share the market road to the temple gateway.',
    title: 'Bangalore',
    earlier: 'A busy market with tiled roofs and bullock carts leads to a temple gateway.',
    later: 'More buildings flank the market and dot the hillside behind the temple.',
    earlierNote: 'Cloth hangs from the eaves, and a bullock lowers its head in the dust. Behind this market is one of Haidar Ali’s strongholds. He runs Mysore in the name of a Wodeyar king. Within two years the Nizam and the Company will take the field against him, before the Nizam changes sides. For the trader weighing out grain by the road, every change of alliance raises a practical question. Who will be coming to buy, and who will come to requisition?',
    laterNote: 'The market has climbed the hillside. The Company took Bangalore’s fort from Tipu in 1791, and the cantonment built after his death drew soldiers, servants and shopkeepers. Now Commissioner Mark Cubbon governs Mysore on the Company’s behalf, while the Wodeyar king retains his throne. The news of rebellion has come from the north. Here, the vegetable seller still has customers. The Crown takes over the Company’s authority next year, and a railway to Bangalore will be sanctioned in 1858. For now the carts still hold the road.',
    modernNote: 'Bengaluru’s textile trade can be read from the pavement up. Bundles take up the dry space at the shopfront, display lengths hang under the roof, and a scooter has to find whatever width is left. The crowded market of 1765 belongs to a much smaller town, but it would recognise this habit of putting goods where a passer-by can touch them. Look near the temple gateway for how little room there is between a place to pray and a place to earn.'
  },
  {
    file: 'bhopal',
    modern: 'Traffic follows a waterfront promenade below the built-up hillside.',
    title: 'Bhopal',
    earlier: 'A scattered lakeside settlement sits below a hilltop fort.',
    later: 'Buildings cluster along the lake, with an ornate façade and a busier road.',
    earlierNote: 'Below the fort, a few boats disturb the lake. Faiz Muhammad Khan is nawab, and the small state has had some respite since the Maratha defeat at Panipat. A demand for Maratha tribute will reach Bhopal in 1766. Seen from the rise, the cattle and scattered roofs seem far removed from those negotiations. Yet the money that buys another season of peace has to come from somewhere, and much of the country that must furnish it lies in plain sight.',
    laterNote: 'The lake has acquired a busy shore, with carts and people pressed between the water and the city. The treaty of 1818 made Bhopal a Company ally. This year Sikandar Begum, ruling as regent for her daughter Shah Jahan, stood by that alliance even as some of her subjects rebelled. A British family given shelter and a Bhopali family with a son in revolt would remember the same year differently. In 1860 the British will recognise Sikandar as ruler in her own right.',
    modernNote: 'The people on the slope have found a place to sit above the traffic. Below them is a lake that supplies Bhopal with drinking water. The difference matters when you look at how far the buildings have spread and how closely the waterfront road follows the bank. The soft ground in the earlier views has given way to walls and paving along the shore. Bhopal has gained a place to walk beside the water. Much of the work required to keep that water usable happens out of sight.'
  },
  {
    file: 'bombay',
    modern: 'Taxis and scooters pass shops on the old port street.',
    title: 'Bombay',
    earlier: 'People move cargo along an unpaved port street with ships beyond.',
    later: 'Merchant signs hang above a paved street full of carts and bales.',
    earlierNote: 'A loaded bullock threads its way between the bales and the harbour. It is a Company port, but much of its skill lies in Indian hands. The Parsi shipwright Lowji Wadia helped make Bombay a place that could build the ships it traded from, and a new dock was completed this year. In 1766, two sons of the Maratha admiral Tulaji Angre will seek refuge here. The men who govern the island will fret over how long they can afford to shelter them.',
    laterNote: 'Merchant signs hang over a street crowded with cotton bales. The little island port has become a city that draws workers and traders from Gujarat and the Konkan. Trains have run to Thane since 1853. In October, after the police uncovered what they called a sepoy plot, two soldiers were executed. December belongs to the Company’s governor, Lord Elphinstone, even as prosperity and fear share the street. The Crown takes over next year. Soon the American Civil War will send the price of Bombay’s cotton soaring.',
    modernNote: 'In 1857 the cargo was practically underfoot. The port of Mumbai works today through specialised berths and enclosed docks, and its trade is harder to read from this road. The taxi in the foreground carries a fare through a district once laid out around moving goods. Look beyond its roof at the long commercial façades. They give away the money once made so close to the harbour, even on a street where a person can now spend the day without seeing a ship unload.'
  },
  {
    file: 'delhi',
    modern: 'Shoppers, cycle rickshaws and planters fill the lane towards the red gateway.',
    title: 'Delhi',
    earlier: 'Vendors and pedestrians occupy a lane with a red gateway in the distance.',
    later: 'Rubble and boarded buildings flank a much quieter lane.',
    earlierNote: 'A vendor has set out his goods, and the Red Fort still closes the street. Delhi has survived Afghan invasion, but its emperor, Shah Alam II, now keeps court at Allahabad. The Rohilla commander Najib ud-Daula holds power here. In two years Ahmad Shah Abdali will return to Punjab, and only in 1772 will Shah Alam come home under Maratha protection. For now the shutters are open. After what Delhi has already endured, that is a kind of good fortune.',
    laterNote: 'Count the open shops. In May, rebels had brought their cause to Bahadur Shah Zafar, the heir of emperors whose power had dwindled through Afghan invasions, Maratha ascendancy and half a century under British protection. The Company retook Delhi in September. Its troops hold the city, and killings, expulsions and flight have emptied whole streets. In January Zafar will be tried in his own fort, then sent into exile in Rangoon. The man beside the rubble is still here. So many others are gone.',
    modernNote: 'Between the rickshaw and the shopfronts are planters. In the later nineteenth-century view, debris takes up some of the same ground. The remaking of Chandni Chowk has given pedestrians more room around the old route to the Red Fort, though every delivery and every rickshaw has to negotiate the space it leaves. The bustle is a welcome sight after the silence of 1857. It would be easy to see only the fort and overlook the people earning a living on the approach.'
  },
  {
    file: 'goa',
    modern: 'Pedestrians and parked scooters line the paved street before the church.',
    title: 'Goa',
    earlier: 'A dirt street and balconied buildings lead toward a twin-towered church.',
    later: 'The same church and street frame a shop sign, pedestrians and a cart.',
    earlierNote: 'A woman carries a basket towards a church with two white towers. Portuguese Goa is spreading inland, having recently acquired Ponda and territory from the rulers of Sonda. Its old capital is already dwindling, and the viceroy has moved his residence to Panjim. In the years ahead, government will gather more firmly around that river town. The distance between a church door and a market stall can feel like the whole world, even as the colony is changing shape beyond them.',
    laterNote: 'The white towers are still there. The Portuguese are still in power, though their capital has moved to Panjim and their territory now includes the inland New Conquests. In Satari, Dipaji Rane’s rising against new restrictions and levies is a fresh memory. Here a shop is open and a cart can pass. Across the river, a new road to the British frontier will open in 1858. For the government it will be a public improvement. For the villages it crosses, another way for the government to reach them.',
    modernNote: 'A church façade is what this street offers a visitor first. At ground level the more ordinary evidence is in the scooters parked at the edges and the people using the road on foot. Portuguese rule ended in 1961. The churches it left have had another life as places where Goans worship and where visitors are welcome to look. A visitor can go away with a photograph. A family may have come for a wedding or to bury someone.'
  },
  {
    file: 'hindustan',
    modern: 'Villagers, a bicycle and a motorbike share the lane beside the well.',
    title: 'Hindustan · Village',
    earlier: 'Villagers gather beside earthen houses and a roadside well.',
    later: 'Loaded carts and travellers follow a rutted track past the same well.',
    earlierNote: 'Beside the well, the day is measured in buckets and in what a pair of bullocks can pull. This is an imagined north Indian village. In nearby Awadh, Shuja ud-Daula has just regained his dominions after Buxar by agreeing to a heavy indemnity. In the coming seasons his officials and landholders will still look to harvests for the money that keeps his government going. A family can be relieved that the armies have passed and still dread the arrival of a revenue demand.',
    laterNote: 'The well is where it was. On the road, a cart carries whatever could be packed. In Awadh, the Company annexed the kingdom in 1856 and remade its revenue settlements. This year soldiers and landholders joined a revolt that put much of the countryside beyond Company control. Even in December the outcome is unsettled. British troops will retake Lucknow in March, and fighting will continue outside it. The road may lead towards shelter, but a loaded cart tells you how much had to be left behind.',
    modernNote: 'A motorbike has the run of this lane in a way the loaded cart never did. The more consequential change, where the Jal Jeevan Mission has brought dependable piped water, takes place indoors. There is no queue to photograph and no vessel to balance on the way home. The old well makes that absence legible. It is easier to count how many houses received a tap than to reckon who used to fetch the water, and what else those hours might have been spent on.'
  },
  {
    file: 'hyderabad',
    modern: 'A crowd passes stalls under the Charminar.',
    title: 'Hyderabad',
    earlier: 'A crowded bazaar stretches toward the Charminar.',
    later: 'Uniformed men and carts share the street below the Charminar.',
    earlierNote: 'The Charminar rises above jewellery stalls and crowds. Nizam Ali Khan has made Hyderabad his capital, and the people who provision a court are busy below. Far away at Allahabad, Shah Alam has granted the Company claims to the Northern Circars, along the Nizam’s coast. In 1766 the Nizam will come to terms with the Company and accept a promise of military aid. The merchants at these stalls know how to judge a bargain. This one will take generations to reckon.',
    laterNote: 'Uniformed men pass the stalls beneath the Charminar. The Nizam still reigns, but decades of alliance have brought a British Residency, a subsidiary force and, in 1853, the assignment of Berar’s revenues to pay for troops. In July, Turrebaz Khan and his followers attacked the Residency. Afzal ud-Daula and his minister Salar Jung stood by the British, and the attack failed. In 1860 a new treaty will cancel the Nizam’s debt while the Berar arrangement survives. Down here, thankfulness that the bazaar is open may sit beside bitterness over who was arrested.',
    modernNote: 'A set of lac bangles from Laad Bazaar has to fit the wrist and suit the occasion. That helps explain why people come to these lanes in person, even in a city where plenty can be bought by phone. The Charminar draws the eye so decisively that the signs and crowded counters below can look incidental. Yet much of the quarter’s skill is at counter height, in the sizing and matching that gives a wedding purchase some of its ceremony.'
  },
  {
    file: 'lahore',
    modern: 'Stalls and crowds fill the square before the mosque.',
    title: 'Lahore',
    earlier: 'Market stalls crowd the space in front of a mosque.',
    later: 'A wider square opens before the mosque, with a press sign at one side.',
    earlierNote: 'Awning cloth hangs low over the vendors below the mosque. This year Sikh chiefs have taken Lahore from Afghan rule and divided authority among themselves. Another campaign by Ahmad Shah Abdali is still to come, but after his last invasion in 1767 the chiefs will retain their hold. A shopkeeper can lay out his stock again. Whether he dares leave it under the awning overnight is another question.',
    laterNote: 'A printing press has a sign in the square. The city that passed from Sikh chiefs to Ranjit Singh has been ruled by the Company since the annexation of Punjab in 1849. Last May, John Lawrence’s government disarmed Indian regiments at Mian Mir. Now there are more newspapers to read, and this year’s licensing law gives officials greater power over their printers. The Crown will inherit Lahore in 1858. A year later work will begin on a railway. How swiftly news and troops will travel, and how differently that prospect will sound to the people who read it.',
    modernNote: 'Part of the restoration around Wazir Khan Mosque consisted of lowering the square to its old level. For once, recovering a piece of Lahore’s past meant taking something away. Much of what makes this scene worth looking at is newer and more provisional. The awnings go up over stock, the market opens and the view of the mosque changes with where a person can stand. A restored square can give the neighbourhood room to gather. The question of who gets to sell in it belongs to the present.'
  },
  {
    file: 'pondicherry',
    modern: 'People sit at a café opposite the yellow shuttered building.',
    title: 'Pondicherry',
    earlier: 'A yellow shuttered building overlooks a street with unfinished masonry.',
    later: 'Newspaper readers sit opposite the same yellow building and a textile shop.',
    earlierNote: 'Exposed brick shows through the street scene. The British took Pondicherry in 1761 and pulled much of it down. France has just recovered the town, and Governor Law de Lauriston has a port to rebuild. Plans for new walls will follow, with work beginning in 1768. The slower task belongs to the Tamil masons, traders and labourers who have to make a living here while the town goes up around them. An open stall is the beginning of a return.',
    laterNote: 'At the café table a newspaper opens under the French shutters. France has held the town again since 1816, while British power spread across its hinterland. The harbour has found another trade since France abolished slavery in its colonies. Recruiters send Indian workers overseas under indenture. The French administration will draw up new rules for carrying them to Guadeloupe and Martinique in 1858. There is time to linger over a newspaper in this street. At the waterfront, some families are saying goodbye.',
    modernNote: 'At a café table in Puducherry, a shuttered house makes a fine view. Elsewhere in the old town a Tamil house may offer something less conspicuous, a masonry seat called a thinnai, set between the rooms and the street. A person could pause there without going into the house. Heritage tourism has made the painted façades familiar. The seat tells a more intimate story about how much of home once opened directly onto the street.'
  },
  {
    file: 'pune',
    modern: 'Auto-rickshaws and scooters pass market vendors and the small temple.',
    title: 'Pune',
    earlier: 'Vendors, shoppers and a bullock cart fill a lane beside a small temple.',
    later: 'Printed notices and uniformed men appear in the lane beside the temple.',
    earlierNote: 'Women pause by the vegetable baskets, and behind them the bullock cart takes up most of the lane. Peshwa Madhavrao governs from Pune, rebuilding Maratha power after Panipat. Even this December there is talk of another move against Haidar Ali. Madhavrao will bargain with the Nizam in 1766 and lead an army south in 1767. The noise of buyers at the temple corner belongs to a city confident enough to send armies out, and full of households that will wait for their men to come back.',
    laterNote: 'A printed notice is pinned up near the old temple. The court that once employed Pune’s soldiers, scribes and artisans disappeared with the defeat of the Peshwa in 1818. The old city lost people, while the Company cantonment drew troops and suppliers. The year of revolt has passed without the Peshwa’s return. Next June a train will reach Pune from Khandala. For those with goods to carry it will be a new chance. For families who remember the court, the red coats in the lane already tell them how far the old capital has gone.',
    modernNote: 'You can take the Metro to Mandai and emerge in the old market district. That solves the journey to the market. Crossing a lane shared with scooters, crates and a delivery at the kerb is another matter. The little shrine is easiest to make out by its flag, above the shop signs and between newer walls. In the earlier view it had more room around it. Today that ground has other uses from one hour to the next, and the shrine belongs to the working day around it.'
  },
  {
    file: 'srirangapatnam',
    modern: 'Houses and roads spread inside the walls of the riverside fort.',
    title: 'Srirangapatnam',
    earlier: 'A dense settlement fills the walls of a riverside fort.',
    later: 'Open ground and scattered buildings fill much of the same fort enclosure.',
    earlierNote: 'The river bends around a fort full of roofs. Inside those walls Haidar Ali rules Mysore in the name of a Wodeyar. Soldiers, artisans and pilgrims use the same gate. Next year Haidar will campaign on the Malabar coast, and in 1767 war will open against the Company. For those sleeping behind the ramparts there is comfort in the breadth of the river. Everything a capital needs, from provisions to recruits, must still come across it.',
    laterNote: 'Look how much ground lies bare inside the walls. In 1799 Company troops breached the fort and Tipu Sultan died in the fighting. The restored Wodeyar court moved to Mysore, and the British garrison eventually went to Bangalore. The island lost the people and work that a court and an army bring. In December 1857 the temple still draws pilgrims. The island is under British control, and Commissioner Cubbon administers the wider kingdom for the Company. The Crown will inherit that authority next year. The river still has a town to go round, and no capital left to defend.',
    modernNote: 'Follow the walls in the aerial view and you can see where a military boundary became the edge of ordinary neighbourhoods. The open stretches of the 1857 image are broken up by roofs and roads. For somebody walking to the Ranganathaswamy temple, the fort is also the part of town where the errand takes place. The lost capital is easiest to see in the line of the ramparts. Where the 1857 view had a broad patch of scrub, the 2026 picture has streets to give directions by.'
  }
];
