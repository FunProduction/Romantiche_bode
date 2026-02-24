import { Article } from './types';

export const INITIAL_ARTICLES: Article[] = [
  {
    "id": "1",
    "title": "test titel",
    "excerpt": "ik test dit nogmaals ",
    "author": "Dr. Anna Hart",
    "date": "14 Februari 2024",
    "imageUrl": "https://picsum.photos/800/600",
    "category": "Wetenschap",
    "content": "Liefde is meer dan een emotie; het is een complexe biologische reactie. Wanneer je verliefd wordt, overspoelen chemicaliën zoals dopamine, oxytocine en adrenaline je hersenen. \n\nDopamine zorgt voor dat euforische gevoel, vergelijkbaar met het winnen van een prijs. Oxytocine, het 'knuffelhormoon', versterkt de band en het vertrouwen. Adrenaline laat je hart sneller kloppen en je handpalmen zweten. \n\nWetenschappers van de Universiteit van Amsterdam hebben ontdekt dat deze cocktail tot wel 18 maanden in hoge concentraties aanwezig blijft. Daarna maakt de 'verliefdheid' plaats voor 'gehechtheid', wat essentieel is voor langdurige relaties.",
    "relatedArticleIds": [
      "2",
      "5",
      "3"
    ]
  },
  {
    "id": "2",
    "title": "Top 10 Verborgen Romantische Plekjes in Giethoorn",
    "excerpt": "Vergeet Venetië! Het Nederlandse Giethoorn biedt sprookjesachtige grachten en intieme bruggetjes perfect voor een weekendje weg.",
    "author": "Julian Visser",
    "date": "12 Februari 2024",
    "imageUrl": "https://picsum.photos/800/601",
    "category": "Reizen",
    "content": "Giethoorn, vaak het 'Venetië van het Noorden' genoemd, is de ultieme bestemming voor romantiek dicht bij huis. Hier zijn onze top aanbevelingen:\n\n1. De Bovenwijde bij zonsondergang: Huur een fluisterbootje en vaar het meer op als de zon zakt.\n2. Café de Fanfare: Bekend van de film, maar ook ontzettend knus.\n3. Het Molengat: Een rustig stukje natuur waar je alleen de vogels hoort.\n4. De vele bruggetjes: Perfect voor een romantische selfie of een stiekeme kus.\n\nTip: Ga buiten het hoogseizoen om de massa te vermijden en de ware magie van het dorp te ervaren.",
    "relatedArticleIds": []
  },
  {
    "id": "3",
    "title": "Bejaard Echtpaar Viert 75-jarig Jubileum",
    "excerpt": "Jan (98) en Miep (96) delen hun geheim voor een lang en gelukkig huwelijk: \"Nooit gaan slapen met ruzie en altijd elkaars hand vasthouden.\"",
    "author": "Sophie de Vries",
    "date": "10 Februari 2024",
    "imageUrl": "https://picsum.photos/800/602",
    "category": "Hartverwarmend",
    "content": "In een klein huisje in Drenthe wonen Jan en Miep. Ze ontmoetten elkaar op een dorpsfeest in 1948. \"Ik zag haar dansen en ik wist het: zij is het,\" vertelt Jan met glinsterende ogen.\n\nHun geheim? \"Respect,\" zegt Miep stellig. \"En humor. Jan maakt me nog elke dag aan het lachen, zelfs als hij zijn kunstgebit weer eens kwijt is.\"\n\nZe vieren hun 75-jarig jubileum met taart, familie en, natuurlijk, elkaars hand vasthoudend. Een levend bewijs dat ware liefde de tand des tijds doorstaat.",
    "relatedArticleIds": []
  },
  {
    "id": "4",
    "title": "5 Recepten voor een Onvergetelijk Diner bij Kaarslicht",
    "excerpt": "Liefde gaat door de maag. Met deze eenvoudige maar elegante gerechten tover je je eetkamer om tot een sterrenrestaurant.",
    "author": "Chef Marco",
    "date": "08 Februari 2024",
    "imageUrl": "https://picsum.photos/800/603",
    "category": "Lifestyle",
    "content": "Een diner bij kaarslicht hoeft niet ingewikkeld te zijn. Hier is een menu om indruk te maken:\n\nVoorgerecht: Carpaccio van rode biet met geitenkaas en honing – kleurrijk en licht.\nHoofdgerecht: Risotto met paddenstoelen en truffelolie – aards, romig en sensueel. Truffel staat immers bekend als afrodisiacum.\nDessert: Chocolademousse met chilipeper – zoet met een verrassend pittige afdronk.\n\nServeer met een goede rode wijn en zachte jazz op de achtergrond. Succes gegarandeerd.",
    "relatedArticleIds": []
  },
  {
    "id": "5",
    "title": "Waarom Handgeschreven Liefdesbrieven een Comeback Maken",
    "excerpt": "In een digitaal tijdperk kiezen steeds meer millennials voor pen en papier om hun diepste gevoelens te uiten.",
    "author": "Emma Penn",
    "date": "05 Februari 2024",
    "imageUrl": "https://picsum.photos/800/604",
    "category": "Cultuur",
    "content": "Niets is zo persoonlijk als je eigen handschrift. In een tijd van snelle appjes en vluchtige likes, is een handgeschreven brief een tastbaar bewijs van liefde.\n\nHet kost tijd, moeite en aandacht – precies wat we vaak missen. Papierwinkels melden een stijging van 40% in de verkoop van luxe briefpapier.\n\n\"Mensen willen iets bewaren,\" zegt een eigenaar. \"Een appje verdwijnt in de scroll-geschiedenis, een brief bewaar je in een schoenendoos voor later.\" Dus pak die pen en laat je hart spreken.",
    "relatedArticleIds": []
  }
];

export const INITIAL_HERO_ARTICLE: Article = {
  "id": "0",
  "title": "Huwelijksaanzoek onder het Noorderlicht gaat Viral",
  "excerpt": "Een adembenemend moment vastgelegd op camera in Lapland verovert het internet. Bekijk de prachtige beelden en lees het verhaal van het gelukkige koppel dat de kou trotseerde voor de liefde.",
  "author": "Redactie",
  "date": "Vandaag",
  "imageUrl": "https://picsum.photos/1200/600",
  "category": "Trending",
  "content": "Het was -20 graden in Fins Lapland, maar Mark (28) voelde de kou niet. Terwijl groene en paarse lichten door de lucht dansten, zakte hij op één knie voor zijn vriendin Lisa (26).\n\n\"Ik dacht dat hij zijn veters strikte,\" lacht Lisa. De fotograaf, die stiekem was ingehuurd, legde het moment perfect vast. De foto ging binnen enkele uren viral op Instagram.\n\n\"Het licht, de sneeuw, de pure emotie... het was magisch,\" reageren volgers. Mark en Lisa plannen nu een winterbruiloft, geïnspireerd door hun ijzige maar hartverwarmende verloving.",
  "relatedArticleIds": [
    "1",
    "2",
    "3"
  ]
};
