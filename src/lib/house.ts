const texts = {
  es: {
    story: "La casa",
    contact: "Contacto",
    book: "Reservar mesa",
    menu: "Ver la carta",
    since: "Desde",
    clams: "Almejas",
    crabs: "Nécoras",
    cake: "Tarta de chocolate",
    room: "El comedor",
    prev: "Anterior",
    next: "Siguiente",
    history: "Nuestra historia",
    first: "La primera mesa",
    origin:
      "Frente al seminario de Corbán, Juana Soto y Antonio Gómez abrieron una tienda de ultramarinos en 1956. Entre sacos y estantes hicieron sitio para unas pocas mesas. A Juana la conocían como La Tucho.",
    today:
      "Con los años, la tienda dio paso a la barra y al comedor. La costumbre de quedar para tomar un blanco con unas rabas se quedó.",
    directions: "Cómo llegar",
    search: "Buscar",
    empty: "Sin resultados",
    clear: "Borrar",
    close: "Cerrar",
    aperitif: "Aperitivo",
    intro:
      "Pescados y mariscos del Cantábrico, carnes seleccionadas y postres caseros en Corbán, Santander.",
  },
  en: {
    story: "Our story",
    contact: "Contact",
    book: "Book a table",
    menu: "View menu",
    since: "Since",
    clams: "Clams",
    crabs: "Velvet crabs",
    cake: "Chocolate cake",
    room: "Dining room",
    prev: "Previous",
    next: "Next",
    history: "Our story",
    first: "The first table",
    origin:
      "Across from the Corbán seminary, Juana Soto and Antonio Gómez opened a grocery shop in 1956. They found space for a few tables among the sacks and shelves. Everyone knew Juana as La Tucho.",
    today:
      "The shop grew into a bar and dining room. Friends still meet here for a glass of white wine and a plate of fried squid.",
    directions: "Directions",
    search: "Search",
    empty: "No results",
    clear: "Clear",
    close: "Close",
    aperitif: "Aperitif",
    intro:
      "Fish and shellfish from the Cantabrian Sea, selected meats and homemade desserts in Corbán, Santander.",
  },
  fr: {
    story: "La maison",
    contact: "Contact",
    book: "Réserver",
    menu: "Voir la carte",
    since: "Depuis",
    clams: "Palourdes",
    crabs: "Étrilles",
    cake: "Gâteau au chocolat",
    room: "La salle",
    prev: "Précédent",
    next: "Suivant",
    history: "Notre histoire",
    first: "La première table",
    origin:
      "En 1956, face au séminaire de Corbán, Juana Soto et Antonio Gómez ouvrent une épicerie. Ils installent quelques tables entre les sacs et les étagères. Tout le monde appelle Juana « La Tucho ».",
    today:
      "L’épicerie a laissé place au bar et à la salle. On se retrouve toujours ici autour d’un verre de blanc et de calamars frits.",
    directions: "Itinéraire",
    search: "Rechercher",
    empty: "Aucun résultat",
    clear: "Effacer",
    close: "Fermer",
    aperitif: "Apéritif",
    intro:
      "Poissons et fruits de mer de la mer Cantabrique, viandes choisies et desserts maison à Corbán, Santander.",
  },
  de: {
    story: "Unser Haus",
    contact: "Kontakt",
    book: "Tisch reservieren",
    menu: "Zur Speisekarte",
    since: "Seit",
    clams: "Venusmuscheln",
    crabs: "Samtkrabben",
    cake: "Schokoladenkuchen",
    room: "Der Gastraum",
    prev: "Zurück",
    next: "Weiter",
    history: "Unsere Geschichte",
    first: "Der erste Tisch",
    origin:
      "1956 eröffneten Juana Soto und Antonio Gómez gegenüber dem Priesterseminar von Corbán einen Lebensmittelladen. Zwischen Säcken und Regalen fanden ein paar Tische Platz. Alle kannten Juana als La Tucho.",
    today:
      "Aus dem Laden wurde ein Restaurant mit Bar. Noch heute trifft man sich hier auf ein Glas Weißwein und frittierte Tintenfische.",
    directions: "Anfahrt",
    search: "Suchen",
    empty: "Keine Ergebnisse",
    clear: "Löschen",
    close: "Schließen",
    aperitif: "Aperitif",
    intro:
      "Fisch und Meeresfrüchte aus dem Kantabrischen Meer, ausgewähltes Fleisch und hausgemachte Desserts in Corbán, Santander.",
  },
};
export function house(lang: string) {
  return texts[lang as keyof typeof texts] ?? texts.es;
}
export const mapUrl = "https://maps.google.com/?q=La+Tucho+Santander";
