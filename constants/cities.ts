/**
 * City landing pages, served at /nigerian-food/[slug]. They exist so people
 * searching "Nigerian food in <city>" or "African food <city>" find Potlly.
 *
 * Google treats near-identical location pages as doorway pages, so every city
 * carries its own story, neighbourhoods, moments and at least one question of
 * its own. Only add a city where Potlly has cooks today.
 */

export type CityMoment = {
  title: string;
  body: string;
  image: string;
  alt: string;
};

export type City = {
  slug: string;
  name: string;
  province: string;
  /** Muted second line of the H1, after "Nigerian & African food in <city>." */
  answer: string;
  lead: string;
  /** Meta description: at most ~155 characters. */
  description: string;
  story: [string, string];
  neighbourhoods: string[];
  campuses: string[];
  moments: [CityMoment, CityMoment, CityMoment];
  /** Questions only this city gets, on top of the shared ones. */
  faqs: [question: string, answer: string][];
};

export const cities: City[] = [
  {
    slug: "toronto",
    name: "Toronto",
    province: "Ontario",
    answer: "From a kitchen down the road.",
    lead: "Jollof that tastes like a Saturday owambe, egusi like your mum’s, suya with real yaji. Toronto’s Nigerian and African home cooks are on Potlly, and they deliver to your door.",
    description:
      "Find Nigerian and African home cooks in Toronto on Potlly. Jollof, egusi, suya and more from Scarborough to Etobicoke. Order in the app or on the web.",
    story: [
      "Canada’s largest Nigerian community lives across the Greater Toronto Area, and so do the cooks who feed it. Many started out cooking for family, then for church, then for a WhatsApp group that outgrew itself. Potlly puts them all in one place, with menus, prices and reviews you can see before you order.",
      "This isn’t a restaurant guide. Every kitchen on Potlly is a person, not a chain, and each one sets its own menu, prices and delivery area. Open the app with your Toronto address and you’ll see who cooks for your street.",
    ],
    neighbourhoods: ["Scarborough", "North York", "Etobicoke", "Rexdale", "York", "Downsview", "East York", "Downtown"],
    campuses: ["University of Toronto", "York University", "Toronto Metropolitan University", "Humber", "Centennial", "Seneca", "George Brown"],
    moments: [
      {
        title: "First winter, first proper meal",
        body: "Fresh off the plane and the TTC still confuses you. Jollof and fried fish at your door makes a big city feel smaller.",
        image: "/food/hero-main.webp",
        alt: "A plate of smoky jollof rice with fried plantain, salad and grilled fish",
      },
      {
        title: "Sunday after service",
        body: "Church ran long and nobody wants to cook. Order pounded yam and egusi for the whole table before you’ve left the car park.",
        image: "/food/dish-egusi.webp",
        alt: "Egusi soup served with pounded yam and assorted meat",
      },
      {
        title: "The party is Saturday",
        body: "Birthday, naming ceremony or a proper owambe: pre-order the jollof and small chops so you can enjoy your own party.",
        image: "/food/kitchen-nkechi.webp",
        alt: "A tray of Nigerian small chops",
      },
    ],
    faqs: [
      [
        "Is Potlly a Nigerian restaurant in Toronto?",
        "No. Potlly is an app that connects you with Nigerian and African home cooks across Toronto. You order from the cook directly, and they deliver or arrange delivery to you.",
      ],
    ],
  },
  {
    slug: "brampton",
    name: "Brampton",
    province: "Ontario",
    answer: "Cooked by someone who gets it.",
    lead: "Brampton’s Nigerian community is big, busy and hungry. Potlly brings the city’s home cooks to your phone: ofada stew, efo riro, peppered chicken and more, from a kitchen near you.",
    description:
      "Nigerian and African home cooking in Brampton, from Bramalea to Springdale. Find local cooks on Potlly and order jollof, egusi and more in the app or online.",
    story: [
      "Ask anyone in Brampton where to get proper Nigerian food and you’ll get a phone number, a church name and “tell her I sent you”. Potlly turns that word of mouth into something you can browse: real cooks across Brampton and the rest of the Greater Toronto Area, their menus and what other customers thought.",
      "So many Brampton families came here together that the city’s cooks know exactly what a Sunday pot of stew should taste like. Each kitchen sets its own delivery area and fee, so add your address to see who delivers to your street.",
    ],
    neighbourhoods: ["Bramalea", "Springdale", "Heart Lake", "Mount Pleasant", "Castlemore", "Sandalwood", "Fletcher’s Meadow", "Downtown Brampton"],
    campuses: ["Sheridan College (Davis)", "Algoma University Brampton"],
    moments: [
      {
        title: "Long shift, no energy",
        body: "After a twelve-hour shift, the last thing you want is to start a pot from scratch. Let a Brampton cook do the stirring.",
        image: "/food/dish-ofada.webp",
        alt: "Ofada rice with spicy assorted-meat stew",
      },
      {
        title: "Family visiting from home",
        body: "They flew in convinced Canada has no good food. Prove them wrong with efo riro that passes inspection.",
        image: "/food/dish-efo-riro.webp",
        alt: "Efo riro with fried mackerel and cow skin",
      },
      {
        title: "Match night with the guys",
        body: "Peppered chicken, suya and cold zobo for the group. Argue about the football in peace.",
        image: "/food/dish-peppered-chicken.webp",
        alt: "Grilled peppered chicken",
      },
    ],
    faqs: [
      [
        "Do Brampton cooks deliver to Mississauga or Toronto?",
        "Some do. Every kitchen sets its own delivery area and fee, and both are shown on its profile. Add your address and Potlly shows the cooks who deliver to you.",
      ],
    ],
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    province: "Ontario",
    answer: "From a cook in your neighbourhood.",
    lead: "Moi moi for the lunchboxes, pepper soup for a cold night, jollof for the whole street. Mississauga’s Nigerian and African home cooks are on Potlly.",
    description:
      "Find Nigerian and African food in Mississauga from local home cooks on Potlly. Malton, Meadowvale, Erin Mills and more. Order in the app or on the web.",
    story: [
      "Mississauga’s African families are spread right across the city, from Malton by the airport to Meadowvale and Erin Mills. That makes the good cooks hard to find unless someone tells you. Potlly does the telling: open the app and see the kitchens that cook near you.",
      "Every kitchen is run by a real person who sets their own menu, prices and delivery area. You read reviews from other customers, order in the app, and pay the cook directly by e-Transfer or cash.",
    ],
    neighbourhoods: ["Malton", "Meadowvale", "Erin Mills", "Cooksville", "Churchill Meadows", "Streetsville", "City Centre", "Hurontario"],
    campuses: ["University of Toronto Mississauga", "Sheridan College (Hazel McCallion)"],
    moments: [
      {
        title: "Just landed at Pearson",
        body: "Your first meal in Canada shouldn’t come from a vending machine. Have jollof and stew waiting by the time you’ve unpacked.",
        image: "/food/kitchen-mama-tayo.webp",
        alt: "Jollof rice with stew",
      },
      {
        title: "A lunchbox from home",
        body: "Moi moi and fried rice the kids actually finish. Pre-order for the week and school mornings get easier.",
        image: "/food/dish-moi-moi.webp",
        alt: "Moi moi served with fish and boiled egg",
      },
      {
        title: "Friday, finally",
        body: "The week is done. Puff-puff, suya and a plate of something hot is the only plan you need.",
        image: "/food/dish-puff-puff.webp",
        alt: "A bowl of golden puff-puff",
      },
    ],
    faqs: [
      [
        "I’ve just arrived in Mississauga. Can I order before I have a Canadian bank account?",
        "Yes. You can pay the cook in cash on delivery as well as by Interac e-Transfer, so you can order from your first week.",
      ],
    ],
  },
  {
    slug: "calgary",
    name: "Calgary",
    province: "Alberta",
    answer: "Even when it’s minus thirty.",
    lead: "Alberta’s Nigerian community has grown fast, and Calgary’s home cooks have kept up. Find pepper soup for the cold snaps, jollof for every celebration and suya for Stampede week on Potlly.",
    description:
      "Nigerian and African home cooks in Calgary, from Saddle Ridge to Evanston. Find jollof, egusi, pepper soup and more on Potlly. Order in the app or online.",
    story: [
      "Calgary has one of the fastest-growing Nigerian communities in Canada, with families settling in the northeast and in new communities right across the city. The cooks came too. Potlly helps you find them without asking around at every church and African store.",
      "Winters here are long, and nothing fixes a cold evening like a bowl of pepper soup. Each kitchen sets its own menu, prices and delivery area, so put in your Calgary address to see who delivers to you.",
    ],
    neighbourhoods: ["Saddle Ridge", "Taradale", "Martindale", "Skyview Ranch", "Cityscape", "Redstone", "Evanston", "Downtown and the Beltline"],
    campuses: ["University of Calgary", "SAIT", "Mount Royal University", "Bow Valley College"],
    moments: [
      {
        title: "Minus thirty outside",
        body: "Pepper soup hot enough to fight a Calgary cold snap, delivered so you don’t have to scrape the car.",
        image: "/food/story-pot.webp",
        alt: "A cook stirring a large pot of Nigerian stew",
      },
      {
        title: "Stampede week, Naija style",
        body: "Suya on a skewer beats a corn dog. Order for the group before you head out.",
        image: "/food/dish-suya.webp",
        alt: "Skewers of spiced suya beef fresh off the grill",
      },
      {
        title: "Housewarming in the northeast",
        body: "New house, new city, same family. Feed everyone with trays of jollof and fried plantain.",
        image: "/food/dish-party-jollof.webp",
        alt: "Party jollof rice with fried plantain",
      },
    ],
    faqs: [
      [
        "Can I get Nigerian food delivered in northeast Calgary?",
        "Yes. Put in your address, whether that’s Saddle Ridge, Taradale or Skyview Ranch, and Potlly shows the Nigerian and African cooks who deliver there. Each kitchen sets its own delivery area.",
      ],
    ],
  },
  {
    slug: "edmonton",
    name: "Edmonton",
    province: "Alberta",
    answer: "Warm, filling and close by.",
    lead: "From Mill Woods to Clareview, Edmonton’s Nigerian and African home cooks are making the dishes you grew up on. Find them on Potlly and get a plate of home delivered.",
    description:
      "Find Nigerian and African food in Edmonton from local home cooks on Potlly. Mill Woods, Clareview, Windermere and more. Order in the app or on the web.",
    story: [
      "Edmonton’s African community has grown with every new intake at the universities and every family that came west for work. Somewhere in that story there’s always a cook whose stew everyone talks about. Potlly makes that cook easy to find.",
      "Students at the University of Alberta, NAIT and MacEwan can get a taste of home without a two-bus trip to an African store. Every kitchen sets its own delivery area and fee, so your address decides who you see.",
    ],
    neighbourhoods: ["Mill Woods", "Clareview", "Castle Downs", "Summerside", "Windermere", "The Meadows", "Terwillegar", "Downtown and Oliver"],
    campuses: ["University of Alberta", "NAIT", "MacEwan University", "NorQuest College"],
    moments: [
      {
        title: "Exam season",
        body: "Three papers in one week and the residence kitchen is a mess. Fried rice and chicken is proper study fuel.",
        image: "/food/dish-fried-rice.webp",
        alt: "Fried rice with chicken, sweet corn, carrots and green peas",
      },
      {
        title: "The family group call",
        body: "Mum asks if you’re eating well. With egusi and ponmo on the table, you can finally say yes and mean it.",
        image: "/food/kitchen-adas-pot.webp",
        alt: "Egusi soup with ponmo and beef",
      },
      {
        title: "Home after a long rotation",
        body: "Two weeks away and you’ve been dreaming about ofada. Order before you’ve even unpacked.",
        image: "/food/kitchen-ofada.webp",
        alt: "Ofada rice with stew",
      },
    ],
    faqs: [
      [
        "Can students at the University of Alberta order to residence?",
        "If your residence is inside a kitchen’s delivery area, yes. Add your address in the app and Potlly shows the cooks who deliver to you.",
      ],
    ],
  },
  {
    slug: "ottawa",
    name: "Ottawa",
    province: "Ontario",
    answer: "Made the way it should be.",
    lead: "Students at uOttawa and Carleton, families in Barrhaven and Orléans, newcomers still learning the bus routes: Ottawa’s Nigerian and African home cooks are on Potlly.",
    description:
      "Nigerian and African home cooking in Ottawa, from Barrhaven to Orléans. Find local cooks on Potlly and order jollof, egusi, suya and more in the app or online.",
    story: [
      "Ottawa’s African community is a mix of students, public servants and newcomers, and plenty of them live a long way from a good African store. Potlly brings the city’s home cooks into one app, with menus, prices and reviews.",
      "Whether you’re in a downtown residence or out in Kanata, each kitchen sets its own delivery area and fee. Add your address and see who cooks near you.",
    ],
    neighbourhoods: ["Barrhaven", "Orléans", "Kanata", "Nepean", "Centretown", "Sandy Hill", "Vanier", "Gloucester"],
    campuses: ["University of Ottawa", "Carleton University", "Algonquin College"],
    moments: [
      {
        title: "Snowed in, again",
        body: "The canal is frozen and so are you. Egusi and pounded yam will thaw you out.",
        image: "/food/dish-egusi.webp",
        alt: "Egusi soup served with pounded yam and assorted meat",
      },
      {
        title: "Study group at Carleton",
        body: "Meat pies and puff-puff for everyone, because nobody focuses on an empty stomach.",
        image: "/food/dish-meat-pie.webp",
        alt: "Golden baked meat pies",
      },
      {
        title: "1 October, done properly",
        body: "Independence Day deserves more than a flag emoji. Jollof, chicken and zobo for everyone who comes over.",
        image: "/food/dish-zobo.webp",
        alt: "Glasses of zobo, a chilled hibiscus drink",
      },
    ],
    faqs: [
      [
        "Can I pre-order food in Ottawa for Independence Day or a celebration?",
        "Yes. You can pre-order for a later date in the app, so book food for 1 October, a birthday or a naming ceremony early, especially for large orders.",
      ],
    ],
  },
  {
    slug: "winnipeg",
    name: "Winnipeg",
    province: "Manitoba",
    answer: "Worth the cold.",
    lead: "Winnipeg’s Nigerian community has grown quickly, and so has the appetite for proper home food. Find the city’s Nigerian and African cooks on Potlly, from Waverley West to The Maples.",
    description:
      "Find Nigerian and African home cooks in Winnipeg on Potlly. Jollof, egusi, pepper soup and more across Waverley West, St. Vital, The Maples and beyond.",
    story: [
      "Many Nigerians who moved to Manitoba in recent years made Winnipeg home, and plenty of them brought a family recipe worth sharing. Potlly gives those cooks a shopfront and gives you a way to find them.",
      "In a city where winter can last half the year, a hot plate of pepper soup or jollof matters. Each kitchen sets its own delivery area and fee, so add your Winnipeg address to see who delivers to you.",
    ],
    neighbourhoods: ["Waverley West", "Fort Richmond", "St. Vital", "Transcona", "The Maples", "Garden City", "West End", "Downtown and the Exchange"],
    campuses: ["University of Manitoba", "University of Winnipeg", "Red River College Polytechnic"],
    moments: [
      {
        title: "Forty below with the wind",
        body: "Stay in, leave the parka on the hook, and let the jollof come to you.",
        image: "/food/hero-main.webp",
        alt: "A plate of smoky jollof rice with fried plantain, salad and grilled fish",
      },
      {
        title: "Your PR came through",
        body: "Mark it with a proper spread for everyone who helped along the way. You earned this one.",
        image: "/food/story-table.webp",
        alt: "Trays of jollof rice, grilled chicken and fried plantain being packed for a gathering",
      },
      {
        title: "Sunday rice",
        body: "Some traditions travel well. Rice and stew, cooked by someone who knows how it’s done.",
        image: "/food/kitchen-mama-tayo.webp",
        alt: "Jollof rice with stew",
      },
    ],
    faqs: [
      [
        "Can I get Nigerian food near the University of Manitoba?",
        "Add your Fort Richmond or residence address in the app and Potlly shows the Nigerian and African cooks who deliver there.",
      ],
    ],
  },
  {
    slug: "montreal",
    name: "Montreal",
    province: "Quebec",
    answer: "Ici aussi. Right here too.",
    lead: "Montreal’s African community is one of the most varied in Canada. On Potlly you’ll find Nigerian home cooking alongside cooks from across West and Central Africa, from Côte-des-Neiges to Saint-Laurent.",
    description:
      "Nigerian and African food in Montreal from local home cooks on Potlly. Jollof, egusi, suya and more in Côte-des-Neiges, Saint-Laurent, NDG and beyond.",
    story: [
      "Montreal is home to large Cameroonian, Ivorian, Senegalese and Congolese communities, and a Nigerian community that grows with every intake at McGill and Concordia. Potlly welcomes cooks from across Africa, so menus can run from jollof and egusi to ndolé, attiéké and thieboudienne.",
      "Every kitchen sets its own menu, prices and delivery area. Add your Montreal address and you’ll see the cooks who deliver to you, with reviews from people who’ve ordered before.",
    ],
    neighbourhoods: ["Côte-des-Neiges", "Notre-Dame-de-Grâce", "Saint-Laurent", "Montréal-Nord", "LaSalle", "Verdun", "Ahuntsic", "Downtown and the Plateau"],
    campuses: ["McGill University", "Concordia University", "Université de Montréal", "UQAM"],
    moments: [
      {
        title: "January in Montreal",
        body: "When the snowbanks are taller than you are, egusi and pounded yam is the right answer.",
        image: "/food/kitchen-adas-pot.webp",
        alt: "Egusi soup with ponmo and beef",
      },
      {
        title: "Final year at Concordia",
        body: "Thesis due, budget tight, homesick anyway. A plate of jollof fixes two out of three.",
        image: "/food/hero-main.webp",
        alt: "A plate of smoky jollof rice with fried plantain, salad and grilled fish",
      },
      {
        title: "A table for every flag",
        body: "Nigerian, Cameroonian, Ivorian: friends from everywhere around one big table. Order a bit of everything.",
        image: "/food/story-table.webp",
        alt: "Trays of jollof rice, grilled chicken and fried plantain being packed for a gathering",
      },
    ],
    faqs: [
      [
        "Can I find Cameroonian, Ivorian or Senegalese food on Potlly in Montreal?",
        "Potlly welcomes cooks from across Africa, so alongside Nigerian classics you may find dishes like ndolé, attiéké and thieboudienne. What you see depends on which kitchens deliver to your address.",
      ],
    ],
  },
];

export const cityPath = (slug: string) => `/nigerian-food/${slug}`;

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);

/** "A, B or C" — for weaving neighbourhood names into a sentence. */
export function orList(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;
}

/** Questions every city page answers, followed by the city's own. */
export function cityFaqs(city: City): [string, string][] {
  return [
    [
      `Where can I get Nigerian food in ${city.name}?`,
      `On Potlly. Open the iPhone app or app.potlly.com, add your ${city.name} address and you’ll see the Nigerian and African home cooks who deliver to you, with their menus, prices and reviews.`,
    ],
    [
      `Which parts of ${city.name} do Potlly cooks deliver to?`,
      `Each kitchen sets its own delivery area and fee, shown on its profile. Whether you’re in ${orList(city.neighbourhoods.slice(0, 3))}, add your address and Potlly shows the cooks who deliver to you.`,
    ],
    ...city.faqs,
    [
      `Can I order food for a party in ${city.name}?`,
      `Yes. Kitchens set their own menus, and some offer party trays such as party jollof with chicken, fried rice and small chops. Pre-order for your date in the app, and for a big event in ${city.name}, order a few days ahead.`,
    ],
    [
      "How do I pay?",
      "You pay the cook directly by Interac e-Transfer or cash on delivery. Potlly doesn’t process payments and adds no fee to the cook’s price.",
    ],
  ];
}
