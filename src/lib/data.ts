export type LocalizedText = Record<"es" | "en" | "de" | "fr", string>;

export type MenuItem = {
  id: string;
  name: LocalizedText;
  desc?: LocalizedText;
  price: string;
  category: "starters" | "fish" | "meats";
  image?: string;
  featured?: boolean;
};

const same = (value: string): LocalizedText => ({ es: value, en: value, de: value, fr: value });

export const menuData: MenuItem[] = [
  { id: "anchoas", name: { es: "Anchoas de Santoña", en: "Santoña anchovies", de: "Sardellen aus Santoña", fr: "Anchois de Santoña" }, price: "23 €", category: "starters" },
  { id: "ensalada_tomate", name: { es: "Ensalada de tomate y queso", en: "Tomato & cheese salad", de: "Tomaten-Käse-Salat", fr: "Salade tomate et fromage" }, price: "16,50 €", category: "starters" },
  { id: "ensaladilla", name: { es: "Ensaladilla rusa", en: "Russian salad", de: "Russischer Salat", fr: "Salade russe" }, price: "16,50 €", category: "starters" },
  { id: "puding", name: { es: "Puding casero de pescado", en: "Homemade fish pudding", de: "Hausgemachter Fischpudding", fr: "Pudding de poisson maison" }, price: "17 €", category: "starters" },
  { id: "jamon", name: { es: "Jamón ibérico", en: "Iberian cured ham", de: "Iberischer Schinken", fr: "Jambon ibérique" }, price: "25 €", category: "starters" },
  { id: "croquetas", name: { es: "Croquetas de jamón ibérico", en: "Iberian ham croquettes", de: "Kroketten mit iberischem Schinken", fr: "Croquettes de jambon ibérique" }, price: "16 €", category: "starters" },
  { id: "rabas", name: { es: "Rabas de magano", en: "Local fried squid", de: "Frittierter Tintenfisch", fr: "Calamars frits" }, desc: { es: "Uno de los imprescindibles de la casa", en: "A house essential", de: "Ein Klassiker des Hauses", fr: "Un incontournable de la maison" }, price: "22 €", category: "starters", image: "/tucho/images/instagram/rabas.jpg", featured: true },
  { id: "verduras", name: { es: "Verduras de temporada", en: "Seasonal vegetables", de: "Saisongemüse", fr: "Légumes de saison" }, price: "16,50 €", category: "starters" },
  { id: "gambas", name: { es: "Gambas frescas", en: "Fresh prawns", de: "Frische Garnelen", fr: "Crevettes fraîches" }, price: "24 €", category: "starters" },
  { id: "zamburinas", name: { es: "Zamburiñas a la plancha", en: "Grilled scallops", de: "Gegrillte Jakobsmuscheln", fr: "Pétoncles grillés" }, price: "23 €", category: "starters" },
  { id: "pastel_setas", name: { es: "Pastel templado de setas", en: "Warm mushroom tart", de: "Warmer Pilzkuchen", fr: "Tarte tiède aux champignons" }, price: "18 €", category: "starters" },
  { id: "pulpo", name: { es: "Pulpo a la gallega", en: "Galician-style octopus", de: "Pulpo nach galicischer Art", fr: "Poulpe à la galicienne" }, price: "26 €", category: "starters" },
  { id: "langostino", name: { es: "Langostino fresco de Huelva", en: "Fresh Huelva prawns", de: "Frische Garnelen aus Huelva", fr: "Langoustines fraîches de Huelva" }, price: "88 €/kg", category: "starters" },
  { id: "necora", name: { es: "Nécora cocida o a la plancha", en: "Boiled or grilled velvet crab", de: "Gekochte oder gegrillte Samtkrabbe", fr: "Étrille cuite ou grillée" }, price: "50 €/kg", category: "starters", image: "/tucho/images/restaurant/space-4.jpg" },

  { id: "lubina", name: { es: "Lubina al horno o a la plancha", en: "Baked or grilled sea bass", de: "Wolfsbarsch aus dem Ofen oder vom Grill", fr: "Bar au four ou grillé" }, desc: { es: "Para 2 personas", en: "For 2 people", de: "Für 2 Personen", fr: "Pour 2 personnes" }, price: "58 €/kg", category: "fish" },
  { id: "lenguado", name: { es: "Lenguado a la plancha o meunière", en: "Grilled or meunière sole", de: "Seezunge vom Grill oder nach Müllerin-Art", fr: "Sole grillée ou meunière" }, price: "70 €/kg", category: "fish" },
  { id: "rodaballo", name: { es: "Rodaballo a la plancha o frito", en: "Grilled or fried turbot", de: "Steinbutt vom Grill oder frittiert", fr: "Turbot grillé ou frit" }, desc: { es: "Para 2 personas · refrito de ajo", en: "For 2 people · garlic dressing", de: "Für 2 Personen · Knoblauchdressing", fr: "Pour 2 personnes · ail doré" }, price: "65 €/kg", category: "fish", image: "/tucho/images/instagram/rodaballo.jpg", featured: true },
  { id: "merluza_rebozada", name: { es: "Merluza rebozada, cocida o a la plancha", en: "Battered, boiled or grilled hake", de: "Seehecht paniert, gekocht oder gegrillt", fr: "Merlu pané, cuit ou grillé" }, price: "26 €", category: "fish" },
  { id: "merluza_salsa", name: { es: "Merluza en salsa verde", en: "Hake in green sauce", de: "Seehecht in grüner Sauce", fr: "Merlu en sauce verte" }, desc: { es: "Con almejas y gambas", en: "With clams and prawns", de: "Mit Muscheln und Garnelen", fr: "Avec palourdes et crevettes" }, price: "28 €", category: "fish" },
  { id: "rape_rebozado", name: { es: "Rape rebozado", en: "Battered monkfish", de: "Panierter Seeteufel", fr: "Lotte panée" }, price: "26 €", category: "fish" },
  { id: "rape_horno", name: { es: "Rape al horno o a la plancha", en: "Baked or grilled monkfish", de: "Seeteufel aus dem Ofen oder vom Grill", fr: "Lotte au four ou grillée" }, desc: { es: "Para 2 personas", en: "For 2 people", de: "Für 2 Personen", fr: "Pour 2 personnes" }, price: "58 €", category: "fish" },
  { id: "san_martin", name: { es: "San Martín a la plancha o frito", en: "Grilled or fried John Dory", de: "Petersfisch vom Grill oder frittiert", fr: "Saint-Pierre grillé ou frit" }, desc: { es: "Para 2 personas", en: "For 2 people", de: "Für 2 Personen", fr: "Pour 2 personnes" }, price: "58 €/kg", category: "fish" },

  { id: "solomillo", name: { es: "Solomillo de novilla", en: "Heifer sirloin", de: "Färsenfilet", fr: "Filet de génisse" }, price: "26 €", category: "meats" },
  { id: "chuletillas", name: { es: "Chuletillas de lechazo", en: "Baby lamb chops", de: "Milchlammkoteletts", fr: "Côtelettes d’agneau de lait" }, price: "24 €", category: "meats" },
  { id: "chuleta", name: { es: "Chuleta de novilla", en: "Heifer chop", de: "Färsenkotelett", fr: "Côte de génisse" }, price: "50 €/kg", category: "meats", image: "/tucho/images/restaurant/space-3.jpg", featured: true },
  { id: "entrecot", name: same("Entrecot"), price: "23,50 €", category: "meats" },
];

export type WineGroup = { id: string; title: LocalizedText; wines: Array<{ name: string; price: string }> };

export const wineGroups: WineGroup[] = [
  { id: "riojas", title: { es: "Riojas", en: "Rioja", de: "Rioja", fr: "Rioja" }, wines: [["Viña Real", "21 €"], ["Ramón Bilbao", "20 €"], ["Beronia", "18 €"], ["Viña Alberdi", "21 €"], ["Muga", "30 €"], ["Campillo", "25 €"], ["La Montesa", "26 €"], ["Sierra Cantabria", "23 €"], ["Lan", "18 €"]].map(([name, price]) => ({ name, price })) },
  { id: "reservas", title: { es: "Reservas", en: "Reserva wines", de: "Reservas", fr: "Réserves" }, wines: [["Marqués de Vargas", "29 €"], ["Marqués de Riscal", "30 €"], ["Viña Arana", "52 €"], ["Viña Ardanza", "40 €"], ["Imperial", "42 €"], ["Marqués de Murrieta", "38 €"], ["Reserva 904", "88 €"]].map(([name, price]) => ({ name, price })) },
  { id: "riberas", title: { es: "Riberas", en: "Ribera del Duero", de: "Ribera del Duero", fr: "Ribera del Duero" }, wines: [["Finca Resalso", "22 €"], ["Viña Mayor", "22 €"], ["Emilio Moro", "33 €"], ["Pago de los Capellanes", "40 €"], ["Pesquera", "36 €"], ["Pedrosa", "36 €"], ["Portia Roble", "18 €"], ["Valduero", "35 €"], ["Dehesa de los Canónigos", "36 €"], ["Abadía Retuerta", "40 €"]].map(([name, price]) => ({ name, price })) },
  { id: "blancos", title: { es: "Albariños y blancos", en: "Albariño & white wines", de: "Albariño & Weißweine", fr: "Albariño & vins blancs" }, wines: [["Terras Gauda", "24 €"], ["Martín Codax", "23,50 €"], ["Santiago Ruiz", "26 €"], ["Mar de Frades", "24 €"], ["Sin Palabras", "23,50 €"], ["Cunqueiro", "23 €"], ["Polvorete", "22 €"], ["José Pariente", "21 €"], ["Hombre Pez", "17 €"], ["Txakoli", "22 €"]].map(([name, price]) => ({ name, price })) },
  { id: "burbujas", title: { es: "Cavas y champagnes", en: "Cava & champagne", de: "Cava & Champagner", fr: "Cava & champagne" }, wines: [["Freixenet Barroco", "22 €"], ["Juvé & Camps Reserva", "30 €"], ["Anna de Codorníu", "22 €"], ["Moët & Chandon Brut Imperial", "68 €"], ["Laurent-Perrier", "68 €"]].map(([name, price]) => ({ name, price })) },
];
