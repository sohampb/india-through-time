const scenes = [
  {
    file: 'calcutta 2',
    title: 'Calcutta · Waterfront',
    earlier: 'Sailing boats pass a riverside fort with scaffolding along the wall.',
    later: 'A paddle steamer passes sailing boats, piers and the fort.',
    earlierNote: 'On the Hooghly, boatmen read the tide and carried Bengal’s goods under sail. That August, the East India Company had gained the right to collect Bengal’s revenues. The merchants behind the fort could now draw income from the country that supplied their cargo.',
    laterNote: 'A paddle steamer breaks the line of sails. The Company needed steadier passage for officials and stores, and regular steam service upriver had begun in 1834. The larger port still depended on crews in country boats to carry cargo between ship and shore.'
  },
  {
    file: 'calcutta 1',
    title: 'Calcutta · Avenue',
    earlier: 'People, bullock carts and a palanquin travel past colonnades and scaffolding.',
    later: 'Horse-drawn carriages pass completed buildings and street lamps.',
    earlierNote: 'Scaffolding rises beside the open ground. A new Fort William was taking shape, and clearing land around it displaced villages as the Company’s town spread south. Palanquin bearers and bullock carts carried people and goods through a landscape being redrawn for defence.',
    laterNote: 'Tall façades and lamps line the avenue. The Company’s capital drew clerks, traders and labourers, and a growing city needed better streets for its traffic. Carriages roll past a palanquin whose bearers still carry its passenger on foot.'
  },
  {
    file: 'calcutta 3',
    title: 'Calcutta · Market',
    earlier: 'Vendors display textiles and baskets of produce in a crowded street.',
    later: 'People gather near textile crates and shopfronts along a paved street.',
    earlierNote: 'Cloth spills from the stalls. Bengal’s handloom weavers supplied buyers across the seas, and merchants and brokers connected village looms to the Company’s ships. In the bazaar, fortunes made far away began with a length of cloth passing from one hand to another.',
    laterNote: 'A crate marked ‘Manchester Cotton Pieces’ sits among the folded cloth. Mechanised British mills could sell cottons cheaply in a market under Company rule. Bengal’s weavers still had customers, but imported cloth narrowed the living many families could earn at the loom.'
  },
  {
    file: 'allahabad',
    title: 'Allahabad',
    earlier: 'Red-coated men walk down an unpaved lane toward an arched gateway.',
    later: 'People pass shop signs, raised pavements and a drain on the same lane.',
    earlierNote: 'Bullock carts and pilgrims shared roads to the meeting of the Ganga and Yamuna. After the Company’s victory at Buxar, Shah Alam II settled at Allahabad and granted it the right to collect Bengal’s revenues. The red coats in the lane hint at where power was passing.',
    laterNote: 'The street is paved in the later view, but its order comes after a brutal year. Maulvi Liaquat Ali led the June rising, and the Company held the fort and retook the town. British reprisals fell on civilians in the city and surrounding villages.'
  },
  {
    file: 'bangalore',
    title: 'Bangalore',
    earlier: 'A busy market with tiled roofs and bullock carts leads to a temple gateway.',
    later: 'More buildings flank the market and dot the hillside behind the temple.',
    earlierNote: 'Under Haidar Ali, Bangalore’s fort mattered to a Mysore kingdom growing in power. Outside its walls, traders spread grain and woven cloth beneath tiled roofs. Bullocks shouldered the work of bringing the countryside into town.',
    laterNote: 'The market thickens and roofs spread up the hillside. The British cantonment, founded in 1809, brought soldiers and workers. When British officials took over Mysore’s administration in 1831, their offices brought more people and business. The old market still moved at the pace of a bullock cart.'
  },
  {
    file: 'bhopal',
    title: 'Bhopal',
    earlier: 'A scattered lakeside settlement sits below a hilltop fort.',
    later: 'Buildings cluster along the lake, with an ornate façade and a busier road.',
    earlierNote: 'Under Nawab Faiz Muhammad Khan, the town gathered between fort and lake. Boats crossed the water, and pack animals carried goods through the hills. Seen from above, the houses occupy only a small part of the shore.',
    laterNote: 'The shoreline has filled with masonry and market traffic, the visible life of a princely capital. An 1818 treaty tied Bhopal to the Company. Regent Sikandar Begum upheld that alliance during the uprising, even as some of her own subjects rose against the British.'
  },
  {
    file: 'bombay',
    title: 'Bombay',
    earlier: 'People move cargo along an unpaved port street with ships beyond.',
    later: 'Merchant signs hang above a paved street full of carts and bales.',
    earlierNote: 'The Company held the island port, where Parsi and Gujarati merchants helped link Bombay to the Arabian Sea trade. Dockworkers, carters and sailors moved goods between ships and stalls. A bale’s journey depended on tide, wind and the strength of the people who carried it.',
    laterNote: 'More bales, taller warehouses and more hands crowd the port. Cotton exports drew merchants and workers, and the railway to Thane, open since 1853, began to link Bombay to inland markets. The bullock in the street still had the last stretch to walk.'
  },
  {
    file: 'delhi',
    title: 'Delhi',
    earlier: 'Vendors and pedestrians occupy a lane with a red gateway in the distance.',
    later: 'Rubble and boarded buildings flank a much quieter lane.',
    earlierNote: 'The Red Fort still stood at the end of streets worked by artisans and traders. After Afghan invasions, the Mughal emperor Shah Alam II was at Allahabad, and the Rohilla leader Najib ud-Daula held power in Delhi. Goods still came to market on foot and by cart.',
    laterNote: 'The boarded shops and rubble are the aftermath of a siege. Rebels rallied around Bahadur Shah Zafar, and Company forces retook Delhi in September with heavy artillery. Killings, expulsions and flight emptied neighbourhoods. In the quiet of this street, the missing people are the hardest thing to see.'
  },
  {
    file: 'goa',
    title: 'Goa',
    earlier: 'A dirt street and balconied buildings lead toward a twin-towered church.',
    later: 'The same church and street frame a shop sign, pedestrians and a cart.',
    earlierNote: 'The church towers rose over a Portuguese colony. Goan households, vendors and clergy shared streets where a basket on the head or a cart did the work of transport. Old Goa, the seat of government, was already in decline.',
    laterNote: 'The church holds its place in the view, though the centre of government had moved. As Old Goa declined, Portuguese officials made Panjim the capital in 1843, shifting administrative work and settlement toward the riverfront there. In this street, the basket and cart still set the pace.'
  },
  {
    file: 'hindustan',
    title: 'Hindustan · Village',
    earlier: 'Villagers gather beside earthen houses and a roadside well.',
    later: 'Loaded carts and travellers follow a rutted track past the same well.',
    earlierNote: 'At the village well, water came up by rope and bucket. Families worked the land with animal power and met obligations to local revenue holders. This rural scene evokes the north Indian countryside, where the demands of distant courts reached people through the next harvest.',
    laterNote: 'Here a loaded cart suggests how little a family could take onto the road. In places such as Awadh, annexed in 1856, Company revenue changes unsettled village ties and helped feed the uprising. Fighting made those familiar roads routes of flight as well as trade.'
  },
  {
    file: 'hyderabad',
    title: 'Hyderabad',
    earlier: 'A crowded bazaar stretches toward the Charminar.',
    later: 'Uniformed men and carts share the street below the Charminar.',
    earlierNote: 'Under Nizam Ali Khan, Hyderabad was again the seat of the Asaf Jahi court. Around the Charminar, jewellers, textile sellers and carriers lived by the traffic of a capital. A cart and a pair of shoulders could keep a shop supplied for another day.',
    laterNote: 'The bazaar still hums under the Charminar, with uniformed men now in the frame. The Company had taken control of Berar’s revenues in 1853 to pay for troops. The Nizam and Salar Jung stood by the alliance when rebels attacked the British Residency in July.'
  },
  {
    file: 'lahore',
    title: 'Lahore',
    earlier: 'Market stalls crowd the space in front of a mosque.',
    later: 'A wider square opens before the mosque, with a press sign at one side.',
    earlierNote: 'Sikh chiefs had taken Lahore from Afghan control that year. Below the mosque, small traders and craftspeople worked from crowded stalls. News of who held the city could travel through that market as quickly as a voice could carry.',
    laterNote: 'The press sign marks a new trade in a city annexed by the Company in 1849. Printers and readers made a market for newspapers, while British officers disarmed Indian troops at nearby Mian Mir in May 1857. The same year brought more news to print and closer scrutiny of what could be printed.'
  },
  {
    file: 'pondicherry',
    title: 'Pondicherry',
    earlier: 'A yellow shuttered building overlooks a street with unfinished masonry.',
    later: 'Newspaper readers sit opposite the same yellow building and a textile shop.',
    earlierNote: 'France had recovered Pondicherry that year, four years after the British demolished much of the town. Tamil traders, labourers and artisans helped bring the streets back to life. The exposed brick in the scene catches something of how slowly a town can return.',
    laterNote: 'A newspaper opens at the café table and a textile sign overlooks a working street. French rule had been restored for good in 1816, giving the coastal enclave decades to rebuild. Tamil merchants and workers sustained its trade, and print carried news into its daily life.'
  },
  {
    file: 'pune',
    title: 'Pune',
    earlier: 'Vendors, shoppers and a bullock cart fill a lane beside a small temple.',
    later: 'Printed notices and uniformed men appear in the lane beside the temple.',
    earlierNote: 'Under Peshwa Madhavrao I, Pune was a centre of Maratha power. The court supported soldiers, scribes and craftspeople, while bullock carts brought food and cloth into the lanes. Around the temple, the needs of a capital were paid for in small transactions.',
    laterNote: 'The temple still overlooks the market, but the soldiers and printed notices belong to Company rule. The defeat of the Peshwa in 1818 took away court patronage, and the old city lost population. The cantonment drew a new economy of soldiers, servants and suppliers.'
  },
  {
    file: 'srirangapatnam',
    title: 'Srirangapatnam',
    earlier: 'A dense settlement fills the walls of a riverside fort.',
    later: 'Open ground and scattered buildings fill much of the same fort enclosure.',
    earlierNote: 'Within the Kaveri’s bends, ramparts sheltered Haidar Ali’s capital. Soldiers, traders and temple pilgrims passed through its gates. The river and the walls were part of the town’s defence, and a crowded town depended on the protection they offered.',
    laterNote: 'The walls enclose stretches of open ground. Company forces took the fort in 1799, killing Tipu Sultan, and the restored Wodeyar court moved to Mysore. With the court went work and patronage. The temple still had its pilgrims, but the island had lost the daily traffic of a capital.'
  }
];
