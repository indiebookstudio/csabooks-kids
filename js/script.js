/**
 * CSA Books 4 Kids - Main Application Script
 * 14 Amazon Marketplaces with automatic country detection,
 * Multi-Language UI (flagcdn.com flags), secondary book language filter,
 * uncropped full hero banner & Read Sample Viewer
 */

// ============================================================================
// AMAZON MARKETPLACE DEFINITIONS (14 Official Stores)
// ============================================================================
const AMAZON_MARKETS = {
  us: { name: "Amazon.com (US)", code: "US", flagCode: "us", domain: "amazon.com", buttonLabel: "Amazon.com" },
  uk: { name: "Amazon.co.uk (UK)", code: "UK", flagCode: "gb", domain: "amazon.co.uk", buttonLabel: "Amazon.co.uk" },
  de: { name: "Amazon.de (DE)", code: "DE", flagCode: "de", domain: "amazon.de", buttonLabel: "Amazon.de" },
  fr: { name: "Amazon.fr (FR)", code: "FR", flagCode: "fr", domain: "amazon.fr", buttonLabel: "Amazon.fr" },
  es: { name: "Amazon.es (ES)", code: "ES", flagCode: "es", domain: "amazon.es", buttonLabel: "Amazon.es" },
  it: { name: "Amazon.it (IT)", code: "IT", flagCode: "it", domain: "amazon.it", buttonLabel: "Amazon.it" },
  nl: { name: "Amazon.nl (NL)", code: "NL", flagCode: "nl", domain: "amazon.nl", buttonLabel: "Amazon.nl" },
  pl: { name: "Amazon.pl (PL)", code: "PL", flagCode: "pl", domain: "amazon.pl", buttonLabel: "Amazon.pl" },
  se: { name: "Amazon.se (SE)", code: "SE", flagCode: "se", domain: "amazon.se", buttonLabel: "Amazon.se" },
  be: { name: "Amazon.com.be (BE)", code: "BE", flagCode: "be", domain: "amazon.com.be", buttonLabel: "Amazon.com.be" },
  ie: { name: "Amazon.ie (IE)", code: "IE", flagCode: "ie", domain: "amazon.ie", buttonLabel: "Amazon.ie" },
  jp: { name: "Amazon.co.jp (JP)", code: "JP", flagCode: "jp", domain: "amazon.co.jp", buttonLabel: "Amazon.co.jp" },
  ca: { name: "Amazon.ca (CA)", code: "CA", flagCode: "ca", domain: "amazon.ca", buttonLabel: "Amazon.ca" },
  au: { name: "Amazon.com.au (AU)", code: "AU", flagCode: "au", domain: "amazon.com.au", buttonLabel: "Amazon.com.au" }
};

// ============================================================================
// DIZIONARIO TESTI UI MULTILINGUA (Interfaccia Sito)
// ============================================================================
const I18N = {
  it: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Storie per bambini, nate da un papà e una mamma.",
    heroBannerAlt: "CSA Books 4 Kids - Storie per bambini, nate da un papà e una mamma.",
    authorBy: "Di",
    readSampleBtn: "Estratto",
    sampleBadge: "Anteprima",
    frontCoverLabel: "Copertina",
    backCoverLabel: "Retro Copertina",
    pageLabel: "Pagina",
    selectStore: "Seleziona Store Amazon",
    viewOn: (market) => `ACQUISTA SU ${market.toUpperCase()}`,
    filterAll: "Tutte le edizioni",
    filterIt: "Edizione Italiana",
    filterEn: "Edizione Inglese",
    filterFr: "Edizione Francese",
    comingSoon: "Disponibile a breve",
    footerAbout: "Storie per bambini, nate da un papà e una mamma.",
    copyright: "© 2026 CSA Books 4 Kids. Tutti i diritti riservati."
    ,
    navBooks: "Storie",
    navColoring: "Da colorare",
    navCharacters: "Personaggi",
    navAbout: "La nostra storia",
    aboutPageTitle: "La storia dietro CSA Books 4 Kids",
    aboutMetaTitle: "La nostra storia | CSA Books 4 Kids",
    aboutMetaDesc: "La storia dietro CSA Books 4 Kids: libri illustrati per bambini nati da un papà e una mamma, ispirati dalla passione per camion, ruspe e cantieri.",
    aboutBadge: "L'Autore",
    aboutAuthorRole: "Autore e creatore di CSA Books 4 Kids",
    aboutStoryTitle: "L'ispirazione: un'avventura di famiglia",
    aboutBioP1: "Sono nato a Fano, nelle Marche, e oggi vivo in Trentino-Alto Adige, immerso tra montagne e natura che spesso alimentano la mia immaginazione.",
    aboutBioP2: "Amo insegnare e trasmettere conoscenze, e penso che ogni storia possa diventare un piccolo ponte tra crescita, curiosità e divertimento.",
    aboutBioP3: "La mia più grande ispirazione è mio figlio. È stata proprio la sua passione irrefrenabile per camion, ruspe, gru e cantieri a dare vita a Le Avventure del Cantiere, una collana pensata per tutti i bambini curiosi e per chi ama le grandi macchine protagoniste di storie semplici, divertenti e ricche di valori.",
    aboutBioFamily: "I libri sono scritti da me, ma ogni storia nasce e prende forma insieme alla mamma di nostro figlio: un lavoro a quattro mani per trovare le parole giuste, il ritmo perfetto e quel calore che rende speciale la lettura prima della nanna.",
    aboutInspirationText: "Una passione per camion, ruspe e cantieri ha fatto nascere un intero mondo di storie.",
    aboutBioP4: "Attraverso i miei libri cerco di creare qualcosa che vada oltre la semplice lettura: momenti da condividere tra genitori e figli, fatti di gioco, emozione e scoperta.",
    aboutBioP5: "Vorrei contribuire a riportare la lettura al centro del tempo trascorso insieme, offrendo ai bambini storie capaci di farli sorridere, immaginare e imparare, lontano per qualche momento dai piccoli schermi.",
    aboutClosingText: "Perché le storie più belle non sono solo quelle che i bambini leggono, ma quelle che genitori e figli vivono insieme.",
    aboutCtaBtn: "Scopri i miei libri"
  },
  en: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Children's stories, made by a dad and a mom.",
    heroBannerAlt: "CSA Books 4 Kids - Children's stories, made by a dad and a mom.",
    authorBy: "By",
    readSampleBtn: "Sample",
    sampleBadge: "Sample Preview",
    frontCoverLabel: "Front Cover",
    backCoverLabel: "Back Cover",
    pageLabel: "Page",
    selectStore: "Select Amazon Store",
    viewOn: (market) => `BUY ON ${market.toUpperCase()}`,
    filterAll: "All Editions",
    filterIt: "Italian Edition",
    filterEn: "English Edition",
    filterFr: "French Edition",
    comingSoon: "Coming Soon",
    footerAbout: "Children's stories, made by a dad and a mom.",
    copyright: "© 2026 CSA Books 4 Kids. All rights reserved."
    ,
    navBooks: "Stories",
    navColoring: "Coloring",
    navAbout: "Our Story",
    aboutPageTitle: "The Story Behind CSA Books 4 Kids",
    aboutMetaTitle: "Our Story | CSA Books 4 Kids",
    aboutMetaDesc: "The story behind CSA Books 4 Kids: children's picture books created by a dad and a mom, inspired by their child's passion for trucks and construction.",
    aboutBadge: "About the Creator",
    aboutAuthorRole: "Author & Creator of CSA Books 4 Kids",
    aboutStoryTitle: "The Inspiration: A Family Adventure",
    aboutBioP1: "I was born in Fano, in the Marche region of Italy, and today I live in Trentino-Alto Adige, surrounded by mountains and nature that constantly spark my imagination.",
    aboutBioP2: "I love teaching and sharing knowledge, and I believe every story can become a gentle bridge between growth, curiosity, and fun.",
    aboutBioP3: "My greatest inspiration is my son. It was his unstoppable passion for trucks, excavators, cranes, and construction sites that brought Le Avventure del Cantiere (Construction Site Adventures) to life — a book series created for all curious children and anyone who loves big machines starring in simple, engaging stories filled with positive values.",
    aboutBioFamily: "The books are written by me, but every story takes shape together with our child's mom: a joint effort to find the right words, the perfect rhythm, and that warmth that makes bedtime reading special.",
    aboutInspirationText: "A passion for trucks, excavators and construction sites gave birth to an entire world of stories.",
    aboutBioP4: "Through my books, I strive to create something that goes beyond reading: meaningful moments to share between parents and children, filled with play, emotion, and discovery.",
    aboutBioP5: "I want to help bring shared reading back to the heart of family time, offering children stories that make them smile, wonder, and learn — away from screens, even just for a little while.",
    aboutClosingText: "Because the best stories aren't just the ones children read, but the ones parents and children experience together.",
    aboutCtaBtn: "Discover my books"
  },
  de: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Kindergeschichten, von einem Papa und einer Mama.",
    heroBannerAlt: "CSA Books 4 Kids - Kindergeschichten, von einem Papa und einer Mama.",
    authorBy: "Von",
    readSampleBtn: "Leseprobe",
    sampleBadge: "Vorschau",
    frontCoverLabel: "Vorderseite",
    backCoverLabel: "Rückseite",
    pageLabel: "Seite",
    selectStore: "Amazon Store wählen",
    viewOn: (market) => `AUF ${market.toUpperCase()} KAUFEN`,
    filterAll: "Alle Ausgaben",
    filterIt: "Italienische Ausgabe",
    filterEn: "Englische Ausgabe",
    filterFr: "Französische Ausgabe",
    comingSoon: "Demnächst verfügbar",
    footerAbout: "Kindergeschichten, von einem Papa und einer Mama.",
    copyright: "© 2026 CSA Books 4 Kids. Alle Rechte vorbehalten."
    ,
    navBooks: "Geschichten",
    navColoring: "Zum Ausmalen",
    navAbout: "Unsere Geschichte",
    aboutPageTitle: "Die Geschichte hinter CSA Books 4 Kids",
    aboutMetaTitle: "Unsere Geschichte | CSA Books 4 Kids",
    aboutMetaDesc: "Die Geschichte hinter CSA Books 4 Kids: Bilderbücher für Kinder von einem Papa und einer Mama, inspiriert von der Baustellenbegeisterung ihres Sohnes.",
    aboutBadge: "Der Autor",
    aboutAuthorRole: "Autor und Gründer von CSA Books 4 Kids",
    aboutStoryTitle: "Die Inspiration: Ein Familienabenteuer",
    aboutBioP1: "Ich bin in Fano in den Marken geboren und lebe heute in Trentino-Südtirol, umgeben von Bergen und Natur, die meine Fantasie immer wieder beflügeln.",
    aboutBioP2: "Ich liebe es zu unterrichten und Wissen weiterzugeben, und ich glaube daran, dass jede Geschichte zu einer kleinen Brücke zwischen Entwicklung, Neugier und Spaß werden kann.",
    aboutBioP3: "Meine größte Inspiration ist mein Sohn. Seine unbändige Begeisterung für Lastwagen, Bagger, Kräne und Baustellen hat Le Avventure del Cantiere (Baustellenabenteuer) ins Leben gerufen – eine Buchreihe für neugierige Kinder und alle, die große Maschinen in einfachen, fröhlichen und werteorientierten Geschichten lieben.",
    aboutBioFamily: "Die Bücher werden von mir geschrieben, doch jede Geschichte entsteht gemeinsam mit der Mutter unseres Sohnes: eine liebevolle Zusammenarbeit, um die richtigen Worte, den perfekten Rhythmus und jene Wärme zu finden, die das Vorlesen vor dem Einschlafen so besonders macht.",
    aboutInspirationText: "Aus der Begeisterung für Lastwagen, Bagger und Baustellen entstand eine ganze Welt voller Geschichten.",
    aboutBioP4: "In meinen Büchern möchte ich Momente schaffen, die über das Vorlesen hinausgehen: gemeinsame Zeit für Eltern und Kinder voller Emotionen, Spiel und Entdeckungen.",
    aboutBioP5: "Mein Ziel ist es, das gemeinsame Lesen wieder in den Mittelpunkt der Familie zu rücken und Geschichten anzubieten, die Kinder zum Lächeln, Träumen und Lernen anregen – fernab von Bildschirmen.",
    aboutClosingText: "Denn die schönsten Geschichten sind nicht nur die, die Kinder lesen, sondern die, die Eltern und Kinder gemeinsam erleben.",
    aboutCtaBtn: "Entdecke meine Bücher"
  },
  fr: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Histoires pour enfants, créées par un papa et une maman.",
    heroBannerAlt: "CSA Books 4 Kids - Histoires pour enfants, créées par un papa et une maman.",
    authorBy: "Par",
    readSampleBtn: "Extrait",
    sampleBadge: "Aperçu",
    frontCoverLabel: "Couverture",
    backCoverLabel: "Quatrième de couverture",
    pageLabel: "Page",
    selectStore: "Choisir le store Amazon",
    viewOn: (market) => `ACHETER SUR ${market.toUpperCase()}`,
    filterAll: "Toutes les éditions",
    filterIt: "Édition Italienne",
    filterEn: "Édition Anglaise",
    filterFr: "Édition Française",
    comingSoon: "Bientôt disponible",
    footerAbout: "Histoires pour enfants, créées par un papa et une maman.",
    copyright: "© 2026 CSA Books 4 Kids. Tous droits réservés."
    ,
    navBooks: "Histoires",
    navColoring: "À colorier",
    navAbout: "Notre histoire",
    aboutPageTitle: "L'histoire derrière CSA Books 4 Kids",
    aboutMetaTitle: "Notre histoire | CSA Books 4 Kids",
    aboutMetaDesc: "L'histoire derrière CSA Books 4 Kids : albums illustrés pour enfants créés par un papa et une maman, inspirés par la passion d'un enfant pour les chantiers.",
    aboutBadge: "L'Auteur",
    aboutAuthorRole: "Auteur et créateur de CSA Books 4 Kids",
    aboutStoryTitle: "L'inspiration : une aventure de famille",
    aboutBioP1: "Je suis né à Fano, dans les Marches, et je vis aujourd'hui dans le Trentin-Haut-Adige, entouré par la nature et les montagnes, sources de mon inspiration.",
    aboutBioP2: "J'ai toujours aimé transmettre le savoir, convaincu qu'une histoire peut devenir un pont précieux entre éveil, curiosité et amusement.",
    aboutBioP3: "Ma plus grande inspiration est mon fils. C'est sa passion débordante pour les camions, pelleteuses et chantiers qui a donné vie à la collection « Les Aventures du Chantier » pour les petits curieux.",
    aboutBioFamily: "Les livres sont écrits par moi, mais chaque histoire prend vie aux côtés de la maman de notre enfant : un travail à quatre mains pour trouver les mots justes, le rythme parfait et cette chaleur qui rend la lecture du soir si précieuse.",
    aboutInspirationText: "Une passion pour les camions, pelleteuses et chantiers a donné naissance à tout un univers d'histoires.",
    aboutBioP4: "À travers mes livres, je cherche à offrir des moments de partage complice entre parents et enfants, faits d'émotion, de jeu et de découverte.",
    aboutBioP5: "Mon objectif est de replacer la lecture au cœur des moments en famille, avec des récits qui font sourire et grandir, loin des écrans.",
    aboutClosingText: "Parce que les plus belles histoires ne sont pas seulement celles que les enfants lisent, mais celles que parents et enfants partagent ensemble.",
    aboutCtaBtn: "Découvrir mes livres",
    storytimeEyebrow: "STORYTIME",
    storytimeTitle: "Benny l'excavateur et la colline qui changeait de forme",
    storytimeDesc: "Écoutez l'aventure de Benny alors que l'histoire prend vie sur YouTube et Spotify.",
    storytimeCtaYoutube: "Regarder sur YouTube",
    storytimeCtaSpotify: "Écouter sur Spotify"
  },
  es: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Cuentos infantiles, creados por un papá y una mamá.",
    heroBannerAlt: "CSA Books 4 Kids - Cuentos infantiles, creados por un papá y una mamá.",
    authorBy: "Por",
    readSampleBtn: "Muestra",
    sampleBadge: "Vista previa",
    frontCoverLabel: "Portada",
    backCoverLabel: "Contraportada",
    pageLabel: "Página",
    selectStore: "Seleccionar tienda Amazon",
    viewOn: (market) => `COMPRAR EN ${market.toUpperCase()}`,
    filterAll: "Todas las ediciones",
    filterIt: "Edición Italiana",
    filterEn: "Edición Inglesa",
    filterFr: "Edición Francesa",
    comingSoon: "Próximamente",
    footerAbout: "Cuentos infantiles, creados por un papá y una mamá.",
    copyright: "© 2026 CSA Books 4 Kids. Todos los derechos reservados."
    ,
    navBooks: "Cuentos",
    navColoring: "Para colorear",
    navAbout: "Nuestra historia",
    aboutPageTitle: "La historia detrás de CSA Books 4 Kids",
    aboutMetaTitle: "Nuestra historia | CSA Books 4 Kids",
    aboutMetaDesc: "La historia detrás de CSA Books 4 Kids: libros ilustrados infantiles creados por un papá y una mamá, inspirados por la pasión por las obras y camiones.",
    aboutBadge: "El Autor",
    aboutAuthorRole: "Autor y creador de CSA Books 4 Kids",
    aboutStoryTitle: "La inspiración: una aventura familiar",
    aboutBioP1: "Nací en Fano, en las Marcas (Italia), y hoy vivo en Trentino-Alto Adigio, rodeado de montañas y naturaleza que alimentan mi imaginación.",
    aboutBioP2: "Siempre me ha apasionado enseñar y transmitir conocimientos, convencido de que un cuento es un puente entre el crecimiento, la curiosidad y la diversión.",
    aboutBioP3: "Mi mayor inspiración es mi hijo. Su fascinación por los camiones, excavadoras y grúas inspiró 'Le Avventure del Cantiere' para pequeños lectores curiosos.",
    aboutBioFamily: "Los libros están escritos por mí, pero cada historia cobra vida junto con la madre de nuestro hijo: un trabajo conjunto para encontrar las palabras adecuadas, el ritmo perfecto y esa calidez que hace tan especial la lectura antes de dormir.",
    aboutInspirationText: "Una passion por camiones, excavadoras y obras dio origen a todo un mundo de historias.",
    aboutBioP4: "En mis libros, busco crear momentos entrañables para compartir en familia a través de relatos sencillos, emoción, juego y descubrimiento.",
    aboutBioP5: "Mi objetivo es situar la lectura en el centro del tiempo en familia, ofreciendo historias que despierten sonrisas e imaginación, lejos de las pantallas.",
    aboutClosingText: "Porque las mejores historias no son solo las que leen los niños, sino las que padres e hijos viven juntos.",
    aboutCtaBtn: "Descubre mis libros"
  },
  nl: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Kinderverhalen, gemaakt door een papa en een mama.",
    heroBannerAlt: "CSA Books 4 Kids - Kinderverhalen, gemaakt door een papa en een mama.",
    authorBy: "Door",
    readSampleBtn: "Fragment",
    sampleBadge: "Voorbeeld",
    frontCoverLabel: "Voorkant",
    backCoverLabel: "Achterkant",
    pageLabel: "Pagina",
    selectStore: "Selecteer Amazon-winkel",
    viewOn: (market) => `KOOP OP ${market.toUpperCase()}`,
    filterAll: "Alle edities",
    filterIt: "Italiaanse editie",
    filterEn: "Engelse editie",
    filterFr: "Franse editie",
    comingSoon: "Binnenkort beschikbaar",
    footerAbout: "Kinderverhalen, gemaakt door een papa en een mama.",
    copyright: "© 2026 CSA Books 4 Kids. Alle rechten voorbehouden."
    ,
    navBooks: "Verhalen",
    navColoring: "Kleurplaten",
    navAbout: "Ons verhaal",
    aboutPageTitle: "Het verhaal achter CSA Books 4 Kids",
    aboutMetaTitle: "Ons verhaal | CSA Books 4 Kids",
    aboutMetaDesc: "Het verhaal achter CSA Books 4 Kids: prentenboeken voor kinderen gemaakt door een papa en mama, geïnspireerd door de bouwplaatsliefde van hun zoon.",
    aboutBadge: "De Auteur",
    aboutAuthorRole: "Auteur en bedenker van CSA Books 4 Kids",
    aboutStoryTitle: "De inspiratie: een familie-avontuur",
    aboutBioP1: "Ik ben geboren in Fano, in de regio Marche, en woon tegenwoordig in Trentino-Zuid-Tirol, omgeven door bergen en natuur die mijn fantasie voortdurend voeden.",
    aboutBioP2: "Ik hou van lesgeven en het delen van kennis, en ik geloof dat elk verhaal een waardevolle brug kan slaan tussen groei, nieuwsgierigheid en plezier.",
    aboutBioP3: "Mijn grootste inspiratie is mijn zoon. Zijn grenzeloze passie voor vrachtwagens, graafmachines, kranen en bouwplaatsen bracht Le Avventure del Cantiere (Bouwplaatsavonturen) tot leven – een boekenreeks gemaakt voor nieuwsgierige kinderen en iedereen die houdt van grote machines in eenvoudige, vrolijke verhalen vol mooie waarden.",
    aboutBioFamily: "De boeken zijn door mij geschreven, maar elk verhaal krijgt vorm samen met de moeder van ons kind: een gezamenlijke zoektocht naar de juiste woorden, het perfecte ritme en die warmte die voorlezen voor het slapengaan zo bijzonder maakt.",
    aboutInspirationText: "Een passie voor vrachtwagens, graafmachines en bouwplaatsen bracht een hele wereld vol verhalen tot leven.",
    aboutBioP4: "Met mijn boeken wil ik iets creëren dat verder gaat dan alleen lezen: dierbare momenten om samen te delen tussen ouders en kinderen, vol spel, emotie en ontdekking.",
    aboutBioP5: "Ik wil graag helpen om samen lezen weer centraal te stellen in de tijd die we als gezin doorbrengen, met verhalen die kinderen laten glimlachen, dromen en leren – even helemaal weg van beeldschermen.",
    aboutClosingText: "Omdat de mooiste verhalen niet alleen de verhalen zijn die kinderen lezen, maar de verhalen die ouders en kinderen samen beleven.",
    aboutCtaBtn: "Ontdek mijn boeken"
  },
  pl: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Opowieści dla dzieci, stworzone przez tatę i mamę.",
    heroBannerAlt: "CSA Books 4 Kids - Opowieści dla dzieci, stworzone przez tatę i mamę.",
    authorBy: "Autor",
    readSampleBtn: "Fragment",
    sampleBadge: "Podgląd",
    frontCoverLabel: "Okładka",
    backCoverLabel: "Tylna okładka",
    pageLabel: "Strona",
    selectStore: "Wybierz sklep Amazon",
    viewOn: (market) => `KUP NA ${market.toUpperCase()}`,
    filterAll: "Wszystkie wydania",
    filterIt: "Wydanie włoskie",
    filterEn: "Wydanie angielskie",
    filterFr: "Wydanie francuskie",
    comingSoon: "Wkrótce dostępne",
    footerAbout: "Opowieści dla dzieci, stworzone przez tatę i mamę.",
    copyright: "© 2026 CSA Books 4 Kids. Wszelkie prawa zastrzeżone."
    ,
    navBooks: "Opowieści",
    navColoring: "Do kolorowania",
    navAbout: "Nasza historia",
    aboutPageTitle: "Historia stojąca za CSA Books 4 Kids",
    aboutMetaTitle: "Nasza historia | CSA Books 4 Kids",
    aboutMetaDesc: "Historia stojąca za CSA Books 4 Kids: książki z obrazkami dla dzieci stworzone przez tatę i mamę, zainspirowane fascynacją maszynami budowlanymi.",
    aboutBadge: "Autor",
    aboutAuthorRole: "Autor i twórca CSA Books 4 Kids",
    aboutStoryTitle: "Inspiracja: rodzinna przygoda",
    aboutBioP1: "Urodziłem się w Fano w regionie Marche, a dziś mieszkam w Trydencie-Górnej Adydze, w otoczeniu gór i przyrody, które nieustannie rozbudzają moją wyobraźnię.",
    aboutBioP2: "Uwielbiam uczyć i dzielić się wiedzą, a także wierzę, że każda opowieść może stać się pomostem łączącym rozwój, ciekawość i dobrą zabawę.",
    aboutBioP3: "Moją największą inspiracją jest mój syn. To właśnie jego niespożyta fascynacja ciężarówkami, koparkami, dźwigami i placami budowy dała początek serii Le Avventure del Cantiere (Przygody na placu budowy) – stworzonej dla wszystkich ciekawych świata dzieci oraz miłośników wielkich maszyn, pełnej prostych, wesołych i wartościowych historii.",
    aboutBioFamily: "Książki piszę ja, ale każda historia rodzi się i nabiera kształtu razem z mamą naszego synka: to wspólna praca, by znaleźć właściwe słowa, idealny rytm i ciepło, które czyni wieczorne czytanie tak wyjątkowym.",
    aboutInspirationText: "Pasja do ciężarówek, koparek i placów budowy dała początek całemu światu opowieści.",
    aboutBioP4: "Poprzez moje książki staram się tworzyć coś więcej niż samą lekturę: wyjątkowe chwile bliskości dla rodziców i dzieci, wypełnione wspólną zabawą, emocjami i odkrywaniem świata.",
    aboutBioP5: "Pragnę przywrócić wspólne czytanie do centrum rodzinnego czasu, oferując dzieciom historie, które wywołują uśmiech, rozwijają wyobraźnię i uczą – z dala od małych ekranów choć na chwilę.",
    aboutClosingText: "Bo najpiękniejsze historie to nie tylko te, które dzieci czytają, ale te, które rodzice i dzieci przeżywają wspólnie.",
    aboutCtaBtn: "Odkryj moje książki"
  },
  sv: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "Barnberättelser, skapade av en pappa och en mamma.",
    heroBannerAlt: "CSA Books 4 Kids - Barnberättelser, skapade av en pappa och en mamma.",
    authorBy: "Av",
    readSampleBtn: "Smakprov",
    sampleBadge: "Förhandsvisning",
    frontCoverLabel: "Omslag",
    backCoverLabel: "Baksida",
    pageLabel: "Sida",
    selectStore: "Välj Amazon-butik",
    viewOn: (market) => `KÖP PÅ ${market.toUpperCase()}`,
    filterAll: "Alla utgåvor",
    filterIt: "Italiensk utgåva",
    filterEn: "Engelsk utgåva",
    filterFr: "Fransk utgåva",
    comingSoon: "Kommer snart",
    footerAbout: "Barnberättelser, skapade av en pappa och en mamma.",
    copyright: "© 2026 CSA Books 4 Kids. Alla rättigheter förbehållna."
    ,
    navBooks: "Berättelser",
    navColoring: "Att måla",
    navAbout: "Vår historia",
    aboutPageTitle: "Historien bakom CSA Books 4 Kids",
    aboutMetaTitle: "Vår historia | CSA Books 4 Kids",
    aboutMetaDesc: "Historien bakom CSA Books 4 Kids: bilderböcker för barn skapade av en pappa och en mamma, inspirerade av sonens kärlek till byggarbetsplatser.",
    aboutBadge: "Författaren",
    aboutAuthorRole: "Författare och skapare av CSA Books 4 Kids",
    aboutStoryTitle: "Inspirationen: ett familjeäventyr",
    aboutBioP1: "Jag är född i Fano i Marche och bor idag i Trentino-Sydtyrolen, omgiven av berg och natur som ständigt ger näring åt min fantasi.",
    aboutBioP2: "Jag har alltid älskat att undervisa och dela med mig av kunskap, och jag är övertygad om att varje berättelse kan bli en bro mellan utveckling, nyfikenhet och glädje.",
    aboutBioP3: "Min största inspiration är min son. Det var hans outtröttliga intresse för lastbilar, grävmaskiner, lyftkranar och byggarbetsplatser som gav liv åt Le Avventure del Cantiere (Byggarbetsplatsens äventyr) – en bokserie skapad för alla nyfikna barn och alla som älskar stora maskiner i enkla, roliga och värdegrundade berättelser.",
    aboutBioFamily: "Böckerna är skrivna av mig, men varje berättelse växer fram tillsammans med vårt barns mamma: ett gemensamt arbete för att hitta de rätta orden, den perfekta rytmen och den värme som gör godnattsagan så speciell.",
    aboutInspirationText: "En passion för lastbilar, grävmaskiner och byggarbetsplatser födde en hel värld av berättelser.",
    aboutBioP4: "Genom mina böcker vill jag skapa något som sträcker sig bortom själva läsningen: meningsfulla stunder att dela mellan föräldrar och barn, fyllda av lek, känslor och upptäckarglädje.",
    aboutBioP5: "Jag vill bidra till att sätta gemensam läsning i centrum för familjetiden, och erbjuda barn berättelser som får dem att le, fantisera och lära – en stund bortom alla små skärmar.",
    aboutClosingText: "För de finaste berättelserna är inte bara de som barnen läser, utan de som föräldrar och barn upplever tillsammans.",
    aboutCtaBtn: "Upptäck mina böcker"
  },
  ja: {
    heroTitle: 'CSA Books <span class="highlight">4 Kids</span>',
    heroSubtitle: "パパとママが作った、子どもたちのための物語。",
    heroBannerAlt: "CSA Books 4 Kids - パパとママが作った、子どもたちのための物語。",
    authorBy: "作",
    readSampleBtn: "サンプル",
    sampleBadge: "プレビュー",
    frontCoverLabel: "表紙",
    backCoverLabel: "裏表紙",
    pageLabel: "ページ",
    selectStore: "Amazonストアを選択",
    viewOn: (market) => `${market.toUpperCase()} で購入`,
    filterAll: "すべての版",
    filterIt: "イタリア語版",
    filterEn: "英語版",
    filterFr: "フランス語版",
    comingSoon: "近日公開",
    footerAbout: "パパとママが作った、子どもたちのための物語。",
    copyright: "© 2026 CSA Books 4 Kids. 無断転載を禁じます。"
    ,
    navBooks: "お話",
    navColoring: "ぬりえ",
    navAbout: "私たちの物語",
    aboutPageTitle: "CSA Books 4 Kids の誕生秘話",
    aboutMetaTitle: "私たちの物語 | CSA Books 4 Kids",
    aboutMetaDesc: "CSA Books 4 Kids の誕生秘話：働く車が大好きな息子の情熱から、パパとママが力を合わせて生み出した子ども向け絵本シリーズ。",
    aboutBadge: "著者紹介",
    aboutAuthorRole: "CSA Books 4 Kids 著者・クリエイター",
    aboutStoryTitle: "インスピレーション：家族の冒険",
    aboutBioP1: "私はイタリア・マルケ州のファーノで生まれ、現在は山々と豊かな自然に囲まれたトレンティーノ＝アルト・アディジェ州に暮らしています。この自然が、私の想像力の大きな源となっています。",
    aboutBioP2: "私は人に教え、知識を分かち合うことが大好きです。一つひとつの物語が、成長と好奇心、そして楽しさを結ぶ小さな架け橋になると信じています。",
    aboutBioP3: "私の何よりのインスピレーションは息子です。トラックやショベルカー、クレーン車、工事現場への息子のあふれる情熱から、『Le Avventure del Cantiere』（工事現場の冒険）シリーズが誕生しました。好奇心旺盛な子どもたちや、大きな働く車が大好きなすべての読者のために、シンプルで楽しく、大切な価値観が詰まった物語を届けています。",
    aboutBioFamily: "本は私が執筆していますが、すべての物語は息子の母親と一緒に形作られています。ぴったりの言葉、心地よいリズム、そしておやすみ前の読み聞かせを特別にする温もりを見つけるための、二人三脚の創作です。",
    aboutInspirationText: "トラックやショベルカー、工事現場への情熱から、物語の世界が誕生しました。",
    aboutBioP4: "私の絵本を通じて、単なる読書にとどまらない、親子で共有できる特別なひととき――遊びや感動、新しい発見に満ちた時間――をお届けしたいと考えています。",
    aboutBioP5: "小さな画面から少し離れて、子どもたちが笑顔になり、想像を膨らませ、学べる物語を届けることで、親子が寄り添う時間の中に読書のぬくもりを取り戻すお手伝いができれば幸いです。",
    aboutClosingText: "最高の物語とは、子どもがひとりで読むものだけでなく、親と子が心を通わせて共に体験するものだからです。",
    aboutCtaBtn: "私の本を見る"
  }
};

// ============================================================================
// TRADUZIONI PAGINA PERSONAGGI & COLLANA (characters.html)
// ============================================================================
const CHARACTERS_I18N = {
  "it": {
    "navCharacters": "Personaggi",
    "charactersPageTitle": "Un mondo di scoperte, amicizia e grandi macchine",
    "charactersMetaTitle": "I personaggi | Le Avventure del Cantiere - CSA Books 4 Kids",
    "charactersMetaDesc": "Scopri i protagonisti della collana Le Avventure del Cantiere: Benny l'escavatore, Bruno il camion, Leo la gru, Nina la betoniera, Rino il rullo e Rudy la ruspa.",
    "charactersBadge": "La Collana Ufficiale",
    "charactersHeroDesc": "\"Le Avventure del Cantiere\" è una collana di storie illustrate per bambini che ha come protagonisti un gruppo di simpatici veicoli da costruzione. Ogni libro trasforma una sfida quotidiana di cantiere in una piccola grande avventura ricca di amicizia, curiosità, lavoro di squadra e scoperta, offrendo a genitori e figli storie semplici e coinvolgenti da condividere insieme.",
    "charactersValuesTitle": "Cosa Rende Speciale Questa Collana",
    "charactersValuesSubtitle": "Valori importanti raccontati attraverso storie semplici, divertenti e ricche di cuore",
    "value1Title": "Amicizia e Squadra",
    "value1Desc": "Nessun lavoro è troppo grande quando ci si aiuta: le storie mostrano la bellezza della cooperazione e del rispetto reciproco.",
    "value2Title": "Curiosità e Scoperta",
    "value2Desc": "La curiosità è il motore della crescita: ogni pagina stimola le domande dei piccoli e accende la loro immaginazione.",
    "value3Title": "Risolvere i Problemi",
    "value3Desc": "I protagonisti affrontano piccoli imprevisti con calma e ingegno, insegnando che a ogni problema c'è una soluzione.",
    "value4Title": "Tempo Insieme",
    "value4Desc": "Un'occasione speciale per genitori e figli di ritrovarsi ogni sera, lontano da schermi e distrazioni tecnologiche.",
    "charactersSectionTitle": "Incontra i Protagonisti",
    "charactersSectionSubtitle": "Sei amici speciali sempre pronti a lavorare insieme e a vivere grandi avventure!",
    "charBennyName": "Benny",
    "charBennyRole": "L'Escavatore",
    "charBennyDesc": "Curioso, entusiasta e dal cuore grande. Con la sua benna scava buche, scopre segreti nascosti e non si tira mai indietro quando c'è da aiutare un amico in difficoltà.",
    "charBennyAlt": "Benny l'escavatore",
    "charBrunoName": "Bruno",
    "charBrunoRole": "Il Camion",
    "charBrunoDesc": "Forte, generoso e sempre allegro. Con il suo capiente cassone trasporta sabbia e pietre pesanti, regalando sempre un sorriso e una mano alla squadra.",
    "charBrunoAlt": "Bruno il camion",
    "charLeoName": "Leo",
    "charLeoRole": "La Gru",
    "charLeoDesc": "Paziente, attento e protettivo. Dall'alto del cantiere vede tutto con chiarezza e, con il suo lungo braccio meccanico, solleva carichi e risolve i problemi più complicati.",
    "charLeoAlt": "Leo la gru",
    "charNinaName": "Nina",
    "charNinaRole": "La Betoniera",
    "charNinaDesc": "Vivace, precisa e piena di energia positiva. Il suo tamburo gira senza sosta per preparare la miscela perfetta, portando buonumore ovunque ci sia da costruire.",
    "charNinaAlt": "Nina la betoniera",
    "charRinoName": "Rino",
    "charRinoRole": "Il Rullo",
    "charRinoDesc": "Calmo, determinato e rassicurante. Con il suo pesante rullo d'acciaio spiana ogni sentiero difficile, dimostrando che con la pazienza si supera qualsiasi ostacolo.",
    "charRinoAlt": "Rino il rullo",
    "charRudyName": "Rudy",
    "charRudyRole": "La Ruspa",
    "charRudyDesc": "Energica, forte e coraggiosa. Con la sua grande lama spiana la strada e affronta ogni sfida con grinta e un grande sorriso.",
    "charRudyAlt": "Rudy la ruspa",
    "charactersCtaTitle": "Vivi le Avventure del Cantiere",
    "charactersCtaDesc": "I sei amici ti aspettano in tutte le loro avventure illustrate, piene di illustrazioni a colori, dialoghi divertenti e valori positivi da leggere insieme.",
    "charactersCtaBtn": "Scopri i libri della collana"
  },
  "en": {
    "navCharacters": "Characters",
    "charactersPageTitle": "A World of Discovery, Friendship, and Big Machines",
    "charactersMetaTitle": "Meet the Characters | Construction Site Adventures - CSA Books 4 Kids",
    "charactersMetaDesc": "Meet the friendly heroes of Construction Site Adventures: Benny the Excavator, Bruno the Dump Truck, Leo the Crane, Nina the Cement Mixer, Rino the Roller, and Rudy the Bulldozer.",
    "charactersBadge": "The Official Series",
    "charactersHeroDesc": "\"Construction Site Adventures\" is an illustrated children's book series starring a friendly crew of construction vehicles. Each book turns an everyday construction challenge into a heartwarming adventure filled with friendship, curiosity, teamwork, and discovery — giving parents and little readers meaningful stories to share together.",
    "charactersValuesTitle": "What Makes This Series Special",
    "charactersValuesSubtitle": "Meaningful values brought to life through cheerful, engaging, and heartwarming storytelling",
    "value1Title": "Friendship & Teamwork",
    "value1Desc": "No job is too big when friends work together: every story celebrates collaboration, kindness, and mutual support.",
    "value2Title": "Curiosity & Discovery",
    "value2Desc": "Curiosity fuels imagination: every page invites children to ask questions and explore the wondrous world around them.",
    "value3Title": "Problem Solving",
    "value3Desc": "The friendly machines meet unexpected challenges with creativity and calm, showing that every problem has a solution.",
    "value4Title": "Family Shared Reading",
    "value4Desc": "A wonderful reason for parents and toddlers to pause, connect, and enjoy special bonding time away from screens.",
    "charactersSectionTitle": "Meet the Characters",
    "charactersSectionSubtitle": "Six wonderful friends always ready to build, solve problems, and share big adventures!",
    "charBennyName": "Benny",
    "charBennyRole": "The Excavator",
    "charBennyDesc": "Curious, enthusiastic, and kind-hearted. With his trusty scoop, he loves digging deep, uncovering hidden treasures, and lending a helping hand whenever a friend needs it.",
    "charBennyAlt": "Benny the Excavator",
    "charBrunoName": "Bruno",
    "charBrunoRole": "The Dump Truck",
    "charBrunoDesc": "Strong, cheerful, and always reliable. With his sturdy tilting bed, Bruno hauls heavy loads of sand and stones, bringing high spirits and helpful muscle to every project.",
    "charBrunoAlt": "Bruno the Dump Truck",
    "charLeoName": "Leo",
    "charLeoRole": "The Crane",
    "charLeoDesc": "Patient, watchful, and protective. From high above the site, Leo has a clear view of everything, gently lifting heavy beams and solving tricky puzzles with care.",
    "charLeoAlt": "Leo the Crane",
    "charNinaName": "Nina",
    "charNinaRole": "The Cement Mixer",
    "charNinaDesc": "Lively, clever, and full of positive energy. Her spinning drum mixes the smoothest concrete, bringing cheerful rhythm and bright enthusiasm wherever building begins.",
    "charNinaAlt": "Nina the Cement Mixer",
    "charRinoName": "Rino",
    "charRinoRole": "The Roller",
    "charRinoDesc": "Calm, steady, and determined. With his heavy steel drum, Rino smooths out the roughest paths, showing that patience and persistence can overcome any bump in the road.",
    "charRinoAlt": "Rino the Roller",
    "charRudyName": "Rudy",
    "charRudyRole": "The Bulldozer",
    "charRudyDesc": "Energetic, powerful, and brave. With his strong blade, Rudy clears the way and pushes through any challenge with grit and a great big smile.",
    "charRudyAlt": "Rudy the Bulldozer",
    "charactersCtaTitle": "Experience the Adventures",
    "charactersCtaDesc": "The six friends are ready for storytime! Explore the illustrated books in the collection, packed with vibrant artwork and uplifting values to read together.",
    "charactersCtaBtn": "Explore the Books"
  },
  "de": {
    "navCharacters": "Figuren",
    "charactersPageTitle": "Eine Welt voller Entdeckungen, Freundschaft und großer Maschinen",
    "charactersMetaTitle": "Die Figuren | Baustellen-Abenteuer - CSA Books 4 Kids",
    "charactersMetaDesc": "Lerne die sympathischen Helden der Baustellen-Abenteuer kennen: Benny den Bagger, Bruno den Kipper, Leo den Kran, Nina die Betonmischerin, Rino die Walze und Rudy die Planierraupe.",
    "charactersBadge": "Die Offizielle Buchreihe",
    "charactersHeroDesc": "„Le Avventure del Cantiere“ (Baustellen-Abenteuer) ist eine illustrierte Kinderbuchreihe mit einer liebenswerten Gruppe von Baustellenfahrzeugen. Jedes Buch verwandelt eine alltägliche Bauaufgabe in ein herzerwärmendes Abenteuer voller Freundschaft, Neugier, Teamgeist und Entdeckerfreude.",
    "charactersValuesTitle": "Was Diese Reihe Besonders Macht",
    "charactersValuesSubtitle": "Wichtige Werte, verpackt in einfache, spannende und herzerwärmende Geschichten",
    "value1Title": "Freundschaft & Teamwork",
    "value1Desc": "Keine Aufgabe ist zu schwer, wenn man zusammenhält: Die Geschichten zeigen die Kraft der Zusammenarbeit und gegenseitigen Hilfe.",
    "value2Title": "Neugier & Entdeckung",
    "value2Desc": "Neugier ist der Schlüssel zum Lernen: Jede Seite regt die Fantasie an und lädt zum aufmerksamen Erkunden der Welt ein.",
    "value3Title": "Probleme Lösen",
    "value3Desc": "Mit Ruhe, Klugheit und Humor bewältigen die Fahrzeuge jedes Hindernis und zeigen: Für jedes Problem gibt es einen Weg.",
    "value4Title": "Gemeinsame Lesezeit",
    "value4Desc": "Kostbare Momente der Nähe zwischen Eltern und Kindern vor dem Einschlafen – ganz ohne Bildschirme.",
    "charactersSectionTitle": "Die Figuren Kennenlernen",
    "charactersSectionSubtitle": "Sechs besondere Freunde, die immer bereit sind, gemeinsam Großes zu schaffen!",
    "charBennyName": "Benny",
    "charBennyRole": "Der Bagger",
    "charBennyDesc": "Neugierig, begeistert und mit einem großen Herzen. Mit seiner Schaufel gräbt er fleißig, lüftet kleine Geheimnisse und hilft jedem Freund sofort zur Hand.",
    "charBennyAlt": "Benny der Bagger",
    "charBrunoName": "Bruno",
    "charBrunoRole": "Der Kipper",
    "charBrunoDesc": "Stark, hilfsbereit und immer gut gelaunt. Mit seiner großen Ladefläche transportiert Bruno schwere Lasten und zaubert jedem ein Lächeln ins Gesicht.",
    "charBrunoAlt": "Bruno der Kipper",
    "charLeoName": "Leo",
    "charLeoRole": "Der Kran",
    "charLeoDesc": "Geduldig, aufmerksam und besonnen. Von hoch oben behält Leo den Überblick, hebt schwere Träger millimetergenau und findet für alles eine Lösung.",
    "charLeoAlt": "Leo der Kran",
    "charNinaName": "Nina",
    "charNinaRole": "Die Betonmischerin",
    "charNinaDesc": "Fröhlich, präzise und voller Energie. Ihre Drehtrommel mischt den besten Beton und bringt Schwung und Lebensfreude auf die Baustelle.",
    "charNinaAlt": "Nina die Betonmischerin",
    "charRinoName": "Rino",
    "charRinoRole": "Die Walze",
    "charRinoDesc": "Ruhig, unermüdlich und verlässlich. Mit seiner schweren Stahlwalze ebnet er jeden holprigen Weg und beweist, dass Ausdauer jedes Hindernis überwindet.",
    "charRinoAlt": "Rino die Walze",
    "charRudyName": "Rudy",
    "charRudyRole": "Die Planierraupe",
    "charRudyDesc": "Tatkräftig, stark und mutig. Mit seinem robusten Schild ebnet Rudy jeden Weg und meistert jedes Hindernis mit Schwung und einem strahlenden Lächeln.",
    "charRudyAlt": "Rudy die Planierraupe",
    "charactersCtaTitle": "Erlebe die Baustellen-Abenteuer",
    "charactersCtaDesc": "Die sechs Freunde freuen sich auf dich! Entdecke alle liebevoll gestalteten Bände der Reihe und tauche gemeinsam mit deinen Kindern in spannende Geschichten ein.",
    "charactersCtaBtn": "Bücher der Reihe entdecken"
  },
  "fr": {
    "navCharacters": "Personnages",
    "charactersPageTitle": "Un monde de découvertes, d'amitié et de grands engins",
    "charactersMetaTitle": "Les Personnages | Les Aventures du Chantier - CSA Books 4 Kids",
    "charactersMetaDesc": "Découvrez les héros des Aventures du Chantier : Benny l'excavateur, Leo la grue, Rudy le bulldozer, Bruno le camion, Nina la bétonnière et Rino le rouleau.",
    "charactersBadge": "La Collection Officielle",
    "charactersHeroDesc": "« Les Aventures du Chantier » est une collection d'histoires illustrées pour enfants mettant en scène de sympathiques engins de construction. Chaque livre transforme un défi du quotidien en une formidable aventure d'amitié, de curiosité, d'entraide et de découverte.",
    "charactersValuesTitle": "Ce Qui Rend Cette Collection Unique",
    "charactersValuesSubtitle": "Des valeurs essentielles transmises à travers des récits simples, chaleureux et captivants",
    "value1Title": "Amitié & Esprit d'Équipe",
    "value1Desc": "Aucun défi n'est insurmontable à plusieurs : nos récits célèbrent la beauté du partage et de l'aide mutuelle.",
    "value2Title": "Curiosité & Émerveillement",
    "value2Desc": "La curiosité est le moteur de l'apprentissage : chaque page stimule l'imagination et l'envie d'explorer le monde.",
    "value3Title": "Résolution de Problèmes",
    "value3Desc": "Face aux imprévus, nos héros gardent leur calme et trouvent des solutions ingénieuses avec gentillesse.",
    "value4Title": "Partage en Famille",
    "value4Desc": "Un précieux rendez-vous quotidien pour parents et tout-petits, loin des écrans et riche en émotions partagées.",
    "charactersSectionTitle": "Rencontrez les Personnages",
    "charactersSectionSubtitle": "Six amis formidables toujours prêts à bâtir ensemble et à vivre de belles aventures !",
    "charBennyName": "Benny",
    "charBennyRole": "L'Excavateur",
    "charBennyDesc": "Curieux, dynamique et très généreux. Avec son godet, il adore creuser, découvrir des surprises cachées et voler au secours de ses amis.",
    "charBennyAlt": "Benny l'excavateur",
    "charBrunoName": "Bruno",
    "charBrunoRole": "Le Camion",
    "charBrunoDesc": "Robuste, joyeux et infatigable. Grâce à sa grande benne, il transporte sable et cailloux en distribuant bonne humeur et coups de main.",
    "charBrunoAlt": "Bruno le camion",
    "charLeoName": "Leo",
    "charLeoRole": "La Grue",
    "charLeoDesc": "Patient, attentif et rassurant. Du haut de son mât, il veille sur tout le chantier et soulève avec délicatesse les charges les plus lourdes.",
    "charLeoAlt": "Leo la grue",
    "charNinaName": "Nina",
    "charNinaRole": "La Bétonnière",
    "charNinaDesc": "Pétillante, appliquée et pleine d'entrain. Sa cuve bicolore tourne sans cesse pour préparer le mortier idéal dans la bonne humeur.",
    "charNinaAlt": "Nina la bétonnière",
    "charRinoName": "Rino",
    "charRinoRole": "Le Rouleau",
    "charRinoDesc": "Calme, persévérant et bienveillant. Avec son lourd tambour d'acier, il aplanit les routes difficiles et prouve que la sérénité vient à bout de tout.",
    "charRinoAlt": "Rino le rouleau",
    "charactersCtaTitle": "Vivez les Aventures du Chantier",
    "charactersCtaDesc": "Les six amis vous attendent dans leurs albums illustrés pour de doux moments de lecture complice en famille.",
    "charactersCtaBtn": "Découvrir les livres de la collection",
    "charRudyName": "Rudy",
    "charRudyRole": "Le Bulldozer",
    "charRudyDesc": "Énergique, fort et intrépide. Avec sa grande lame puissante, Rudy trace la route et surmonte tous les obstacles avec enthousiasme et un grand sourire.",
    "charRudyAlt": "Rudy le bulldozer"
  },
  "es": {
    "navCharacters": "Personajes",
    "charactersPageTitle": "Un mundo de descubrimientos, amistad y grandes máquinas",
    "charactersMetaTitle": "Los Personajes | Las Aventuras de la Construcción - CSA Books 4 Kids",
    "charactersMetaDesc": "Descubre a los entrañables protagonistas de Las Aventuras de la Construcción: Benny la excavadora, Bruno el camión, Leo la grúa, Nina la hormigonera, Rino el rodillo y Rudy el buldócer.",
    "charactersBadge": "La Colección Oficial",
    "charactersHeroDesc": "«Le Avventure del Cantiere» (Las Aventuras de la Construcción) es una serie de libros infantiles ilustrados protagonizada por un entrañable equipo de vehículos de construcción. Cada cuento transforma los retos del día a día en una aventura repleta de amistad, curiosidad, trabajo en equipo y descubrimientos.",
    "charactersValuesTitle": "Por Qué Esta Colección Es Especial",
    "charactersValuesSubtitle": "Valores formativos transmitidos a través de historias tiernas, entretenidas y llenas de ilusión",
    "value1Title": "Amistad y Cooperación",
    "value1Desc": "Ninguna tarea es imposible cuando nos ayudamos: cada libro resalta el valor de la unión y el apoyo mutuo.",
    "value2Title": "Curiosidad y Descubrimiento",
    "value2Desc": "La curiosidad despierta la imaginación: cada página invita a explorar y hacerse preguntas sobre el entorno.",
    "value3Title": "Resolución Creativa",
    "value3Desc": "Con ingenio, calma y optimismo, los protagonistas demuestran que siempre hay una solución a los problemas.",
    "value4Title": "Lectura Compartida",
    "value4Desc": "Un momento de complicidad inigualable entre padres e hijos para reconectar lejos de las pantallas.",
    "charactersSectionTitle": "Conoce a los Protagonistas",
    "charactersSectionSubtitle": "¡Seis amigos inseparables listos para colaborar y vivir inolvidables historias!",
    "charBennyName": "Benny",
    "charBennyRole": "La Excavadora",
    "charBennyDesc": "Curioso, alegre y con un gran corazón. Con su pala excava zanjas, descubre tesoros escondidos y nunca duda en ayudar a un compañero.",
    "charBennyAlt": "Benny la excavadora",
    "charBrunoName": "Bruno",
    "charBrunoRole": "El Camión Volquete",
    "charBrunoDesc": "Fuerte, generoso y entusiasta. Con su gran caja basculante traslada arena y rocas pesadas regalando sonrisas a toda la cuadrilla.",
    "charBrunoAlt": "Bruno el camión volquete",
    "charLeoName": "Leo",
    "charLeoRole": "La Grúa",
    "charLeoDesc": "Paciente, reflexivo y protector. Desde lo alto observa cada rincón con claridad y, con su brazo extensible, alza cargas difíciles con seguridad.",
    "charLeoAlt": "Leo el camión grúa naranja",
    "charNinaName": "Nina",
    "charNinaRole": "La Hormigonera",
    "charNinaDesc": "Divertida, eficiente y llena de energía. Su tambor gira sin descanso preparando la mezcla justa y llenando de alegría cada obra.",
    "charNinaAlt": "Nina la hormigonera naranja y blanca",
    "charRinoName": "Rino",
    "charRinoRole": "El Rodillo Compactador",
    "charRinoDesc": "Tranquilo, tenaz y bondadoso. Con su resistente rodillo alisa cualquier camino abrupto, enseñando que con paciencia todo obstáculo se allana.",
    "charRinoAlt": "Rino el rodillo compactador verde",
    "charactersCtaTitle": "Disfruta de las Aventuras",
    "charactersCtaDesc": "¡Los seis amigos te esperan! Descubre los coloridos álbumes ilustrados de la serie y comparte lecturas inolvidables junto a los más pequeños.",
    "charactersCtaBtn": "Descubre los libros de la colección",
    "charRudyName": "Rudy",
    "charRudyRole": "El Buldócer",
    "charRudyDesc": "Enérgico, fuerte y valiente. Con su gran pala frontal, Rudy despeja el camino y supera cualquier desafío con entusiasmo y una gran sonrisa.",
    "charRudyAlt": "Rudy el buldócer"
  },
  "nl": {
    "navCharacters": "Personages",
    "charactersPageTitle": "Een wereld vol ontdekkingen, vriendschap en grote machines",
    "charactersMetaTitle": "De Personages | Bouwplaats Avonturen - CSA Books 4 Kids",
    "charactersMetaDesc": "Maak kennis met de helden van Bouwplaats Avonturen: Benny de graafmachine, Bruno de kiepauto, Leo de kraan, Nina de betonmolen, Rino de wals en Rudy de bulldozer.",
    "charactersBadge": "De Officiële Boekenreeks",
    "charactersHeroDesc": "„Le Avventure del Cantiere“ (Bouwplaats Avonturen) is een serie geïllustreerde kinderboeken met een vrolijk team van bouwvoertuigen in de hoofdrol. Elk boek maakt van een alledaagse bouwuitdaging een warm avontuur vol vriendschap, nieuwsgierigheid, samenwerking en ontdekking.",
    "charactersValuesTitle": "Wat Deze Reeks Zo Bijzonder Maakt",
    "charactersValuesSubtitle": "Mooie waarden tot leven gebracht in eenvoudige, speelse en hartverwarmende verhalen",
    "value1Title": "Vriendschap & Samenwerken",
    "value1Desc": "Geen klus is te zwaar als vrienden de handen ineenslaan: elk verhaal laat de kracht van samenwerking zien.",
    "value2Title": "Nieuwsgierigheid & Ontdekken",
    "value2Desc": "Nieuwsgierigheid prikkelt de fantasie: elke bladzijde moedigt kleintjes aan om de wereld te ontdekken.",
    "value3Title": "Problemen Oplossen",
    "value3Desc": "Met rust, vindingrijkheid en een glimlach bewijzen de voertuigen dat er voor elke uitdaging een oplossing is.",
    "value4Title": "Samen Lezen",
    "value4Desc": "Kostbare momenten van rust en verbinding tussen ouders en kinderen, ver weg van beeldschermen.",
    "charactersSectionTitle": "Ontmoet de Personages",
    "charactersSectionSubtitle": "Zes bijzondere vrienden die altijd klaarstaan om samen te bouwen en op avontuur te gaan!",
    "charBennyName": "Benny",
    "charBennyRole": "De Graafmachine",
    "charBennyDesc": "Nieuwsgierig, enthousiast en met een groot hart. Met zijn graafbak graaft hij diepe kuilen, vindt hij geheimen en helpt hij iedereen.",
    "charBennyAlt": "Benny de graafmachine",
    "charBrunoName": "Bruno",
    "charBrunoRole": "De Kiepwagen",
    "charBrunoDesc": "Sterk, goedaardig en altijd vrolijk. In zijn ruime laadbak vervoert Bruno zwaar zand en grind met een gulle glimlach voor het hele team.",
    "charBrunoAlt": "Bruno de rode kiepwagen",
    "charLeoName": "Leo",
    "charLeoRole": "De Kraanwagen",
    "charLeoDesc": "Geduldig, bedachtzaam en zorgzaam. Vanaf grote hoogte overziet Leo alles en tilt hij zware balken met uiterste precisie op zijn plek.",
    "charLeoAlt": "Leo de kraan",
    "charNinaName": "Nina",
    "charNinaRole": "De Betonmolen",
    "charNinaDesc": "Vrolijk, nauwkeurig en vol pit. Haar trommel draait onafgebroken om het perfecte beton te mixen en overal feeststemming te brengen.",
    "charNinaAlt": "Nina de betonmolenwagen",
    "charRinoName": "Rino",
    "charRinoRole": "De Wals",
    "charRinoDesc": "Rustig, volhardend en betrouwbaar. Met zijn zware stalen wals effent hij elk oneffen pad en laat hij zien dat geduld alles overwint.",
    "charRinoAlt": "Rino de groene wals",
    "charactersCtaTitle": "Beleef de Bouwplaats Avonturen",
    "charactersCtaDesc": "De zes vrienden wachten op je! Ontdek alle rijk geïllustreerde delen uit de reeks en geniet samen van fijne voorleesmomenten.",
    "charactersCtaBtn": "Ontdek de boeken uit de serie",
    "charRudyName": "Rudy",
    "charRudyRole": "De Bulldozer",
    "charRudyDesc": "Energiek, sterk en dapper. Met zijn stevige blad maakt Rudy de weg vrij en overwint hij elke uitdaging met enthousiasme en een grote glimlach.",
    "charRudyAlt": "Rudy de bulldozer"
  },
  "pl": {
    "navCharacters": "Bohaterowie",
    "charactersPageTitle": "Świat odkryć, przyjaźni i wielkich maszyn",
    "charactersMetaTitle": "Bohaterowie | Przygody na Placu Budowy - CSA Books 4 Kids",
    "charactersMetaDesc": "Poznaj sympatycznych bohaterów Przygód na Placu Budowy: Benny'ego koparkę, Bruno wywrotkę, Leo dźwig, Ninę betoniarkę, Rino walec i Rudy'ego spychacz.",
    "charactersBadge": "Oficjalna Seria Książek",
    "charactersHeroDesc": "„Le Avventure del Cantiere” (Przygody na Placu Budowy) to ilustrowana seria książek dla dzieci z sympatycznymi pojazdami budowlanymi w roli głównej. Każda opowieść zmienia codzienne zadanie w ciepłą przygodę pełną przyjaźni, ciekawości, współpracy i radosnych odkryć.",
    "charactersValuesTitle": "Dlaczego Ta Seria Jest Wyjątkowa",
    "charactersValuesSubtitle": "Ważne wartości opowiedziane prosto, z humorem i z sercem",
    "value1Title": "Przyjaźń i Współpraca",
    "value1Desc": "Żadne zadanie nie jest za trudne, gdy działamy razem: opowieści pokazują piękno wzajemnej pomocy i szacunku.",
    "value2Title": "Ciekawość i Odkrycia",
    "value2Desc": "Ciekawość to iskra rozwoju: każda strona pobudza dziecięcą wyobraźnię i zachęca do zadawania pytań.",
    "value3Title": "Rozwiązywanie Problemów",
    "value3Desc": "Bohaterowie stawiają czoła trudnościom ze spokojem i pomysłowością, ucząc, że na wszystko znajdzie się sposób.",
    "value4Title": "Wspólne Czytanie",
    "value4Desc": "Cenny czas bliskości rodziców i dzieci każdego wieczoru – z dala od ekranów i cyfrowych rozpraszaczy.",
    "charactersSectionTitle": "Poznaj Bohaterów",
    "charactersSectionSubtitle": "Szóstka wyjątkowych przyjaciół zawsze gotowych do wspólnej pracy i wspaniałych przygód!",
    "charBennyName": "Benny",
    "charBennyRole": "Koparka",
    "charBennyDesc": "Ciekawski, pełen entuzjazmu i o wielkim sercu. Swoją łyżką kopie doły, odkrywa sekrety i natychmiast rusza z pomocą przyjaciołom.",
    "charBennyAlt": "Benny koparka",
    "charBrunoName": "Bruno",
    "charBrunoRole": "Wywrotka",
    "charBrunoDesc": "Silny, życzliwy i zawsze uśmiechnięty. W swojej pojemnej skrzyni wozi piasek i kamienie, dodając otuchy całej ekipie.",
    "charBrunoAlt": "Bruno wywrotka",
    "charLeoName": "Leo",
    "charLeoRole": "Dźwig",
    "charLeoDesc": "Cierpliwy, uważny i opiekuńczy. Z góry widzi wszystko i swoim długim wysięgnikiem precyzyjnie układa najcięższe belki.",
    "charLeoAlt": "Leo pomarańczowy dźwig samochodowy",
    "charNinaName": "Nina",
    "charNinaRole": "Betoniarka",
    "charNinaDesc": "Wesoła, dokładna i tryskająca energią. Jej kolorowy bęben kręci się bez przerwy, przygotowując idealny beton i wnosząc radość na budowę.",
    "charNinaAlt": "Nina pomarańczowo-biała betoniarka",
    "charRinoName": "Rino",
    "charRinoRole": "Walec",
    "charRinoDesc": "Spokojny, wytrwały i niezawodny. Ciężkim stalowym walcem wyrównuje każdą wyboistą drogę, pokazując, że cierpliwość pokona każdą przeszkodę.",
    "charRinoAlt": "Rino walec",
    "charRudyName": "Rudy",
    "charRudyRole": "Spychacz",
    "charRudyDesc": "Energiczny, silny i odważny. Ze swoim potężnym lemieszem Rudy toruje drogę i pokonuje każdą przeszkodę z uśmiechem na twarzy.",
    "charRudyAlt": "Rudy spychacz",
    "charactersCtaTitle": "Przeżyj Przygody na Placu Budowy",
    "charactersCtaDesc": "Szóstka przyjaciół czeka na Ciebie! Odkryj barwne książki z serii i ciesz się wspaniałymi chwilami wspólnego czytania w rodzinnym gronie.",
    "charactersCtaBtn": "Odkryj książki z serii"
  },
  "sv": {
    "navCharacters": "Karaktärer",
    "charactersPageTitle": "En värld av upptäckter, vänskap och stora maskiner",
    "charactersMetaTitle": "Karaktärerna | Byggarbetsplatsens Äventyr - CSA Books 4 Kids",
    "charactersMetaDesc": "Möt de charmiga hjältarna i Byggarbetsplatsens Äventyr: grävmaskinen Benny, tippbilen Bruno, kranbilen Leo, betongbilen Nina, välten Rino och schaktmaskinen Rudy.",
    "charactersBadge": "Den Officiella Bokserien",
    "charactersHeroDesc": "„Le Avventure del Cantiere“ (Byggarbetsplatsens Äventyr) är en serie illustrerade barnböcker med ett gäng godhjärtade arbetsfordon i huvudrollerna. Varje bok förvandlar en vardaglig byggutmaning till ett varmt äventyr fyllt av vänskap, nyfikenhet, samarbete och upptäckarglädje.",
    "charactersValuesTitle": "Vad Som Gör Bokserien Speciell",
    "charactersValuesSubtitle": "Viktiga värderingar förmedlade genom enkla, roliga och hjärtevärmande berättelser",
    "value1Title": "Vänskap & Samarbete",
    "value1Desc": "Ingen utmaning är för stor när vi hjälps åt: berättelserna hyllar styrkan i sammanhållning och omtanke.",
    "value2Title": "Nyfikenhet & Upptäckarglädje",
    "value2Desc": "Nyfikenhet väcker fantasin till liv: varje sida bjuder in barnen att utforska omvärlden med öppna ögon.",
    "value3Title": "Problemlösning",
    "value3Desc": "Med lugn, påhittighet och gott humör visar vännerna att det alltid finns en lösning på knepiga problem.",
    "value4Title": "Gemensam Läsning",
    "value4Desc": "En trygg och nära lässtund för föräldrar och barn varje dag – en fin paus från alla skärmar.",
    "charactersSectionTitle": "Möt Karaktärerna",
    "charactersSectionSubtitle": "Sex unika vänner som alltid är redo att bygga tillsammans och ge sig ut på nya äventyr!",
    "charBennyName": "Benny",
    "charBennyRole": "Grävmaskinen",
    "charBennyDesc": "Nyfiken, entusiastisk och med ett stort hjärta. Med sin skopa gräver han djupt, hittar hemligheter och ställer alltid upp för en vän i nöd.",
    "charBennyAlt": "Benny grävmaskinen",
    "charBrunoName": "Bruno",
    "charBrunoRole": "Dumpern",
    "charBrunoDesc": "Stark, hjälpsam och ständigt glad. På sitt rymliga flak fraktar han tunga lass med sand och sten med ett leende till hela gänget.",
    "charBrunoAlt": "Bruno tippbilen",
    "charLeoName": "Leo",
    "charLeoRole": "Kranbilen",
    "charLeoDesc": "Tålmodig, uppmärksam och omtänksam. Från hög höjd ser han allt klart och lyfter tunga balkar tryggt och varsamt på plats.",
    "charLeoAlt": "Leo kranbilen",
    "charNinaName": "Nina",
    "charNinaRole": "Betongbilen",
    "charNinaDesc": "Sprudlande, noggrann och full av energi. Hennes trumma snurrar oavbrutet för att blanda finaste betong och sprida glädje.",
    "charNinaAlt": "Nina den orange-vita betongbilen",
    "charRinoName": "Rino",
    "charRinoRole": "Välten",
    "charRinoDesc": "Lugn, uthållig och pålitlig. Med sin tunga stålvals plattar han till varje gropig väg och visar att tålamod vinner i längden.",
    "charRinoAlt": "Rino välten",
    "charRudyName": "Rudy",
    "charRudyRole": "Schaktmaskinen",
    "charRudyDesc": "Energisk, stark och modig. Med sitt kraftiga schaktblad banar Rudy väg och tar sig an alla utmaningar med gott humör och ett brett leende.",
    "charRudyAlt": "Rudy schaktmaskinen",
    "charactersCtaTitle": "Upplev Äventyren på Bygget",
    "charactersCtaDesc": "De sex vännerna väntar på dig! Upptäck alla underbart illustrerade böcker i serien och njut av härliga lässtunder tillsammans.",
    "charactersCtaBtn": "Upptäck böckerna i serien"
  },
  "ja": {
    "navCharacters": "キャラクター",
    "charactersPageTitle": "発見と友情、そして働く車たちのワクワクする世界",
    "charactersMetaTitle": "キャラクター紹介 | 工事現場の冒険 - CSA Books 4 Kids",
    "charactersMetaDesc": "『工事現場の冒険』のゆかいな仲間たちをご紹介：ショベルカーのベニー、ダンプカーのブルーノ、クレーン車のレオ、ミキサー車のニーナ、ロードローラーのリノ、そしてブルドーザーのルディ。",
    "charactersBadge": "公式絵本シリーズ",
    "charactersHeroDesc": "『Le Avventure del Cantiere』（工事現場の冒険）は、親しみやすい働く車たちが大活躍する子ども向け絵本シリーズです。日々の工事現場の小さな課題が、友情や好奇心、チームワーク、発見にあふれた心温まる大冒険へと変わります。親子で笑顔になれる素敵な読書の時間をお届けします。",
    "charactersValuesTitle": "この絵本シリーズが大切にしていること",
    "charactersValuesSubtitle": "シンプルで楽しく、心にあたたかい価値観を育む物語",
    "value1Title": "友情とチームワーク",
    "value1Desc": "力を合わせれば、どんな困難も乗り越えられます。互いを思いやり協力し合う喜びを伝えます。",
    "value2Title": "好奇心と新しい発見",
    "value2Desc": "好奇心は成長の大きな原動力。ページをめくるたびに子どもの探究心と豊かな想像力を刺激します。",
    "value3Title": "問題解決のひらめき",
    "value3Desc": "思わぬハプニングも落ち着いて工夫すれば大丈夫。諦めずに解決策を見つける前向きな心を育みます。",
    "value4Title": "親子のふれあい読書",
    "value4Desc": "画面から少し離れて、パパやママと寄り添いながら物語を語り合うかけがえのない時間を作ります。",
    "charactersSectionTitle": "キャラクター紹介",
    "charactersSectionSubtitle": "いつも助け合い、元気に大冒険を繰り広げる6台の特別な仲間たち！",
    "charBennyName": "ベニー (Benny)",
    "charBennyRole": "黄色いショベルカー",
    "charBennyDesc": "好奇心旺盛で情熱的、そして誰よりも優しい心の持ち主。自慢のバケットで土を掘り、隠れた発見を楽しみながら、困っている仲間がいればすぐに駆けつけます。",
    "charBennyAlt": "黄色いショベルカーのベニー",
    "charBrunoName": "ブルーノ (Bruno)",
    "charBrunoRole": "力持ちのダンプカー",
    "charBrunoDesc": "力持ちで大らか、いつも明るいムードメーカー。大きな荷台で砂や重い石を運びながら、頼もしい笑顔で現場の仲間を元気づけます。",
    "charBrunoAlt": "赤いダンプカーのブルーノ",
    "charLeoName": "レオ (Leo)",
    "charLeoRole": "見守り上手なクレーン車",
    "charLeoDesc": "穏やかで観察力に優れ、みんなを守る頼れる存在。高い場所から現場を冷静に見守り、長いアームで重い資材を丁寧に吊り上げて難問を解決します。",
    "charLeoAlt": "オレンジ色のクレーン車のレオ",
    "charNinaName": "ニーナ (Nina)",
    "charNinaRole": "元気なミキサー車",
    "charNinaDesc": "活発で几帳面、いつもポジティブなエネルギーにあふれています。くるくるとドラムを回して完璧な生コンを作り、現場に笑顔を届けます。",
    "charNinaAlt": "オレンジと白のミキサー車のニーナ",
    "charRinoName": "リノ (Rino)",
    "charRinoRole": "マイペースなロードローラー",
    "charRinoDesc": "落ち着いていて粘り強く、とても頼りになります。重いスチールドラムでデコボコ道を平らに整え、焦らず一歩ずつ進むことの大切さを教えてくれます。",
    "charRinoAlt": "緑色のロードローラーのリノ",
    "charactersCtaTitle": "工事現場の冒険の世界へ！",
    "charactersCtaDesc": "6台の仲間たちが待っています！色鮮やかなイラストと心温まるお話が詰まった絵本シリーズを、ぜひお子様と一緒にお楽しみください。",
    "charactersCtaBtn": "シリーズの絵本を見る",
    "charRudyName": "Rudy",
    "charRudyRole": "ブルドーザーのルディ",
    "charRudyDesc": "力持ちで元気いっぱい、頼もしい仲間。大きなブレードで道を切り拓き、どんな困難も笑顔とガッツで乗り越えます。",
    "charRudyAlt": "ブルドーザーのルディ"
  }
};

Object.keys(CHARACTERS_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], CHARACTERS_I18N[lang]);
  }
});


// Aggiunte internazionalizzazione per footer a 4 colonne
const FOOTER_EXTRA_I18N = {
  "it": {
    "footerSeriesTitle": "Collana",
    "footerMission": "Libri illustrati pensati per accendere la curiosità e condividere momenti speciali tra genitori e figli."
  },
  "en": {
    "footerSeriesTitle": "Series",
    "footerMission": "Illustrated children's books created to inspire curiosity and nurture meaningful family moments."
  },
  "de": {
    "footerSeriesTitle": "Buchreihe",
    "footerMission": "Illustrierte Kinderbücher, die Neugier wecken und wertvolle gemeinsame Lesemomente schenken."
  },
  "fr": {
    "footerSeriesTitle": "Collection",
    "footerMission": "Des livres illustrés pour éveiller la curiosité et partager des moments précieux en famille."
  },
  "es": {
    "footerSeriesTitle": "Colección",
    "footerMission": "Libros ilustrados diseñados para despertar la curiosidad y compartir momentos especiales en familia."
  },
  "nl": {
    "footerSeriesTitle": "Boekenreeks",
    "footerMission": "Geïllustreerde kinderboeken om nieuwsgierigheid te prikkelen en fijne familiemomenten te delen."
  },
  "pl": {
    "footerSeriesTitle": "Seria",
    "footerMission": "Ilustrowane książeczki dla dzieci rozbudzające ciekawość i tworzące piękne chwile z rodziną."
  },
  "sv": {
    "footerSeriesTitle": "Bokserie",
    "footerMission": "Illustrerade barnböcker skapade för att väcka nyfikenhet och ge fina stunder tillsammans."
  },
  "ja": {
    "footerSeriesTitle": "シリーズ",
    "footerMission": "子どもの好奇心を育み、親子の特別な読書時間を届ける絵本シリーズ。"
  }
};
Object.keys(FOOTER_EXTRA_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], FOOTER_EXTRA_I18N[lang]);
  }
});

const STORYTIME_I18N = {
  it: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NOVITÀ",
    storytimeNewPill: "NUOVO VIDEO",
    storytimePrevBtn: "Video precedente",
    storytimeNextBtn: "Video successivo",
    storytimeSelectVideo: "Seleziona video",
    storytimeTitle: "Benny l'escavatore e la collina che cambiava forma",
    storytimeDesc: "Ascolta l'avventura di Benny mentre la storia prende vita su YouTube e Spotify.",
    storytimeCta: "Guarda su YouTube",
    storytimeCtaYoutube: "Guarda su YouTube",
    storytimeCtaSpotify: "Ascolta su Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  en: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NEW",
    storytimeNewPill: "NEW VIDEO",
    storytimePrevBtn: "Previous video",
    storytimeNextBtn: "Next video",
    storytimeSelectVideo: "Select video",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Listen to Benny's adventure as the story comes to life on YouTube and Spotify.",
    storytimeCta: "Watch on YouTube",
    storytimeCtaYoutube: "Watch on YouTube",
    storytimeCtaSpotify: "Listen on Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  de: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NEU",
    storytimeNewPill: "NEUES VIDEO",
    storytimePrevBtn: "Vorheriges Video",
    storytimeNextBtn: "Nächstes Video",
    storytimeSelectVideo: "Video auswählen",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Höre dir Bennys Abenteuer an, während die Geschichte auf YouTube und Spotify zum Leben erwacht.",
    storytimeCta: "Auf YouTube ansehen",
    storytimeCtaYoutube: "Auf YouTube ansehen",
    storytimeCtaSpotify: "Auf Spotify hören",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  fr: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NOUVEAUTÉ",
    storytimeNewPill: "NOUVELLE VIDÉO",
    storytimePrevBtn: "Vidéo précédente",
    storytimeNextBtn: "Vidéo suivante",
    storytimeSelectVideo: "Sélectionner la vidéo",
    storytimeTitle: "Benny l'excavateur et la colline qui changeait de forme",
    storytimeDesc: "Écoutez l'aventure de Benny tandis que l'histoire prend vie sur YouTube et Spotify.",
    storytimeCta: "Regarder sur YouTube",
    storytimeCtaYoutube: "Regarder sur YouTube",
    storytimeCtaSpotify: "Écouter sur Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  es: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NOVEDAD",
    storytimeNewPill: "NUEVO VIDEO",
    storytimePrevBtn: "Video anterior",
    storytimeNextBtn: "Video siguiente",
    storytimeSelectVideo: "Seleccionar video",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Escucha la aventura de Benny mientras la historia cobra vida en YouTube y Spotify.",
    storytimeCta: "Ver en YouTube",
    storytimeCtaYoutube: "Ver en YouTube",
    storytimeCtaSpotify: "Escuchar en Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  nl: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NIEUW",
    storytimeNewPill: "NIEUWE VIDEO",
    storytimePrevBtn: "Vorige video",
    storytimeNextBtn: "Volgende video",
    storytimeSelectVideo: "Video selecteren",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Luister naar Benny's avontuur terwijl het verhaal tot leven komt op YouTube en Spotify.",
    storytimeCta: "Bekijk op YouTube",
    storytimeCtaYoutube: "Bekijk op YouTube",
    storytimeCtaSpotify: "Luister op Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  pl: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NOWOŚĆ",
    storytimeNewPill: "NOWE WIDEO",
    storytimePrevBtn: "Poprzednie wideo",
    storytimeNextBtn: "Następne wideo",
    storytimeSelectVideo: "Wybierz wideo",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Posłuchaj przygody Benny'ego, gdy historia ożywa na YouTube i Spotify.",
    storytimeCta: "Oglądaj na YouTube",
    storytimeCtaYoutube: "Oglądaj na YouTube",
    storytimeCtaSpotify: "Słuchaj na Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  sv: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "NYHET",
    storytimeNewPill: "NY VIDEO",
    storytimePrevBtn: "Föregående video",
    storytimeNextBtn: "Nästa video",
    storytimeSelectVideo: "Välj video",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "Lyssna på Bennys äventyr när sagan får liv på YouTube och Spotify.",
    storytimeCta: "Titta på YouTube",
    storytimeCtaYoutube: "Titta på YouTube",
    storytimeCtaSpotify: "Lyssna på Spotify",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  },
  ja: {
    storytimeEyebrow: "STORYTIME",
    storytimeNewBadge: "新作",
    storytimeNewPill: "新しい動画",
    storytimePrevBtn: "前の動画",
    storytimeNextBtn: "次の動画",
    storytimeSelectVideo: "動画を選択",
    storytimeTitle: "Benny the Excavator and the Shape-Shifting Hill",
    storytimeDesc: "YouTubeやSpotifyで物語が生き生きと動き出す、ベニーの冒険をお聴きください。",
    storytimeCta: "YouTubeで観る",
    storytimeCtaYoutube: "YouTubeで観る",
    storytimeCtaSpotify: "Spotifyで聴く",
    storytimeChip: "YouTube",
    storytimeChipYoutube: "YouTube",
    storytimeChipSpotify: "Spotify"
  }
};

Object.keys(STORYTIME_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], STORYTIME_I18N[lang]);
  }
});

// ============================================================================
// TRADUZIONI PAGINA SEGRETA BONUS (Bundle Volume 1 - QR Code)
// ============================================================================
const BONUS_I18N = {
  it: {
    bonusMetaTitle: "Bonus da Colorare | Raccolta Vol. 1 - Le Avventure del Cantiere",
    bonusMetaDesc: "Ricevi via email il PDF bonus esclusivo con i disegni da colorare della raccolta Le Avventure del Cantiere Volume 1.",
    bonusBadgeText: "Regalo speciale per i lettori",
    bonusTitle: 'Le Avventure del Cantiere — <span class="highlight">Raccolta Vol. 1</span>',
    bonusLead: "Grazie per aver scelto la nostra raccolta di storie! Come promesso nel libro, ecco il tuo regalo speciale: i disegni ufficiali da stampare e colorare con tutti i simpatici veicoli del cantiere.",
    bonusFormBadge: "📩 Ricevi il regalo via email",
    bonusFormTitle: "Compila per ricevere subito il PDF con i disegni",
    bonusFormDesc: "Inserisci il tuo nome e la tua email: ti invieremo immediatamente il file PDF ad alta risoluzione in allegato, pronto per essere stampato.",
    bonusFirstNameLabel: "Nome *",
    bonusLastNameLabel: "Cognome *",
    bonusEmailLabel: "La tua Email *",
    bonusFirstPlaceholder: "Es. Marco",
    bonusLastPlaceholder: "Es. Rossi",
    bonusEmailPlaceholder: "iltuoindirizzo@email.com",
    bonusSubmitBtnText: "Invia i Disegni alla mia Email 🎨",
    bonusPrivacyText: "I tuoi dati sono al sicuro. Riceverai solo il file PDF richiesto e le novità della collana. Zero spam.",
    bonusConsentText: "Acconsento a ricevere aggiornamenti via email sulle future uscite e novità della collana CSA Books 4 Kids.",
    bonusConsentError: "È necessario spuntare la casella di consenso per ricevere il regalo e i futuri aggiornamenti della collana.",
    bonusSending: "Invio dell'email in corso con il PDF allegato...",
    bonusSuccess: "Fantastico! 🎉 Abbiamo inviato l'email con il PDF allegato a <strong>{email}</strong>.<br>Controlla la tua casella di posta (e anche la cartella Spam o Promozioni se non la vedi subito).",
    bonusError: "Si è verificato un errore durante l'invio. Riprova tra qualche istante o scrivici a csabooks.kids@gmail.com.",
    bonusValidationError: "Compila tutti i campi obbligatori per ricevere il regalo.",
    bonusInvalidEmail: "Inserisci un indirizzo email valido.",
    bonusSentBtnText: "Inviato con Successo! ✓",
    bonusBtnLabel: "Scarica il PDF con i Disegni da Colorare",
    bonusBtnSublabel: "PDF ad alta risoluzione • Pronto per la stampa",
    bonusNote: "File PDF sicuro • Scaricabile e stampabile ogni volta che desideri",
    bonusFeat1Title: "Stampa a casa",
    bonusFeat1Desc: "Stampa tutte le copie che desideri per divertirti a colorare con matite, pennarelli o pastelli.",
    bonusFeat2Title: "Tutti i personaggi",
    bonusFeat2Desc: "Benny l'escavatore, Leo la gru, Bruno il camion e tutti gli amici ti aspettano per prendere vita con i tuoi colori.",
    bonusFeat3Title: "Divertimento senza schermi",
    bonusFeat3Desc: "Un'attività creativa e rilassante, perfetta da condividere in famiglia dopo la lettura delle storie.",
    bonusCoverAlt: "Copertina ufficiale del libro Raccolta Volume 1 - Le Avventure del Cantiere"
  },
  en: {
    bonusMetaTitle: "Coloring Bonus | Collection Vol. 1 - Construction Site Adventures",
    bonusMetaDesc: "Receive the exclusive printable coloring PDF bonus from the Construction Site Adventures Volume 1 book collection by email.",
    bonusBadgeText: "Special Gift for Readers",
    bonusTitle: 'Construction Site Adventures — <span class="highlight">Collection Vol. 1</span>',
    bonusLead: "Thank you for choosing our story collection! As promised in your book, here is your special gift: the official printable coloring pages featuring all the friendly construction vehicles.",
    bonusFormBadge: "📩 Receive your gift by email",
    bonusFormTitle: "Fill in the form to receive your printable coloring PDF",
    bonusFormDesc: "Enter your name and email: we will immediately send you the high-resolution PDF attachment, ready to print.",
    bonusFirstNameLabel: "First Name *",
    bonusLastNameLabel: "Last Name *",
    bonusEmailLabel: "Your Email *",
    bonusFirstPlaceholder: "e.g. John",
    bonusLastPlaceholder: "e.g. Smith",
    bonusEmailPlaceholder: "youremail@example.com",
    bonusSubmitBtnText: "Send Coloring Pages to My Email 🎨",
    bonusPrivacyText: "Your information is safe. You will only receive the requested PDF and book series news. Zero spam.",
    bonusConsentText: "I agree to receive email updates and news about upcoming releases in the CSA Books 4 Kids series.",
    bonusConsentError: "Please check the consent box to receive your gift and future series updates.",
    bonusSending: "Sending email with the attached PDF...",
    bonusSuccess: "Awesome! 🎉 We sent the email with the attached PDF to <strong>{email}</strong>.<br>Check your inbox (and check your Spam or Promotions folder just in case).",
    bonusError: "An error occurred while sending. Please try again in a moment or contact us at csabooks.kids@gmail.com.",
    bonusValidationError: "Please fill in all required fields to receive your gift.",
    bonusInvalidEmail: "Please enter a valid email address.",
    bonusSentBtnText: "Sent Successfully! ✓",
    bonusBtnLabel: "Download the Coloring Pages PDF",
    bonusBtnSublabel: "High-resolution PDF • Ready to print",
    bonusNote: "Safe PDF file • Download and print whenever you wish",
    bonusFeat1Title: "Print at Home",
    bonusFeat1Desc: "Print as many copies as you like to enjoy coloring with crayons, markers, or colored pencils.",
    bonusFeat2Title: "All the Characters",
    bonusFeat2Desc: "Benny the Excavator, Leo the Crane, Bruno the Dump Truck, and friends are ready to come alive with your colors.",
    bonusFeat3Title: "Screen-Free Fun",
    bonusFeat3Desc: "A relaxing, creative activity to share together as a family after reading the bedtime stories.",
    bonusCoverAlt: "Official book cover of Collection Volume 1 - Construction Site Adventures"
  },
  de: {
    bonusMetaTitle: "Malvorlagen-Bonus | Sammelband Vol. 1 - Baustellen-Abenteuer",
    bonusMetaDesc: "Erhalte das exklusive Ausmal-PDF des Buches Baustellen-Abenteuer Band 1 per E-Mail.",
    bonusBadgeText: "Besonderes Geschenk für Leser",
    bonusTitle: 'Baustellen-Abenteuer — <span class="highlight">Sammelband Vol. 1</span>',
    bonusLead: "Vielen Dank, dass du dich für unseren Sammelband entschieden hast! Wie im Buch versprochen, ist hier dein besonderes Geschenk: die offiziellen Malvorlagen zum Ausdrucken mit allen Baustellen-Fahrzeugen.",
    bonusFormBadge: "📩 Geschenk per E-Mail erhalten",
    bonusFormTitle: "Ausfüllen, um das Ausmal-PDF sofort zu erhalten",
    bonusFormDesc: "Gib deinen Namen und deine E-Mail-Adresse ein: Wir senden dir das hochauflösende PDF direkt im Anhang zum Ausdrucken.",
    bonusFirstNameLabel: "Vorname *",
    bonusLastNameLabel: "Nachname *",
    bonusEmailLabel: "Deine E-Mail *",
    bonusFirstPlaceholder: "z.B. Max",
    bonusLastPlaceholder: "z.B. Müller",
    bonusEmailPlaceholder: "deinemail@beispiel.de",
    bonusSubmitBtnText: "Ausmalbilder an meine E-Mail senden 🎨",
    bonusPrivacyText: "Deine Daten sind sicher. Du erhältst nur das angeforderte PDF und Neuigkeiten. Kein Spam.",
    bonusConsentText: "Ich bin damit einverstanden, E-Mail-Updates zu Neuerscheinungen der Reihe CSA Books 4 Kids zu erhalten.",
    bonusConsentError: "Bitte aktiviere das Kontrollkästchen, um das Geschenk und künftige Updates zu erhalten.",
    bonusSending: "E-Mail mit dem PDF-Anhang wird gesendet...",
    bonusSuccess: "Großartig! 🎉 Wir haben die E-Mail mit dem PDF-Anhang an <strong>{email}</strong> gesendet.<br>Prüfe deinen Posteingang (auch den Spam-Ordner).",
    bonusError: "Beim Senden ist ein Fehler aufgetreten. Bitte versuche es erneut oder schreibe an csabooks.kids@gmail.com.",
    bonusValidationError: "Bitte fülle alle Pflichtfelder aus.",
    bonusInvalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
    bonusSentBtnText: "Erfolgreich gesendet! ✓",
    bonusBtnLabel: "Malvorlagen-PDF herunterladen",
    bonusBtnSublabel: "Hochauflösendes PDF • Bereit zum Ausdrucken",
    bonusNote: "Sichere PDF-Datei • Jederzeit herunterladen und ausdrucken",
    bonusFeat1Title: "Zuhause ausdrucken",
    bonusFeat1Desc: "Drucke so viele Exemplare aus, wie du möchtest, und male mit Buntstiften, Wachsmalern oder Filzstiften.",
    bonusFeat2Title: "Alle Figuren",
    bonusFeat2Desc: "Benny der Bagger, Leo der Kran, Bruno der Kipper und ihre Freunde warten darauf, bunt ausgemalt zu werden.",
    bonusFeat3Title: "Bildschirmfreier Spaß",
    bonusFeat3Desc: "Eine entspannende, kreative Beschäftigung für die ganze Familie nach dem Vorlesen der Geschichten.",
    bonusCoverAlt: "Offizielles Buchcover von Sammelband Band 1 - Baustellen-Abenteuer"
  },
  fr: {
    bonusMetaTitle: "Coloriages Bonus | Recueil Vol. 1 - Les Aventures du Chantier",
    bonusMetaDesc: "Recevez par e-mail le PDF bonus exclusif de coloriages du livre Les Aventures du Chantier Volume 1.",
    bonusBadgeText: "Cadeau exclusif pour les lecteurs",
    bonusTitle: 'Les Aventures du Chantier — <span class="highlight">Recueil Vol. 1</span>',
    bonusLead: "Merci d'avoir choisi notre recueil d'histoires ! Comme promis dans votre livre, voici votre cadeau spécial : les coloriages officiels à imprimer avec tous les héros du chantier.",
    bonusFormBadge: "📩 Recevoir le cadeau par e-mail",
    bonusFormTitle: "Remplissez pour recevoir immédiatement le PDF de coloriages",
    bonusFormDesc: "Saisissez votre prénom et votre e-mail : nous vous enverrons immédiatement le fichier PDF haute résolution en pièce jointe, prêt à imprimer.",
    bonusFirstNameLabel: "Prénom *",
    bonusLastNameLabel: "Nom *",
    bonusEmailLabel: "Votre E-mail *",
    bonusFirstPlaceholder: "Ex. Pierre",
    bonusLastPlaceholder: "Ex. Dupont",
    bonusEmailPlaceholder: "votre.email@exemple.fr",
    bonusSubmitBtnText: "Envoyer les Coloriages à mon E-mail 🎨",
    bonusPrivacyText: "Vos données sont en sécurité. Vous ne recevrez que le PDF demandé et des nouvelles de la collection. Zéro spam.",
    bonusConsentText: "J'accepte de recevoir par e-mail les actualités et prochaines parutions de la collection CSA Books 4 Kids.",
    bonusConsentError: "Veuillez cocher la case de consentement pour recevoir votre cadeau et les futures parutions.",
    bonusSending: "Envoi de l'e-mail avec le PDF en pièce jointe...",
    bonusSuccess: "Formidable ! 🎉 Nous avons envoyé l'e-mail avec le PDF en pièce jointe à <strong>{email}</strong>.<br>Vérifiez votre boîte de réception (et vos spams si nécessaire).",
    bonusError: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter à csabooks.kids@gmail.com.",
    bonusValidationError: "Veuillez remplir tous les champs obligatoires.",
    bonusInvalidEmail: "Veuillez saisir une adresse e-mail valide.",
    bonusSentBtnText: "Envoyé avec succès ! ✓",
    bonusBtnLabel: "Télécharger le PDF de Coloriages",
    bonusBtnSublabel: "PDF haute résolution • Prêt à imprimer",
    bonusNote: "Fichier PDF sécurisé • À télécharger et imprimer à volonté",
    bonusFeat1Title: "Imprimez à la maison",
    bonusFeat1Desc: "Imprimez autant d'exemplaires que vous le souhaitez pour colorier avec crayons, feutres ou pastels.",
    bonusFeat2Title: "Tous les personnages",
    bonusFeat2Desc: "Benny l'excavateur, Leo la grue, Bruno le camion et tous leurs amis attendent vos plus belles couleurs.",
    bonusFeat3Title: "Plaisir sans écran",
    bonusFeat3Desc: "Une activité créative et relaxante à partager en famille après la lecture des histoires du soir.",
    bonusCoverAlt: "Couverture officielle du recueil Volume 1 - Les Aventures du Chantier"
  },
  es: {
    bonusMetaTitle: "Bonus para Colorear | Colección Vol. 1 - Las Aventuras de la Obra",
    bonusMetaDesc: "Recibe por correo electrónico el PDF bonus exclusivo con láminas para colorear de Las Aventuras de la Obra Volumen 1.",
    bonusBadgeText: "Regalo especial para los lectores",
    bonusTitle: 'Las Aventuras de la Obra — <span class="highlight">Colección Vol. 1</span>',
    bonusLead: "¡Gracias por elegir nuestra colección de cuentos! Como prometimos en el libro, aquí tienes tu regalo especial: los dibujos oficiales para imprimir y colorear con todos los simpáticos vehículos de la obra.",
    bonusFormBadge: "📩 Recibe el regalo por email",
    bonusFormTitle: "Completa para recibir de inmediato el PDF para colorear",
    bonusFormDesc: "Introduce tu nombre y correo electrónico: te enviaremos de inmediato el archivo PDF en alta resolución adjunto, listo para imprimir.",
    bonusFirstNameLabel: "Nombre *",
    bonusLastNameLabel: "Apellidos *",
    bonusEmailLabel: "Tu Email *",
    bonusFirstPlaceholder: "Ej. Carlos",
    bonusLastPlaceholder: "Ej. García",
    bonusEmailPlaceholder: "tuemail@ejemplo.es",
    bonusSubmitBtnText: "Enviar los Dibujos a mi Email 🎨",
    bonusPrivacyText: "Tus datos están protegidos. Solo recibirás el PDF solicitado y novedades de la colección. Cero spam.",
    bonusConsentText: "Acepto recibir actualizaciones por correo electrónico sobre los próximos lanzamientos de la colección CSA Books 4 Kids.",
    bonusConsentError: "Es necesario marcar la casilla de consentimiento para recibir el regalo y las novedades de la colección.",
    bonusSending: "Enviando correo con el archivo PDF adjunto...",
    bonusSuccess: "¡Genial! 🎉 Hemos enviado el correo con el PDF adjunto a <strong>{email}</strong>.<br>Revisa tu bandeja de entrada (y la carpeta de spam por si acaso).",
    bonusError: "Ocurrió un error al enviar. Por favor inténtalo de nuevo o escríbenos a csabooks.kids@gmail.com.",
    bonusValidationError: "Por favor completa todos los campos requeridos.",
    bonusInvalidEmail: "Por favor introduce un correo electrónico válido.",
    bonusSentBtnText: "¡Enviado con éxito! ✓",
    bonusBtnLabel: "Descargar el PDF con Dibujos para Colorear",
    bonusBtnSublabel: "PDF en alta resolución • Listo para imprimir",
    bonusNote: "Archivo PDF seguro • Descarga e imprime todas las veces que quieras",
    bonusFeat1Title: "Imprime en casa",
    bonusFeat1Desc: "Imprime tantas copias como desees para disfrutar coloreando con lápices, ceras o rotuladores.",
    bonusFeat2Title: "Todos los personajes",
    bonusFeat2Desc: "Benny la excavadora, Rudy el bulldozer, Leo la grúa, Bruno el camión y todos sus amigos te esperan para cobrar vida con tus colores.",
    bonusFeat3Title: "Diversión sin pantallas",
    bonusFeat3Desc: "Una actividad creativa y relajante para compartir en familia tras la lectura del cuento.",
    bonusCoverAlt: "Portada oficial del libro Colección Volumen 1 - Las Aventuras de la Obra"
  },
  nl: {
    bonusMetaTitle: "Kleurplaten Bonus | Verhalenbundel Vol. 1 - Bouwplaatsavonturen",
    bonusMetaDesc: "Ontvang de exclusieve printbare kleurplaten-PDF van het boek Bouwplaatsavonturen Deel 1 per e-mail.",
    bonusBadgeText: "Speciaal cadeau voor lezers",
    bonusTitle: 'Bouwplaatsavonturen — <span class="highlight">Verhalenbundel Vol. 1</span>',
    bonusLead: "Bedankt voor het kiezen van onze verhalenbundel! Zoals beloofd in het boek, is hier jouw speciale cadeau: de officiële printbare kleurplaten met alle vrolijke bouwvoertuigen.",
    bonusFormBadge: "📩 Ontvang het cadeau per e-mail",
    bonusFormTitle: "Vul in om direct de kleurplaten-PDF te ontvangen",
    bonusFormDesc: "Vul je naam en e-mailadres in: we sturen je direct de hoge resolutie PDF als bijlage, klaar om te printen.",
    bonusFirstNameLabel: "Voornaam *",
    bonusLastNameLabel: "Achternaam *",
    bonusEmailLabel: "Je E-mail *",
    bonusFirstPlaceholder: "Bijv. Daan",
    bonusLastPlaceholder: "Bijv. Jansen",
    bonusEmailPlaceholder: "jouwemail@voorbeeld.nl",
    bonusSubmitBtnText: "Stuur de Kleurplaten naar mijn E-mail 🎨",
    bonusPrivacyText: "Je gegevens zijn veilig. Je ontvangt alleen de gevraagde PDF en nieuws. Geen spam.",
    bonusConsentText: "Ik ga ermee akkoord updates per e-mail te ontvangen over nieuwe uitgaven van CSA Books 4 Kids.",
    bonusConsentError: "Vink het vakje aan om het cadeau en toekomstige updates te ontvangen.",
    bonusSending: "E-mail met de PDF-bijlage wordt verzonden...",
    bonusSuccess: "Geweldig! 🎉 We hebben de e-mail met de PDF-bijlage verstuurd naar <strong>{email}</strong>.<br>Controleer je inbox (en eventueel je spambox).",
    bonusError: "Er is een fout opgetreden bij het verzenden. Probeer het opnieuw of mail naar csabooks.kids@gmail.com.",
    bonusValidationError: "Vul alle verplichte velden in.",
    bonusInvalidEmail: "Voer een geldig e-mailadres in.",
    bonusSentBtnText: "Succesvol verzonden! ✓",
    bonusBtnLabel: "Download de Kleurplaten PDF",
    bonusBtnSublabel: "Hoge resolutie PDF • Klaar om te printen",
    bonusNote: "Veilig PDF-bestand • Download en print zo vaak als je wilt",
    bonusFeat1Title: "Print thuis",
    bonusFeat1Desc: "Print zoveel exemplaren als je wilt en kleur ze in met kleurpotloden, stiften of krijtjes.",
    bonusFeat2Title: "Alle personages",
    bonusFeat2Desc: "Benny de graafmachine, Leo de kraan, Bruno de kiepwagen en al hun vriendjes wachten op jouw kleuren.",
    bonusFeat3Title: "Plezier zonder scherm",
    bonusFeat3Desc: "Een ontspannen en creatieve activiteit om samen als gezin te beleven na het voorlezen.",
    bonusCoverAlt: "Officiële boekomslag van Verhalenbundel Deel 1 - Bouwplaatsavonturen"
  },
  pl: {
    bonusMetaTitle: "Bonusowe Kolorowanki | Zbiór Opowiadań Vol. 1 - Przygody na Placu Budowy",
    bonusMetaDesc: "Odbierz ekskluzywny plik PDF z kolorowankami do wydrukowania z książki Przygody na Placu Budowy Tom 1 przez e-mail.",
    bonusBadgeText: "Specjalny prezent dla czytelników",
    bonusTitle: 'Przygody na Placu Budowy — <span class="highlight">Zbiór Opowiadań Vol. 1</span>',
    bonusLead: "Dziękujemy za wybranie naszego zbioru opowiadań! Tak jak obiecaliśmy w książce, oto Twój wyjątkowy prezent: oficjalne kolorowanki do wydrukowania ze wszystkimi wspaniałymi pojazdami budowlanymi.",
    bonusFormBadge: "📩 Odbierz prezent e-mailem",
    bonusFormTitle: "Wypełnij formularz, aby natychmiast otrzymać kolorowanki w PDF",
    bonusFormDesc: "Wpisz swoje imię i adres e-mail: natychmiast wyślemy Ci plik PDF w wysokiej rozdzielczości w załączniku, gotowy do druku.",
    bonusFirstNameLabel: "Imię *",
    bonusLastNameLabel: "Nazwisko *",
    bonusEmailLabel: "Twój E-mail *",
    bonusFirstPlaceholder: "Np. Piotr",
    bonusLastPlaceholder: "Np. Nowak",
    bonusEmailPlaceholder: "twojemail@przyklad.pl",
    bonusSubmitBtnText: "Wyślij Kolorowanki na Mój E-mail 🎨",
    bonusPrivacyText: "Twoje dane są bezpieczne. Otrzymasz tylko zamówiony plik PDF i aktualności. Zero spamu.",
    bonusConsentText: "Wyrażam zgodę na otrzymywanie wiadomości e-mail o nowościach w serii CSA Books 4 Kids.",
    bonusConsentError: "Zaznacz pole wyboru, aby odebrać prezent i otrzymywać informacje o nowych książkach.",
    bonusSending: "Wysyłanie wiadomości e-mail z załącznikiem PDF...",
    bonusSuccess: "Wspaniale! 🎉 Wysłaliśmy wiadomość z załączonym plikiem PDF na adres <strong>{email}</strong>.<br>Sprawdź swoją skrzynkę odbiorczą (w tym folder Spam).",
    bonusError: "Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub napisz do nas na csabooks.kids@gmail.com.",
    bonusValidationError: "Proszę wypełnić wszystkie wymagane pola.",
    bonusInvalidEmail: "Wprowadź prawidłowy adres e-mail.",
    bonusSentBtnText: "Wysłano pomyślnie! ✓",
    bonusBtnLabel: "Pobierz PDF z Kolorowankami",
    bonusBtnSublabel: "PDF w wysokiej rozdzielczości • Gotowy do druku",
    bonusNote: "Bezpieczny plik PDF • Pobieraj i drukuj kiedy tylko chcesz",
    bonusFeat1Title: "Drukuj w domu",
    bonusFeat1Desc: "Wydrukuj tyle kopii, ile chcesz, i baw się kolorowaniem kredkami, flamastrami lub pastelami.",
    bonusFeat2Title: "Wszyscy bohaterowie",
    bonusFeat2Desc: "Koparka Benny, dźwig Leo, wywrotka Bruno i ich przyjaciele czekają na ożywienie kolorami.",
    bonusFeat3Title: "Zabawa bez ekranów",
    bonusFeat3Desc: "Relaksująca i twórcza aktywność dla całej rodziny po wspólnym czytaniu opowieści.",
    bonusCoverAlt: "Oficjalna okładka książki Zbiór Opowiadań Tom 1 - Przygody na Placu Budowy"
  },
  sv: {
    bonusMetaTitle: "Målarbonus | Berättelsesamling Vol. 1 - Byggarbetsplatsens Äventyr",
    bonusMetaDesc: "Få den exklusiva PDF:en med målarbilder från boken Byggarbetsplatsens Äventyr Del 1 via e-post.",
    bonusBadgeText: "Speciell gåva till läsarna",
    bonusTitle: 'Byggarbetsplatsens Äventyr — <span class="highlight">Samlingsvolym 1</span>',
    bonusLead: "Tack för att du valde vår berättelsesamling! Som utlovat i boken är här din speciella gåva: de officiella målarbilderna att skriva ut med alla vännerna på byggarbetsplatsen.",
    bonusFormBadge: "📩 Få gåvan via e-post",
    bonusFormTitle: "Fyll i för att få målarbilderna som PDF direkt",
    bonusFormDesc: "Ange ditt namn och din e-post: vi skickar genast den högupplösta PDF-filen som bilaga, klar att skriva ut.",
    bonusFirstNameLabel: "Förnamn *",
    bonusLastNameLabel: "Efternamn *",
    bonusEmailLabel: "Din E-post *",
    bonusFirstPlaceholder: "T.ex. Erik",
    bonusLastPlaceholder: "T.ex. Johansson",
    bonusEmailPlaceholder: "dinepost@exempel.se",
    bonusSubmitBtnText: "Skicka Målarbilderna till Min E-post 🎨",
    bonusPrivacyText: "Dina uppgifter är säkra. Du får bara den efterfrågade PDF-filen och nyheter. Ingen spam.",
    bonusConsentText: "Jag samtycker till att ta emot e-postuppdateringar om nya utgåvor i serien CSA Books 4 Kids.",
    bonusConsentError: "Du måste markera rutan för att ta emot gåvan och framtida uppdateringar.",
    bonusSending: "Skickar e-post med den bifogade PDF-filen...",
    bonusSuccess: "Toppen! 🎉 Vi har skickat mejlet med bifogad PDF till <strong>{email}</strong>.<br>Kolla din inkorg (och skräpposten om du inte hittar det).",
    bonusError: "Ett fel uppstod vid sändning. Försök igen eller kontakta oss på csabooks.kids@gmail.com.",
    bonusValidationError: "Vänligen fyll i alla obligatoriska fält.",
    bonusInvalidEmail: "Ange en giltig e-postadress.",
    bonusSentBtnText: "Skickat! ✓",
    bonusBtnLabel: "Ladda ner PDF med Målarbilder",
    bonusBtnSublabel: "Högupplöst PDF • Klar att skriva ut",
    bonusNote: "Säker PDF-fil • Ladda ner och skriv ut när du vill",
    bonusFeat1Title: "Skriv ut hemma",
    bonusFeat1Desc: "Skriv ut så många kopior du vill och färglägg med färgpennor, kritor eller tuschpennor.",
    bonusFeat2Title: "Alla figurerna",
    bonusFeat2Desc: "Grävmaskinen Benny, lyftkranen Leo, dumpern Bruno och deras vänner väntar på dina färger.",
    bonusFeat3Title: "Skärmfri glädje",
    bonusFeat3Desc: "En lugn och kreativ stund att dela tillsammans i familjen efter sagostunden.",
    bonusCoverAlt: "Officiellt bokomslag för Samlingsvolym 1 - Byggarbetsplatsens Äventyr"
  },
  ja: {
    bonusMetaTitle: "読者限定ぬりえ特典 | おはなし集 第1巻 - 工事現場の冒険",
    bonusMetaDesc: "『工事現場の冒険 おはなし集 第1巻』の読者限定プリント用ぬりえPDFをメールでお届け。",
    bonusBadgeText: "読者限定の特別プレゼント",
    bonusTitle: '工事現場の冒険 — <span class="highlight">おはなし集 第1巻</span>',
    bonusLead: "おはなし集をお手に取っていただき、ありがとうございます！ 本の中で約束したとおり、工事現場で活躍する仲間たちを印刷して塗れる公式ぬりえをプレゼントします。",
    bonusFormBadge: "📩 メールでプレゼントを受け取る",
    bonusFormTitle: "ぬりえPDFをメールで受け取る",
    bonusFormDesc: "お名前とメールアドレスをご入力ください。印刷してすぐに遊べる高解像度ぬりえPDFを添付してお送りします。",
    bonusFirstNameLabel: "名 *",
    bonusLastNameLabel: "姓 *",
    bonusEmailLabel: "メールアドレス *",
    bonusFirstPlaceholder: "例：太郎",
    bonusLastPlaceholder: "例：山田",
    bonusEmailPlaceholder: "yourname@example.jp",
    bonusSubmitBtnText: "ぬりえをメールで受け取る 🎨",
    bonusPrivacyText: "ご入力いただいた情報は安全に管理されます。ご請求のPDFおよびシリーズの最新情報のみをお届けします。スパムは一切ありません。",
    bonusConsentText: "CSA Books 4 Kids シリーズの新作情報や最新ニュースをメールで受け取ることに同意します。",
    bonusConsentError: "プレゼントおよびシリーズの最新情報を受け取るには、チェックボックスにチェックを入れてください。",
    bonusSending: "ぬりえPDFを添付してメールを送信中...",
    bonusSuccess: "送信完了しました！ 🎉 <strong>{email}</strong> 宛てにぬりえPDFを添付したメールをお送りしました。<br>受信トレイをご確認ください（届かない場合は迷惑メールフォルダもご確認ください）。",
    bonusError: "送信中にエラーが発生しました。しばらくしてからもう一度お試しいただくか、csabooks.kids@gmail.com までご連絡ください。",
    bonusValidationError: "すべての必須項目を入力してください。",
    bonusInvalidEmail: "有効なメールアドレスを入力してください。",
    bonusSentBtnText: "送信が完了しました！ ✓",
    bonusBtnLabel: "ぬりえPDFをダウンロード",
    bonusBtnSublabel: "高解像度PDF • すぐに印刷して遊べます",
    bonusNote: "安心のPDFファイル • いつでも何度でも印刷できます",
    bonusFeat1Title: "おうちで印刷",
    bonusFeat1Desc: "クレヨンや色鉛筆、サインペンなど、好きな画材で何度でも印刷して遊べます。",
    bonusFeat2Title: "人気の仲間たちが勢ぞろい",
    bonusFeat2Desc: "ショベルカーのベニー、クレーン車のレオ、ダンプカーのブルーノたちが君の色を待っています。",
    bonusFeat3Title: "スクリーンから離れた親子の時間",
    bonusFeat3Desc: "読み聞かせのあとに親子で一緒に楽しめる、創造力あふれるおだやかな時間をお届けします。",
    bonusCoverAlt: "工事現場の冒険 おはなし集 第1巻 公式表紙"
  }
};

Object.keys(BONUS_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], BONUS_I18N[lang]);
  }
});

const REVIEWS_I18N = {
  it: {
    navReviews: "Recensioni",
    reviewsTitle: "Recensioni",
    reviewsSubtitle: "Cosa dicono i genitori che hanno letto le nostre storie",
    reviewsRatingLabel: "Valutazione: ",
    reviewsRatingSr: "Valutazione: 5 su 5 stelle",
    reviewsAmazonSource: "Recensione Amazon",
    reviewsPrevAria: "Recensioni precedenti",
    reviewsNextAria: "Recensioni successive"
  },
  en: {
    navReviews: "Reviews",
    reviewsTitle: "Reviews",
    reviewsSubtitle: "What parents who have read our stories are saying",
    reviewsRatingLabel: "Rating: ",
    reviewsRatingSr: "Rating: 5 out of 5 stars",
    reviewsAmazonSource: "Amazon Review",
    reviewsPrevAria: "Previous reviews",
    reviewsNextAria: "Next reviews"
  },
  de: {
    navReviews: "Bewertungen",
    reviewsTitle: "Rezensionen",
    reviewsSubtitle: "Was Eltern sagen, die unsere Geschichten gelesen haben",
    reviewsRatingLabel: "Bewertung: ",
    reviewsRatingSr: "Bewertung: 5 von 5 Sternen",
    reviewsAmazonSource: "Amazon-Rezension",
    reviewsPrevAria: "Vorherige Bewertungen",
    reviewsNextAria: "Nächste Bewertungen"
  },
  fr: {
    navReviews: "Avis",
    reviewsTitle: "Avis",
    reviewsSubtitle: "Ce que disent les parents qui ont lu nos histoires",
    reviewsRatingLabel: "Évaluation : ",
    reviewsRatingSr: "Note : 5 sur 5 étoiles",
    reviewsAmazonSource: "Avis Amazon",
    reviewsPrevAria: "Avis précédents",
    reviewsNextAria: "Avis suivants"
  },
  es: {
    navReviews: "Opiniones",
    reviewsTitle: "Reseñas",
    reviewsSubtitle: "Lo que dicen los padres que han leído nuestras historias",
    reviewsRatingLabel: "Valoración: ",
    reviewsRatingSr: "Calificación: 5 de 5 estrellas",
    reviewsAmazonSource: "Opinión en Amazon",
    reviewsPrevAria: "Opiniones anteriores",
    reviewsNextAria: "Opiniones siguientes"
  },
  nl: {
    navReviews: "Recensies",
    reviewsTitle: "Recensies",
    reviewsSubtitle: "Wat ouders zeggen die onze verhalen hebben gelezen",
    reviewsRatingLabel: "Beoordeling: ",
    reviewsRatingSr: "Beoordeling: 5 van de 5 sterren",
    reviewsAmazonSource: "Amazon-recensie",
    reviewsPrevAria: "Vorige recensies",
    reviewsNextAria: "Volgende recensies"
  },
  pl: {
    navReviews: "Opinie",
    reviewsTitle: "Recenzje",
    reviewsSubtitle: "Co mówią rodzice, którzy przeczytali nasze opowiadania",
    reviewsRatingLabel: "Ocena: ",
    reviewsRatingSr: "Ocena: 5 na 5 gwiazdek",
    reviewsAmazonSource: "Opinia z Amazon",
    reviewsPrevAria: "Poprzednie opinie",
    reviewsNextAria: "Następne opinie"
  },
  sv: {
    navReviews: "Recensioner",
    reviewsTitle: "Recensioner",
    reviewsSubtitle: "Vad föräldrar som har läst våra berättelser säger",
    reviewsRatingLabel: "Betyg: ",
    reviewsRatingSr: "Betyg: 5 av 5 stjärnor",
    reviewsAmazonSource: "Amazon-recension",
    reviewsPrevAria: "Föregående recensioner",
    reviewsNextAria: "Nästa recensioner"
  },
  ja: {
    navReviews: "レビュー",
    reviewsTitle: "レビュー",
    reviewsSubtitle: "私たちの物語を読んだ保護者の方々の声",
    reviewsRatingLabel: "評価: ",
    reviewsRatingSr: "評価：5つ星のうち5",
    reviewsAmazonSource: "Amazonカスタマーレビュー",
    reviewsPrevAria: "前のレビュー",
    reviewsNextAria: "次のレビュー"
  }
};

Object.keys(REVIEWS_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], REVIEWS_I18N[lang]);
  }
});

// ============================================================================
// TRADUZIONI IN PRIMA PERSONA PAGINA CHI SIAMO (about.html)
// ============================================================================
const ABOUT_I18N = {
  "it": {
    "navAbout": "La nostra storia",
    "aboutPageTitle": "La storia dietro CSA Books 4 Kids",
    "aboutMetaTitle": "La nostra storia | CSA Books 4 Kids",
    "aboutMetaDesc": "La storia dietro CSA Books 4 Kids: libri illustrati per bambini nati da un papà e una mamma, ispirati dalla passione per camion, ruspe e cantieri.",
    "aboutBadge": "L'Autore",
    "aboutAuthorRole": "Autore e creatore di CSA Books 4 Kids",
    "aboutStoryTitle": "L'ispirazione: un'avventura di famiglia",
    "aboutBioP1": "Sono nato a Fano, nelle Marche, e oggi vivo in Trentino-Alto Adige, immerso tra montagne e natura che spesso alimentano la mia immaginazione.",
    "aboutBioP2": "Amo insegnare e trasmettere conoscenze, e penso che ogni storia possa diventare un piccolo ponte tra crescita, curiosità e divertimento.",
    "aboutBioP3": "La mia più grande ispirazione è mio figlio. È stata proprio la sua passione irrefrenabile per camion, ruspe, gru e cantieri a dare vita a Le Avventure del Cantiere, una collana pensata per tutti i bambini curiosi e per chi ama le grandi macchine protagoniste di storie semplici, divertenti e ricche di valori.",
    "aboutBioFamily": "I libri sono scritti da me, ma ogni storia nasce e prende forma insieme alla mamma di nostro figlio: un lavoro a quattro mani per trovare le parole giuste, il ritmo perfetto e quel calore che rende speciale la lettura prima della nanna.",
    "aboutOriginTitle": "Tutto è cominciato da qui",
    "aboutOriginSubtitle": "Prima dei libri c'era una passione: camion, ruspe, gru e cantieri osservati con gli occhi pieni di curiosità.",
    "aboutInspirationText": "Una passione per camion, ruspe e cantieri ha fatto nascere un intero mondo di storie.",
    "aboutBioP4": "Attraverso i miei libri cerco di creare qualcosa che vada oltre la semplice lettura: momenti da condividere tra genitori e figli, fatti di gioco, emozione e scoperta.",
    "aboutReadingTitle": "Dalle macchine ai libri",
    "aboutReadingSubtitle": "Quelle passioni che hanno dato vita alle storie oggi possono diventare momenti da leggere e condividere insieme.",
    "aboutBioP5": "Vorrei contribuire a riportare la lettura al centro del tempo trascorso insieme, offrendo ai bambini storie capaci di farli sorridere, immaginare e imparare, lontano per qualche momento dai piccoli schermi.",
    "aboutClosingText": "Perché le storie più belle non sono solo quelle che i bambini leggono, ma quelle che genitori e figli vivono insieme.",
    "aboutCtaBtn": "Scopri i miei libri"
  },
  "en": {
    "navAbout": "Our Story",
    "aboutPageTitle": "The Story Behind CSA Books 4 Kids",
    "aboutMetaTitle": "Our Story | CSA Books 4 Kids",
    "aboutMetaDesc": "The story behind CSA Books 4 Kids: children's picture books created by a dad and a mom, inspired by their child's passion for trucks and construction.",
    "aboutBadge": "About the Creator",
    "aboutAuthorRole": "Author & Creator of CSA Books 4 Kids",
    "aboutStoryTitle": "The Inspiration: A Family Adventure",
    "aboutBioP1": "I was born in Fano, in the Marche region of Italy, and today I live in Trentino-Alto Adige, surrounded by mountains and nature that constantly spark my imagination.",
    "aboutBioP2": "I love teaching and sharing knowledge, and I believe every story can become a gentle bridge between growth, curiosity, and fun.",
    "aboutBioP3": "My greatest inspiration is my son. It was his unstoppable passion for trucks, excavators, cranes, and construction sites that brought Le Avventure del Cantiere (Construction Site Adventures) to life — a book series created for all curious children and anyone who loves big machines starring in simple, engaging stories filled with positive values.",
    "aboutBioFamily": "The books are written by me, but every story takes shape together with our child's mom: a joint effort to find the right words, the perfect rhythm, and that warmth that makes bedtime reading special.",
    "aboutOriginTitle": "It all started here",
    "aboutOriginSubtitle": "Before the books, there was a passion: trucks, excavators, cranes and construction sites watched with eyes full of curiosity.",
    "aboutInspirationText": "A passion for trucks, excavators and construction sites gave birth to an entire world of stories.",
    "aboutBioP4": "Through my books, I strive to create something that goes beyond reading: meaningful moments to share between parents and children, filled with play, emotion, and discovery.",
    "aboutReadingTitle": "From machines to books",
    "aboutReadingSubtitle": "Those passions that brought the stories to life can now become moments to read and share together.",
    "aboutBioP5": "I want to help bring shared reading back to the heart of family time, offering children stories that make them smile, wonder, and learn — away from screens, even just for a little while.",
    "aboutClosingText": "Because the best stories aren't just the ones children read, but the ones parents and children experience together.",
    "aboutCtaBtn": "Discover my books"
  },
  "de": {
    "navAbout": "Unsere Geschichte",
    "aboutPageTitle": "Die Geschichte hinter CSA Books 4 Kids",
    "aboutMetaTitle": "Unsere Geschichte | CSA Books 4 Kids",
    "aboutMetaDesc": "Die Geschichte hinter CSA Books 4 Kids: Bilderbücher für Kinder von einem Papa und einer Mama, inspiriert von der Baustellenbegeisterung ihres Sohnes.",
    "aboutBadge": "Über den Autor",
    "aboutAuthorRole": "Autor & Gründer von CSA Books 4 Kids",
    "aboutStoryTitle": "Die Inspiration: Ein Familienabenteuer",
    "aboutBioP1": "Ich bin in Fano in den Marken geboren und lebe heute in Trentino-Südtirol, umgeben von Bergen und Natur, die meine Fantasie immer wieder beflügeln.",
    "aboutBioP2": "Ich liebe es zu unterrichten und Wissen weiterzugeben, und ich glaube daran, dass jede Geschichte zu einer kleinen Brücke zwischen Entwicklung, Neugier und Spaß werden kann.",
    "aboutBioP3": "Meine größte Inspiration ist mein Sohn. Seine unbändige Begeisterung für Lastwagen, Bagger, Kräne und Baustellen hat Le Avventure del Cantiere (Baustellenabenteuer) ins Leben gerufen – eine Buchreihe für neugierige Kinder und alle, die große Maschinen in einfachen, fröhlichen und werteorientierten Geschichten lieben.",
    "aboutBioFamily": "Die Bücher werden von mir geschrieben, doch jede Geschichte entsteht gemeinsam mit der Mutter unseres Sohnes: eine liebevolle Zusammenarbeit, um die richtigen Worte, den perfekten Rhythmus und jene Wärme zu finden, die das Vorlesen vor dem Einschlafen so besonders macht.",
    "aboutOriginTitle": "Hier hat alles begonnen",
    "aboutOriginSubtitle": "Vor den Büchern gab es eine Leidenschaft: Lastwagen, Bagger, Kräne und Baustellen, betrachtet mit neugierigen Augen.",
    "aboutInspirationText": "Aus der Leidenschaft für Lastwagen, Bagger und Baustellen entstand eine ganze Welt voller Geschichten.",
    "aboutBioP4": "Mit meinen Büchern möchte ich etwas schaffen, das über das bloße Lesen hinausgeht: Momente der Nähe zwischen Eltern und Kindern, geprägt von Spiel, Emotionen und Entdeckerfreude.",
    "aboutReadingTitle": "Von Maschinen zu Büchern",
    "aboutReadingSubtitle": "Die Leidenschaften, die diese Geschichten zum Leben erweckt haben, können heute zu Momenten des gemeinsamen Lesens werden.",
    "aboutBioP5": "Ich möchte dazu beitragen, das gemeinsame Lesen wieder in den Mittelpunkt der Familienzeit zu rücken – mit Geschichten, die Kinder zum Lächeln, Träumen und Lernen anregen, für einen Moment fernab von kleinen Bildschirmen.",
    "aboutClosingText": "Denn die schönsten Geschichten sind nicht nur jene, die Kinder lesen, sondern die, die Eltern und Kinder gemeinsam erleben.",
    "aboutCtaBtn": "Entdecke meine Bücher"
  },
  "fr": {
    "navAbout": "Notre histoire",
    "aboutPageTitle": "L'histoire derrière CSA Books 4 Kids",
    "aboutMetaTitle": "Notre histoire | CSA Books 4 Kids",
    "aboutMetaDesc": "L'histoire derrière CSA Books 4 Kids : albums illustrés pour enfants créés par un papa et une maman, inspirés par la passion d'un enfant pour les chantiers.",
    "aboutBadge": "L'Auteur",
    "aboutAuthorRole": "Auteur & créateur de CSA Books 4 Kids",
    "aboutStoryTitle": "L'inspiration : une aventure de famille",
    "aboutBioP1": "Je suis né à Fano, dans les Marches, et je vis aujourd'hui dans le Trentin-Haut-Adige, au cœur de montagnes et d'une nature qui nourrissent souvent mon imagination.",
    "aboutBioP2": "J'aime enseigner et transmettre le savoir, et je crois que chaque histoire peut devenir une passerelle complice entre éveil, curiosité et amusement.",
    "aboutBioP3": "Ma plus grande inspiration est mon fils. C'est sa passion débordante pour les camions, les pelleteuses, les grues et les chantiers qui a donné naissance à Le Avventure del Cantiere (Les Aventures du Chantier), une collection conçue pour tous les petits curieux et les passionnés de grands engins à travers des récits simples, amusants et riches en valeurs.",
    "aboutBioFamily": "Les livres sont écrits par moi, mais chaque histoire prend vie aux côtés de la maman de notre enfant : un travail à quatre mains pour trouver les mots justes, le rythme parfait et cette chaleur qui rend la lecture du soir si précieuse.",
    "aboutOriginTitle": "Tout a commencé ici",
    "aboutOriginSubtitle": "Avant les livres, il y avait une passion : camions, pelleteuses, grues et chantiers observés avec des yeux pleins de curiosité.",
    "aboutInspirationText": "Une passion pour les camions, pelleteuses et chantiers a donné naissance à tout un univers d'histoires.",
    "aboutBioP4": "À travers mes livres, je cherche à créer quelque chose qui dépasse la simple lecture : des moments privilégiés à partager entre parents et enfants, faits de jeu, d'émotion et de découverte.",
    "aboutReadingTitle": "Des machines aux livres",
    "aboutReadingSubtitle": "Ces passions qui ont donné naissance aux histoires peuvent aujourd'hui devenir des moments à lire et à partager ensemble.",
    "aboutBioP5": "J'aimerais contribuer à replacer la lecture au cœur des moments passés ensemble, en offrant aux enfants des histoires qui les font sourire, imaginer et apprendre, loin des petits écrans le temps d'un instant.",
    "aboutClosingText": "Parce que les plus belles histoires ne sont pas seulement celles que les enfants lisent, mais celles que parents et enfants partagent ensemble.",
    "aboutCtaBtn": "Découvrir mes livres"
  },
  "es": {
    "navAbout": "Nuestra historia",
    "aboutPageTitle": "La historia detrás de CSA Books 4 Kids",
    "aboutMetaTitle": "Nuestra historia | CSA Books 4 Kids",
    "aboutMetaDesc": "La historia detrás de CSA Books 4 Kids: libros ilustrados infantiles creados por un papá y una mamá, inspirados por la pasión por las obras y camiones.",
    "aboutBadge": "El Autor",
    "aboutAuthorRole": "Autor y creador de CSA Books 4 Kids",
    "aboutStoryTitle": "La inspiración: una aventura familiar",
    "aboutBioP1": "Nací en Fano, en las Marcas (Italia), y hoy vivo en Trentino-Alto Adigio, rodeado de montañas y naturaleza que a menudo despiertan mi imaginación.",
    "aboutBioP2": "Me encanta enseñar y compartir conocimientos, y creo firmemente que cada historia puede convertirse en un puente entre el crecimiento, la curiosidad y la diversión.",
    "aboutBioP3": "Mi mayor inspiración es mi hijo. Fue precisamente su pasión incontenible por los camiones, excavadoras, grúas y obras lo que dio vida a Le Avventure del Cantiere (Las Aventuras de la Construcción), una colección pensada para todos los niños curiosos y para quienes aman las grandes máquinas protagonistas de historias sencillas, divertidas y llenas de valores.",
    "aboutBioFamily": "Los libros están escritos por mí, pero cada historia cobra vida junto con la madre de nuestro hijo: un trabajo conjunto para encontrar las palabras adecuadas, el ritmo perfecto y esa calidez que hace tan especial la lectura antes de dormir.",
    "aboutOriginTitle": "Todo comenzó aquí",
    "aboutOriginSubtitle": "Antes de los libros había una pasión: camiones, excavadoras, grúas y obras de construcción observados con ojos llenos de curiosidad.",
    "aboutInspirationText": "Una pasión por camiones, excavadoras y obras dio origen a todo un mundo de historias.",
    "aboutBioP4": "A través de mis libros intento crear algo que vaya más allá de la lectura: momentos entrañables para compartir entre padres e hijos, llenos de juego, emoción y descubrimiento.",
    "aboutReadingTitle": "De las máquinas a los libros",
    "aboutReadingSubtitle": "Aquellas pasiones que dieron vida a las historias hoy pueden convertirse en momentos para leer y compartir juntos.",
    "aboutBioP5": "Quiero contribuir a devolver la lectura al centro del tempo en familia, ofreciendo a los pequeños historias capaces de hacerlos sonreír, imaginar y aprender, lejos de las pantallas al menos por un rato.",
    "aboutClosingText": "Porque las mejores historias no son solo las que los niños leen, sino las que padres e hijos viven juntos.",
    "aboutCtaBtn": "Descubre mis libros"
  },
  "nl": {
    "navAbout": "Ons verhaal",
    "aboutPageTitle": "Het verhaal achter CSA Books 4 Kids",
    "aboutMetaTitle": "Ons verhaal | CSA Books 4 Kids",
    "aboutMetaDesc": "Het verhaal achter CSA Books 4 Kids: prentenboeken voor kinderen gemaakt door een papa en mama, geïnspireerd door de bouwplaatsliefde van hun zoon.",
    "aboutBadge": "Over de auteur",
    "aboutAuthorRole": "Auteur en bedenker van CSA Books 4 Kids",
    "aboutStoryTitle": "De inspiratie: een familie-avontuur",
    "aboutBioP1": "Ik ben geboren in Fano, in de regio Marche, en woon tegenwoordig in Trentino-Zuid-Tirol, omgeven door bergen en natuur die mijn fantasie voortdurend voeden.",
    "aboutBioP2": "Ik hou van lesgeven en het delen van kennis, en ik geloof dat elk verhaal een waardevolle brug kan slaan tussen groei, nieuwsgierigheid en plezier.",
    "aboutBioP3": "Mijn grootste inspiratie is mijn zoon. Zijn grenzeloze passie voor vrachtwagens, graafmachines, kranen en bouwplaatsen bracht Le Avventure del Cantiere (Bouwplaatsavonturen) tot leven – een boekenreeks gemaakt voor nieuwsgierige kinderen en iedereen die houdt van grote machines in eenvoudige, vrolijke verhalen vol mooie waarden.",
    "aboutBioFamily": "De boeken zijn door mij geschreven, maar elk verhaal krijgt vorm samen met de moeder van ons kind: een gezamenlijke zoektocht naar de juiste woorden, het perfecte ritme en die warmte die voorlezen voor het slapengaan zo bijzonder maakt.",
    "aboutOriginTitle": "Het begon allemaal hier",
    "aboutOriginSubtitle": "Vóór de boeken was er een passie: vrachtwagens, graafmachines, kranen en bouwplaatsen bekeken met ogen vol nieuwsgierigheid.",
    "aboutInspirationText": "Een passie voor vrachtwagens, graafmachines en bouwplaatsen bracht een hele wereld vol verhalen tot leven.",
    "aboutBioP4": "Met mijn boeken wil ik iets creëren dat verder gaat dan alleen lezen: dierbare momenten om samen te delen tussen ouders en kinderen, vol spel, emotie en ontdekking.",
    "aboutReadingTitle": "Van machines naar boeken",
    "aboutReadingSubtitle": "Die passies die de verhalen tot leven brachten, kunnen nu momenten worden om samen te lezen en te delen.",
    "aboutBioP5": "Ik wil graag helpen om samen lezen weer centraal te stellen in de tijd die we als gezin doorbrengen, met verhalen die kinderen laten glimlachen, dromen en leren – even helemaal weg van beeldschermen.",
    "aboutClosingText": "Omdat de mooiste verhalen niet alleen de verhalen zijn die kinderen lezen, maar de verhalen die ouders en kinderen samen beleven.",
    "aboutCtaBtn": "Ontdek mijn boeken"
  },
  "pl": {
    "navAbout": "Nasza historia",
    "aboutPageTitle": "Historia stojąca za CSA Books 4 Kids",
    "aboutMetaTitle": "Nasza historia | CSA Books 4 Kids",
    "aboutMetaDesc": "Historia stojąca za CSA Books 4 Kids: książki z obrazkami dla dzieci stworzone przez tatę i mamę, zainspirowane fascynacją maszynami budowlanymi.",
    "aboutBadge": "O autorze",
    "aboutAuthorRole": "Autor i twórca CSA Books 4 Kids",
    "aboutStoryTitle": "Inspiracja: rodzinna przygoda",
    "aboutBioP1": "Urodziłem się w Fano w regionie Marche, a dziś mieszkam w Trydencie-Górnej Adydze, w otoczeniu gór i przyrody, które nieustannie rozbudzają moją wyobraźnię.",
    "aboutBioP2": "Uwielbiam uczyć i dzielić się wiedzą, a także wierzę, że każda opowieść może stać się pomostem łączącym rozwój, ciekawość i dobrą zabawę.",
    "aboutBioP3": "Moją największą inspiracją jest mój syn. To właśnie jego niespożyta fascynacja ciężarówkami, koparkami, dźwigami i placami budowy dała początek serii Le Avventure del Cantiere (Przygody na placu budowy) – stworzonej dla wszystkich ciekawych świata dzieci oraz miłośników wielkich maszyn, pełnej prostych, wesołych i wartościowych historii.",
    "aboutBioFamily": "Książki piszę ja, ale każda historia rodzi się i nabiera kształtu razem z mamą naszego synka: to wspólna praca, by znaleźć właściwe słowa, idealny rytm i ciepło, które czyni wieczorne czytanie tak wyjątkowym.",
    "aboutOriginTitle": "Wszystko zaczęło się tutaj",
    "aboutOriginSubtitle": "Przed książkami była pasja: ciężarówki, koparki, dźwigi i place budowy obserwowane z ciekawością w oczach.",
    "aboutInspirationText": "Pasja do ciężarówek, koparek i placów budowy dała początek całemu światu opowieści.",
    "aboutBioP4": "Poprzez moje książki staram się tworzyć coś więcej niż samą lekturę: wyjątkowe chwile bliskości dla rodziców i dzieci, wypełnione wspólną zabawą, emocjami i odkrywaniem świata.",
    "aboutReadingTitle": "Od maszyn do książek",
    "aboutReadingSubtitle": "Te same pasje, które dały początek opowieściom, dziś stają się chwilami do wspólnego czytania i dzielenia się nimi.",
    "aboutBioP5": "Pragnę przywrócić wspólne czytanie do centrum rodzinnego czasu, oferując dzieciom historie, które wywołują uśmiech, rozwijają wyobraźnię i uczą – z dala od małych ekranów choć na chwilę.",
    "aboutClosingText": "Bo najpiękniejsze historie to nie tylko te, które dzieci czytają, ale te, które rodzice i dzieci przeżywają wspólnie.",
    "aboutCtaBtn": "Odkryj moje książki"
  },
  "sv": {
    "navAbout": "Vår historia",
    "aboutPageTitle": "Historien bakom CSA Books 4 Kids",
    "aboutMetaTitle": "Vår historia | CSA Books 4 Kids",
    "aboutMetaDesc": "Historien bakom CSA Books 4 Kids: bilderböcker för barn skapade av en pappa och en mamma, inspirerade av sonens kärlek till byggarbetsplatser.",
    "aboutBadge": "Om skaparen",
    "aboutAuthorRole": "Författare och skapare av CSA Books 4 Kids",
    "aboutStoryTitle": "Inspirationen: ett familjeäventyr",
    "aboutBioP1": "Jag är född i Fano i Marche och bor idag i Trentino-Sydtyrolen, omgiven av berg och natur som ständigt ger näring åt min fantasi.",
    "aboutBioP2": "Jag har alltid älskat att undervisa och dela med mig av kunskap, och jag är övertygad om att varje berättelse kan bli en bro mellan utveckling, nyfikenhet och glädje.",
    "aboutBioP3": "Min största inspiration är min son. Det var hans outtröttliga intresse för lastbilar, grävmaskiner, lyftkranar och byggarbetsplatser som gav liv åt Le Avventure del Cantiere (Byggarbetsplatsens äventyr) – en bokserie skapad för alla nyfikna barn och alla som älskar stora maskiner i enkla, roliga och värdegrundade berättelser.",
    "aboutBioFamily": "Böckerna är skrivna av mig, men varje berättelse växer fram tillsammans med vårt barns mamma: ett gemensamt arbete för att hitta de rätta orden, den perfekta rytmen och den värme som gör godnattsagan så speciell.",
    "aboutOriginTitle": "Allt började här",
    "aboutOriginSubtitle": "Före böckerna fanns en passion: lastbilar, grävmaskiner, lyftkranar och byggarbetsplatser betraktade med nyfikna ögon.",
    "aboutInspirationText": "En passion för lastbilar, grävmaskiner och byggarbetsplatser födde en hel värld av berättelser.",
    "aboutBioP4": "Genom mina böcker vill jag skapa något som sträcker sig bortom själva läsningen: meningsfulla stunder att dela mellan föräldrar och barn, fyllda av lek, känslor och upptäckarglädje.",
    "aboutReadingTitle": "Från maskiner till böcker",
    "aboutReadingSubtitle": "De passioner som väckte berättelserna till liv kan nu bli stunder att läsa och dela tillsammans.",
    "aboutBioP5": "Jag vill bidra till att sätta gemensam läsning i centrum för familjetiden, och erbjuda barn berättelser som får dem att le, fantisera och lära – en stund bortom alla små skärmar.",
    "aboutClosingText": "För de finaste berättelserna är inte bara de som barnen läser, utan de som föräldrar och barn upplever tillsammans.",
    "aboutCtaBtn": "Upptäck mina böcker"
  },
  "ja": {
    "navAbout": "私たちの物語",
    "aboutPageTitle": "CSA Books 4 Kids の誕生秘話",
    "aboutMetaTitle": "私たちの物語 | CSA Books 4 Kids",
    "aboutMetaDesc": "CSA Books 4 Kids の誕生秘話：働く車が大好きな息子の情熱から、パパとママが力を合わせて生み出した子ども向け絵本シリーズ。",
    "aboutBadge": "著者紹介",
    "aboutAuthorRole": "CSA Books 4 Kids 著者・クリエイター",
    "aboutStoryTitle": "インスピレーション：家族の冒険",
    "aboutBioP1": "私はイタリア・マルケ州のファーノで生まれ、現在は山々と豊かな自然に囲まれたトレンティーノ＝アルト・アディジェ州に暮らしています。この自然が、私の想像力の大きな源となっています。",
    "aboutBioP2": "私は人に教え、知識を分かち合うことが大好きです。一つひとつの物語が、成長と好奇心、そして楽しさを結ぶ小さな架け橋になると信じています。",
    "aboutBioP3": "私の何よりのインスピレーションは息子です。トラックやショベルカー、クレーン車、工事現場への息子のあふれる情熱から、『Le Avventure del Cantiere』（工事現場の冒険）シリーズが誕生しました。好奇心旺盛な子どもたちや、大きな働く車が大好きなすべての読者のために、シンプルで楽しく、大切な価値観が詰まった物語を届けています。",
    "aboutBioFamily": "本は私が執筆していますが、すべての物語は息子の母親と一緒に形作られています。ぴったりの言葉、心地よいリズム、そしておやすみ前の読み聞かせを特別にする温もりを見つけるための、二人三脚の創作です。",
    "aboutOriginTitle": "すべてはここから始まりました",
    "aboutOriginSubtitle": "本ができる前、そこには情熱がありました。トラック、ショベルカー、クレーン車、工事現場を好奇心いっぱいの目で見つめていました。",
    "aboutInspirationText": "トラックやショベルカー、工事現場への情熱から、物語の世界が誕生しました。",
    "aboutBioP4": "私の絵本を通じて、単なる読書にとどまらない、親子で共有できる特別なひととき――遊びや感動、新しい発見に満ちた時間――をお届けしたいと考えています。",
    "aboutReadingTitle": "働く車から絵本へ",
    "aboutReadingSubtitle": "物語を生み出したその情熱が、今では親子で一緒に読み、共有する温かい時間になっています。",
    "aboutBioP5": "小さな画面から少し離れて、子どもたちが笑顔になり、想像を膨らませ、学べる物語を届けることで、親子が寄り添う時間の中に読書のぬくもりを取り戻すお手伝いができれば幸いです。",
    "aboutClosingText": "最高の物語とは、子どもがひとりで読むものだけでなく、親と子が心を通わせて共に体験するものだからです。",
    "aboutCtaBtn": "私の本を見る"
  }
};

Object.keys(ABOUT_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], ABOUT_I18N[lang]);
  }
});

// ============================================================================
// TRADUZIONI PAGINA FANO COL NASO ALL'INSÙ (fano.html)
// ============================================================================

// Traduzioni complete estese per pagina Fano
const FANO_EXTRA_COMPLETE_I18N = {
  "it": {
    "fanoCoverFront": "Fronte",
    "fanoCoverBack": "Retro",
    "fanoBenefitsSectionTitle": "Perché scegliere questo libro",
    "fanoBenefitsSectionSubtitle": "Un'esperienza coinvolgente pensata per stimolare la fantasia dei più piccoli e rassicurare i genitori.",
    "fanoActivitiesTitle": "Non solo da colorare",
    "fanoActivitiesSubtitle": "Nel libro trovi anche attività creative per conoscere Fano giocando."
  },
  "en": {
    "fanoCoverFront": "Front",
    "fanoCoverBack": "Back",
    "fanoBenefitsSectionTitle": "Why Choose This Book",
    "fanoBenefitsSectionSubtitle": "An engaging experience designed to spark children's imagination and reassure parents.",
    "fanoActivitiesTitle": "More Than Just Coloring",
    "fanoActivitiesSubtitle": "Inside the book you'll also find creative activities to discover Fano through play."
  },
  "de": {
    "fanoCoverFront": "Vorderseite",
    "fanoCoverBack": "Rückseite",
    "fanoBenefitsSectionTitle": "Warum dieses Buch wählen",
    "fanoBenefitsSectionSubtitle": "Ein fesselndes Erlebnis, das die Fantasie der Kleinen anregt und Eltern begeistert.",
    "fanoActivitiesTitle": "Nicht nur zum Ausmalen",
    "fanoActivitiesSubtitle": "Im Buch findest du auch kreative Aktivitäten, um Fano spielerisch zu entdecken."
  },
  "fr": {
    "fanoCoverFront": "Face avant",
    "fanoCoverBack": "Dos",
    "fanoBenefitsSectionTitle": "Pourquoi choisir ce livre",
    "fanoBenefitsSectionSubtitle": "Une expérience captivante conçue pour stimuler l'imagination des plus petits et rassurer les parents.",
    "fanoActivitiesTitle": "Bien plus que du coloriage",
    "fanoActivitiesSubtitle": "Dans le livre, vous trouverez aussi des activités créatives pour découvrir Fano en s'amusant."
  },
  "es": {
    "fanoCoverFront": "Portada",
    "fanoCoverBack": "Contraportada",
    "fanoBenefitsSectionTitle": "Por qué elegir este libro",
    "fanoBenefitsSectionSubtitle": "Una experiencia cautivadora diseñada para estimular la imaginación de los pequeños y dar tranquilidad a los padres.",
    "fanoActivitiesTitle": "No solo para colorear",
    "fanoActivitiesSubtitle": "En el libro también encontrarás actividades creativas para conocer Fano jugando."
  },
  "nl": {
    "fanoCoverFront": "Voorkant",
    "fanoCoverBack": "Achterkant",
    "fanoBenefitsSectionTitle": "Waarom dit boek kiezen",
    "fanoBenefitsSectionSubtitle": "Een boeiende ervaring om de verbeelding van kleintjes te prikkelen en ouders gerust te stellen.",
    "fanoActivitiesTitle": "Niet alleen om te kleuren",
    "fanoActivitiesSubtitle": "In het boek vind je ook creatieve activiteiten om Fano al spelend te ontdekken."
  },
  "pl": {
    "fanoCoverFront": "Przód",
    "fanoCoverBack": "Tył",
    "fanoBenefitsSectionTitle": "Dlaczego warto wybrać tę książkę",
    "fanoBenefitsSectionSubtitle": "Wciągające doświadczenie stworzone, by pobudzać wyobraźnię najmłodszych i cieszyć rodziców.",
    "fanoActivitiesTitle": "Nie tylko do kolorowania",
    "fanoActivitiesSubtitle": "W książce znajdziesz także kreatywne zabawy, by odkrywać Fano poprzez zabawę."
  },
  "sv": {
    "fanoCoverFront": "Framsida",
    "fanoCoverBack": "Baksida",
    "fanoBenefitsSectionTitle": "Varför välja denna bok",
    "fanoBenefitsSectionSubtitle": "En engagerande upplevelse skapad för att stimulera barnens fantasi och glädja föräldrar.",
    "fanoActivitiesTitle": "Inte bara målarbilder",
    "fanoActivitiesSubtitle": "I boken hittar du också kreativa aktiviteter för att upptäcka Fano genom lek."
  },
  "ja": {
    "fanoCoverFront": "表紙",
    "fanoCoverBack": "裏表紙",
    "fanoBenefitsSectionTitle": "この絵本が選ばれる理由",
    "fanoBenefitsSectionSubtitle": "子どもの豊かな想像力を刺激し、保護者の方にも安心して楽しんでいただける特別な体験。",
    "fanoActivitiesTitle": "ぬりえだけじゃない！",
    "fanoActivitiesSubtitle": "遊びながらファーノの魅力を学べる、楽しいクリエイティブなアクティビティも満載。"
  }
};
Object.keys(FANO_EXTRA_COMPLETE_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], FANO_EXTRA_COMPLETE_I18N[lang]);
  }
});

const FANO_I18N = {
  "it": {
    "navColoring": "Da colorare",
    "fanoCoverFront": "表紙",
    "fanoCoverBack": "裏表紙",
    "fanoCoverFront": "Framsida",
    "fanoCoverBack": "Baksida",
    "fanoCoverFront": "Przód",
    "fanoCoverBack": "Tył",
    "fanoCoverFront": "Voorkant",
    "fanoCoverBack": "Achterkant",
    "fanoCoverFront": "Portada",
    "fanoCoverBack": "Contraportada",
    "fanoCoverFront": "Recto",
    "fanoCoverBack": "Verso",
    "fanoCoverFront": "Vorderseite",
    "fanoCoverBack": "Rückseite",
    "fanoCoverFront": "Front",
    "fanoCoverBack": "Back",
    "fanoCoverFront": "Fronte",
    "fanoCoverBack": "Retro",
    "navBooks": "Storie",
    "navCharacters": "Personaggi",
    "fanoMetaTitle": "Fano col naso all'insù | Libro da colorare per bambini",
    "fanoMetaDesc": "Scopri Fano col naso all'insù, il libro da colorare di Marco Salucci con oltre 40 disegni, giochi e attività per bambini dai 5 ai 10 anni alla scoperta della storia e delle tradizioni di Fano.",
    "fanoAuthorBadge": "Di Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "La città di Vitruvio da scoprire e colorare",
    "fanoBadgeFeature": "40+ disegni, giochi e attività creative",
    "fanoAgeHint": "Perfetto per bambini dai 5 ai 10 anni",
    "fanoHeroCta": "Scopri il libro su Amazon",
    "fanoStoryHeading": "Un viaggio speciale alla scoperta di Fano… tra storia, colori e curiosità!",
    "fanoStoryP1": "Con \"Fano col naso all'insù\", i bambini esplorano la città di Vitruvio attraverso 40+ disegni da colorare, giochi e attività creative pensati per imparare divertendosi.",
    "fanoStoryP2": "Dalle antiche origini di Fanum Fortunae, la città fondata dai Romani, fino alle sue tradizioni più amate, i bambini scopriranno una Fano piena di storie: la Basilica di Vitruvio, l'Arco d'Augusto, la Fontana della Fortuna, il Teatro della Fortuna, il porto, il famoso Carnevale, la Moretta fanese e le tradizioni del mare come il gustoso brodetto.",
    "fanoStoryP3": "Tra le pagine prenderanno vita monumenti, personaggi e curiosità che renderanno ogni disegno una piccola avventura da colorare e scoprire.",
    "fanoStoryP4": "Nato da un fanese per amore della sua città, questo non è solo un libro da colorare: è un viaggio fatto di curiosità, osservazione e fantasia. I bambini potranno esprimere la propria creatività, allenare concentrazione e manualità e avvicinarsi alla storia e alla cultura di una città unica attraverso il gioco.",
    "fanoInsideTitle": "Dentro il libro",
    "fanoInsideSubtitle": "Più di 40 disegni, giochi e attività per scoprire Fano divertendosi.",
    "fanoColoredTitle": "E tu, come la coloreresti?",
    "fanoColoredSubtitle": "Le stesse illustrazioni possono trasformarsi completamente con la fantasia e i colori di ogni bambino.",
    "fanoKidsTitle": "Perché i bambini lo ameranno",
    "fanoKidsPoint1": "Oltre 40 tra disegni, giochi e attività creative e interattive",
    "fanoKidsPoint2": "Monumenti e simboli di Fano da colorare e personalizzare",
    "fanoKidsPoint3": "Curiosità sorprendenti per imparare divertendosi",
    "fanoParentsTitle": "Perché piace ai genitori",
    "fanoParentsPoint1": "Un'attività creativa senza schermi",
    "fanoParentsPoint2": "Un modo originale per avvicinare i bambini alla storia e al territorio",
    "fanoParentsPoint3": "Un regalo educativo per piccoli esploratori e famiglie in viaggio",
    "fanoOccasionNote": "Per casa, scuola, vacanze o come ricordo speciale di Fano e delle Marche.",
    "fanoReviewsSectionTitle": "Cosa dicono i lettori su Amazon",
    "fanoReviewsSectionSubtitle": "Recensioni reali e verificate da chi ha già scoperto il libro",
    "fanoFinalTitle": "Scopri Fano, colora la sua storia e crea la tua avventura!",
    "fanoFinalCta": "Scopri il libro su Amazon",
    "fanoOriginNote": "Un libro fatto da un fanese per amore della sua città.",
    "fanoReview1Text": "Bellissimo! Il primo libro da colorare e con attività sulla città di Fano!",
    "fanoReview2Text": "Davvero bellissimo, ben fatto e divertente!<br />Unisce l’arte del colorare insieme ai propri figli, con la scoperta del territorio.<br />Inoltre sono presenti anche quiz da colorare e risolvere!<br />Non so se lo adoro di più io o mi figlio che ha subito iniziarlo a colorarlo tutto!!<br />Super consigliato!!"
  },
  "en": {
    "navColoring": "Coloring",
    "navBooks": "Stories",
    "navCharacters": "Characters",
    "fanoMetaTitle": "Fano with Your Head in the Clouds | Kids Coloring Book",
    "fanoMetaDesc": "Discover Fano with Your Head in the Clouds by Marco Salucci: a coloring and activity book with 40+ drawings and games for children aged 5-10 exploring the history and traditions of Fano.",
    "fanoAuthorBadge": "By Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "Vitruvius' city to discover and color",
    "fanoBadgeFeature": "40+ drawings, games & creative activities",
    "fanoAgeHint": "Perfect for children aged 5 to 10",
    "fanoHeroCta": "Discover the book on Amazon",
    "fanoStoryHeading": "A special journey to discover Fano… through history, colors, and curiosity!",
    "fanoStoryP1": "With \"Fano col naso all'insù\", children explore Vitruvius' city through 40+ coloring pages, games, and creative activities designed to learn while having fun.",
    "fanoStoryP2": "From the ancient roots of Fanum Fortunae, the city founded by the Romans, to its most beloved traditions, kids will discover a Fano full of stories: the Basilica of Vitruvius, the Arch of Augustus, the Fountain of Fortune, the Teatro della Fortuna, the harbor, the famous Carnival, the Moretta fanese, and seafaring traditions like the flavorful brodetto.",
    "fanoStoryP3": "Monuments, characters, and surprising curiosities come to life across the pages, turning every drawing into a little adventure to color and uncover.",
    "fanoStoryP4": "Created by a native of Fano out of love for his hometown, this is not just a coloring book: it is a journey of curiosity, observation, and imagination. Children can express their creativity, develop concentration and dexterity, and get closer to the rich history and culture of a unique Italian city through play.",
    "fanoInsideTitle": "Inside the Book",
    "fanoInsideSubtitle": "Over 40 drawings, puzzles, and activities to discover Fano while having fun.",
    "fanoColoredTitle": "And how would you color it?",
    "fanoColoredSubtitle": "The very same illustrations can transform completely through every child's imagination and choice of colors.",
    "fanoKidsTitle": "Why Kids Will Love It",
    "fanoKidsPoint1": "Over 40 drawings, interactive games, and creative activities",
    "fanoKidsPoint2": "Fano's iconic monuments and symbols to color and personalize",
    "fanoKidsPoint3": "Surprising facts to learn and explore while playing",
    "fanoParentsTitle": "Why Parents Love It",
    "fanoParentsPoint1": "A screen-free creative activity",
    "fanoParentsPoint2": "An inspiring way to introduce children to history and local culture",
    "fanoParentsPoint3": "An educational gift for little explorers and traveling families",
    "fanoOccasionNote": "For home, school, vacations, or as a special keepsake of Fano and the Marche region.",
    "fanoReviewsSectionTitle": "What Readers Say on Amazon",
    "fanoReviewsSectionSubtitle": "Authentic, verified reviews from families who already explored the book",
    "fanoFinalTitle": "Discover Fano, color its history, and start your adventure!",
    "fanoFinalCta": "Discover the book on Amazon",
    "fanoOriginNote": "A book made by a native of Fano out of love for his city.",
    "fanoReview1Text": "Wonderful! The first coloring and activity book about the city of Fano!",
    "fanoReview2Text": "Truly wonderful, well made, and lots of fun!<br />It combines coloring together with your children and discovering the local area.<br />There are also fun quizzes to color and solve!<br />I don't know who loves it more, me or my son who immediately started coloring the whole thing!!<br />Highly recommended!!"
  },
  "de": {
    "navColoring": "Zum Ausmalen",
    "navBooks": "Geschichten",
    "navCharacters": "Figuren",
    "fanoMetaTitle": "Fano mit erhobenem Kopf | Malbuch für Kinder",
    "fanoMetaDesc": "Entdecke Fano mit erhobenem Kopf von Marco Salucci: ein Mal- und Mitmachbuch mit über 40 Zeichnungen, Spielen und Aktivitäten für Kinder von 5 bis 10 Jahren.",
    "fanoAuthorBadge": "Von Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "Die Stadt von Vitruv zum Entdecken und Ausmalen",
    "fanoBadgeFeature": "40+ Zeichnungen, Rätsel und kreative Aktivitäten",
    "fanoAgeHint": "Ideal für Kinder von 5 bis 10 Jahren",
    "fanoHeroCta": "Das Buch auf Amazon entdecken",
    "fanoStoryHeading": "Eine besondere Reise nach Fano… voller Geschichte, Farben und Entdeckungen!",
    "fanoStoryP1": "Mit \"Fano col naso all'insù\" erkunden Kinder die Stadt von Vitruv durch mehr als 40 Malvorlagen, Spiele und kreative Aufgaben, die spielerisches Lernen fördern.",
    "fanoStoryP2": "Von den antiken Ursprüngen von Fanum Fortunae bis zu den lebendigen Traditionen entdecken Kinder ein faszinierendes Fano: die Basilika von Vitruv, den Augustusbogen, den Glücksbrunnen, das Teatro della Fortuna, den Hafen, den berühmten Karneval, die Moretta fanese und Meeresköstlichkeiten wie den Brodetto.",
    "fanoStoryP3": "Bauwerke, Persönlichkeiten und spannende Besonderheiten erwachen auf den Seiten zum Leben und verwandeln jede Zeichnung in ein kleines Abenteuer.",
    "fanoStoryP4": "Geschaffen von einem gebürtigen Fanese aus Liebe zu seiner Heimatstadt, ist dies weit mehr als ein Malbuch: Es ist eine Reise voller Neugier, Beobachtung und Fantasie. Kinder entfalten ihre Kreativität, stärken Konzentration und Feinmotorik und lernen die Kultur einer geschichtsträchtigen Stadt spielerisch kennen.",
    "fanoInsideTitle": "Blick ins Buch",
    "fanoInsideSubtitle": "Über 40 Zeichnungen, Spiele und Aktivitäten, um Fano mit Freude zu entdecken.",
    "fanoColoredTitle": "Und wie würdest du es ausmalen?",
    "fanoColoredSubtitle": "Die gleichen Zeichnungen verwandeln sich durch die Fantasie jedes Kindes in einzigartige Kunstwerke.",
    "fanoKidsTitle": "Warum Kinder es lieben werden",
    "fanoKidsPoint1": "Über 40 Zeichnungen, interaktive Spiele und kreative Aufgaben",
    "fanoKidsPoint2": "Wahrzeichen und Symbole von Fano zum Ausmalen und Gestalten",
    "fanoKidsPoint3": "Spannende Anekdoten und Wissenswertes zum spielerischen Lernen",
    "fanoParentsTitle": "Warum Eltern begeistert sind",
    "fanoParentsPoint1": "Kreative Beschäftigung ganz ohne Bildschirme",
    "fanoParentsPoint2": "Eine wunderbare Möglichkeit, Kinder für Geschichte und Kultur zu begeistern",
    "fanoParentsPoint3": "Ein lehrreiches Geschenk für kleine Entdecker und reisende Familien",
    "fanoOccasionNote": "Für Zuhause, die Schule, den Urlaub oder als besondere Erinnerung an Fano und die Marken.",
    "fanoReviewsSectionTitle": "Was Leser auf Amazon sagen",
    "fanoReviewsSectionSubtitle": "Echte und verifizierte Bewertungen von Familien, die das Buch bereits entdeckt haben",
    "fanoFinalTitle": "Entdecke Fano, male seine Geschichte aus und erlebe dein Abenteuer!",
    "fanoFinalCta": "Das Buch auf Amazon entdecken",
    "fanoOriginNote": "Ein Buch, geschaffen von einem Fanese aus Liebe zu seiner Stadt.",
    "fanoReview1Text": "Wunderschön! Das erste Mal- und Mitmachbuch über die Stadt Fano!",
    "fanoReview2Text": "Wirklich wunderschön, liebevoll gestaltet und unterhaltsam!<br />Es verbindet gemeinsames Malen mit den eigenen Kindern und das Entdecken der Region.<br />Dazu gibt es tolle Quizze zum Ausmalen und Rätseln!<br />Ich weiß nicht, wer es mehr liebt – ich oder mein Sohn, der sofort angefangen hat, das ganze Buch auszumalen!!<br />Wärmstens empfohlen!!"
  },
  "fr": {
    "navColoring": "À colorier",
    "navBooks": "Histoires",
    "navCharacters": "Personnages",
    "fanoMetaTitle": "Fano le nez en l'air | Livre de coloriage pour enfants",
    "fanoMetaDesc": "Découvrez Fano le nez en l'air par Marco Salucci : un livre de coloriage et d'activités avec plus de 40 dessins et jeux pour enfants de 5 à 10 ans.",
    "fanoAuthorBadge": "Par Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "La cité de Vitruve à découvrir et à colorier",
    "fanoBadgeFeature": "40+ dessins, jeux et activités créatives",
    "fanoAgeHint": "Parfait pour les enfants de 5 à 10 ans",
    "fanoHeroCta": "Découvrir le livre sur Amazon",
    "fanoStoryHeading": "Un voyage exceptionnel à Fano… entre histoire, couleurs et curiosités !",
    "fanoStoryP1": "Avec \"Fano col naso all'insù\", les enfants explorent la cité de Vitruve à travers plus de 40 coloriages, jeux et activités créatives conçus pour apprendre en s'amusant.",
    "fanoStoryP2": "Des origines antiques de Fanum Fortunae, fondée par les Romains, à ses traditions emblématiques, les enfants découvrent un Fano riche en histoires : la Basilique de Vitruve, l'Arc d'Auguste, la Fontaine de la Fortune, le Teatro della Fortuna, le port, le célèbre Carnaval, la Moretta fanese et la tradition du brodetto.",
    "fanoStoryP3": "Au fil des pages, monuments, personnages et anecdotes prennent vie, transformant chaque dessin en une belle aventure à colorier.",
    "fanoStoryP4": "Né du cœur d'un habitant de Fano par amour pour sa ville, ce n'est pas seulement un livre de coloriage : c'est un voyage fait de curiosité, d'observation et d'imagination. Les enfants peuvent exprimer leur créativité, développer concentration et motricité, et s'initier à l'histoire et à la culture d'une ville unique à travers le jeu.",
    "fanoInsideTitle": "Dans le livre",
    "fanoInsideSubtitle": "Plus de 40 dessins, énigmes et activités pour explorer Fano dans la joie.",
    "fanoColoredTitle": "Et toi, comment le colorierais-tu ?",
    "fanoColoredSubtitle": "Les mêmes illustrations se métamorphosent au gré de l'imagination et des couleurs de chaque enfant.",
    "fanoKidsTitle": "Pourquoi les enfants vont l'adorer",
    "fanoKidsPoint1": "Plus de 40 dessins, jeux interactifs et activités créatives",
    "fanoKidsPoint2": "Monuments et symboles de Fano à colorier et personnaliser",
    "fanoKidsPoint3": "Curiosités captivantes pour apprendre en s'amusant",
    "fanoParentsTitle": "Pourquoi les parents l'apprécient",
    "fanoParentsPoint1": "Une activité créative et bienfaisante loin des écrans",
    "fanoParentsPoint2": "Une façon originale de sensibiliser les enfants à l'histoire et au patrimoine",
    "fanoParentsPoint3": "Un cadeau éducatif idéal pour les petits explorateurs et les voyages en famille",
    "fanoOccasionNote": "Pour la maison, l'école, les vacances ou comme précieux souvenir de Fano et des Marches.",
    "fanoReviewsSectionTitle": "Les avis des lecteurs sur Amazon",
    "fanoReviewsSectionSubtitle": "Commentaires réels et vérifiés de parents qui ont partagé le livre",
    "fanoFinalTitle": "Explore Fano, colorie son histoire et crée ta propre aventure !",
    "fanoFinalCta": "Découvrir le livre sur Amazon",
    "fanoOriginNote": "Un livre créé par un enfant de Fano par amour pour sa ville.",
    "fanoReview1Text": "Magnifique ! Le tout premier livre de coloriage et d'activités sur la ville de Fano !",
    "fanoReview2Text": "Vraiment magnifique, très bien conçu et amusant !<br />Il allie le plaisir de colorier avec ses enfants à la découverte du territoire.<br />En plus, il y a des quiz à colorier et à résoudre !<br />Je ne sais pas qui l'adore le plus, moi ou mon fils qui a tout de suite commencé à tout colorier !!<br />Super recommandé !!"
  },
  "es": {
    "navColoring": "Para colorear",
    "navBooks": "Cuentos",
    "navCharacters": "Personajes",
    "fanoMetaTitle": "Fano con la nariz hacia arriba | Libro para colorear infantil",
    "fanoMetaDesc": "Descubre Fano con la nariz hacia arriba de Marco Salucci: más de 40 dibujos, juegos y actividades para niños de 5 a 10 años para descubrir la historia de Fano.",
    "fanoAuthorBadge": "Por Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "La ciudad de Vitruvio para descubrir y colorear",
    "fanoBadgeFeature": "40+ dibujos, juegos y actividades creativas",
    "fanoAgeHint": "Ideal para niños de 5 a 10 años",
    "fanoHeroCta": "Descubrir el libro en Amazon",
    "fanoStoryHeading": "¡Un viaje especial para descubrir Fano… entre historia, colores y curiosidades!",
    "fanoStoryP1": "Con \"Fano col naso all'insù\", los niños exploran la ciudad de Vitruvio a través de más de 40 dibujos para colorear, juegos y actividades creativas diseñadas para aprender jugando.",
    "fanoStoryP2": "Desde los antiguos orígenes de Fanum Fortunae, fundada por los romanos, hasta sus tradiciones más queridas, los niños descubrirán una Fano llena de encanto: la Basílica de Vitruvio, el Arco de Augusto, la Fuente de la Fortuna, el Teatro de la Fortuna, el puerto, el famoso Carnaval, la Moretta fanese y las tradiciones marineras como el delicioso brodetto.",
    "fanoStoryP3": "Monumentos, personajes y curiosidades cobran vida en cada página, haciendo de cada ilustración una pequeña aventura para colorear y explorar.",
    "fanoStoryP4": "Nacido del amor de un fanés por su ciudad natal, este no es solo un libro para colorear: es un viaje de curiosidad, observación e imaginación. Los niños podrán expresar su creatividad, entrenar la concentración y la motricidad, y acercarse a la historia y cultura de una ciudad única a través del juego.",
    "fanoInsideTitle": "Dentro del libro",
    "fanoInsideSubtitle": "Más de 40 dibujos, acertijos y actividades para descubrir Fano divirtiéndose.",
    "fanoColoredTitle": "¿Y tú, cómo lo colorearías?",
    "fanoColoredSubtitle": "Las mismas ilustraciones se transforman por completo con la imaginación y los colores de cada niño.",
    "fanoKidsTitle": "Por qué les encantará a los niños",
    "fanoKidsPoint1": "Más de 40 dibujos, juegos interactivos y actividades creativas",
    "fanoKidsPoint2": "Monumentos y símbolos de Fano para colorear y personalizar",
    "fanoKidsPoint3": "Curiosidades fascinantes para aprender mientras se divierten",
    "fanoParentsTitle": "Por qué convence a los padres",
    "fanoParentsPoint1": "Una actividad creativa y tranquila sin pantallas",
    "fanoParentsPoint2": "Una forma enriquecedora de acercar a los pequeños a la historia y el territorio",
    "fanoParentsPoint3": "Un regalo educativo para pequeños viajeros y familias curiosas",
    "fanoOccasionNote": "Para casa, el colegio, vacaciones o como recuerdo especial de Fano y las Marcas.",
    "fanoReviewsSectionTitle": "Lo que opinan los lectores en Amazon",
    "fanoReviewsSectionSubtitle": "Reseñas reales y verificadas de familias que ya disfrutan del libro",
    "fanoFinalTitle": "¡Descubre Fano, colorea su historia y vive tu propia aventura!",
    "fanoFinalCta": "Descubrir el libro en Amazon",
    "fanoOriginNote": "Un libro hecho por un fanés por amor a su ciudad.",
    "fanoReview1Text": "¡Precioso! ¡El primer libro para colorear y con actividades sobre la ciudad de Fano!",
    "fanoReview2Text": "¡Verdaderamente hermoso, bien hecho y divertido!<br />Une el arte de colorear junto a los hijos con el descubrimiento del territorio.<br />¡Además incluye cuestionarios para colorear y resolver!<br />¡¡No sé si me gusta más a mí o a mi hijo, que enseguida se puso a colorearlo entero!!<br />¡¡Super recomendado!!"
  },
  "nl": {
    "navColoring": "Kleurplaten",
    "navBooks": "Verhalen",
    "navCharacters": "Personages",
    "fanoMetaTitle": "Fano met je neus in de lucht | Kleurboek voor kinderen",
    "fanoMetaDesc": "Ontdek Fano met je neus in de lucht van Marco Salucci: een kleur- en doeboek met meer dan 40 tekeningen en spelletjes voor kinderen van 5 tot 10 jaar.",
    "fanoAuthorBadge": "Door Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "De stad van Vitruvius om te ontdekken en in te kleuren",
    "fanoBadgeFeature": "40+ tekeningen, spelletjes & creatieve activiteiten",
    "fanoAgeHint": "Perfect voor kinderen van 5 tot 10 jaar",
    "fanoHeroCta": "Ontdek het boek op Amazon",
    "fanoStoryHeading": "Een bijzondere reis naar Fano… vol geschiedenis, kleuren en ontdekkingen!",
    "fanoStoryP1": "Met \"Fano col naso all'insù\" verkennen kinderen de stad van Vitruvius via meer dan 40 kleurplaten, puzzels en creatieve opdrachten om spelenderwijs te leren.",
    "fanoStoryP2": "Van de Romeinse oorsprong van Fanum Fortunae tot de levendige tradities ontdekken kinderen een stad vol verhalen: de Basiliek van Vitruvius, de Boog van Augustus, de Fontein van Fortuna, het Teatro della Fortuna, de haven, het beroemde Carnaval, de Moretta fanese en lokale zeetradities zoals brodetto.",
    "fanoStoryP3": "Monumenten, historische figuren en leuke weetjes komen tot leven, waardoor elke plaat een nieuw avontuur wordt om in te kleuren.",
    "fanoStoryP4": "Gecreëerd door een inwoner van Fano uit liefde voor zijn stad, is dit niet zomaar een kleurboek: het is een reis vol nieuwsgierigheid, observatie en verbeelding. Kinderen kunnen hun creativiteit de vrije loop laten, concentratie en behendigheid oefenen en spelenderwijs kennismaken met de rijke geschiedenis en cultuur van een unieke stad.",
    "fanoInsideTitle": "In het boek",
    "fanoInsideSubtitle": "Ruim 40 tekeningen, raadsels en doevoorbeelden om Fano met plezier te ontdekken.",
    "fanoColoredTitle": "En hoe zou jij het inkleuren?",
    "fanoColoredSubtitle": "Dezelfde illustraties komen geheel tot leven dankzij de fantasie en kleuren van ieder kind.",
    "fanoKidsTitle": "Waarom kinderen er dol op zijn",
    "fanoKidsPoint1": "Meer dan 40 tekeningen, interactieve spelletjes en creatieve opdrachten",
    "fanoKidsPoint2": "Bekende monumenten en symbolen van Fano om zelf in te kleuren",
    "fanoKidsPoint3": "Verrassende weetjes om al spelend meer te leren",
    "fanoParentsTitle": "Waarom ouders het waarderen",
    "fanoParentsPoint1": "Een creatieve activiteit zonder beeldschermen",
    "fanoParentsPoint2": "Een inspirerende manier om kinderen te betrekken bij geschiedenis en erfgoed",
    "fanoParentsPoint3": "Een leerzaam cadeau voor jonge ontdekkers en reizende gezinnen",
    "fanoOccasionNote": "Voor thuis, op school, op vakantie of als bijzondere herinnering aan Fano en de Marken.",
    "fanoReviewsSectionTitle": "Wat lezers zeggen op Amazon",
    "fanoReviewsSectionSubtitle": "Echte en geverifieerde recensies van ouders die het boek al ontdekten",
    "fanoFinalTitle": "Ontdek Fano, kleur haar geschiedenis in en beleef je eigen avontuur!",
    "fanoFinalCta": "Ontdek het boek op Amazon",
    "fanoOriginNote": "Een boek gemaakt door een inwoner van Fano uit liefde voor zijn stad.",
    "fanoReview1Text": "Prachtig! Het allereerste kleur- en activiteitenboek over de stad Fano!",
    "fanoReview2Text": "Echt prachtig, goed gemaakt en heel leuk!<br />Het combineert gezellig kleuren met je kinderen met het ontdekken van de streek.<br />Er staan ook leuke quizzen in om in te kleuren en op te lossen!<br />Ik weet niet wie er meer van houdt, ik of mijn zoon die meteen het hele boek begon in te kleuren!!<br />Zeker een aanrader!!"
  },
  "pl": {
    "navColoring": "Do kolorowania",
    "navBooks": "Opowieści",
    "navCharacters": "Bohaterowie",
    "fanoMetaTitle": "Fano z zadartym nosem | Książka do kolorowania dla dzieci",
    "fanoMetaDesc": "Odkryj Fano z zadartym nosem autorstwa Marco Salucciego: kolorowanka z ponad 40 rysunkami, grami i zadaniami dla dzieci w wieku 5-10 lat.",
    "fanoAuthorBadge": "Autor: Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "Miasto Witruwiusza do odkrywania i kolorowania",
    "fanoBadgeFeature": "40+ rysunków, gier i kreatywnych zadań",
    "fanoAgeHint": "Idealne dla dzieci w wieku 5–10 lat",
    "fanoHeroCta": "Odkryj książkę na Amazonie",
    "fanoStoryHeading": "Niezwykła podróż po Fano… pełna historii, kolorów i ciekawostek!",
    "fanoStoryP1": "Dzięki książce \"Fano col naso all'insù\" dzieci poznają miasto Witruwiusza przez ponad 40 kolorowanek, zagadek i zabaw edukacyjnych łączących naukę z frajdą.",
    "fanoStoryP2": "Od starożytnych początków rzymskiego Fanum Fortunae po barwne tradycje, mali czytelnicy odkrywają urokliwe Fano: Bazylikę Witruwiusza, Łuk Augusta, Fontannę Fortuny, Teatro della Fortuna, port, słynny Karnawał, Morettę fanese i morskie przysmaki takie jak brodetto.",
    "fanoStoryP3": "Zabytki, postacie i fascynujące ciekawostki ożywają na stronach, zamieniając każdy rysunek w małą przygodę do pokolorowania.",
    "fanoStoryP4": "Stworzona przez mieszkańca Fano z miłości do swojego miasta, nie jest to zwykła kolorowanka: to podróż pełna ciekawości, spostrzegawczości i wyobraźni. Dzieci mogą rozwijać swoją kreatywność, ćwiczyć koncentrację i sprawność manualną oraz poznawać historię i kulturę wyjątkowego miasta poprzez zabawę.",
    "fanoInsideTitle": "W środku książki",
    "fanoInsideSubtitle": "Ponad 40 rysunków, łamigłówek i zabaw do wesołego odkrywania Fano.",
    "fanoColoredTitle": "A Ty jak byś to pokolorował?",
    "fanoColoredSubtitle": "Te same ilustracje nabierają zupełnie nowego wyrazu dzięki wyobraźni i kolorom każdego dziecka.",
    "fanoKidsTitle": "Dlaczego dzieci ją pokochają",
    "fanoKidsPoint1": "Ponad 40 rysunków, gier i angażujących zadań twórczych",
    "fanoKidsPoint2": "Zabytki i symbole Fano do samodzielnego pokolorowania",
    "fanoKidsPoint3": "Ciekawe fakty pozwalające uczyć się przez zabawę",
    "fanoParentsTitle": "Dlaczego rodzice ją docenią",
    "fanoParentsPoint1": "Wartościowa i kreatywna zabawa z dala od ekranów",
    "fanoParentsPoint2": "Oryginalny sposób na zainteresowanie dzieci historią i podróżami",
    "fanoParentsPoint3": "Mądry prezent dla małych odkrywców i rodzin w podróży",
    "fanoOccasionNote": "Do domu, szkoły, na wakacje lub jako piękna pamiątka z Fano i regionu Marche.",
    "fanoReviewsSectionTitle": "Co mówią czytelnicy na Amazonie",
    "fanoReviewsSectionSubtitle": "Autentyczne, zweryfikowane opinie rodzin, które poznały tę książkę",
    "fanoFinalTitle": "Odkryj Fano, pokoloruj jego historię i twórz własne przygody!",
    "fanoFinalCta": "Odkryj książkę na Amazonie",
    "fanoOriginNote": "Książka stworzona przez mieszkańca Fano z miłości do swojego miasta.",
    "fanoReview1Text": "Przepiękna! Pierwsza kolorowanka z zadaniami o mieście Fano!",
    "fanoReview2Text": "Naprawdę przepiękna, świetnie zrobiona i wciągająca!<br />Łączy wspólne kolorowanie z dziećmi z odkrywaniem uroków regionu.<br />Są też zagadki i quizy do kolorowania i rozwiązywania!<br />Nie wiem, komu podoba się bardziej – mnie czy mojemu synowi, który od razu zaczął kolorować od deski do deski!!<br />Gorąco polecam!!"
  },
  "sv": {
    "navColoring": "Att måla",
    "navBooks": "Berättelser",
    "navCharacters": "Karaktärer",
    "fanoMetaTitle": "Fano med näsan i vädret | Målarbok för barn",
    "fanoMetaDesc": "Upptäck Fano med näsan i vädret av Marco Salucci: en målar- och aktivitetsbok med över 40 teckningar och lekar för barn i åldern 5–10 år.",
    "fanoAuthorBadge": "Av Marco Salucci",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "Vitruvius stad att upptäcka och färglägga",
    "fanoBadgeFeature": "40+ teckningar, lekar och kreativa pyssel",
    "fanoAgeHint": "Perfekt för barn mellan 5 och 10 år",
    "fanoHeroCta": "Upptäck boken på Amazon",
    "fanoStoryHeading": "En spännande resa till Fano… genom historia, färger och nyfikenhet!",
    "fanoStoryP1": "Med \"Fano col naso all'insù\" utforskar barn Vitruvius stad genom över 40 målarbilder, gåtor och kreativa uppgifter utformade för att lära genom lek.",
    "fanoStoryP2": "Från de romerska rötterna i Fanum Fortunae till stadens mest älskade traditioner upptäcker barnen ett Fano rikt på berättelser: Vitruvius basilika, Augustusbågen, Fortunafontänen, Teatro della Fortuna, hamnen, den berömda karnevalen, Moretta fanese och havets läckerheter som brodetto.",
    "fanoStoryP3": "Monument, figurer och spännande fakta vaknar till liv på sidorna och förvandlar varje teckning till ett litet äventyr att färglägga.",
    "fanoStoryP4": "Skapad av en Fano-bo av kärlek till sin stad, är detta inte bara en målarbok: det är en resa fylld av nyfikenhet, observation och fantasi. Barnen får uttrycka sin kreativitet, träna koncentration och finmotorik och bekanta sig med en unik stads historia och kultur genom lek.",
    "fanoInsideTitle": "I boken",
    "fanoInsideSubtitle": "Över 40 teckningar, pyssel och aktiviteter för att upptäcka Fano med glädje.",
    "fanoColoredTitle": "Och hur skulle du färglägga den?",
    "fanoColoredSubtitle": "Samma illustrationer kan förvandlas helt genom varje barns unika fantasi och färgval.",
    "fanoKidsTitle": "Varför barnen älskar den",
    "fanoKidsPoint1": "Över 40 målarbilder, interaktiva lekar och kreativa övningar",
    "fanoKidsPoint2": "Fanos kända monument och symboler att färglägga och göra personliga",
    "fanoKidsPoint3": "Roliga fakta att upptäcka och lära sig under tiden",
    "fanoParentsTitle": "Varför föräldrar uppskattar den",
    "fanoParentsPoint1": "Ett skärmfritt och kreativt nöje",
    "fanoParentsPoint2": "Ett inspirerande sätt att väcka intresse för historia och kultur",
    "fanoParentsPoint3": "En pedagogisk present till små upptäckare och resande familjer",
    "fanoOccasionNote": "För hemmet, skolan, semestern eller som ett fint minne från Fano och Marche.",
    "fanoReviewsSectionTitle": "Vad läsarna säger på Amazon",
    "fanoReviewsSectionSubtitle": "Äkta och verifierade recensioner från familjer som redan läst och färglagt boken",
    "fanoFinalTitle": "Upptäck Fano, färglägg dess historia och skapa ditt äventyr!",
    "fanoFinalCta": "Upptäck boken på Amazon",
    "fanoOriginNote": "En bok skapad av en Fano-bo av kärlek till sin hemstad.",
    "fanoReview1Text": "Underbar! Den allra första målar- och aktivitetsboken om staden Fano!",
    "fanoReview2Text": "Verkligen jättefin, välgjord och rolig!<br />Kombinerar glädjen i att måla tillsammans med barnen med att upptäcka stadens historia.<br />Det finns även klurigheter att färglägga och lösa!<br />Jag vet inte vem som älskar den mest, jag eller min son som genast började färglägga alltihop!!<br />Varmt rekommenderad!!"
  },
  "ja": {
    "navColoring": "ぬりえ",
    "navBooks": "お話",
    "navCharacters": "キャラクター",
    "fanoMetaTitle": "見上げてごらんファーノの街 | 子ども向けぬりえ＆アクティビティブック",
    "fanoMetaDesc": "マルコ・サルッチによる『見上げてごらんファーノの街』：5〜10歳のお子様向けの40以上のぬりえ、クイズ、アクティビティが詰まった絵本。",
    "fanoAuthorBadge": "作：マルコ・サルッチ",
    "fanoTitle": "Fano col naso all'insù",
    "fanoSubtitle": "ウィトルウィウスの街を発見して彩ろう",
    "fanoBadgeFeature": "40以上のぬりえ・クイズ・創作アクティビティ",
    "fanoAgeHint": "5歳から10歳のお子様にぴったり",
    "fanoHeroCta": "Amazonで本を見る",
    "fanoStoryHeading": "歴史と色彩、知的好奇心あふれるファーノへの特別な旅！",
    "fanoStoryP1": "『Fano col naso all'insù』は、40以上のぬりえやクイズ、楽しいアクティビティを通じて、子どもたちがウィトルウィウスゆかりの街を楽しく学べる一冊です。",
    "fanoStoryP2": "古代ローマ人が築いた「ファヌム・フォルトゥナエ」から受け継がれる伝統まで、ウィトルウィウスのバシリカ、アウグストゥスの門、フォルトゥナの噴水、劇場、港、有名なカーニバルや郷土の味など、ファーノの豊かな物語に出会えます。",
    "fanoStoryP3": "歴史的建造物や街のシンボルがページの中で生き生きとよみがえり、1ページごとに新しい発見と冒険が広がります。",
    "fanoStoryP4": "生まれ育ったファーノへの深い愛から誕生したこの本は、単なるぬりえにとどまりません。好奇心、観察力、そして豊かな想像力を育む特別な冒険の旅です。子どもたちは遊びを通じて創造性を発揮し、集中力と手先の器用さを磨きながら、この比類なき街の歴史や文化に親しむことができます。",
    "fanoInsideTitle": "本の中をのぞいてみよう",
    "fanoInsideSubtitle": "40以上のぬりえやクイズで、ファーノの街を楽しく発見。",
    "fanoColoredTitle": "きみならどんな色でぬってみる？",
    "fanoColoredSubtitle": "同じ線画でも、子どもたち一人ひとりの自由な感性と色彩でまったく新しい世界に生まれ変わります。",
    "fanoKidsTitle": "子どもたちに喜ばれる理由",
    "fanoKidsPoint1": "40以上のぬりえ、知育パズル、創作アクティビティ",
    "fanoKidsPoint2": "ファーノの有名な名所やシンボルを自分だけの色で彩れる",
    "fanoKidsPoint3": "遊びながら楽しく学べる驚きの豆知識が満載",
    "fanoParentsTitle": "保護者の方におすすめする理由",
    "fanoParentsPoint1": "スクリーンから離れてじっくり取り組める創造的な時間",
    "fanoParentsPoint2": "歴史や地域文化への興味を自然に育む教育的アプローチ",
    "fanoParentsPoint3": "小さな冒険家や旅好きなご家族への素敵なプレゼント",
    "fanoOccasionNote": "ご家庭や学校、旅の思い出、ファーノやマルケ州の記念に。",
    "fanoReviewsSectionTitle": "Amazonカスタマーレビュー",
    "fanoReviewsSectionSubtitle": "実際に本を楽しんでいただいたご家族からの本物の声",
    "fanoFinalTitle": "ファーノの街に出会い、歴史を彩り、きみだけの冒険を始めよう！",
    "fanoFinalCta": "Amazonで本を見る",
    "fanoOriginNote": "生まれ故郷ファーノへの愛から、地元の著者が心を込めて生み出した一冊。",
    "fanoReview1Text": "素晴らしい！ファーノの街をテーマにした、初めてのぬりえ＆アクティビティブックです！",
    "fanoReview2Text": "本当に素晴らしく、丁寧な作りでとても楽しいです！<br />親子で一緒にぬりえを楽しみながら、地域の魅力や歴史を発見できます。<br />色を塗りながら解くクイズや遊びも盛りだくさん！<br />私と息子のどちらが夢中になっているかわからないくらいで、息子は早速夢中で塗り始めました！！<br />心からおすすめです！！"
  }
};

Object.keys(FANO_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], FANO_I18N[lang]);
  }
});

// ============================================================================
// TRADUZIONI RIORGANIZZAZIONE SITO (Navigazione, Collana, Libri, Valori, Footer)
// ============================================================================
const SITE_REORG_I18N = {
  it: {
    navSeries: "Collana",
    navBooks: "Libri",
    navCharacters: "Personaggi",
    navValues: "Valori",
    navReviews: "Recensioni",
    navAbout: "Chi siamo",
    navColoring: "Da colorare",

    seriesSectionTitle: "La Collana",
    seriesCharsIntro: "Sei simpatici veicoli da cantiere — Benny, Bruno, Leo, Nina, Rino e Rudy — pronti a collaborare e ad affrontare ogni sfida insieme.",
    seriesCharsCta: "Scopri i personaggi delle Avventure del Cantiere",

    booksSectionTitle: "I Libri",
    booksSectionSubtitle: "Storie illustrate per piccoli lettori: scopri tutti i libri disponibili",

    valuesSectionTitle: "Valori",
    valuesSectionSubtitle: "Perché le Avventure del Cantiere piacciono sia ai bambini sia ai genitori",
    valuesKidsTitle: "Perché piace ai bambini",
    valuesKids1: "Grandi macchine e cantieri",
    valuesKids2: "Personaggi riconoscibili",
    valuesKids3: "Piccole grandi avventure",
    valuesKids4: "Curiosità da esplorare",
    valuesKids5: "Problemi da risolvere insieme",
    valuesKids6: "Amicizia e collaborazione",

    valuesParentsTitle: "Perché piace ai genitori",
    valuesParents1: "Storie positive e rassicuranti",
    valuesParents2: "Valori educativi senza essere didascaliche",
    valuesParents3: "Collaborazione e amicizia",
    valuesParents4: "Curiosità e problem solving",
    valuesParents5: "Lettura condivisa prima della nanna",
    valuesParents6: "Personaggi ricorrenti a cui affezionarsi",

    charBennyRole: "Escavatore",
    charBrunoRole: "Camion",
    charLeoRole: "Gru",
    charNinaRole: "Betoniera",
    charRinoRole: "Rullo compressore",
    charRudyRole: "Ruspa",

    footerTagline: "Storie per bambini, nate in famiglia e cresciute con la fantasia.",
    footerExploreTitle: "Esplora",
    footerFollowTitle: "Seguici"
  },
  en: {
    navSeries: "Series",
    navBooks: "Books",
    navCharacters: "Characters",
    navValues: "Values",
    navReviews: "Reviews",
    navAbout: "About Us",
    navColoring: "Coloring",

    seriesSectionTitle: "The Series",
    seriesCharsIntro: "Six friendly construction vehicles — Benny, Bruno, Leo, Nina, Rino, and Rudy — always ready to team up and share big adventures!",
    seriesCharsCta: "Discover the characters of Construction Site Adventures",

    booksSectionTitle: "The Books",
    booksSectionSubtitle: "Picture books for little readers: discover all available titles",

    valuesSectionTitle: "Values",
    valuesSectionSubtitle: "Why Construction Site Adventures is loved by both children and parents",
    valuesKidsTitle: "Why kids love it",
    valuesKids1: "Big machines and busy construction sites",
    valuesKids2: "Easily recognizable, friendly characters",
    valuesKids3: "Exciting, heartwarming adventures",
    valuesKids4: "Wonder and curiosity to explore",
    valuesKids5: "Clever problem solving together",
    valuesKids6: "Friendship and teamwork",

    valuesParentsTitle: "Why parents love it",
    valuesParents1: "Positive and reassuring stories",
    valuesParents2: "Educational values without being preachy",
    valuesParents3: "Cooperation and kindness",
    valuesParents4: "Curiosity and creative thinking",
    valuesParents5: "Quality shared bedtime reading",
    valuesParents6: "Recurring characters children grow fond of",

    charBennyRole: "Excavator",
    charBrunoRole: "Dump Truck",
    charLeoRole: "Crane",
    charNinaRole: "Cement Mixer",
    charRinoRole: "Roller",
    charRudyRole: "Bulldozer",

    footerTagline: "Children's stories, born in the family and grown with imagination.",
    footerExploreTitle: "Explore",
    footerFollowTitle: "Follow Us"
  },
  de: {
    navSeries: "Buchreihe",
    navBooks: "Bücher",
    navCharacters: "Figuren",
    navValues: "Werte",
    navReviews: "Bewertungen",
    navAbout: "Über uns",
    navColoring: "Zum Ausmalen",

    seriesSectionTitle: "Die Buchreihe",
    seriesCharsIntro: "Sechs fröhliche Baustellenfahrzeuge – Benny, Bruno, Leo, Nina, Rino und Rudy – immer bereit zusammenzuarbeiten und große Abenteuer zu erleben!",
    seriesCharsCta: "Entdecke die Charaktere der Baustellenabenteuer",

    booksSectionTitle: "Die Bücher",
    booksSectionSubtitle: "Bilderbücher für kleine Leser: Entdecke alle verfügbaren Titel",

    valuesSectionTitle: "Werte",
    valuesSectionSubtitle: "Warum Baustellenabenteuer sowohl Kindern als auch Eltern gefällt",
    valuesKidsTitle: "Warum Kinder es lieben",
    valuesKids1: "Große Maschinen und Baustellen",
    valuesKids2: "Wiedererkennbare Charaktere",
    valuesKids3: "Spannende Abenteuer",
    valuesKids4: "Neugier zum Entdecken",
    valuesKids5: "Gemeinsam Probleme lösen",
    valuesKids6: "Freundschaft und Zusammenarbeit",

    valuesParentsTitle: "Warum Eltern es lieben",
    valuesParents1: "Positive und beruhigende Geschichten",
    valuesParents2: "Pädagogische Werte ohne belehrend zu wirken",
    valuesParents3: "Zusammenhalt und Freundschaft",
    valuesParents4: "Neugier und Problemlösung",
    valuesParents5: "Gemeinsames Vorlesen vor dem Einschlafen",
    valuesParents6: "Wiederkehrende Figuren zum Liebhaben",

    charBennyRole: "Bagger",
    charBrunoRole: "Muldenkipper",
    charLeoRole: "Kran",
    charNinaRole: "Betonmischer",
    charRinoRole: "Walze",
    charRudyRole: "Planierraupe",

    footerTagline: "Kindergeschichten, in der Familie entstanden und mit Fantasie gewachsen.",
    footerExploreTitle: "Entdecken",
    footerFollowTitle: "Folgen Sie uns"
  },
  fr: {
    navSeries: "Collection",
    navBooks: "Livres",
    navCharacters: "Personnages",
    navValues: "Valeurs",
    navReviews: "Avis",
    navAbout: "Qui sommes-nous",
    navColoring: "À colorier",

    seriesSectionTitle: "La Collection",
    seriesCharsIntro: "Six sympathiques véhicules de chantier — Benny, Bruno, Leo, Nina, Rino et Rudy — toujours prêts à s'entraider et à vivre de grandes aventures !",
    seriesCharsCta: "Découvre les personnages des Aventures du Chantier",

    booksSectionTitle: "Les Livres",
    booksSectionSubtitle: "Albums illustrés pour petits lecteurs : découvrez tous les titres disponibles",

    valuesSectionTitle: "Valeurs",
    valuesSectionSubtitle: "Pourquoi Les Aventures du Chantier plaisent aux enfants et aux parents",
    valuesKidsTitle: "Pourquoi les enfants adorent",
    valuesKids1: "Grandes machines et chantiers",
    valuesKids2: "Personnages attachants et reconnaissables",
    valuesKids3: "Petites et grandes aventures",
    valuesKids4: "Curiosité et découverte",
    valuesKids5: "Défis à résoudre ensemble",
    valuesKids6: "Amitié et entraide",

    valuesParentsTitle: "Pourquoi les parents adorent",
    valuesParents1: "Histoires positives et rassurantes",
    valuesParents2: "Valeurs éducatives sans être moralisatrices",
    valuesParents3: "Coopération et amitié",
    valuesParents4: "Curiosité et résolution de problèmes",
    valuesParents5: "Lecture partagée avant le coucher",
    valuesParents6: "Personnages récurrents auxquels s'attacher",

    charBennyRole: "Excavateur",
    charBrunoRole: "Camion",
    charLeoRole: "Grue",
    charNinaRole: "Bétonnière",
    charRinoRole: "Rouleau",
    charRudyRole: "Bulldozer",

    footerTagline: "Histoires pour enfants, nées en famille et nourries d'imagination.",
    footerExploreTitle: "Explorer",
    footerFollowTitle: "Suivez-nous"
  },
  es: {
    navSeries: "Colección",
    navBooks: "Libros",
    navCharacters: "Personajes",
    navValues: "Valores",
    navReviews: "Opiniones",
    navAbout: "Quiénes somos",
    navColoring: "Para colorear",

    seriesSectionTitle: "La Colección",
    seriesCharsIntro: "Seis simpáticos vehículos de construcción — Benny, Bruno, Leo, Nina, Rino y Rudy — ¡siempre listos para colaborar y vivir grandes aventuras!",
    seriesCharsCta: "Descubre los personajes de Las Aventuras de la Construcción",

    booksSectionTitle: "Los Libros",
    booksSectionSubtitle: "Cuentos ilustrados para pequeños lectores: descubre todos los libros disponibles",

    valuesSectionTitle: "Valores",
    valuesSectionSubtitle: "Por qué Las Aventuras de la Construcción gustan tanto a niños como a padres",
    valuesKidsTitle: "Por qué encanta a los niños",
    valuesKids1: "Grandes máquinas y obras de construcción",
    valuesKids2: "Personajes reconocibles",
    valuesKids3: "Aventuras llenas de entusiasmo",
    valuesKids4: "Curiosidad por explorar",
    valuesKids5: "Problemas para resolver juntos",
    valuesKids6: "Amistad y compañerismo",

    valuesParentsTitle: "Por qué convence a los padres",
    valuesParents1: "Historias positivas y tranquilizadoras",
    valuesParents2: "Valores educativos sin ser sermoneadores",
    valuesParents3: "Colaboración y amistad",
    valuesParents4: "Curiosidad y resolución de problemas",
    valuesParents5: "Lectura compartida antes de dormir",
    valuesParents6: "Personajes recurrentes a los que tomar cariño",

    charBennyRole: "Excavadora",
    charBrunoRole: "Camión volquete",
    charLeoRole: "Grúa",
    charNinaRole: "Hormigonera",
    charRinoRole: "Rodillo compactador",
    charRudyRole: "Bulldozer",

    footerTagline: "Cuentos infantiles, nacidos en familia y crecidos con imaginación.",
    footerExploreTitle: "Explorar",
    footerFollowTitle: "Síguenos"
  },
  nl: {
    navSeries: "Reeks",
    navBooks: "Boeken",
    navCharacters: "Personages",
    navValues: "Waarden",
    navReviews: "Recensies",
    navAbout: "Over ons",
    navColoring: "Kleuren",

    seriesSectionTitle: "De Reeks",
    seriesCharsIntro: "Zes vriendelijke bouwvoertuigen — Benny, Bruno, Leo, Nina, Rino en Rudy — altijd klaar om samen te werken en grote avonturen te beleven!",
    seriesCharsCta: "Ontdek de personages van Avonturen op de Bouwplaats",

    booksSectionTitle: "De Boeken",
    booksSectionSubtitle: "Prentenboeken voor kleine lezertjes: ontdek alle beschikbare titels",

    valuesSectionTitle: "Waarden",
    valuesSectionSubtitle: "Waarom Avonturen op de Bouwplaats geliefd is bij zowel kinderen als ouders",
    valuesKidsTitle: "Waarom kinderen er dol op zijn",
    valuesKids1: "Grote machines en bouwplaatsen",
    valuesKids2: "Herkenbare personages",
    valuesKids3: "Mooie avonturen",
    valuesKids4: "Nieuwsgierigheid om te ontdekken",
    valuesKids5: "Problemen om samen op te lossen",
    valuesKids6: "Vriendschap en samenwerking",

    valuesParentsTitle: "Waarom ouders er dol op zijn",
    valuesParents1: "Positieve en geruststellende verhalen",
    valuesParents2: "Leerzame waarden zonder belerend te zijn",
    valuesParents3: "Samenwerking en vriendschap",
    valuesParents4: "Nieuwsgierigheid en probleemoplossing",
    valuesParents5: "Gezellig samen lezen voor het slapengaan",
    valuesParents6: "Herkenbare figuren om van te gaan houden",

    charBennyRole: "Graafmachine",
    charBrunoRole: "Kiepauto",
    charLeoRole: "Kraanwagen",
    charNinaRole: "Betonmolen",
    charRinoRole: "Wals",
    charRudyRole: "Bulldozer",

    footerTagline: "Kinderverhalen, geboren in het gezin en gegroeid met fantasie.",
    footerExploreTitle: "Ontdekken",
    footerFollowTitle: "Volg ons"
  },
  pl: {
    navSeries: "Seria",
    navBooks: "Książki",
    navCharacters: "Postacie",
    navValues: "Wartości",
    navReviews: "Opinie",
    navAbout: "O nas",
    navColoring: "Kolorowanki",

    seriesSectionTitle: "Seria",
    seriesCharsIntro: "Sześć sympatycznych pojazdów budowlanych — Benny, Bruno, Leo, Nina, Rino i Rudy — zawsze gotowych do pomocy i wspólnych przygód!",
    seriesCharsCta: "Poznaj bohaterów Przygód na Placu Budowy",

    booksSectionTitle: "Książki",
    booksSectionSubtitle: "Książki z obrazkami dla małych czytelników: odkryj wszystkie dostępne tytuły",

    valuesSectionTitle: "Wartości",
    valuesSectionSubtitle: "Dlaczego Przygody na Placu Budowy zachwycają zarówno dzieci, jak i rodziców",
    valuesKidsTitle: "Dlaczego dzieci to uwielbiają",
    valuesKids1: "Wielkie maszyny i place budowy",
    valuesKids2: "Rozpoznawalni bohaterowie",
    valuesKids3: "Wspaniałe przygody",
    valuesKids4: "Ciekawość świata",
    valuesKids5: "Rozwiązywanie problemów razem",
    valuesKids6: "Przyjaźń i współpraca",

    valuesParentsTitle: "Dlaczego rodzice to cenią",
    valuesParents1: "Pozytywne i uspokajające historie",
    valuesParents2: "Wartości edukacyjne bez moralizowania",
    valuesParents3: "Współpraca i wzajemny szacunek",
    valuesParents4: "Ciekawość i kreatywne myślenie",
    valuesParents5: "Wspólne czytanie przed snem",
    valuesParents6: "Powracający bohaterowie, których łatwo pokochać",

    charBennyRole: "Koparka",
    charBrunoRole: "Wywrotka",
    charLeoRole: "Dźwig",
    charNinaRole: "Betoniarka",
    charRinoRole: "Walec drogowy",
    charRudyRole: "Spychacz",

    footerTagline: "Opowieści dla dzieci, zrodzone w rodzinie i rozwijane z wyobraźnią.",
    footerExploreTitle: "Odkrywaj",
    footerFollowTitle: "Obserwuj nas"
  },
  sv: {
    navSeries: "Bokserie",
    navBooks: "Böcker",
    navCharacters: "Karaktärer",
    navValues: "Värden",
    navReviews: "Recensioner",
    navAbout: "Om oss",
    navColoring: "Målarböcker",

    seriesSectionTitle: "Bokserien",
    seriesCharsIntro: "Sex glada byggfordon – Benny, Bruno, Leo, Nina, Rino och Rudy – alltid redo att samarbeta och uppleva stora äventyr!",
    seriesCharsCta: "Upptäck karaktärerna i Byggäventyren",

    booksSectionTitle: "Böckerna",
    booksSectionSubtitle: "Bilderböcker för små läsare: upptäck alla tillgängliga böcker",

    valuesSectionTitle: "Värden",
    valuesSectionSubtitle: "Varför Byggäventyren älskas av både barn och föräldrar",
    valuesKidsTitle: "Varför barn älskar det",
    valuesKids1: "Stora maskiner och spännande byggarbetsplatser",
    valuesKids2: "Lättigenkännliga figurer",
    valuesKids3: "Härliga äventyr",
    valuesKids4: "Nyfikenhet och upptäckarglädje",
    valuesKids5: "Klurig problemlösning",
    valuesKids6: "Vänskap och samarbete",

    valuesParentsTitle: "Varför föräldrar uppskattar det",
    valuesParents1: "Positiva och trygga berättelser",
    valuesParents2: "Pedagogiska värden utan att bli mästrande",
    valuesParents3: "Samarbete och omtanke",
    valuesParents4: "Nyfikenhet och problemlösning",
    valuesParents5: "Mysig gemensam läsning vid nattning",
    valuesParents6: "Återkommande karaktärer att tycka om",

    charBennyRole: "Grävmaskin",
    charBrunoRole: "Dumper",
    charLeoRole: "Mobilkran",
    charNinaRole: "Betongblandare",
    charRinoRole: "Vält",
    charRudyRole: "Schaktmaskin",

    footerTagline: "Barnberättelser, födda i familjen och uppvuxna med fantasi.",
    footerExploreTitle: "Utforska",
    footerFollowTitle: "Följ oss"
  },
  ja: {
    navSeries: "シリーズ",
    navBooks: "本",
    navCharacters: "キャラクター",
    navValues: "大切にしている価値",
    navReviews: "レビュー",
    navAbout: "私たちについて",
    navColoring: "ぬりえ",

    seriesSectionTitle: "シリーズ紹介",
    seriesCharsIntro: "工事現場のゆかいな6台のなかまたち（ベニー、ブルーノ、レオ、ニーナ、リノ、ルディ）が、いつも助け合いながら大冒険を繰り広げます！",
    seriesCharsCta: "『工事現場のなかまたち』のキャラクターを見る",

    booksSectionTitle: "絵本一覧",
    booksSectionSubtitle: "小さなお子さまのための絵本：現在読める作品をチェック",

    valuesSectionTitle: "大切にしている価値",
    valuesSectionSubtitle: "『工事現場のなかまたち』が子どもたちと保護者の双方に愛される理由",
    valuesKidsTitle: "子どもたちが大好きな理由",
    valuesKids1: "働く大きな車と工事現場の魅力",
    valuesKids2: "親しみやすく個性豊かなキャラクター",
    valuesKids3: "ワクワクする毎日の冒険",
    valuesKids4: "知的好奇心を刺激する発見",
    valuesKids5: "力を合わせて問題を解決する楽しさ",
    valuesKids6: "友情とチームワークの大切さ",

    valuesParentsTitle: "保護者の方に喜ばれる理由",
    valuesParents1: "前向きで安心して読み聞かせできる物語",
    valuesParents2: "説教くさくならず自然に伝わる教育的価値",
    valuesParents3: "思いやりと助け合いの心",
    valuesParents4: "好奇心と課題解決力の育成",
    valuesParents5: "おやすみ前の親子のふれあいタイム",
    valuesParents6: "シリーズを通じて愛着がわく登場人物たち",

    charBennyRole: "ショベルカー",
    charBrunoRole: "ダンプトラック",
    charLeoRole: "クレーン車",
    charNinaRole: "ミキサー車",
    charRinoRole: "ロードローラー",
    charRudyRole: "ブルドーザー",

    footerTagline: "家族の中で生まれ、想像力とともに育まれた子どものための物語。",
    footerExploreTitle: "コンテンツ",
    footerFollowTitle: "フォロー"
  }
};

Object.keys(SITE_REORG_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], SITE_REORG_I18N[lang]);
  }
});

// Aggiornamenti Fano I18N
const FANO_UPDATES_I18N = {
  "it": {
    "fanoOriginNote": "Fano vista con gli occhi di chi la conosce e la ama",
    "fanoStoryP4": "Nato dal desiderio autentico di far scoprire Fano attraverso gli occhi di chi la conosce e la ama, questo non è solo un libro da colorare: è un viaggio fatto di curiosità, osservazione e fantasia. I bambini potranno esprimere la propria creatività, allenare concentrazione e manualità e avvicinarsi alla storia e alla cultura di una città unica attraverso il gioco.",
    "fanoInsideTitle": "Dentro il libro",
    "fanoInsideSubtitle": "Pagine da colorare ricche di dettagli, monumenti storici e tradizioni di Fano.",
    "fanoActivitiesTitle": "Non solo da colorare",
    "fanoActivitiesSubtitle": "Nel libro trovi anche attività creative per conoscere Fano giocando.",
    "fanoColoredTitle": "Guarda come possono prendere vita",
    "fanoColoredSubtitle": "Una dimostrazione di come le illustrazioni in bianco e nero possono trasformarsi con i colori e la fantasia di ogni bambino."
  },
  "en": {
    "fanoOriginNote": "Fano seen through the eyes of someone who knows and loves it",
    "fanoStoryP4": "Born from an authentic desire to discover Fano through the eyes of those who know and love it, this is not just a coloring book: it is a journey of curiosity, observation, and imagination. Children can express their creativity, develop concentration and dexterity, and get closer to the rich history and culture of a unique city through play.",
    "fanoInsideTitle": "Inside the book",
    "fanoInsideSubtitle": "Coloring pages rich in detail, historical landmarks, and the traditions of Fano.",
    "fanoActivitiesTitle": "Not just for coloring",
    "fanoActivitiesSubtitle": "Inside the book you will also find creative activities to discover Fano while playing.",
    "fanoColoredTitle": "See how they can come to life",
    "fanoColoredSubtitle": "An example of how black-and-white drawings can be transformed by every child's imagination and colors."
  },
  "de": {
    "fanoOriginNote": "Fano mit den Augen derer gesehen, die die Stadt kennen und lieben",
    "fanoStoryP4": "Aus dem echten Wunsch heraus entstanden, Fano mit den Augen derer zu entdecken, die die Stadt kennen und lieben, ist dies weit mehr als ein Malbuch: Es ist eine Reise voller Neugier, Beobachtung und Fantasie. Kinder entfalten ihre Kreativität, stärken Konzentration und Feinmotorik und lernen die Kultur einer geschichtsträchtigen Stadt spielerisch kennen.",
    "fanoInsideTitle": "Ein Blick ins Buch",
    "fanoInsideSubtitle": "Detailreiche Ausmalseiten mit historischen Denkmälern und Traditionen von Fano.",
    "fanoActivitiesTitle": "Nicht nur zum Ausmalen",
    "fanoActivitiesSubtitle": "Im Buch findest du auch kreative Aktivitäten, um Fano spielerisch zu entdecken.",
    "fanoColoredTitle": "Sieh, wie sie zum Leben erwachen",
    "fanoColoredSubtitle": "Ein Beispiel dafür, wie sich die Schwarz-Weiß-Zeichnungen mit den Farben und der Fantasie jedes Kindes verwandeln können."
  },
  "fr": {
    "fanoOriginNote": "Fano vue à travers les yeux de qui la connaît et l'aime",
    "fanoStoryP4": "Né du désir authentique de faire découvrir Fano à travers les yeux de qui la connaît et l'aime, ce n'est pas seulement un livre de coloriage : c'est un voyage fait de curiosité, d'observation et d'imagination. Les enfants peuvent exprimer leur créativité, développer concentration et motricité, et s'initier à l'histoire et à la culture d'une ville unique à travers le jeu.",
    "fanoInsideTitle": "À l'intérieur du livre",
    "fanoInsideSubtitle": "Des pages à colorier riches en détails, monuments historiques et traditions de Fano.",
    "fanoActivitiesTitle": "Pas seulement à colorier",
    "fanoActivitiesSubtitle": "Dans le livre, vous trouverez également des activités créatives pour découvrir Fano en s'amusant.",
    "fanoColoredTitle": "Regardez comme elles prennent vie",
    "fanoColoredSubtitle": "Un exemple de la façon dont les dessins en noir et blanc peuvent se métamorphoser grâce aux couleurs et à l'imagination des enfants."
  },
  "es": {
    "fanoOriginNote": "Fano vista con los ojos de quien la conoce y la ama",
    "fanoStoryP4": "Nacido del deseo auténtico de dar a conocer Fano a través de los ojos de quien la conoce y la ama, este no es solo un libro para colorear: es un viaje de curiosidad, observación e imaginación. Los niños podrán expresar su creatividad, entrenar la concentración y la motricidad, y acercarse a la historia y cultura de una ciudad única a través del juego.",
    "fanoInsideTitle": "Dentro del libro",
    "fanoInsideSubtitle": "Páginas para colorear repletas de detalles, monumentos históricos y tradiciones de Fano.",
    "fanoActivitiesTitle": "No solo para colorear",
    "fanoActivitiesSubtitle": "En el libro también encontrarás actividades creativas para descubrir Fano jugando.",
    "fanoColoredTitle": "Mira cómo pueden cobrar vida",
    "fanoColoredSubtitle": "Un ejemplo de cómo los dibujos en blanco y negro pueden transformarse con los colores y la imaginación de cada niño."
  },
  "nl": {
    "fanoOriginNote": "Fano gezien door de ogen van wie de stad kent en liefheeft",
    "fanoStoryP4": "Geboren uit het oprechte verlangen om Fano te laten ontdekken door de ogen van wie de stad kent en liefheeft, is dit niet zomaar een kleurboek: het is een reis vol nieuwsgierigheid, observatie en verbeelding. Kinderen kunnen hun creativiteit de vrije loop laten, concentratie en behendigheid oefenen en spelenderwijs kennismaken met de rijke geschiedenis en cultuur van een unieke stad.",
    "fanoInsideTitle": "In het boek",
    "fanoInsideSubtitle": "Kleurplaten vol details, historische monumenten en tradities van Fano.",
    "fanoActivitiesTitle": "Niet alleen om te kleuren",
    "fanoActivitiesSubtitle": "In het boek vind je ook creatieve activiteiten om Fano spelenderwijs te ontdekken.",
    "fanoColoredTitle": "Kijk hoe ze tot leven kunnen komen",
    "fanoColoredSubtitle": "Een voorbeeld van hoe de zwart-wittekeningen kunnen transformeren door de kleuren en verbeelding van elk kind."
  },
  "pl": {
    "fanoOriginNote": "Fano widziane oczami kogoś, kto je zna i kocha",
    "fanoStoryP4": "Zrodzona z autentycznego pragnienia ukazywania Fano oczami kogoś, kto je zna i kocha, nie jest to zwykła kolorowanka: to podróż pełna ciekawości, spostrzegawczości i wyobraźni. Dzieci mogą rozwijać swoją kreatywność, ćwiczyć koncentrację i sprawność manualną oraz poznawać historię i kulturę wyjątkowego miasta poprzez zabawę.",
    "fanoInsideTitle": "Wewnątrz książki",
    "fanoInsideSubtitle": "Kolorowanki pełne detali, zabytków i tradycji Fano.",
    "fanoActivitiesTitle": "Nie tylko do kolorowania",
    "fanoActivitiesSubtitle": "W książce znajdziesz również kreatywne zadania, by poznawać Fano poprzez zabawę.",
    "fanoColoredTitle": "Zobacz, jak mogą ożyć",
    "fanoColoredSubtitle": "Przykład tego, jak czarno-białe rysunki mogą się przemienić dzięki wyobraźni i kolorom każdego dziecka."
  },
  "sv": {
    "fanoOriginNote": "Fano sett genom ögonen på den som känner och älskar staden",
    "fanoStoryP4": "Född ur en genuin önskan att låta barn upptäcka Fano genom ögonen på den som känner och älskar staden, är detta inte bara en målarbok: det är en resa fylld av nyfikenhet, observation och fantasi. Barnen får uttrycka sin kreativitet, träna koncentration och finmotorik och bekanta sig med en unik stads historia och kultur genom lek.",
    "fanoInsideTitle": "I boken",
    "fanoInsideSubtitle": "Målarbilder fulla av detaljer, historiska monument och traditioner från Fano.",
    "fanoActivitiesTitle": "Inte bara att färglägga",
    "fanoActivitiesSubtitle": "I boken hittar du även kreativa aktiviteter för att upptäcka Fano genom lek.",
    "fanoColoredTitle": "Se hur de kan få liv",
    "fanoColoredSubtitle": "Ett exempel på hur svartvita teckningar kan förvandlas med färgerna och fantasin hos varje barn."
  },
  "ja": {
    "fanoOriginNote": "街を深く知り、愛する人の目を通して描かれたファーノ",
    "fanoStoryP4": "街を深く知り、心から愛する人の目を通してファーノを届けたいという純粋な想いから誕生したこの本は、単なるぬりえにとどまりません。好奇心、観察力、そして豊かな想像力を育む特別な冒険の旅です。子どもたちは遊びを通じて創造性を発揮し、集中力と手先の器用さを磨きながら、この街の歴史や文化に親しむことができます。",
    "fanoInsideTitle": "本の中をのぞいてみよう",
    "fanoInsideSubtitle": "ファーノの歴史的建造物や伝統が細やかに描かれたぬりえページ。",
    "fanoActivitiesTitle": "ぬりえだけじゃない！",
    "fanoActivitiesSubtitle": "遊びながらファーノを発見できるクリエイティブなアクティビティも満載。",
    "fanoColoredTitle": "命を吹き込まれたイラストたち",
    "fanoColoredSubtitle": "モノクロの線画が子どもたちの豊かな色彩と想像力でどのように生き生きと輝くかをご覧ください。"
  }
};
Object.keys(FANO_UPDATES_I18N).forEach(lang => {
  if (I18N[lang]) {
    Object.assign(I18N[lang], FANO_UPDATES_I18N[lang]);
  }
});



function getFanoAmazonUrl(lang) {
  const marketMap = {
    it: 'https://www.amazon.it/dp/B0HD2X6HVJ',
    en: 'https://www.amazon.com/dp/B0HD2X6HVJ',
    de: 'https://www.amazon.de/dp/B0HD2X6HVJ',
    fr: 'https://www.amazon.fr/dp/B0HD2X6HVJ',
    es: 'https://www.amazon.es/dp/B0HD2X6HVJ',
    nl: 'https://www.amazon.nl/dp/B0HD2X6HVJ',
    pl: 'https://www.amazon.pl/dp/B0HD2X6HVJ',
    sv: 'https://www.amazon.se/dp/B0HD2X6HVJ',
    ja: 'https://www.amazon.co.jp/dp/B0HD2X6HVJ'
  };
  return marketMap[lang] || marketMap.it;
}


// ============================================================================
// STATO DELL'APPLICAZIONE
// ============================================================================
let currentLanguage = 'it';           // Lingua interfaccia del sito
let currentBookLanguage = 'it';       // Filtro secondario lingua libri ('it', 'en', 'all')
let userDetectedMarket = 'it';        // Marketplace predefinito per il visitatore
const selectedMarketState = {};       // Stato mercato per ciascun libro { [bookId]: 'us' }
let activePreviewBook = null;
let currentPreviewIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  currentLanguage = detectInitialLanguage();
  
  const savedMarket = localStorage.getItem('csabooks_user_market');
  if (savedMarket && AMAZON_MARKETS[savedMarket]) {
    userDetectedMarket = savedMarket;
  } else {
    userDetectedMarket = getDefaultMarketForLanguage(currentLanguage) || detectUserMarket();
  }

  if (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS)) {
    BOOKS.forEach(b => {
      selectedMarketState[b.id] = userDetectedMarket;
    });
  }
  selectedMarketState['fano'] = userDetectedMarket;

  // Allinea il filtro lingua libri iniziale (se l'utente è su sito italiano -> IT, se francese -> FR, altrimenti EN)
  const urlParams = new URLSearchParams(window.location.search);
  const explicitUrlLang = (urlParams.get('lang') || '').toLowerCase();
  const savedBookLang = localStorage.getItem('csabooks_book_lang');

  if (explicitUrlLang && (explicitUrlLang === 'fr' || explicitUrlLang === 'it' || explicitUrlLang === 'en' || explicitUrlLang === 'es')) {
    currentBookLanguage = explicitUrlLang;
  } else if (currentLanguage === 'fr') {
    currentBookLanguage = 'fr';
  } else if (currentLanguage === 'es') {
    currentBookLanguage = 'es';
  } else if (currentLanguage === 'it') {
    currentBookLanguage = 'it';
  } else if (currentLanguage === 'en') {
    currentBookLanguage = 'en';
  } else if (savedBookLang && (savedBookLang === 'it' || savedBookLang === 'en' || savedBookLang === 'fr' || savedBookLang === 'es')) {
    currentBookLanguage = savedBookLang;
  } else {
    currentBookLanguage = 'it';
  }

  applyLanguage(currentLanguage);
  initMobileLanguageDropdown();
  checkTopbarFit();
  initHeroCarousel();
  initReviewsSlider();
  initAuthorCarousel();
  initFanoSliders();
  initFanoCoverCarousel();
  handleDirectBookDeepLink();
  initGlobalDropdownCloser();
  initSampleModalEvents();
  initStorytimeEvents();
  initStorytimeSlider();
  initBonusFormEvents();
  initGeoCountryDetection();
});

function initStorytimeEvents() {
  document.addEventListener('click', (e) => {
    const unlinked = e.target.closest('.is-unlinked');
    if (unlinked) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
}

function initBonusFormEvents() {
  const form = document.getElementById('bonus-email-form');
  if (!form) return;

  const btnSubmit = document.getElementById('bonus-submit-btn');
  const btnText = document.getElementById('bonus-submit-btn-text');
  const statusBox = document.getElementById('bonus-form-status');
  const firstNameInput = document.getElementById('bonus-first-name');
  const lastNameInput = document.getElementById('bonus-last-name');
  const emailInput = document.getElementById('bonus-email');
  const consentInput = document.getElementById('bonus-consent');
  const consentGroup = document.getElementById('bonus-consent-group');
  const honeypotInput = document.getElementById('bonus-field-website');

  if (consentInput && consentGroup) {
    consentInput.addEventListener('change', () => {
      if (consentInput.checked) {
        consentGroup.classList.remove('has-error');
      }
    });
  }

  function showStatus(type, htmlContent) {
    if (!statusBox) return;
    statusBox.className = `bonus-form-status ${type}`;
    statusBox.innerHTML = htmlContent;
    statusBox.style.display = 'block';
  }

  function getTranslation(key, fallback) {
    if (typeof I18N !== 'undefined' && I18N[currentLanguage] && I18N[currentLanguage][key]) {
      return I18N[currentLanguage][key];
    }
    return fallback;
  }

  function safeEscape(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const firstName = (firstNameInput ? firstNameInput.value : '').trim();
    const lastName = (lastNameInput ? lastNameInput.value : '').trim();
    const email = (emailInput ? emailInput.value : '').trim().toLowerCase();
    const honeypot = (honeypotInput ? honeypotInput.value : '').trim();

    if (!firstName || !lastName || !email) {
      showStatus('error', getTranslation('bonusValidationError', 'Compila tutti i campi obbligatori per ricevere il regalo.'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      showStatus('error', getTranslation('bonusInvalidEmail', 'Inserisci un indirizzo email valido.'));
      return;
    }

    if (consentInput && !consentInput.checked) {
      if (consentGroup) {
        consentGroup.classList.add('has-error');
      }
      showStatus('error', getTranslation('bonusConsentError', 'È necessario spuntare la casella di consenso per ricevere il regalo e i futuri aggiornamenti della collana.'));
      consentInput.focus();
      return;
    }

    // Loading State
    btnSubmit.disabled = true;
    const originalBtnHtml = btnText ? btnText.innerHTML : 'Invia i Disegni alla mia Email 🎨';
    if (btnText) {
      btnText.textContent = getTranslation('bonusSending', 'Invio in corso...');
    }
    showStatus('loading', `<span class="bonus-spinner"></span> <span>${getTranslation('bonusSending', 'Invio in corso...')}</span>`);

    const candidateUrls = window.CSA_BACKEND_URL
      ? [window.CSA_BACKEND_URL]
      : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ? ['/api/send-bonus', 'https://csabooks-kids.vercel.app/api/send-bonus']
        : [
            '/api/send-bonus',
            'https://csabooks-kids.vercel.app/api/send-bonus',
            'https://csabooks-kids-saluccimarco-3318s-projects.vercel.app/api/send-bonus'
          ];

    let success = false;
    let lastError = null;

    const volumeInput = form.querySelector('input[name="volume"]');
    const volume = (volumeInput && volumeInput.value) || form.dataset.volume || 1;

    for (const endpoint of candidateUrls) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            consent: true,
            website: honeypot,
            volume: Number(volume) || 1,
            lang: currentLanguage || 'it'
          })
        });

        // Se l'endpoint risponde con 404 DEPLOYMENT_NOT_FOUND, prova il successivo
        if (response.status === 404 && candidateUrls.length > 1) {
          continue;
        }

        const data = await response.json().catch(() => ({}));

        if (response.ok && data.success) {
          let successMsg = getTranslation('bonusSuccess', 'Fantastico! 🎉 Abbiamo inviato l\'email con il PDF allegato a <strong>{email}</strong>.<br>Controlla la tua casella di posta (e anche la cartella Spam o Promozioni se non la vedi subito).');
          successMsg = successMsg.replace('{email}', safeEscape(email));
          showStatus('success', successMsg);
          form.reset();
          if (consentGroup) {
            consentGroup.classList.remove('has-error');
          }
          if (btnText) {
            btnText.textContent = getTranslation('bonusSentBtnText', 'Inviato con Successo! ✓');
          }
          btnSubmit.disabled = true;
          success = true;
          break;
        } else {
          lastError = data.error || getTranslation('bonusError', 'Si è verificato un errore durante l\'invio. Riprova tra qualche istante o scrivici a csabooks.kids@gmail.com.');
        }
      } catch (err) {
        lastError = getTranslation('bonusError', 'Si è verificato un errore di connessione. Riprova tra qualche istante o scrivici a csabooks.kids@gmail.com.');
      }
    }

    if (!success) {
      showStatus('error', lastError || getTranslation('bonusError', 'Si è verificato un errore durante l\'invio. Riprova tra qualche istante o scrivici a csabooks.kids@gmail.com.'));
      btnSubmit.disabled = false;
      if (btnText) btnText.innerHTML = originalBtnHtml;
    }
  });
}

/* ==========================================================================
   1. RILEVAMENTO LINGUA & MARKETPLACE GEOGRAFICO AUTOMATICO
   ========================================================================== */

function getDefaultMarketForLanguage(lang) {
  const marketMap = {
    it: 'it',
    en: 'us',
    de: 'de',
    fr: 'fr',
    es: 'es',
    nl: 'nl',
    pl: 'pl',
    sv: 'se',
    se: 'se',
    ja: 'jp',
    jp: 'jp'
  };
  return marketMap[lang] || 'us';
}

function detectInitialLanguage() {
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = (urlParams.get('lang') || '').toLowerCase();
  if (paramLang && I18N[paramLang]) {
    return paramLang;
  }

  try {
    const savedLang = localStorage.getItem('csabooks_lang');
    if (savedLang && I18N[savedLang]) {
      return savedLang;
    }
  } catch (e) {}

  // Heuristic based on timezone and browser languages:
  // If timezone is outside Europe/Rome and primary language is not Italian, default to foreign language or 'en'
  const tz = (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || '') : '';
  const isRomeTimezone = tz.startsWith('Europe/Rome');

  const browserLangs = navigator.languages || [navigator.language || ''];
  const primaryLang = (browserLangs[0] || '').toLowerCase().trim();

  if (!isRomeTimezone && !primaryLang.startsWith('it')) {
    if (primaryLang.startsWith('de')) return 'de';
    if (primaryLang.startsWith('fr')) return 'fr';
    if (primaryLang.startsWith('es')) return 'es';
    if (primaryLang.startsWith('nl')) return 'nl';
    if (primaryLang.startsWith('pl')) return 'pl';
    if (primaryLang.startsWith('sv') || primaryLang.startsWith('se')) return 'sv';
    if (primaryLang.startsWith('ja') || primaryLang.startsWith('jp')) return 'ja';
    return 'en';
  }

  for (const raw of browserLangs) {
    if (typeof raw !== 'string') continue;
    const lower = raw.toLowerCase().trim();

    if (lower.startsWith('it')) return 'it';
    if (lower.startsWith('de')) return 'de';
    if (lower.startsWith('fr')) return 'fr';
    if (lower.startsWith('es')) return 'es';
    if (lower.startsWith('nl')) return 'nl';
    if (lower.startsWith('pl')) return 'pl';
    if (lower.startsWith('sv') || lower.startsWith('se')) return 'sv';
    if (lower.startsWith('ja') || lower.startsWith('jp')) return 'ja';
    if (lower.startsWith('en')) return 'en';
  }

  return isRomeTimezone ? 'it' : 'en';
}

function initGeoCountryDetection() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('lang')) return;
    if (localStorage.getItem('csabooks_lang')) return;

    const cachedCountry = sessionStorage.getItem('csabooks_geo_country');
    if (cachedCountry) {
      applyGeoCountry(cachedCountry);
      return;
    }

    fetch('/api/geo')
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (!data || !data.country) return;
        var country = data.country.toUpperCase();
        try { sessionStorage.setItem('csabooks_geo_country', country); } catch (e) {}
        applyGeoCountry(country);
      })
      .catch(function() {});
  } catch(e) {}
}

function applyGeoCountry(country) {
  if (localStorage.getItem('csabooks_lang')) return;
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('lang')) return;

  if (country === 'IT') {
    if (currentLanguage !== 'it') {
      window.setLanguage('it');
    }
  } else {
    var map = { DE: 'de', AT: 'de', FR: 'fr', ES: 'es', NL: 'nl', PL: 'pl', SE: 'sv', JP: 'ja' };
    var target = map[country] || 'en';
    if (currentLanguage !== target) {
      window.setLanguage(target);
    }
  }
}

function detectUserMarket() {
  const urlParams = new URLSearchParams(window.location.search);
  const paramMarket = (urlParams.get('market') || urlParams.get('store') || '').toLowerCase();
  if (paramMarket && AMAZON_MARKETS[paramMarket]) return paramMarket;

  try {
    const saved = localStorage.getItem('csabooks_user_market');
    if (saved && AMAZON_MARKETS[saved]) return saved;
  } catch (e) {}

  const browserLangs = navigator.languages || [navigator.language || ''];
  for (const raw of browserLangs) {
    if (!raw || typeof raw !== 'string') continue;
    const l = raw.toLowerCase().trim();

    if (l === 'it' || l.startsWith('it-')) return 'it';
    if (l === 'en-gb') return 'uk';
    if (l === 'en-ie') return 'ie';
    if (l === 'en-ca' || l.startsWith('fr-ca')) return 'ca';
    if (l === 'en-au') return 'au';
    if (l === 'de' || l.startsWith('de-')) return 'de';
    if (l.startsWith('fr-be') || l.startsWith('nl-be')) return 'be';
    if (l === 'fr' || l.startsWith('fr-')) return 'fr';
    if (l === 'es-es' || l.startsWith('ca-es') || l.startsWith('gl-es') || l.startsWith('eu-es')) return 'es';
    if (l === 'nl' || l.startsWith('nl-')) return 'nl';
    if (l === 'pl' || l.startsWith('pl-')) return 'pl';
    if (l === 'sv' || l.startsWith('sv-') || l.startsWith('se-')) return 'se';
    if (l === 'ja' || l.startsWith('ja-')) return 'jp';
    if (l === 'en-us' || l === 'en') return 'us';
  }

  // Timezone check
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.startsWith('Europe/Rome')) return 'it';
    if (tz.startsWith('Europe/London')) return 'uk';
    if (tz.startsWith('Europe/Berlin')) return 'de';
    if (tz.startsWith('Europe/Paris')) return 'fr';
    if (tz.startsWith('Europe/Madrid')) return 'es';
    if (tz.startsWith('Europe/Amsterdam')) return 'nl';
    if (tz.startsWith('Europe/Warsaw')) return 'pl';
    if (tz.startsWith('Europe/Stockholm')) return 'se';
    if (tz.startsWith('Europe/Brussels')) return 'be';
    if (tz.startsWith('Europe/Dublin')) return 'ie';
    if (tz.startsWith('Asia/Tokyo')) return 'jp';
    if (tz.startsWith('Australia/')) return 'au';
    if (tz.startsWith('America/Toronto') || tz.startsWith('America/Vancouver')) return 'ca';
    if (tz.startsWith('America/')) return 'us';
  } catch (e) {}

  return 'us';
}

window.setLanguage = function(langCode) {
  if (!I18N[langCode]) return;
  currentLanguage = langCode;
  try {
    localStorage.setItem('csabooks_lang', langCode);
  } catch (e) {}

  // Sincronizza automaticamente la lingua dei libri con la lingua selezionata (it, fr, es, o en/altre)
  if (langCode === 'fr') {
    currentBookLanguage = 'fr';
    try { localStorage.setItem('csabooks_book_lang', 'fr'); } catch (e) {}
  } else if (langCode === 'es') {
    currentBookLanguage = 'es';
    try { localStorage.setItem('csabooks_book_lang', 'es'); } catch (e) {}
  } else if (langCode === 'it') {
    currentBookLanguage = 'it';
    try { localStorage.setItem('csabooks_book_lang', 'it'); } catch (e) {}
  } else {
    currentBookLanguage = 'en';
    try { localStorage.setItem('csabooks_book_lang', 'en'); } catch (e) {}
  }

  // Sincronizza automaticamente il marketplace di default con la lingua selezionata
  const marketForLang = getDefaultMarketForLanguage(langCode);
  userDetectedMarket = marketForLang;
  try {
    localStorage.setItem('csabooks_user_market', marketForLang);
  } catch (e) {}

  // Aggiorna lo store preselezionato per tutti i libri
  if (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS)) {
    BOOKS.forEach(b => {
      selectedMarketState[b.id] = marketForLang;
    });
  }
  selectedMarketState['fano'] = marketForLang;

  const url = new URL(window.location);
  url.searchParams.set('lang', langCode);
  window.history.replaceState({}, '', url);

  applyLanguage(langCode);
};

window.setBookLanguageFilter = function(filterCode) {
  if (filterCode !== 'it' && filterCode !== 'en' && filterCode !== 'fr') return;
  currentBookLanguage = filterCode;
  try {
    localStorage.setItem('csabooks_book_lang', filterCode);
  } catch (e) {}

  updateBookFilterButtons();
  renderBookCatalog(currentLanguage);
  renderCollectionsCatalog(currentLanguage);
};

/* ==========================================================================
   2. APPLICAZIONE TESTI E LOGO IN BASE ALLA LINGUA DEL SITO
   ========================================================================== */

function applyLanguage(lang) {
  const strings = I18N[lang] || I18N.it;
  try { document.documentElement.lang = lang; } catch(e) {}

  // Aggiorna bottoni lingua interfaccia (sia barra desktop che dropdown mobile)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = (btn.dataset.lang === lang);
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    if (btn.getAttribute('role') === 'option') {
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    }
  });

  // Aggiorna trigger selettore lingua mobile
  const mobileFlag = document.getElementById('lang-mobile-selected-flag');
  const mobileCode = document.getElementById('lang-mobile-selected-code');
  const LANG_FLAGS = {
    it: 'https://flagcdn.com/24x18/it.png',
    en: 'https://flagcdn.com/24x18/gb.png',
    de: 'https://flagcdn.com/24x18/de.png',
    fr: 'https://flagcdn.com/24x18/fr.png',
    es: 'https://flagcdn.com/24x18/es.png',
    nl: 'https://flagcdn.com/24x18/nl.png',
    pl: 'https://flagcdn.com/24x18/pl.png',
    sv: 'https://flagcdn.com/24x18/se.png',
    ja: 'https://flagcdn.com/24x18/jp.png'
  };
  const LANG_CODES = {
    it: 'IT', en: 'EN', de: 'DE', fr: 'FR', es: 'ES', nl: 'NL', pl: 'PL', sv: 'SE', ja: 'JP'
  };
  if (mobileFlag && LANG_FLAGS[lang]) {
    mobileFlag.src = LANG_FLAGS[lang];
    mobileFlag.alt = (LANG_CODES[lang] || lang).toUpperCase();
  }
  if (mobileCode && LANG_CODES[lang]) {
    mobileCode.textContent = LANG_CODES[lang];
  }

  // Chiudi dropdown mobile se aperto
  const langMobileDropdown = document.getElementById('lang-mobile-dropdown');
  const langMobileSelect = document.getElementById('lang-mobile-select');
  const langMobileTrigger = document.getElementById('lang-mobile-trigger');
  if (langMobileDropdown) langMobileDropdown.classList.remove('show');
  if (langMobileSelect) langMobileSelect.classList.remove('open');
  if (langMobileTrigger) langMobileTrigger.setAttribute('aria-expanded', 'false');

  // Aggiorna logo collana in base alla lingua (Italiano vs Inglese/Internazionale)
  const logoImg = document.getElementById('series-logo-img');
  if (logoImg) {
    if (lang === 'it') {
      logoImg.src = 'assets/construction-site-adventures/Logo.ITA.v2.png';
      logoImg.alt = 'Le Avventure del Cantiere - Logo Collana';
    } else {
      logoImg.src = 'assets/construction-site-adventures/Logo.ENG.v2.png';
      logoImg.alt = 'Construction Site Adventures - Series Logo';
    }
  }

  // Hero Banner Localizzato
  setText('hero-title', strings.heroTitle);
  setText('hero-subtitle', strings.heroSubtitle);
  const heroBannerImg = document.getElementById('hero-banner-img');
  if (heroBannerImg && strings.heroBannerAlt) {
    heroBannerImg.alt = strings.heroBannerAlt;
  }
  updateHeroCarouselTranslations(lang);
  updateReviewsTranslations(lang);

  // Testi Filtri Libri Secondari
  setText('filter-text-all', strings.filterAll);
  setText('filter-text-it', strings.filterIt);
  setText('filter-text-en', strings.filterEn);
  setText('filter-text-fr', strings.filterFr);
  updateBookFilterButtons();

  // Footer
  setText('footer-about-text', strings.footerAbout);
  setText('footer-copyright-text', strings.copyright);
  setText('footer-tagline-text', strings.footerTagline || 'Storie per bambini, nate in famiglia e cresciute con la fantasia.');
  setText('footer-mission-text', strings.footerMission || 'Libri illustrati pensati per accendere la curiosità e condividere momenti speciali tra genitori e figli.');
  setText('footer-series-title', strings.footerSeriesTitle || strings.navSeries || 'Collana');
  setText('footer-nav-title', strings.footerExploreTitle || 'Esplora');
  setText('footer-contact-title', strings.footerFollowTitle || 'Seguici');

  const footerSeriesLogo = document.getElementById('footer-series-logo');
  if (footerSeriesLogo) {
    if (lang === 'it') {
      footerSeriesLogo.src = 'assets/construction-site-adventures/Logo.ITA.v2.png';
      footerSeriesLogo.alt = 'Le Avventure del Cantiere';
    } else {
      footerSeriesLogo.src = 'assets/construction-site-adventures/Logo.ENG.v2.png';
      footerSeriesLogo.alt = 'Construction Site Adventures';
    }
  }

  // Navigation Links (Header & Footer)
  setText('nav-link-series', strings.navSeries || 'Collana');
  setText('nav-link-books', strings.navBooks || 'Libri');
  setText('nav-link-characters', strings.navCharacters || 'Personaggi');
  setText('nav-link-values', strings.navValues || 'Valori');
  setText('nav-link-reviews', strings.navReviews || 'Recensioni');
  setText('nav-link-about', strings.navAbout || 'Chi siamo');
  setText('nav-link-coloring', strings.navColoring || 'Da colorare');

  setText('footer-link-series', strings.navSeries || 'Collana');
  setText('footer-link-books', strings.navBooks || 'Libri');
  setText('footer-link-characters', strings.navCharacters || 'Personaggi');
  setText('footer-link-values', strings.navValues || 'Valori');
  setText('footer-link-reviews', strings.navReviews || 'Recensioni');
  setText('footer-link-about', strings.navAbout || 'Chi siamo');
  setText('footer-link-coloring', strings.navColoring || 'Da colorare');

  // Homepage Sezione "Storytime" (se presente su index.html)
  renderStorytimeSection(lang);

  // Link Spotify della Collana (Topbar e Footer)
  updateSeriesSpotifyLinks(lang);

  // Homepage Sezione "La Collana" (se presente su index.html)
  if (document.getElementById('series-section-title')) {
    const seriesLogo = document.getElementById('series-section-logo');
    if (seriesLogo) {
      if (lang === 'it') {
        seriesLogo.src = 'assets/construction-site-adventures/Logo.ITA.v2.png';
        seriesLogo.alt = 'Le Avventure del Cantiere - Logo Collana';
      } else {
        seriesLogo.src = 'assets/construction-site-adventures/Logo.ENG.v2.png';
        seriesLogo.alt = 'Construction Site Adventures - Series Logo';
      }
    }
    setText('series-section-title', strings.seriesSectionTitle || 'La Collana');
    setText('series-lead-text', strings.charactersHeroDesc);
    setText('series-chars-intro', strings.seriesCharsIntro);
    setText('series-chars-cta-text', strings.seriesCharsCta);
  }

  // Homepage Sezione "I Libri"
  if (document.getElementById('books-section-title')) {
    setText('books-section-title', strings.booksSectionTitle || 'I Libri');
    setText('books-section-subtitle', strings.booksSectionSubtitle);
  }

  // Homepage Sezione "Valori"
  if (document.getElementById('values-section-title')) {
    setText('values-section-title', strings.valuesSectionTitle || 'Valori');
    setText('values-section-subtitle', strings.valuesSectionSubtitle);
    setText('values-kids-title', strings.valuesKidsTitle || 'Perché piace ai bambini');
    setText('values-kids-item-1', strings.valuesKids1);
    setText('values-kids-item-2', strings.valuesKids2);
    setText('values-kids-item-3', strings.valuesKids3);
    setText('values-kids-item-4', strings.valuesKids4);
    setText('values-kids-item-5', strings.valuesKids5);
    setText('values-kids-item-6', strings.valuesKids6);

    setText('values-parents-title', strings.valuesParentsTitle || 'Perché piace ai genitori');
    setText('values-parents-item-1', strings.valuesParents1);
    setText('values-parents-item-2', strings.valuesParents2);
    setText('values-parents-item-3', strings.valuesParents3);
    setText('values-parents-item-4', strings.valuesParents4);
    setText('values-parents-item-5', strings.valuesParents5);
    setText('values-parents-item-6', strings.valuesParents6);
  }

  // Characters Page (se presente su characters.html)
  if (document.getElementById('characters-section-title') || document.getElementById('characters-hero-title')) {
    const charLogoImg = document.getElementById('collection-hero-logo');
    if (charLogoImg) {
      if (lang === 'it') {
        charLogoImg.src = 'assets/construction-site-adventures/Logo.ITA.v2.png';
        charLogoImg.alt = 'Le Avventure del Cantiere - Logo Collana';
      } else {
        charLogoImg.src = 'assets/construction-site-adventures/Logo.ENG.v2.png';
        charLogoImg.alt = 'Construction Site Adventures - Series Logo';
      }
    }

    setText('characters-hero-title', strings.charactersPageTitle);
    setText('characters-hero-desc', strings.charactersHeroDesc);

    setText('characters-values-title', strings.charactersValuesTitle);
    setText('characters-values-subtitle', strings.charactersValuesSubtitle);
    setText('value-1-title', strings.value1Title);
    setText('value-1-desc', strings.value1Desc);
    setText('value-2-title', strings.value2Title);
    setText('value-2-desc', strings.value2Desc);
    setText('value-3-title', strings.value3Title);
    setText('value-3-desc', strings.value3Desc);
    setText('value-4-title', strings.value4Title);
    setText('value-4-desc', strings.value4Desc);

    setText('characters-section-title', strings.charactersSectionTitle);
    setText('characters-section-subtitle', strings.charactersSectionSubtitle);

    // Benny
    setText('character-name-benny', strings.charBennyName);
    setText('character-role-benny', strings.charBennyRole);
    setText('character-desc-benny', strings.charBennyDesc);
    const imgBenny = document.getElementById('character-img-benny');
    if (imgBenny && strings.charBennyAlt) imgBenny.alt = strings.charBennyAlt;

    // Bruno
    setText('character-name-bruno', strings.charBrunoName);
    setText('character-role-bruno', strings.charBrunoRole);
    setText('character-desc-bruno', strings.charBrunoDesc);
    const imgBruno = document.getElementById('character-img-bruno');
    if (imgBruno && strings.charBrunoAlt) imgBruno.alt = strings.charBrunoAlt;

    // Leo
    setText('character-name-leo', strings.charLeoName);
    setText('character-role-leo', strings.charLeoRole);
    setText('character-desc-leo', strings.charLeoDesc);
    const imgLeo = document.getElementById('character-img-leo');
    if (imgLeo && strings.charLeoAlt) imgLeo.alt = strings.charLeoAlt;

    // Nina
    setText('character-name-nina', strings.charNinaName);
    setText('character-role-nina', strings.charNinaRole);
    setText('character-desc-nina', strings.charNinaDesc);
    const imgNina = document.getElementById('character-img-nina');
    if (imgNina && strings.charNinaAlt) imgNina.alt = strings.charNinaAlt;

    // Rino
    setText('character-name-rino', strings.charRinoName);
    setText('character-role-rino', strings.charRinoRole);
    setText('character-desc-rino', strings.charRinoDesc);
    const imgRino = document.getElementById('character-img-rino');
    if (imgRino && strings.charRinoAlt) imgRino.alt = strings.charRinoAlt;

    // Rudy (se presente)
    setText('character-name-rudy', strings.charRudyName);
    setText('character-role-rudy', strings.charRudyRole);
    setText('character-desc-rudy', strings.charRudyDesc);
    const imgRudy = document.getElementById('character-img-rudy');
    if (imgRudy && strings.charRudyAlt) imgRudy.alt = strings.charRudyAlt;

    setText('characters-cta-title', strings.charactersCtaTitle);
    setText('characters-cta-desc', strings.charactersCtaDesc);
    setText('characters-cta-btn-text', strings.charactersCtaBtn);

    if (strings.charactersMetaTitle) {
      document.title = strings.charactersMetaTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && strings.charactersMetaDesc) {
      metaDesc.setAttribute('content', strings.charactersMetaDesc);
    }
  }


  // Fano Page (se presente su fano.html)
  if (document.getElementById('fano-page-main')) {
    const fanoAuthorEl = document.getElementById('fano-author-badge');
    if (fanoAuthorEl) {
      fanoAuthorEl.textContent = strings.fanoAuthorBadge || 'Di Marco Salucci';
      fanoAuthorEl.setAttribute('href', `about.html?lang=${encodeURIComponent(lang)}`);
    }
    setText('fano-title', strings.fanoTitle || "Fano col naso all'insù");
    setText('fano-subtitle', strings.fanoSubtitle || 'La città di Vitruvio da scoprire e colorare');
    setText('fano-badge-feature', strings.fanoBadgeFeature || '40+ disegni, giochi e attività creative');
    setText('fano-age-hint', strings.fanoAgeHint || 'Perfetto per bambini dai 5 ai 10 anni');
    setText('fano-hero-cta-text', strings.fanoHeroCta || 'Scopri il libro su Amazon');
    setText('fano-story-heading', strings.fanoStoryHeading || 'Un viaggio speciale alla scoperta di Fano… tra storia, colori e curiosità!');
    setText('fano-story-p1', strings.fanoStoryP1);
    setText('fano-story-p2', strings.fanoStoryP2);
    setText('fano-story-p3', strings.fanoStoryP3);
    setText('fano-story-p4', strings.fanoStoryP4);
    setText('fano-benefits-section-title', strings.fanoBenefitsSectionTitle || 'Perché scegliere questo libro');
    setText('fano-benefits-section-subtitle', strings.fanoBenefitsSectionSubtitle || "Un'esperienza coinvolgente pensata per stimolare la fantasia dei più piccoli e rassicurare i genitori.");
    setText('fano-inside-title', strings.fanoInsideTitle || 'Dentro il libro');
    setText('fano-inside-subtitle', strings.fanoInsideSubtitle || 'Pagine da colorare ricche di dettagli, monumenti storici e tradizioni di Fano.');
    setText('fano-activities-title', strings.fanoActivitiesTitle || 'Non solo da colorare');
    setText('fano-activities-subtitle', strings.fanoActivitiesSubtitle || 'Nel libro trovi anche attività creative per conoscere Fano giocando.');
    setText('fano-colored-title', strings.fanoColoredTitle || 'Guarda come possono prendere vita');
    setText('fano-colored-subtitle', strings.fanoColoredSubtitle || 'Una dimostrazione di come le illustrazioni in bianco e nero possono trasformarsi con i colori e la fantasia di ogni bambino.');
    setText('fano-kids-title', strings.fanoKidsTitle || 'Perché i bambini lo ameranno');
    setText('fano-kids-point-1', strings.fanoKidsPoint1);
    setText('fano-kids-point-2', strings.fanoKidsPoint2);
    setText('fano-kids-point-3', strings.fanoKidsPoint3);
    setText('fano-parents-title', strings.fanoParentsTitle || 'Perché piace ai genitori');
    setText('fano-parents-point-1', strings.fanoParentsPoint1);
    setText('fano-parents-point-2', strings.fanoParentsPoint2);
    setText('fano-parents-point-3', strings.fanoParentsPoint3);
    setText('fano-occasion-note', strings.fanoOccasionNote || 'Per casa, scuola, vacanze o come ricordo speciale di Fano e delle Marche.');
    setText('fano-reviews-section-title', strings.fanoReviewsSectionTitle || 'Cosa dicono i lettori su Amazon');
    setText('fano-reviews-section-subtitle', strings.fanoReviewsSectionSubtitle || 'Recensioni autentiche e verificate da chi ha già scoperto il libro');
    setText('fano-final-title', strings.fanoFinalTitle || 'Scopri Fano, colora la sua storia e crea la tua avventura!');
    setText('fano-final-cta-text', strings.fanoFinalCta || 'Scopri il libro su Amazon');
    setText('fano-origin-note', strings.fanoOriginNote || 'Fano vista con gli occhi di chi la conosce e la ama');
    setText('fano-pill-front', strings.fanoCoverFront || 'Fronte');
    setText('fano-pill-back', strings.fanoCoverBack || 'Retro');

    // Localize Fano reviews
    setText('fano-review-text-1', `"${strings.fanoReview1Text || 'Bellissimo! Il primo libro da colorare e con attività sulla città di Fano!'}"`);
    setText('fano-review-text-2', `"${strings.fanoReview2Text || 'Davvero bellissimo, ben fatto e divertente!<br />Unisce l’arte del colorare insieme ai propri figli, con la scoperta del territorio.<br />Inoltre sono presenti anche quiz da colorare e risolvere!<br />Non so se lo adoro di più io o mi figlio che ha subito iniziarlo a colorarlo tutto!!<br />Super consigliato!!'}"`);
    document.querySelectorAll('.fano-rating-label').forEach(el => {
      el.textContent = strings.reviewsRatingLabel || 'Valutazione: ';
    });
    document.querySelectorAll('.fano-amazon-source').forEach(el => {
      el.textContent = strings.reviewsAmazonSource || 'Recensione Amazon';
    });

    // Update Amazon marketplace and links for Fano
    renderFanoMarketSelector(lang);

    if (strings.fanoMetaTitle) {
      document.title = strings.fanoMetaTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && strings.fanoMetaDesc) {
      metaDesc.setAttribute('content', strings.fanoMetaDesc);
    }
  }

  // About Page (se presente su about.html)
  if (document.getElementById('about-page-title')) {
    setText('about-page-title', strings.aboutPageTitle);
    setText('about-author-role', strings.aboutAuthorRole);
    setText('about-bio-p1', strings.aboutBioP1);
    setText('about-bio-p2', strings.aboutBioP2);
    setText('about-story-title', strings.aboutStoryTitle);
    setText('about-bio-p3', strings.aboutBioP3);
    setText('about-bio-family', strings.aboutBioFamily);
    setText('about-origin-title', strings.aboutOriginTitle);
    setText('about-origin-subtitle', strings.aboutOriginSubtitle);
    setText('about-inspiration-text', strings.aboutInspirationText);
    setText('about-bio-p4', strings.aboutBioP4);
    setText('about-reading-title', strings.aboutReadingTitle);
    setText('about-reading-subtitle', strings.aboutReadingSubtitle);
    setText('about-bio-p5', strings.aboutBioP5);
    setText('about-closing-text', strings.aboutClosingText);
    setText('about-cta-btn-text', strings.aboutCtaBtn);

    const portraitImg = document.getElementById('about-portrait-img');
    if (portraitImg && strings.aboutAuthorRole) {
      portraitImg.alt = `Marco Salucci - ${strings.aboutAuthorRole}`;
    }

    if (strings.aboutMetaTitle) {
      document.title = strings.aboutMetaTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && strings.aboutMetaDesc) {
      metaDesc.setAttribute('content', strings.aboutMetaDesc);
    }
  }

  // Bonus Landing Page (supporto automatico Volume 1 e Volume 2)
  const bonusMainEl = document.getElementById('bonus-page-main');
  if (bonusMainEl) {
    const isVol2 = (bonusMainEl.dataset.volume === '2') ||
                   (document.getElementById('bonus-email-form')?.dataset.volume === '2') ||
                   (typeof window !== 'undefined' && window.location && window.location.pathname.includes('vol2'));

    setText('bonus-badge-text', strings.bonusBadgeText || 'Regalo speciale per i lettori');

    let bonusTitleText = strings.bonusTitle;
    let bonusLeadText = strings.bonusLead;
    let bonusFeat2DescText = strings.bonusFeat2Desc;
    let bonusMetaTitleText = strings.bonusMetaTitle;
    let bonusMetaDescText = strings.bonusMetaDesc;
    let bonusCoverAltText = strings.bonusCoverAlt;

    if (isVol2) {
      if (bonusTitleText) {
        bonusTitleText = bonusTitleText.replace(/Vol\.\s*1/gi, 'Vol. 2')
                                       .replace(/Volume\s*1/gi, 'Volume 2')
                                       .replace(/第1巻/g, '第2巻')
                                       .replace(/Samlingsvolym\s*1/gi, 'Samlingsvolym 2');
      }
      if (bonusLeadText) {
        bonusLeadText = bonusLeadText.replace('la nostra raccolta', 'la nostra seconda raccolta')
                                     .replace('our story collection', 'our second story collection')
                                     .replace('unsere Geschichtensammlung', 'unsere zweite Geschichtensammlung')
                                     .replace('notre recueil d\'histoires', 'notre deuxième recueil d\'histoires')
                                     .replace('nuestra colección de cuentos', 'nuestra segunda colección de cuentos');
      }
      if (bonusFeat2DescText) {
        if (lang === 'it') {
          bonusFeat2DescText = "Nina la betoniera, Benny l'escavatore, Rino il rullo, Leo la gru e tutti gli amici ti aspettano per prendere vita con i tuoi colori.";
        } else if (lang === 'en') {
          bonusFeat2DescText = "Nina the cement mixer, Benny the excavator, Rino the roller, Leo the crane, and all their friends are waiting to come to life with your colors.";
        } else if (lang === 'fr') {
          bonusFeat2DescText = "Nina la bétonnière, Benny l'excavateur, Rino le rouleau compresseur, Léo la grue et tous les amis vous attendent pour prendre vie avec vos couleurs.";
        } else if (lang === 'de') {
          bonusFeat2DescText = "Betonmischerin Nina, Bagger Benny, Walze Rino, Kran Leo und alle Freunde warten darauf, mit deinen Farben lebendig zu werden.";
        } else if (lang === 'es') {
          bonusFeat2DescText = "Nina la hormigonera, Benny la excavadora, Rino el rodillo, Leo la grúa y todos los amigos te esperan para cobrar vida con tus colores.";
        }
      }
      if (bonusMetaTitleText) {
        bonusMetaTitleText = bonusMetaTitleText.replace(/Vol\.\s*1/gi, 'Vol. 2')
                                               .replace(/Volume\s*1/gi, 'Volume 2')
                                               .replace(/第1巻/g, '第2巻');
      }
      if (bonusMetaDescText) {
        bonusMetaDescText = bonusMetaDescText.replace(/Vol\.\s*1/gi, 'Vol. 2')
                                             .replace(/Volume\s*1/gi, 'Volume 2')
                                             .replace(/第1巻/g, '第2巻');
      }
      if (bonusCoverAltText) {
        bonusCoverAltText = bonusCoverAltText.replace(/Vol\.\s*1/gi, 'Vol. 2')
                                             .replace(/Volume\s*1/gi, 'Volume 2')
                                             .replace(/第1巻/g, '第2巻');
      }
    }

    const bonusTitleEl = document.getElementById('bonus-title');
    if (bonusTitleEl && bonusTitleText) {
      bonusTitleEl.innerHTML = bonusTitleText;
    }
    if (bonusLeadText) {
      setText('bonus-lead', bonusLeadText);
    }

    // Form elementi e campi
    setText('bonus-form-badge', strings.bonusFormBadge || '📩 Ricevi il regalo via email');
    setText('bonus-form-title', strings.bonusFormTitle || 'Compila per ricevere subito il PDF con i disegni');
    setText('bonus-form-desc', strings.bonusFormDesc || 'Inserisci il tuo nome e la tua email: ti invieremo immediatamente il file PDF ad alta risoluzione in allegato, pronto per essere stampato.');
    setText('bonus-first-name-label', strings.bonusFirstNameLabel || 'Nome *');
    setText('bonus-last-name-label', strings.bonusLastNameLabel || 'Cognome *');
    setText('bonus-email-label', strings.bonusEmailLabel || 'La tua Email *');
    setText('bonus-consent-text', strings.bonusConsentText);
    setText('bonus-submit-btn-text', strings.bonusSubmitBtnText || 'Invia i Disegni alla mia Email 🎨');
    setText('bonus-privacy-text', strings.bonusPrivacyText || 'I tuoi dati sono al sicuro. Riceverai solo il file PDF richiesto e le novità della collana. Zero spam.');

    const firstInput = document.getElementById('bonus-first-name');
    if (firstInput && strings.bonusFirstPlaceholder) {
      firstInput.placeholder = strings.bonusFirstPlaceholder;
    }
    const lastInput = document.getElementById('bonus-last-name');
    if (lastInput && strings.bonusLastPlaceholder) {
      lastInput.placeholder = strings.bonusLastPlaceholder;
    }
    const emailInput = document.getElementById('bonus-email');
    if (emailInput && strings.bonusEmailPlaceholder) {
      emailInput.placeholder = strings.bonusEmailPlaceholder;
    }

    setText('bonus-btn-label', strings.bonusBtnLabel || 'Scarica il PDF con i Disegni da Colorare');
    setText('bonus-btn-sublabel', strings.bonusBtnSublabel || 'PDF ad alta risoluzione • Pronto per la stampa');
    setText('bonus-note-text', strings.bonusNote || 'File PDF sicuro • Scaricabile e stampabile ogni volta che desideri');

    setText('bonus-feat1-title', strings.bonusFeat1Title || 'Stampa a casa');
    setText('bonus-feat1-desc', strings.bonusFeat1Desc);
    setText('bonus-feat2-title', strings.bonusFeat2Title || 'Tutti i personaggi');
    setText('bonus-feat2-desc', bonusFeat2DescText || strings.bonusFeat2Desc);
    setText('bonus-feat3-title', strings.bonusFeat3Title || 'Divertimento senza schermi');
    setText('bonus-feat3-desc', strings.bonusFeat3Desc);

    const bonusCoverImg = document.getElementById('bonus-cover-img');
    if (bonusCoverImg) {
      if (isVol2) {
        bonusCoverImg.src = (lang === 'it')
          ? 'books/csa-vol2/it/cover.png'
          : ((lang === 'fr') ? 'books/csa-vol2/fr/cover.png' : 'books/csa-vol2/en/cover.png');
      } else {
        if (lang === 'it') {
          bonusCoverImg.src = 'books/csa-vol1/it/cover.png';
        } else if (lang === 'fr') {
          bonusCoverImg.src = 'books/csa-vol1/fr/cover.png';
        } else if (lang === 'es') {
          bonusCoverImg.src = 'books/csa-vol1/es/cover.png';
        } else {
          bonusCoverImg.src = 'books/csa-vol1/en/cover.png';
        }
      }
      if (bonusCoverAltText) {
        bonusCoverImg.alt = bonusCoverAltText;
      }
    }

    if (bonusMetaTitleText) {
      document.title = bonusMetaTitleText;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && bonusMetaDescText) {
      metaDesc.setAttribute('content', bonusMetaDescText);
    }
  }

  // Pagina Episodio Singolo (Audio & Video)
  const episodeMainEl = document.getElementById('episode-page-main');
  if (episodeMainEl) {
    updateEpisodePage(lang);
  }

  // Cantiere page: Raccolta Volume 1 & Volume 2 cards cover & languages badge
  const cantiereHeroImg1 = document.getElementById('csa-cantiere-hero-img1');
  if (cantiereHeroImg1) {
    if (lang === 'it') {
      cantiereHeroImg1.src = 'books/csa-vol1/it/cover.png';
      cantiereHeroImg1.alt = 'Raccolta Volume 1 - Le Avventure del Cantiere';
    } else if (lang === 'fr') {
      cantiereHeroImg1.src = 'books/csa-vol1/fr/cover.png';
      cantiereHeroImg1.alt = 'Recueil Volume 1 - Les Aventures du Chantier';
    } else if (lang === 'es') {
      cantiereHeroImg1.src = 'books/csa-vol1/es/cover.png';
      cantiereHeroImg1.alt = 'Colección Volumen 1 - Las Aventuras de la Obra';
    } else {
      cantiereHeroImg1.src = 'books/csa-vol1/en/cover.png';
      cantiereHeroImg1.alt = 'Collection Volume 1 - Construction Site Adventures';
    }
  }

  const cantiereVol1Img = document.getElementById('csa-cantiere-vol1-card-img');
  if (cantiereVol1Img) {
    if (lang === 'it') {
      cantiereVol1Img.src = 'books/csa-vol1/it/cover.png';
      cantiereVol1Img.alt = 'Raccolta Vol. 1 - Le Avventure del Cantiere';
    } else if (lang === 'fr') {
      cantiereVol1Img.src = 'books/csa-vol1/fr/cover.png';
      cantiereVol1Img.alt = 'Recueil Vol. 1 - Les Aventures du Chantier';
    } else if (lang === 'es') {
      cantiereVol1Img.src = 'books/csa-vol1/es/cover.png';
      cantiereVol1Img.alt = 'Colección Vol. 1 - Las Aventuras de la Obra';
    } else {
      cantiereVol1Img.src = 'books/csa-vol1/en/cover.png';
      cantiereVol1Img.alt = 'Collection Vol. 1 - Construction Site Adventures';
    }
  }
  const cantiereVol1Langs = document.getElementById('csa-cantiere-vol1-langs');
  if (cantiereVol1Langs) {
    cantiereVol1Langs.textContent = (lang === 'it') ? 'IT • EN • FR • ES' : ((lang === 'fr') ? 'FR • EN • IT • ES' : ((lang === 'es') ? 'ES • IT • EN • FR' : 'EN • FR • IT • ES'));
  }
  const cantiereVol1Buy = document.getElementById('csa-cantiere-vol1-buy');
  if (cantiereVol1Buy) {
    cantiereVol1Buy.href = (lang === 'it') ? 'https://www.amazon.it/dp/B0HN4QMLV1' : ((lang === 'fr') ? 'https://www.amazon.fr/dp/B0HSC66326' : ((lang === 'es') ? 'https://www.amazon.es/dp/B0HTRF1HLG' : 'https://www.amazon.com/dp/B0HR9DZ64D'));
  }

  const cantiereHeroImg2 = document.getElementById('csa-cantiere-hero-img2');
  if (cantiereHeroImg2) {
    cantiereHeroImg2.src = (lang === 'it') ? 'books/csa-vol2/it/cover.png' : ((lang === 'fr') ? 'books/csa-vol2/fr/cover.png' : 'books/csa-vol2/en/cover.png');
    cantiereHeroImg2.alt = (lang === 'it') ? 'Raccolta Volume 2' : ((lang === 'fr') ? 'Recueil Volume 2' : 'Collection Volume 2');
  }
  const cantiereVol2Img = document.getElementById('csa-cantiere-vol2-card-img');
  if (cantiereVol2Img) {
    if (lang === 'it') {
      cantiereVol2Img.src = 'books/csa-vol2/it/cover.png';
      cantiereVol2Img.alt = 'Raccolta Vol. 2 - Le Avventure del Cantiere';
    } else if (lang === 'fr') {
      cantiereVol2Img.src = 'books/csa-vol2/fr/cover.png';
      cantiereVol2Img.alt = 'Recueil Vol. 2 - Les Aventures du Chantier';
    } else {
      cantiereVol2Img.src = 'books/csa-vol2/en/cover.png';
      cantiereVol2Img.alt = 'Collection Vol. 2 - Construction Site Adventures';
    }
  }
  const cantiereVol2Langs = document.getElementById('csa-cantiere-vol2-langs');
  if (cantiereVol2Langs) {
    cantiereVol2Langs.textContent = (lang === 'it') ? 'IT • EN' : ((lang === 'fr') ? 'FR (Bientôt) • EN • IT' : 'EN • IT');
  }
  const cantiereVol2Buy = document.getElementById('csa-cantiere-vol2-buy');
  if (cantiereVol2Buy) {
    if (lang === 'fr') {
      cantiereVol2Buy.removeAttribute('href');
      cantiereVol2Buy.setAttribute('aria-disabled', 'true');
      cantiereVol2Buy.classList.add('is-disabled');
      cantiereVol2Buy.innerHTML = `<span>Bientôt disponible</span>`;
    } else {
      cantiereVol2Buy.classList.remove('is-disabled');
      cantiereVol2Buy.removeAttribute('aria-disabled');
      cantiereVol2Buy.href = (lang === 'it') ? 'https://www.amazon.it/dp/B0HRYHGF5K' : 'https://www.amazon.com/dp/B0HRYHGF5K';
      cantiereVol2Buy.innerHTML = `<span data-i18n="featured.buyAmazon">${(lang === 'it') ? 'Acquista su Amazon' : 'Buy on Amazon'}</span>`;
    }
  }

  renderBookCatalog(lang);
  renderCollectionsCatalog(lang);
}

function updateBookFilterButtons() {
  document.querySelectorAll('.book-filters .filter-btn').forEach(btn => {
    const isAct = (btn.dataset.bookLang === currentBookLanguage);
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
  });

  if (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS)) {
    const countItEl = document.querySelector('.filter-btn[data-book-lang="it"] .filter-count');
    const countEnEl = document.querySelector('.filter-btn[data-book-lang="en"] .filter-count');
    const countFrEl = document.querySelector('.filter-btn[data-book-lang="fr"] .filter-count');
    if (countItEl) {
      countItEl.textContent = BOOKS.filter(b => b.collection === 'construction-site' && b.languageCode === 'it').length;
    }
    if (countEnEl) {
      countEnEl.textContent = BOOKS.filter(b => b.collection === 'construction-site' && b.languageCode === 'en').length;
    }
    if (countFrEl) {
      countFrEl.textContent = BOOKS.filter(b => b.collection === 'construction-site' && b.languageCode === 'fr').length;
    }
  }
}

function setText(elementId, text) {
  const el = document.getElementById(elementId);
  if (el) el.innerHTML = text;
}

/* ==========================================================================
   3. ASIN & RISOLUZIONE URL AMAZON
   ========================================================================== */

function getBookAsin(book) {
  if (!book) return '';
  if (book.asin) return book.asin.trim();
  if (book.amazon && typeof book.amazon === 'object') {
    return book.amazon.com || book.amazon.it || book.amazon.co_uk || Object.values(book.amazon)[0] || '';
  }
  return '';
}

function getBookUrlForMarket(book, marketKey) {
  const asin = getBookAsin(book);
  const key = (marketKey === 'com') ? 'us' : marketKey;
  const market = AMAZON_MARKETS[key] || AMAZON_MARKETS.us;
  if (asin) {
    return `https://www.${market.domain}/dp/${asin}`;
  }
  return '#';
}

function getBookInitialMarket(bookId) {
  if (selectedMarketState[bookId] && AMAZON_MARKETS[selectedMarketState[bookId]]) {
    return selectedMarketState[bookId];
  }
  return userDetectedMarket || 'us';
}

/* ==========================================================================
   3.5 RENDERING SEZIONE STORYTIME SLIDER (HOMEPAGE)
   ========================================================================== */

const storytimeSliderState = {
  items: [],
  currentIndex: 0,
  timer: null,
  intervalMs: 7000,
  isPaused: false,
  touchStartX: 0,
  touchEndX: 0,
  initialized: false
};

function renderStorytimeSection(lang) {
  const section = document.getElementById('storytime');
  const track = document.getElementById('storytime-slider-track');
  const indicators = document.getElementById('storytime-slider-indicators');
  const prevBtn = document.getElementById('storytime-slider-prev');
  const nextBtn = document.getElementById('storytime-slider-next');

  if (!section || !track) return;

  const strings = I18N[lang] || I18N.it;
  const items = (typeof getStorytimeItems === 'function')
    ? getStorytimeItems(lang)
    : ((typeof STORYTIME_ITEMS !== 'undefined') ? STORYTIME_ITEMS.filter(s => s.language === lang && s.youtubeUrl) : []);

  if (!items || items.length === 0) {
    section.style.display = 'none';
    return;
  }
  section.style.display = '';
  track.style.display = 'flex';
  track.style.flexDirection = 'row';
  track.style.flexWrap = 'nowrap';
  track.style.alignItems = 'stretch';
  track.style.width = '100%';

  storytimeSliderState.items = items;
  storytimeSliderState.currentIndex = 0; // Il più nuovo (Leo nel caso italiano) appare per primo!

  const total = items.length;
  const jumpLabel = (lang === 'it') 
    ? "Vai al libro nel catalogo" 
    : (lang === 'fr' ? "Voir le livre dans le catalogue" : "View book in catalog");
  const newBadgeLabel = strings.storytimeNewBadge || 'NOVITÀ';
  const newPillLabel = strings.storytimeNewPill || 'NUOVO VIDEO';
  const ctaYtLabel = strings.storytimeCtaYoutube || strings.storytimeCta || 'Guarda su YouTube';
  const ctaSpLabel = strings.storytimeCtaSpotify || 'Ascolta su Spotify';

  // Render delle slide
  track.innerHTML = items.map((item, idx) => {
    const isActive = idx === 0;
    const isPriority = idx === 0;
    const newBadgeHtml = item.isNew 
      ? `<span class="storytime-badge-new">${escapeHtml(newBadgeLabel)}</span>` 
      : '';
    const newPillHtml = item.isNew 
      ? `<span class="storytime-pill-new">${escapeHtml(newPillLabel)}</span>` 
      : '';

    const effectiveYoutubeUrl = (typeof getStorytimeYoutubeUrl === 'function')
      ? getStorytimeYoutubeUrl(item)
      : (item.youtubeUrl || null);

    const effectiveSpotifyUrl = (typeof getStorytimeSpotifyUrl === 'function')
      ? getStorytimeSpotifyUrl(item)
      : (item.spotifyUrl || null);

    const youtubeBtnHtml = effectiveYoutubeUrl ? `
      <a href="${escapeHtml(effectiveYoutubeUrl)}" target="_blank" rel="noopener noreferrer" class="storytime-cta-btn storytime-cta-youtube" title="${escapeHtml(ctaYtLabel)}">
        <svg class="storytime-cta-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
        <span>${escapeHtml(ctaYtLabel)}</span>
      </a>
    ` : '';

    const spotifyBtnHtml = effectiveSpotifyUrl ? `
      <a href="${escapeHtml(effectiveSpotifyUrl)}" target="_blank" rel="noopener noreferrer" class="storytime-cta-btn storytime-cta-spotify" title="${escapeHtml(ctaSpLabel)}">
        <svg class="storytime-cta-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 4-1 7.4-.5 10.3 1.2.3.2.4.6.3.8zm1.5-3.3c-.3.4-.8.5-1.2.3-3-1.8-7.5-2.4-11-1.3-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 4.1-1.2 9.1-.6 12.4 1.5.4.2.5.7.3 1zm.1-3.4c-3.6-2.1-9.5-2.3-12.9-1.3-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 4-1.2 10.5-1 14.6 1.5.5.3.6.9.3 1.4-.3.5-.9.6-1.3.3z"/>
        </svg>
        <span>${escapeHtml(ctaSpLabel)}</span>
      </a>
    ` : '';

    const bookId = item.bookId || item.id;

    return `
      <div class="storytime-slide ${isActive ? 'active' : ''}" data-index="${idx}" role="group" aria-roledescription="slide" aria-label="${idx + 1} di ${total}" ${isActive ? '' : 'aria-hidden="true"'} style="flex: 0 0 100% !important; min-width: 100% !important; max-width: 100% !important; width: 100% !important; flex-shrink: 0 !important; box-sizing: border-box;">
        <div class="storytime-card">
          <div class="storytime-media-col">
            <div 
              class="storytime-cover-frame" 
              role="button" 
              tabindex="0" 
              onclick="jumpToStorytimeBook('${escapeHtml(bookId)}')" 
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();jumpToStorytimeBook('${escapeHtml(bookId)}');}" 
              aria-label="${escapeHtml(item.title)} - ${escapeHtml(jumpLabel)}" 
              title="${escapeHtml(item.title)} - ${escapeHtml(jumpLabel)}"
            >
              <img 
                src="${escapeHtml(item.cover)}" 
                alt="${escapeHtml(item.title)} - Storytime" 
                class="storytime-cover-img" 
                ${isPriority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}
              />
              ${newBadgeHtml}
            </div>
          </div>
          <div class="storytime-content-col">
            <div class="storytime-eyebrow-wrapper">
              <div class="storytime-eyebrow">${escapeHtml(item.eyebrow || strings.storytimeEyebrow || 'STORYTIME')}</div>
              ${newPillHtml}
            </div>
            <h2 class="storytime-title">${escapeHtml(item.title)}</h2>
            <p class="storytime-desc">${escapeHtml(item.description)}</p>
            <div class="storytime-action-wrapper">
              ${youtubeBtnHtml}
              ${spotifyBtnHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Aggiorna controlli
  if (total <= 1) {
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (indicators) indicators.style.display = 'none';
    stopStorytimeAutoplay();
  } else {
    if (prevBtn) {
      prevBtn.style.display = 'flex';
      prevBtn.setAttribute('aria-label', strings.storytimePrevBtn || 'Video precedente');
      prevBtn.setAttribute('title', strings.storytimePrevBtn || 'Video precedente');
    }
    if (nextBtn) {
      nextBtn.style.display = 'flex';
      nextBtn.setAttribute('aria-label', strings.storytimeNextBtn || 'Video successivo');
      nextBtn.setAttribute('title', strings.storytimeNextBtn || 'Video successivo');
    }
    if (indicators) {
      indicators.style.display = 'flex';
      indicators.innerHTML = items.map((item, idx) => {
        const isActive = idx === 0;
        return `
          <button type="button" 
                  class="storytime-slider-dot ${isActive ? 'active' : ''}" 
                  data-slide-to="${idx}" 
                  role="tab" 
                  aria-selected="${isActive ? 'true' : 'false'}" 
                  aria-label="${idx + 1} di ${total} - ${escapeHtml(item.title)}"
                  title="${escapeHtml(item.title)}">
          </button>
        `;
      }).join('');
    }
    startStorytimeAutoplay();
  }

  track.style.transform = 'translateX(0%)';
}

function goToStorytimeSlide(index) {
  const { items } = storytimeSliderState;
  if (!items || items.length === 0) return;

  const total = items.length;
  let nextIndex = index;
  if (nextIndex >= total) nextIndex = 0;
  if (nextIndex < 0) nextIndex = total - 1;

  storytimeSliderState.currentIndex = nextIndex;

  const track = document.getElementById('storytime-slider-track');
  if (track) {
    track.style.transform = `translateX(-${nextIndex * 100}%)`;
  }

  // Update slide classes and aria
  const slides = document.querySelectorAll('.storytime-slide');
  slides.forEach((slide, idx) => {
    const isActive = idx === nextIndex;
    slide.classList.toggle('active', isActive);
    if (isActive) {
      slide.removeAttribute('aria-hidden');
    } else {
      slide.setAttribute('aria-hidden', 'true');
    }
  });

  // Update indicator dots
  const dots = document.querySelectorAll('.storytime-slider-dot');
  dots.forEach((dot, idx) => {
    const isActive = idx === nextIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

function startStorytimeAutoplay() {
  stopStorytimeAutoplay();
  if (!storytimeSliderState.items || storytimeSliderState.items.length <= 1) return;
  storytimeSliderState.timer = setInterval(() => {
    if (!storytimeSliderState.isPaused) {
      goToStorytimeSlide(storytimeSliderState.currentIndex + 1);
    }
  }, storytimeSliderState.intervalMs);
}

function stopStorytimeAutoplay() {
  if (storytimeSliderState.timer) {
    clearInterval(storytimeSliderState.timer);
    storytimeSliderState.timer = null;
  }
}

function resetStorytimeAutoplay() {
  stopStorytimeAutoplay();
  startStorytimeAutoplay();
}

function initStorytimeSlider() {
  const container = document.getElementById('storytime-slider');
  const prevBtn = document.getElementById('storytime-slider-prev');
  const nextBtn = document.getElementById('storytime-slider-next');
  const indicators = document.getElementById('storytime-slider-indicators');

  if (!container || storytimeSliderState.initialized) return;
  storytimeSliderState.initialized = true;

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToStorytimeSlide(storytimeSliderState.currentIndex - 1);
      resetStorytimeAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToStorytimeSlide(storytimeSliderState.currentIndex + 1);
      resetStorytimeAutoplay();
    });
  }

  if (indicators) {
    indicators.addEventListener('click', (e) => {
      const dot = e.target.closest('.storytime-slider-dot');
      if (dot) {
        e.preventDefault();
        const slideIdx = parseInt(dot.getAttribute('data-slide-to'), 10);
        if (!isNaN(slideIdx)) {
          goToStorytimeSlide(slideIdx);
          resetStorytimeAutoplay();
        }
      }
    });
  }

  // Hover and focus pause
  container.addEventListener('mouseenter', () => { storytimeSliderState.isPaused = true; });
  container.addEventListener('mouseleave', () => { storytimeSliderState.isPaused = false; });
  container.addEventListener('focusin', () => { storytimeSliderState.isPaused = true; });
  container.addEventListener('focusout', () => { storytimeSliderState.isPaused = false; });

  // Touch swipe support
  container.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length > 0) {
      storytimeSliderState.touchStartX = e.touches[0].clientX;
    }
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    if (e.changedTouches && e.changedTouches.length > 0) {
      storytimeSliderState.touchEndX = e.changedTouches[0].clientX;
      const diff = storytimeSliderState.touchStartX - storytimeSliderState.touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToStorytimeSlide(storytimeSliderState.currentIndex + 1);
        } else {
          goToStorytimeSlide(storytimeSliderState.currentIndex - 1);
        }
        resetStorytimeAutoplay();
      }
    }
  }, { passive: true });

  // Keyboard navigation when container or child has focus
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToStorytimeSlide(storytimeSliderState.currentIndex - 1);
      resetStorytimeAutoplay();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToStorytimeSlide(storytimeSliderState.currentIndex + 1);
      resetStorytimeAutoplay();
    }
  });
}

/**
 * Salta al catalogo ed evidenzia il libro corrispondente allo Storytime (es. Leo o Benny)
 */
window.jumpToStorytimeBook = function(explicitBookId) {
  let targetBookId = explicitBookId;
  if (!targetBookId) {
    const currentItem = (storytimeSliderState.items && storytimeSliderState.items[storytimeSliderState.currentIndex]) 
      || (typeof getFeaturedStorytimeItem === 'function' ? getFeaturedStorytimeItem(currentLanguage) : null);
    if (currentItem) targetBookId = currentItem.bookId || currentItem.id;
  }

  if (!targetBookId) {
    const catalogEl = document.getElementById('libri');
    if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const targetBook = (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS))
    ? BOOKS.find(b => b.id === targetBookId)
    : null;
  const targetLang = targetBook ? targetBook.languageCode : (currentLanguage || 'it');

  // Se il filtro secondario lingua libri esclude il libro, impostalo sulla lingua del libro
  if (currentBookLanguage !== 'all' && currentBookLanguage !== targetLang) {
    if (typeof window.setBookLanguageFilter === 'function') {
      window.setBookLanguageFilter(targetLang);
    }
  }

  setTimeout(() => {
    const card = document.getElementById(`card-${targetBookId}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('book-card-highlighted');
      void card.offsetWidth; // trigger reflow
      card.classList.add('book-card-highlighted');
      setTimeout(() => {
        card.classList.remove('book-card-highlighted');
      }, 3000);
    } else {
      const catalogEl = document.getElementById('libri');
      if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, 80);
};

/* ==========================================================================
   3.6 AGGIORNAMENTO LINK SPOTIFY COLLANA (TOPBAR & FOOTER)
   ========================================================================== */

function updateSeriesSpotifyLinks(lang) {
  const url = (typeof getSpotifySeriesUrl === 'function')
    ? getSpotifySeriesUrl(lang)
    : (lang === 'it' ? null : (lang === 'fr' ? 'https://open.spotify.com/show/10Vzvqat68PHkhzLEE8Jar?si=_0ORy3KTS0aNLn-QtlFx2Q' : 'https://open.spotify.com/show/4lLJo6ZXfVhITTnPFCCMIS?si=j3SzwenwRxq6BgIUBhl4cg'));

  const topbarBtns = document.querySelectorAll('.topbar-spotify');
  const footerBtns = document.querySelectorAll('.footer-spotify-btn');
  const allBtns = [...topbarBtns, ...footerBtns];

  allBtns.forEach(btn => {
    if (url) {
      btn.href = url;
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
      btn.removeAttribute('aria-disabled');
      btn.classList.remove('is-unlinked');
      const seriesTitle = (lang === 'it') 
        ? 'Le Avventure del Cantiere' 
        : (lang === 'fr' ? 'Les Aventures du Chantier' : 'Construction Site Adventures');
      btn.setAttribute('title', `Spotify - ${seriesTitle}`);
      btn.setAttribute('aria-label', `Spotify - ${seriesTitle}`);
    } else {
      btn.removeAttribute('href');
      btn.removeAttribute('target');
      btn.removeAttribute('rel');
      btn.setAttribute('aria-disabled', 'true');
      btn.classList.add('is-unlinked');
      const comingSoon = (lang === 'it') 
        ? 'Spotify (Disponibile a breve)' 
        : (lang === 'fr' ? 'Spotify (Bientôt disponible)' : 'Spotify (Coming soon)');
      btn.setAttribute('title', comingSoon);
      btn.setAttribute('aria-label', comingSoon);
    }
  });
}

/* ==========================================================================
   4. RENDERING CATALOGO LIBRI CON SELETTORE MARKETPLACE FLUIDO
   ========================================================================== */

function renderBookCatalog(lang) {
  const grid = document.getElementById('books-catalog-grid');
  if (!grid) return;

  const strings = I18N[lang] || I18N.it;

  // Filtra libri in base al selettore secondario lingua libri
  let currentBooks = BOOKS.filter(b => b.collection === 'construction-site');
  if (currentBookLanguage !== 'all') {
    currentBooks = currentBooks.filter(b => b.languageCode === currentBookLanguage);
  }

  if (currentBooks.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">Nessun libro trovato.</p>`;
    return;
  }

  const cardsHtml = currentBooks.map((book, index) => {
    const isComingSoon = Boolean(book.comingSoon) || !getBookAsin(book);
    const comingSoonText = strings.comingSoon || (lang === 'fr' ? 'Bientôt disponible' : 'Coming soon');

    const marketKey = getBookInitialMarket(book.id);
    selectedMarketState[book.id] = marketKey;
    const marketInfo = AMAZON_MARKETS[marketKey] || AMAZON_MARKETS.us;
    const initialUrl = getBookUrlForMarket(book, marketKey);

    const hasPreview = Array.isArray(book.preview) && book.preview.length > 0;
    const sampleChipHtml = hasPreview ? `
      <button type="button" class="card-meta-chip chip-sample-btn" onclick="openSampleModal('${escapeJs(book.id)}')" aria-label="${escapeHtml(strings.readSampleBtn)} - ${escapeHtml(book.title)}">
        <svg class="chip-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
        <span>${escapeHtml(strings.readSampleBtn)}</span>
      </button>
    ` : '';

    const storytimeItem = (typeof getStorytimeItemForBook === 'function') ? getStorytimeItemForBook(book.id, lang) : null;
    let storytimeChipHtml = '';
    let spotifyChipHtml = '';
    if (storytimeItem) {
      const ytLabel = strings.storytimeChipYoutube || strings.storytimeChip || 'YouTube';
      const effectiveYtUrl = (typeof getStorytimeYoutubeUrl === 'function')
        ? getStorytimeYoutubeUrl(storytimeItem)
        : storytimeItem.youtubeUrl;
      if (effectiveYtUrl) {
        storytimeChipHtml = `
          <a href="${escapeHtml(effectiveYtUrl)}" target="_blank" rel="noopener noreferrer" class="card-meta-chip chip-storytime-btn" aria-label="${escapeHtml(ytLabel)} - ${escapeHtml(book.title)}">
            <svg class="chip-svg chip-storytime-svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span>${escapeHtml(ytLabel)}</span>
          </a>
        `;
      } else {
        storytimeChipHtml = `
          <a role="button" aria-disabled="true" class="card-meta-chip chip-storytime-btn is-unlinked" aria-label="${escapeHtml(ytLabel)} - ${escapeHtml(book.title)}" tabindex="0">
            <svg class="chip-svg chip-storytime-svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span>${escapeHtml(ytLabel)}</span>
          </a>
        `;
      }

      const spLabel = strings.storytimeChipSpotify || 'Spotify';
      const effectiveSpUrl = (typeof getStorytimeSpotifyUrl === 'function')
        ? getStorytimeSpotifyUrl(storytimeItem)
        : storytimeItem.spotifyUrl;
      if (effectiveSpUrl) {
        spotifyChipHtml = `
          <a href="${escapeHtml(effectiveSpUrl)}" target="_blank" rel="noopener noreferrer" class="card-meta-chip chip-spotify-btn" aria-label="${escapeHtml(spLabel)} - ${escapeHtml(book.title)}">
            <svg class="chip-svg chip-spotify-svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 4-1 7.4-.5 10.3 1.2.3.2.4.6.3.8zm1.5-3.3c-.3.4-.8.5-1.2.3-3-1.8-7.5-2.4-11-1.3-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 4.1-1.2 9.1-.6 12.4 1.5.4.2.5.7.3 1zm.1-3.4c-3.6-2.1-9.5-2.3-12.9-1.3-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 4-1.2 10.5-1 14.6 1.5.5.3.6.9.3 1.4-.3.5-.9.6-1.3.3z"/>
            </svg>
            <span>${escapeHtml(spLabel)}</span>
          </a>
        `;
      } else {
        spotifyChipHtml = `
          <a role="button" aria-disabled="true" class="card-meta-chip chip-spotify-btn is-unlinked" aria-label="${escapeHtml(spLabel)} - ${escapeHtml(book.title)}" tabindex="0">
            <svg class="chip-svg chip-spotify-svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 4-1 7.4-.5 10.3 1.2.3.2.4.6.3.8zm1.5-3.3c-.3.4-.8.5-1.2.3-3-1.8-7.5-2.4-11-1.3-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 4.1-1.2 9.1-.6 12.4 1.5.4.2.5.7.3 1zm.1-3.4c-3.6-2.1-9.5-2.3-12.9-1.3-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 4-1.2 10.5-1 14.6 1.5.5.3.6.9.3 1.4-.3.5-.9.6-1.3.3z"/>
            </svg>
            <span>${escapeHtml(spLabel)}</span>
          </a>
        `;
      }
    }

    const buyButtonText = (typeof strings.viewOn === 'function') 
      ? strings.viewOn(marketInfo.buttonLabel) 
      : `BUY ON ${marketInfo.buttonLabel.toUpperCase()}`;

    // Genera lista opzioni per tutti i 14 marketplace
    const marketOptionsHtml = Object.entries(AMAZON_MARKETS).map(([key, info]) => {
      const isSelected = (key === marketKey);
      return `
        <div class="market-option ${isSelected ? 'selected' : ''}" data-market-key="${key}" role="option" aria-selected="${isSelected ? 'true' : 'false'}" onclick="selectBookMarket('${escapeJs(book.id)}', '${key}')">
          <img src="https://flagcdn.com/24x18/${info.flagCode}.png" srcset="https://flagcdn.com/48x36/${info.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
          <span class="market-option-name">${escapeHtml(info.name)}</span>
          ${isSelected ? '<span class="market-option-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></span>' : ''}
        </div>
      `;
    }).join('');

    const coverBadgeHtml = isComingSoon 
      ? `<span class="book-cover-badge-coming-soon">${escapeHtml(comingSoonText)}</span>`
      : '';

    let actionAreaHtml = '';
    if (isComingSoon) {
      actionAreaHtml = `
        <div class="book-action-area book-action-coming-soon">
          <button 
            type="button" 
            class="btn-buy btn-buy-coming-soon is-disabled" 
            id="buy-btn-${escapeHtml(book.id)}"
            disabled 
            aria-disabled="true"
            aria-label="${escapeHtml(comingSoonText)} - ${escapeHtml(book.title)}"
          >
            <span class="btn-buy-text">${escapeHtml(comingSoonText)}</span>
          </button>
        </div>
      `;
    } else {
      actionAreaHtml = `
        <div class="book-action-area">
          <div class="market-selector-wrapper">
            <label class="market-label">
              <span>${escapeHtml(strings.selectStore)}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity: 0.6;"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            </label>
            <div class="custom-market-select" id="custom-market-select-${escapeHtml(book.id)}">
              <button 
                type="button" 
                class="market-trigger" 
                onclick="toggleMarketDropdown('${escapeJs(book.id)}', event)"
                aria-haspopup="listbox" 
                aria-expanded="false" 
                aria-label="${escapeHtml(strings.selectStore)} - ${escapeHtml(book.title)}"
              >
                <span class="market-trigger-content">
                  <img src="https://flagcdn.com/24x18/${marketInfo.flagCode}.png" srcset="https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
                  <span class="market-selected-name">${escapeHtml(marketInfo.name)}</span>
                </span>
                <svg class="market-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div class="market-dropdown-menu" id="market-dropdown-${escapeHtml(book.id)}" role="listbox" style="display: none;">
                ${marketOptionsHtml}
              </div>
            </div>
          </div>

          <a 
            href="${initialUrl}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="btn-buy"
            id="buy-btn-${escapeHtml(book.id)}"
            aria-label="${buyButtonText} - ${escapeHtml(book.title)}"
          >
            <span class="btn-buy-text">${buyButtonText}</span>
            <svg class="btn-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      `;
    }

    const isNew = Boolean(book.isNew);
    const newBadgeText = strings.bookBadgeNew || (lang === 'fr' ? 'NOUVEAU' : (lang === 'en' ? 'NEW' : (lang === 'de' ? 'NEU' : (lang === 'es' ? 'NUEVO' : 'NUOVO'))));
    const newBadgeHtml = isNew ? `<span class="book-badge-new">${escapeHtml(newBadgeText)}</span>` : '';
    const isRectangular = book.format === 'rectangular' || Boolean(book.isRectangular);

    return `
      <article class="book-card ${isComingSoon ? 'book-card-coming-soon' : ''} ${isNew ? 'book-card-new' : ''} ${isRectangular ? 'book-card-rectangular' : ''}" id="card-${escapeHtml(book.id)}" ${isRectangular ? 'data-format="rectangular"' : ''}>
        <div class="book-cover-wrap" onclick="openSampleModal('${escapeJs(book.id)}')" role="button" tabindex="0" title="${escapeHtml(strings.readSampleBtn)} - ${escapeHtml(book.title)}">
          <img 
            src="${escapeHtml(book.cover)}" 
            alt="${escapeHtml(book.title)}" 
            loading="lazy"
            onerror="handleCoverError(this, '${escapeJs(book.title)}')"
          />
          ${coverBadgeHtml}
        </div>

        <div class="book-card-meta">
          ${sampleChipHtml}
          ${storytimeChipHtml}
          ${spotifyChipHtml}
        </div>

        <h2 class="book-card-title">${escapeHtml(book.title)}${newBadgeHtml}</h2>
        <div class="book-card-author"><span class="muted">${escapeHtml(strings.authorBy)}</span> <a href="about.html?lang=${encodeURIComponent(lang)}" class="book-author-link">${escapeHtml(book.author || 'Marco Salucci')}</a></div>

        ${actionAreaHtml}
      </article>
    `;
  }).join('');

  if (currentBooks.length === 1) {
    grid.classList.add('is-single-book');
  } else {
    grid.classList.remove('is-single-book');
  }

  grid.innerHTML = cardsHtml;
}

/* ==========================================================================
   4.5 RENDERING SEZIONE RACCOLTE (VISIBILE ESCLUSIVAMENTE IN ITALIANO)
   ========================================================================== */

function renderCollectionsCatalog(lang) {
  const section = document.getElementById('raccolte');
  const navLink = document.getElementById('nav-link-raccolte');
  const footerLink = document.getElementById('footer-link-raccolte');
  const grid = document.getElementById('collections-catalog-grid');

  var bundleBooks = [];
  if (typeof BOOKS !== 'undefined' && Array.isArray(BOOKS)) {
    const volumes = [1, 2];
    volumes.forEach(vol => {
      let b = BOOKS.find(item => item.collection === 'bundle' && item.volume === vol && item.languageCode === lang);
      if (!b) {
        b = BOOKS.find(item => item.collection === 'bundle' && item.volume === vol && item.languageCode === (lang === 'it' ? 'it' : 'en'));
      }
      if (!b) {
        b = BOOKS.find(item => item.collection === 'bundle' && item.volume === vol && item.languageCode === 'en');
      }
      if (b && !bundleBooks.some(existing => existing.id === b.id)) {
        bundleBooks.push(b);
      }
    });
  }

  const hasBundles = bundleBooks.length > 0;
  if (section) {
    section.style.display = hasBundles ? '' : 'none';
  }
  if (navLink) {
    navLink.style.display = hasBundles ? '' : 'none';
  }
  if (footerLink) {
    footerLink.style.display = hasBundles ? '' : 'none';
  }

  if (!hasBundles || !grid) return;

  if (bundleBooks.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">Nessuna raccolta disponibile al momento.</p>`;
    return;
  }

  const strings = I18N[lang] || I18N.it;

  const cardsHtml = bundleBooks.map(book => {
    const isComingSoon = Boolean(book.comingSoon) || !getBookAsin(book);
    const comingSoonText = strings.comingSoon || (lang === 'fr' ? 'Bientôt disponible' : ((lang === 'it') ? 'In arrivo prossimamente' : 'Coming soon'));
    const hasPreview = Array.isArray(book.preview) && book.preview.length > 0;

    let storiesHtml = '';
    if (Array.isArray(book.storiesIncluded) && book.storiesIncluded.length > 0) {
      storiesHtml = `
        <div class="collection-stories-block">
          <span class="collection-stories-header">${(lang === 'it') ? '4 storie complete nel volume:' : ((lang === 'fr') ? '4 histoires complètes dans ce volume :' : '4 complete stories in this volume:')}</span>
          <ol class="collection-stories-list">
            ${book.storiesIncluded.map((st, idx) => `
              <li class="collection-story-item">
                <span class="collection-story-num">${idx + 1}</span>
                <span class="collection-story-name">${escapeHtml(st)}</span>
              </li>
            `).join('')}
          </ol>
        </div>
      `;
    }

    let actionAreaHtml = '';
    if (isComingSoon) {
      actionAreaHtml = `
        <div class="collection-actions-row">
          <div class="collection-btn-coming-wrap">
            <button type="button" class="btn-buy btn-buy-coming-soon is-disabled" disabled aria-disabled="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span class="btn-buy-text">${escapeHtml(comingSoonText)}</span>
            </button>
          </div>
          ${hasPreview ? `
            <button type="button" class="btn-sample collection-sample-btn" onclick="openSampleModal('${escapeJs(book.id)}')" aria-label="Estratto - ${escapeHtml(book.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <span>${escapeHtml(strings.readSampleBtn || 'Estratto')}</span>
            </button>
          ` : ''}
        </div>
      `;
    } else {
      const marketKey = getBookInitialMarket(book.id);
      selectedMarketState[book.id] = marketKey;
      const marketInfo = AMAZON_MARKETS[marketKey] || AMAZON_MARKETS.it;
      const targetUrl = getBookUrlForMarket(book, marketKey);
      const buyText = (typeof strings.viewOn === 'function')
        ? strings.viewOn(marketInfo.buttonLabel)
        : `ACQUISTA SU ${marketInfo.buttonLabel.toUpperCase()}`;

      const marketOptionsHtml = Object.entries(AMAZON_MARKETS).map(([key, info]) => {
        const isSelected = (key === marketKey);
        return `
          <div class="market-option ${isSelected ? 'selected' : ''}" data-market-key="${key}" role="option" aria-selected="${isSelected ? 'true' : 'false'}" onclick="selectBookMarket('${escapeJs(book.id)}', '${key}')">
            <img src="https://flagcdn.com/24x18/${info.flagCode}.png" srcset="https://flagcdn.com/48x36/${info.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
            <span class="market-option-name">${escapeHtml(info.name)}</span>
            ${isSelected ? '<span class="market-option-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></span>' : ''}
          </div>
        `;
      }).join('');

      actionAreaHtml = `
        <div class="collection-actions-row">
          <div class="collection-market-buy-bar">
            <div class="custom-market-select" id="custom-market-select-${escapeHtml(book.id)}">
              <button 
                type="button" 
                class="market-trigger" 
                onclick="toggleMarketDropdown('${escapeJs(book.id)}', event)"
                aria-haspopup="listbox" 
                aria-expanded="false" 
                aria-label="${escapeHtml(strings.selectStore)}: ${escapeHtml(marketInfo.name)}"
              >
                <span class="market-trigger-content">
                  <img src="https://flagcdn.com/24x18/${marketInfo.flagCode}.png" srcset="https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
                  <span class="market-selected-name">${escapeHtml(marketInfo.name)}</span>
                </span>
                <svg class="market-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div class="market-dropdown-menu" id="market-dropdown-${escapeHtml(book.id)}" role="listbox" style="display: none;">
                ${marketOptionsHtml}
              </div>
            </div>

            <a 
              href="${targetUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-buy"
              id="buy-btn-${escapeHtml(book.id)}"
              aria-label="${buyText} - ${escapeHtml(book.title)}"
            >
              <span class="btn-buy-text">${buyText}</span>
              <svg class="btn-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>

          ${hasPreview ? `
            <button type="button" class="btn-sample collection-sample-btn" onclick="openSampleModal('${escapeJs(book.id)}')" aria-label="Estratto - ${escapeHtml(book.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <span>${escapeHtml(strings.readSampleBtn || 'Estratto')}</span>
            </button>
          ` : ''}
        </div>
      `;
    }

    return `
      <article class="collection-card ${isComingSoon ? 'is-coming-soon' : 'is-available'}" id="card-${escapeHtml(book.id)}">
        <div class="collection-card-inner">
          <div class="collection-cover-column">
            <div class="collection-cover-wrap" onclick="openSampleModal('${escapeJs(book.id)}')" role="button" tabindex="0" title="${escapeHtml(strings.readSampleBtn)} - ${escapeHtml(book.title)}">
              <img 
                src="${escapeHtml(book.cover)}" 
                alt="${escapeHtml(book.title)}" 
                class="collection-cover-img"
                loading="lazy"
              />
              <span class="collection-cover-zoom-hint">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <span>Sfoglia</span>
              </span>
            </div>
          </div>

          <div class="collection-content-column">
            <div class="collection-content-header">
              <h3 class="collection-card-title">${escapeHtml(book.title)}</h3>
              <p class="collection-card-subtitle">${escapeHtml(book.subtitle)}</p>
            </div>

            ${storiesHtml}

            ${actionAreaHtml}
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.innerHTML = cardsHtml;
}

/* ==========================================================================
   5. CONTROLLO DROPDOWN MARKETPLACE SULLE CARD E NEL MODAL
   ========================================================================== */

function closeAllMarketDropdowns() {
  document.querySelectorAll('.market-dropdown-menu').forEach(m => m.style.display = 'none');
  document.querySelectorAll('.custom-market-select').forEach(s => s.classList.remove('open'));
  document.querySelectorAll('.market-trigger').forEach(t => t.setAttribute('aria-expanded', 'false'));
  document.querySelectorAll('.book-card, .collection-card').forEach(c => c.classList.remove('has-dropdown-open'));
}

window.toggleMarketDropdown = function(bookId, event) {
  if (event) {
    event.stopPropagation();
  }
  const selectEl = document.getElementById(`custom-market-select-${bookId}`);
  const menuEl = document.getElementById(`market-dropdown-${bookId}`);
  const triggerBtn = selectEl ? selectEl.querySelector('.market-trigger') : null;
  if (!selectEl || !menuEl) return;

  const isOpen = (menuEl.style.display === 'block');

  // Chiudi tutti gli altri dropdown e ripristina stacking context
  closeAllMarketDropdowns();

  if (!isOpen) {
    menuEl.style.display = 'block';
    selectEl.classList.add('open');
    const parentCard = selectEl.closest('.book-card, .collection-card');
    if (parentCard) {
      parentCard.classList.add('has-dropdown-open');
    }
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'true');
    }
  }
};

window.selectBookMarket = function(bookId, marketKey) {
  if (!AMAZON_MARKETS[marketKey]) return;
  selectedMarketState[bookId] = marketKey;
  userDetectedMarket = marketKey;

  try {
    localStorage.setItem('csabooks_user_market', marketKey);
  } catch (e) {}

  const marketInfo = AMAZON_MARKETS[marketKey];
  const strings = I18N[currentLanguage] || I18N.it;
  const buyButtonText = (typeof strings.viewOn === 'function') 
    ? strings.viewOn(marketInfo.buttonLabel) 
    : `ACQUISTA SU ${marketInfo.buttonLabel.toUpperCase()}`;

  // Se il libro selezionato è Fano col naso all'insù
  if (bookId === 'fano') {
    const asin = 'B0HD2X6HVJ';
    const targetUrl = `https://www.${marketInfo.domain}/dp/${asin}`;

    // Aggiorna il trigger Fano
    const selectEl = document.getElementById('custom-market-select-fano');
    if (selectEl) {
      const flagImg = selectEl.querySelector('.market-flag-img');
      const nameSpan = selectEl.querySelector('.market-selected-name');
      if (flagImg) {
        flagImg.src = `https://flagcdn.com/24x18/${marketInfo.flagCode}.png`;
        flagImg.srcset = `https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x`;
        flagImg.alt = marketInfo.name;
      }
      if (nameSpan) {
        nameSpan.textContent = marketInfo.name;
      }

      selectEl.querySelectorAll('.market-option').forEach(opt => {
        const isSel = (opt.getAttribute('data-market-key') === marketKey);
        opt.classList.toggle('selected', isSel);
        opt.setAttribute('aria-selected', isSel ? 'true' : 'false');
        const checkSpan = opt.querySelector('.market-option-check');
        if (isSel && !checkSpan) {
          opt.insertAdjacentHTML('beforeend', '<span class="market-option-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></span>');
        } else if (!isSel && checkSpan) {
          checkSpan.remove();
        }
      });
    }

    // Aggiorna pulsante Hero Fano
    const heroBtn = document.getElementById('buy-btn-fano') || document.getElementById('fano-hero-cta');
    if (heroBtn) {
      heroBtn.href = targetUrl;
      const textSpan = heroBtn.querySelector('#fano-hero-cta-text') || heroBtn.querySelector('.btn-buy-text');
      if (textSpan) textSpan.textContent = buyButtonText;
      heroBtn.setAttribute('aria-label', `${buyButtonText} - Fano col naso all'insù`);
    }

    // Aggiorna pulsante Bottom Fano
    const finalBtn = document.getElementById('buy-btn-fano-bottom') || document.getElementById('fano-final-cta');
    if (finalBtn) {
      finalBtn.href = targetUrl;
      const textSpan = finalBtn.querySelector('#fano-final-cta-text') || finalBtn.querySelector('.btn-buy-text');
      if (textSpan) textSpan.textContent = buyButtonText;
      finalBtn.setAttribute('aria-label', `${buyButtonText} - Fano col naso all'insù`);
    }

    // Chiudi menu a tendina
    closeAllMarketDropdowns();
    return;
  }

  const book = BOOKS.find(b => b.id === bookId);
  if (!book) return;

  const targetUrl = getBookUrlForMarket(book, marketKey);

  // Aggiorna il trigger del libro
  const selectEl = document.getElementById(`custom-market-select-${bookId}`);
  if (selectEl) {
    const flagImg = selectEl.querySelector('.market-flag-img');
    const nameSpan = selectEl.querySelector('.market-selected-name');
    if (flagImg) {
      flagImg.src = `https://flagcdn.com/24x18/${marketInfo.flagCode}.png`;
      flagImg.srcset = `https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x`;
      flagImg.alt = marketInfo.name;
    }
    if (nameSpan) {
      nameSpan.textContent = marketInfo.name;
    }
  }

  // Aggiorna il pulsante Acquista del libro
  const buyBtn = document.getElementById(`buy-btn-${bookId}`);
  if (buyBtn) {
    buyBtn.href = targetUrl;
    const textSpan = buyBtn.querySelector('.btn-buy-text');
    if (textSpan) textSpan.textContent = buyButtonText;
    buyBtn.setAttribute('aria-label', `${buyButtonText} - ${book.title}`);
  }

  // Se il modal è aperto per questo libro, aggiorna anche il modal footer
  if (activePreviewBook && activePreviewBook.id === bookId) {
    const modalFooter = document.getElementById('sample-modal-footer');
    if (modalFooter) {
      modalFooter.innerHTML = buildModalAmazonAction(book, marketKey, currentLanguage);
    }
  }

  // Chiudi menu a tendina
  closeAllMarketDropdowns();
};

function renderFanoMarketSelector(lang) {
  const selectWrapper = document.getElementById('custom-market-select-fano');
  if (!selectWrapper) return;

  const currentMarketKey = selectedMarketState['fano'] || userDetectedMarket || 'it';
  selectedMarketState['fano'] = currentMarketKey;
  const marketInfo = AMAZON_MARKETS[currentMarketKey] || AMAZON_MARKETS.it;
  const strings = I18N[lang] || I18N.it;

  const labelEl = document.getElementById('fano-market-label');
  if (labelEl && strings.selectStore) {
    labelEl.textContent = strings.selectStore;
  }

  const triggerBtn = selectWrapper.querySelector('.market-trigger');
  if (triggerBtn) {
    triggerBtn.innerHTML = `
      <span class="market-trigger-content">
        <img src="https://flagcdn.com/24x18/${marketInfo.flagCode}.png" srcset="https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x" alt="${escapeHtml(marketInfo.name)}" width="20" height="15" class="market-flag-img" loading="eager">
        <span class="market-selected-name">${escapeHtml(marketInfo.name)}</span>
      </span>
      <svg class="market-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    `;
    triggerBtn.setAttribute('aria-label', `${strings.selectStore || 'Seleziona Store Amazon'} - Fano col naso all'insù`);
  }

  const menuEl = document.getElementById('market-dropdown-fano');
  if (menuEl) {
    const marketOptionsHtml = Object.entries(AMAZON_MARKETS).map(([key, info]) => {
      const isSelected = (key === currentMarketKey);
      return `
        <div 
          class="market-option ${isSelected ? 'selected' : ''}" 
          data-market-key="${key}"
          role="option" 
          aria-selected="${isSelected ? 'true' : 'false'}"
          onclick="selectBookMarket('fano', '${key}')"
        >
          <img src="https://flagcdn.com/24x18/${info.flagCode}.png" srcset="https://flagcdn.com/48x36/${info.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img">
          <span class="market-option-name">${escapeHtml(info.name)}</span>
          ${isSelected ? '<span class="market-option-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></span>' : ''}
        </div>
      `;
    }).join('');
    menuEl.innerHTML = marketOptionsHtml;
  }

  const asin = 'B0HD2X6HVJ';
  const targetUrl = `https://www.${marketInfo.domain}/dp/${asin}`;
  const buyButtonText = (typeof strings.viewOn === 'function') 
    ? strings.viewOn(marketInfo.buttonLabel) 
    : `ACQUISTA SU ${marketInfo.buttonLabel.toUpperCase()}`;

  const heroBtn = document.getElementById('buy-btn-fano') || document.getElementById('fano-hero-cta');
  if (heroBtn) {
    heroBtn.href = targetUrl;
    const textSpan = heroBtn.querySelector('#fano-hero-cta-text') || heroBtn.querySelector('.btn-buy-text');
    if (textSpan) textSpan.textContent = buyButtonText;
    heroBtn.setAttribute('aria-label', `${buyButtonText} - Fano col naso all'insù`);
  }

  const finalBtn = document.getElementById('buy-btn-fano-bottom') || document.getElementById('fano-final-cta');
  if (finalBtn) {
    finalBtn.href = targetUrl;
    const textSpan = finalBtn.querySelector('#fano-final-cta-text') || finalBtn.querySelector('.btn-buy-text');
    if (textSpan) textSpan.textContent = buyButtonText;
    finalBtn.setAttribute('aria-label', `${buyButtonText} - Fano col naso all'insù`);
  }
}

function initGlobalDropdownCloser() {
  const handleOutsideClick = (e) => {
    if (!e.target.closest('.custom-market-select')) {
      closeAllMarketDropdowns();
    }
    if (!e.target.closest('#lang-mobile-select')) {
      const dropdown = document.getElementById('lang-mobile-dropdown');
      const select = document.getElementById('lang-mobile-select');
      const trigger = document.getElementById('lang-mobile-trigger');
      if (dropdown) dropdown.classList.remove('show');
      if (select) select.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  };

  document.addEventListener('click', handleOutsideClick);
  document.addEventListener('touchend', handleOutsideClick, { passive: true });
}


function checkTopbarFit() {
  const topbar = document.querySelector('.topbar-inner');
  if (!topbar) return;
  const links = topbar.querySelector('.topbar-links');
  const langDesktop = topbar.querySelector('.lang-switcher-desktop');
  if (!links || !langDesktop) return;

  if (window.innerWidth > 1180) {
    const totalRequiredWidth = links.scrollWidth + langDesktop.scrollWidth + 40;
    const availableWidth = topbar.clientWidth;
    const shouldForceCompact = totalRequiredWidth > availableWidth;
    topbar.classList.toggle('force-compact-lang', shouldForceCompact);
  } else {
    topbar.classList.remove('force-compact-lang');
  }
}

window.addEventListener('resize', checkTopbarFit);
window.addEventListener('load', checkTopbarFit);

function initMobileLanguageDropdown() {
  const trigger = document.getElementById('lang-mobile-trigger');
  const select = document.getElementById('lang-mobile-select');
  const dropdown = document.getElementById('lang-mobile-dropdown');

  if (trigger && dropdown) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains('show');
      dropdown.classList.toggle('show', !isOpen);
      if (select) select.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dropdown) dropdown.classList.remove('show');
      if (select) select.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   6. MODAL ANTEPRIMA (READ SAMPLE VIEWER)
   ========================================================================== */

function buildModalAmazonAction(book, marketKey, lang) {
  const strings = I18N[lang] || I18N.it;
  const isComingSoon = Boolean(book && book.comingSoon) || !getBookAsin(book);
  if (isComingSoon) {
    const comingSoonText = strings.comingSoon || (lang === 'fr' ? 'Bientôt disponible' : 'Coming soon');
    return `
      <div class="modal-action-row modal-action-coming-soon">
        <button type="button" class="btn-buy btn-buy-coming-soon is-disabled" disabled aria-disabled="true">
          <span class="btn-buy-text">${escapeHtml(comingSoonText)}</span>
        </button>
      </div>
    `;
  }

  const marketInfo = AMAZON_MARKETS[marketKey] || AMAZON_MARKETS.us;
  const targetUrl = getBookUrlForMarket(book, marketKey);
  const buyButtonText = (typeof strings.viewOn === 'function') 
    ? strings.viewOn(marketInfo.buttonLabel) 
    : `BUY ON ${marketInfo.buttonLabel.toUpperCase()}`;

  const marketOptionsHtml = Object.entries(AMAZON_MARKETS).map(([key, info]) => {
    const isSelected = (key === marketKey);
    return `
      <div class="market-option ${isSelected ? 'selected' : ''}" data-market-key="${key}" role="option" aria-selected="${isSelected ? 'true' : 'false'}" onclick="selectBookMarket('${escapeJs(book.id)}', '${key}')">
        <img src="https://flagcdn.com/24x18/${info.flagCode}.png" srcset="https://flagcdn.com/48x36/${info.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
        <span class="market-option-name">${escapeHtml(info.name)}</span>
        ${isSelected ? '<span class="market-option-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg></span>' : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="modal-action-row">
      <div class="custom-market-select" id="custom-market-select-modal-${escapeHtml(book.id)}">
        <button 
          type="button" 
          class="market-trigger" 
          onclick="toggleMarketDropdown('modal-${escapeJs(book.id)}', event)"
          aria-haspopup="listbox" 
          aria-expanded="false" 
        >
          <span class="market-trigger-content">
            <img src="https://flagcdn.com/24x18/${marketInfo.flagCode}.png" srcset="https://flagcdn.com/48x36/${marketInfo.flagCode}.png 2x" alt="" width="20" height="15" class="market-flag-img" loading="eager">
            <span class="market-selected-name">${escapeHtml(marketInfo.name)}</span>
          </span>
          <svg class="market-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div class="market-dropdown-menu" id="market-dropdown-modal-${escapeHtml(book.id)}" role="listbox" style="display: none;">
          ${marketOptionsHtml}
        </div>
      </div>

      <a 
        href="${targetUrl}" 
        target="_blank" 
        rel="noopener noreferrer" 
        class="btn-buy"
        id="buy-btn-modal-${escapeHtml(book.id)}"
        aria-label="${buyButtonText} - ${escapeHtml(book.title)}"
      >
        <span class="btn-buy-text">${buyButtonText}</span>
        <svg class="btn-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="7" y1="17" x2="17" y2="7"></line>
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      </a>
    </div>
  `;
}

window.openSampleModal = function(bookId) {
  const book = BOOKS.find(b => b.id === bookId);
  if (!book) return;

  const pages = (Array.isArray(book.preview) && book.preview.length > 0)
    ? book.preview
    : [book.cover];

  activePreviewBook = { ...book, preview: pages };
  currentPreviewIndex = 0;

  const modal = document.getElementById('sample-modal');
  const titleEl = document.getElementById('sample-modal-title');
  const badgeEl = document.getElementById('sample-modal-badge');
  const footerEl = document.getElementById('sample-modal-footer');
  const strings = I18N[currentLanguage] || I18N.it;

  if (titleEl) titleEl.textContent = book.title;
  if (badgeEl) {
    badgeEl.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>
      <span>${escapeHtml(strings.sampleBadge)}</span>
    `;
  }

  const marketKey = getBookInitialMarket(book.id);
  if (footerEl) {
    footerEl.innerHTML = buildModalAmazonAction(book, marketKey, currentLanguage);
  }

  const viewerContainer = document.querySelector('.sample-img-container');
  if (viewerContainer) {
    if (book.format === 'rectangular' || book.isRectangular) {
      viewerContainer.classList.add('is-rectangular');
    } else {
      viewerContainer.classList.remove('is-rectangular');
    }
  }

  updateSampleViewer();

  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
};

window.closeSampleModal = function() {
  const modal = document.getElementById('sample-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  const viewerContainer = document.querySelector('.sample-img-container');
  if (viewerContainer) {
    viewerContainer.classList.remove('is-rectangular');
  }
  activePreviewBook = null;
};

window.changeSamplePage = function(delta) {
  if (!activePreviewBook || !activePreviewBook.preview) return;
  const newIndex = currentPreviewIndex + delta;
  if (newIndex >= 0 && newIndex < activePreviewBook.preview.length) {
    currentPreviewIndex = newIndex;
    updateSampleViewer();
  }
};

function updateSampleViewer() {
  if (!activePreviewBook || !activePreviewBook.preview) return;

  const pages = activePreviewBook.preview;
  const total = pages.length;
  const imgEl = document.getElementById('sample-page-img');
  const labelEl = document.getElementById('sample-page-label');
  const counterEl = document.getElementById('sample-page-counter');
  const prevBtn = document.getElementById('sample-prev-btn');
  const nextBtn = document.getElementById('sample-next-btn');
  const strings = I18N[currentLanguage] || I18N.it;

  const currentSrc = pages[currentPreviewIndex];

  if (imgEl) {
    imgEl.src = currentSrc;
    imgEl.alt = `${activePreviewBook.title} - Pagina ${currentPreviewIndex + 1}`;
  }

  if (labelEl) {
    if (currentPreviewIndex === 0) {
      labelEl.textContent = strings.frontCoverLabel;
    } else if (currentPreviewIndex === total - 1) {
      labelEl.textContent = strings.backCoverLabel;
    } else {
      labelEl.textContent = `${strings.pageLabel} ${currentPreviewIndex + 1}`;
    }
  }

  if (counterEl) {
    counterEl.textContent = `${currentPreviewIndex + 1} / ${total}`;
  }

  if (prevBtn) prevBtn.disabled = currentPreviewIndex === 0;
  if (nextBtn) nextBtn.disabled = currentPreviewIndex === total - 1;

  // Preload pagina successiva
  if (currentPreviewIndex + 1 < total) {
    const preloadImg = new Image();
    preloadImg.src = pages[currentPreviewIndex + 1];
  }
}

function initSampleModalEvents() {
  const modal = document.getElementById('sample-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeSampleModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    const m = document.getElementById('sample-modal');
    if (!m || !m.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeSampleModal();
    } else if (e.key === 'ArrowLeft') {
      changeSamplePage(-1);
    } else if (e.key === 'ArrowRight') {
      changeSamplePage(1);
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;
  const viewer = document.getElementById('sample-viewer');
  if (viewer) {
    viewer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 45) {
        changeSamplePage(1);
      } else if (touchEndX - touchStartX > 45) {
        changeSamplePage(-1);
      }
    }, { passive: true });
  }
}

/* ==========================================================================
   7. DEEP LINKING DA POST INSTAGRAM / TIKTOK
   ========================================================================== */

function handleDirectBookDeepLink() {
  const urlParams = new URLSearchParams(window.location.search);
  const bookId = urlParams.get('book') || window.location.hash.replace('#', '');
  
  if (bookId) {
    setTimeout(() => {
      const card = document.getElementById(`card-${bookId}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transform = 'scale(1.02)';
        card.style.borderColor = 'var(--c-primary)';
        setTimeout(() => {
          card.style.transform = '';
        }, 2000);
      }
    }, 300);
  }
}

/* ==========================================================================
   8. UTILITIES
   ========================================================================== */

window.handleCoverError = function(img, title) {
  const parent = img.parentElement;
  if (!parent) return;
  parent.innerHTML = `
    <div class="book-cover-fallback">
      <svg class="fallback-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
        <path d="M6 6h10"></path>
        <path d="M6 10h10"></path>
      </svg>
      <div class="fallback-title">${escapeHtml(title)}</div>
    </div>
  `;
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeJs(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'").replace(/"/g, '\\"');
}

/* ==========================================================================
   HERO BANNER DYNAMIC IMAGE CAROUSEL
   ========================================================================== */
const heroCarouselState = {
  manifest: [],
  currentIndex: 0,
  timer: null,
  intervalMs: 5000,
  isPaused: false,
  touchStartX: 0,
  touchEndX: 0,
  initialized: false
};

function getBannerAlt(item, lang) {
  const strings = I18N[lang] || I18N.it;
  const key = (item && item.characterKey) ? item.characterKey : '';
  if (key === 'banner') {
    return strings.heroBannerAlt || 'CSA Books 4 Kids - Storie per bambini, nate da un papà e una mamma.';
  }
  if (key === 'benny') {
    return strings.charBennyAlt ? `${strings.charBennyAlt} - CSA Books 4 Kids` : 'Benny - CSA Books 4 Kids';
  }
  if (key === 'bruno') {
    return strings.charBrunoAlt ? `${strings.charBrunoAlt} - CSA Books 4 Kids` : 'Bruno - CSA Books 4 Kids';
  }
  if (key === 'leo') {
    return strings.charLeoAlt ? `${strings.charLeoAlt} - CSA Books 4 Kids` : 'Leo - CSA Books 4 Kids';
  }
  if (key === 'nina') {
    return strings.charNinaAlt ? `${strings.charNinaAlt} - CSA Books 4 Kids` : 'Nina - CSA Books 4 Kids';
  }
  if (key === 'rino') {
    return strings.charRinoAlt ? `${strings.charRinoAlt} - CSA Books 4 Kids` : 'Rino - CSA Books 4 Kids';
  }
  if (key === 'rudy') {
    return strings.charRudyAlt ? `${strings.charRudyAlt} - CSA Books 4 Kids` : 'Rudy - CSA Books 4 Kids';
  }
  return `CSA Books 4 Kids - ${item.title || 'Banner'}`;
}

function initHeroCarousel() {
  const container = document.getElementById('hero-carousel');
  const slidesTrack = document.getElementById('hero-carousel-slides');
  if (!container || !slidesTrack) return;

  // 1. Prefer synchronously available window.BANNER_MANIFEST
  if (Array.isArray(window.BANNER_MANIFEST) && window.BANNER_MANIFEST.length > 0) {
    setupHeroCarousel(window.BANNER_MANIFEST);
    return;
  }

  // 2. Fallback to fetch banners.json
  fetch('assets/banner/banners.json?t=' + Date.now())
    .then(res => {
      if (!res.ok) throw new Error('Status ' + res.status);
      return res.json();
    })
    .then(data => {
      if (Array.isArray(data) && data.length > 0) {
        setupHeroCarousel(data);
      }
    })
    .catch(err => {
      console.warn('[Carousel] Using fallback static hero banner:', err);
    });
}

function shuffleBanners(items) {
  if (!Array.isArray(items) || items.length <= 1) return items;

  // Trova l'immagine principale (banner ufficiale della collana)
  const mainBannerIndex = items.findIndex(item => 
    item.characterKey === 'banner' || 
    (item.file && item.file.toLowerCase().includes('banner-csa-books-4-kids'))
  );

  let mainBanner = null;
  let remaining = [...items];
  if (mainBannerIndex !== -1) {
    mainBanner = remaining.splice(mainBannerIndex, 1)[0];
  }

  // Fisher-Yates Shuffle sul resto delle immagini
  for (let i = remaining.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
  }

  // Pass per evitare che due immagini consecutive appartengano allo stesso personaggio
  for (let i = 1; i < remaining.length; i++) {
    if (remaining[i].characterKey && remaining[i].characterKey === remaining[i - 1].characterKey) {
      let swapIdx = -1;
      for (let j = i + 1; j < remaining.length; j++) {
        if (remaining[j].characterKey !== remaining[i].characterKey) {
          swapIdx = j;
          break;
        }
      }
      if (swapIdx === -1) {
        for (let j = 0; j < i - 1; j++) {
          if (remaining[j].characterKey !== remaining[i].characterKey && (j === 0 || remaining[j - 1].characterKey !== remaining[i].characterKey)) {
            swapIdx = j;
            break;
          }
        }
      }
      if (swapIdx !== -1) {
        [remaining[i], remaining[swapIdx]] = [remaining[swapIdx], remaining[i]];
      }
    }
  }

  // L'immagine principale della collana deve essere sempre la prima slide
  return mainBanner ? [mainBanner, ...remaining] : remaining;
}

function setupHeroCarousel(items) {
  const container = document.getElementById('hero-carousel');
  const slidesTrack = document.getElementById('hero-carousel-slides');
  const indicatorsContainer = document.getElementById('hero-carousel-indicators');
  const prevBtn = document.getElementById('hero-carousel-prev');
  const nextBtn = document.getElementById('hero-carousel-next');

  if (!container || !slidesTrack) return;

  const shuffledItems = shuffleBanners(items);
  heroCarouselState.manifest = shuffledItems;
  heroCarouselState.currentIndex = 0;
  const total = shuffledItems.length;

  // Render slides preserving the first element for zero CLS
  slidesTrack.innerHTML = shuffledItems.map((item, idx) => {
    const isActive = idx === 0;
    const altText = escapeHtml(getBannerAlt(item, currentLanguage));
    const isPriority = idx === 0;
    return `
      <div class="hero-carousel-slide ${isActive ? 'active' : ''}" 
           data-index="${idx}" 
           role="group" 
           aria-roledescription="slide" 
           aria-label="${idx + 1} di ${total}"
           ${isActive ? '' : 'aria-hidden="true"'}>
        <img 
          src="${escapeHtml(item.src)}" 
          alt="${altText}" 
          class="hero-banner-img" 
          ${isPriority ? 'id="hero-banner-img" fetchpriority="high" loading="eager"' : 'loading="lazy"'}
        />
      </div>
    `;
  }).join('');

  // Render indicator dots
  if (indicatorsContainer) {
    if (total <= 1) {
      indicatorsContainer.style.display = 'none';
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
    } else {
      indicatorsContainer.style.display = 'flex';
      if (prevBtn) prevBtn.style.display = 'flex';
      if (nextBtn) nextBtn.style.display = 'flex';

      indicatorsContainer.innerHTML = shuffledItems.map((item, idx) => {
        const isActive = idx === 0;
        return `
          <button type="button" 
                  class="hero-carousel-dot ${isActive ? 'active' : ''}" 
                  data-slide-to="${idx}" 
                  role="tab" 
                  aria-selected="${isActive ? 'true' : 'false'}" 
                  aria-label="Slide ${idx + 1} di ${total}">
          </button>
        `;
      }).join('');

      // Indicators click handler
      indicatorsContainer.querySelectorAll('.hero-carousel-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          const slideIdx = parseInt(dot.getAttribute('data-slide-to'), 10);
          if (!isNaN(slideIdx)) {
            goToHeroSlide(slideIdx);
            resetHeroAutoplay();
          }
        });
      });
    }
  }

  // Prev / Next button click handlers
  if (prevBtn) {
    prevBtn.onclick = (e) => {
      e.preventDefault();
      goToHeroSlide(heroCarouselState.currentIndex - 1);
      resetHeroAutoplay();
    };
  }
  if (nextBtn) {
    nextBtn.onclick = (e) => {
      e.preventDefault();
      goToHeroSlide(heroCarouselState.currentIndex + 1);
      resetHeroAutoplay();
    };
  }

  if (!heroCarouselState.initialized) {
    heroCarouselState.initialized = true;

    // Keyboard navigation when carousel container has focus
    container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        goToHeroSlide(heroCarouselState.currentIndex - 1);
        resetHeroAutoplay();
      } else if (e.key === 'ArrowRight') {
        goToHeroSlide(heroCarouselState.currentIndex + 1);
        resetHeroAutoplay();
      }
    });

    // Pause autoplay on mouse hover / resume on mouse leave
    container.addEventListener('mouseenter', () => {
      heroCarouselState.isPaused = true;
      clearTimeout(heroCarouselState.timer);
    });
    container.addEventListener('mouseleave', () => {
      heroCarouselState.isPaused = false;
      startHeroAutoplay();
    });

    // Pause autoplay on focus / resume on blur
    container.addEventListener('focusin', () => {
      heroCarouselState.isPaused = true;
      clearTimeout(heroCarouselState.timer);
    });
    container.addEventListener('focusout', (e) => {
      if (!container.contains(e.relatedTarget)) {
        heroCarouselState.isPaused = false;
        startHeroAutoplay();
      }
    });

    // Touch swipe support on mobile devices
    container.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        heroCarouselState.touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        heroCarouselState.touchEndX = e.changedTouches[0].clientX;
        const diff = heroCarouselState.touchStartX - heroCarouselState.touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            goToHeroSlide(heroCarouselState.currentIndex + 1);
          } else {
            goToHeroSlide(heroCarouselState.currentIndex - 1);
          }
          resetHeroAutoplay();
        }
      }
    }, { passive: true });
  }

  updateHeroCarouselTranslations(currentLanguage);
  startHeroAutoplay();
}

function goToHeroSlide(index) {
  const total = heroCarouselState.manifest.length;
  if (total <= 1) return;

  const newIndex = (index + total) % total;
  heroCarouselState.currentIndex = newIndex;

  const slides = document.querySelectorAll('.hero-carousel-slide');
  slides.forEach((slide, idx) => {
    const isActive = idx === newIndex;
    slide.classList.toggle('active', isActive);
    if (isActive) {
      slide.removeAttribute('aria-hidden');
    } else {
      slide.setAttribute('aria-hidden', 'true');
    }
  });

  const dots = document.querySelectorAll('.hero-carousel-dot');
  dots.forEach((dot, idx) => {
    const isActive = idx === newIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

function startHeroAutoplay() {
  clearTimeout(heroCarouselState.timer);
  if (heroCarouselState.manifest.length <= 1) return;
  if (heroCarouselState.isPaused) return;

  // Respect prefers-reduced-motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  heroCarouselState.timer = setTimeout(() => {
    goToHeroSlide(heroCarouselState.currentIndex + 1);
    startHeroAutoplay();
  }, heroCarouselState.intervalMs);
}

function resetHeroAutoplay() {
  clearTimeout(heroCarouselState.timer);
  startHeroAutoplay();
}

function updateHeroCarouselTranslations(lang) {
  if (!heroCarouselState.manifest || heroCarouselState.manifest.length === 0) return;
  const total = heroCarouselState.manifest.length;

  const slides = document.querySelectorAll('.hero-carousel-slide');
  slides.forEach((slide, idx) => {
    const item = heroCarouselState.manifest[idx];
    if (!item) return;
    const altText = getBannerAlt(item, lang);
    const img = slide.querySelector('.hero-banner-img');
    if (img) img.alt = altText;
    slide.setAttribute('aria-label', `${idx + 1} di ${total}: ${altText}`);
  });

  // Localize navigation buttons
  const prevBtn = document.getElementById('hero-carousel-prev');
  const nextBtn = document.getElementById('hero-carousel-next');
  const navLabels = {
    it: { prev: 'Slide precedente', next: 'Slide successiva' },
    en: { prev: 'Previous slide', next: 'Next slide' },
    de: { prev: 'Vorherige Folie', next: 'Nächste Folie' },
    fr: { prev: 'Diapositive précédente', next: 'Diapositive suivante' },
    es: { prev: 'Diapositiva anterior', next: 'Diapositiva siguiente' },
    nl: { prev: 'Vorige dia', next: 'Volgende dia' },
    pl: { prev: 'Poprzedni slajd', next: 'Następny slajd' },
    sv: { prev: 'Föregående bild', next: 'Nästa bild' },
    ja: { prev: '前のスライド', next: '次のスライド' }
  };
  const labels = navLabels[lang] || navLabels.it;
  if (prevBtn) {
    prevBtn.setAttribute('aria-label', labels.prev);
    prevBtn.title = labels.prev;
  }
  if (nextBtn) {
    nextBtn.setAttribute('aria-label', labels.next);
    nextBtn.title = labels.next;
  }
}

/* ==========================================================================
   SEZIONE RECENSIONI CLIENTI AMAZON (SOCIAL PROOF AUTENTICO)
   ========================================================================== */
const AMAZON_REVIEWS = [
  {
    reviewer: "Stefania Omiccioli",
    rating: 5,
    text: {
      it: "Momenti di sano divertimento e riflessioni condivise coi più piccoli. La lettura ideale per cementare il legame d'affetto tra genitori e figli, all'insegna della leggerezza, ma anche dei primi intelligenti approcci ai grandi temi della vita. Consigliatissimo!!",
      en: "Moments of wholesome fun and shared reflections with the little ones. The ideal read to strengthen the bond of affection between parents and children, filled with lightness, but also the first smart approaches to the great themes of life. Highly recommended!!",
      de: "Momente des gesunden Vergnügens und gemeinsame Gedanken mit den Kleinen. Die ideale Lektüre, um das Band der Zuneigung zwischen Eltern und Kindern zu stärken – geprägt von Leichtigkeit, aber auch ersten klugen Annäherungen an die großen Themen des Lebens. Wärmstens empfohlen!!",
      fr: "Des moments de pur plaisir et de réflexions partagées avec les plus petits. La lecture idéale pour cimenter le lien d'affection entre parents et enfants, placée sous le signe de la légèreté, mais aussi des premières approches intelligentes des grands thèmes de la vie. Vivement recommandé !!",
      es: "Momentos de sana diversión y reflexiones compartidas con los más pequeños. La lectura ideal para fortalecer el vínculo de afecto entre padres e hijos, marcada por la ligereza, pero también por los primeros acercamientos inteligentes a los grandes temas de la vida. ¡¡Muy recomendado!!",
      nl: "Momenten van gezond plezier en gedeelde reflecties met de kleintjes. De ideale lectuur om de band van genegenheid tussen ouders en kinderen te versterken, in het teken van luchtigheid, maar ook van de eerste slimme benaderingen van de grote levensthema's. Zeer aanbevolen!!",
      pl: "Chwile zdrowej zabawy i wspólnych refleksji z najmłodszymi. Idealna lektura, by zacieśnić więź miłości między rodzicami a dziećmi, pełna lekkości, ale też pierwszego mądrego podejścia do wielkich tematów życia. Gorąco polecam!!",
      sv: "Stunder av sund glädje och gemensam eftertanke med de små. Den perfekta läsningen för att stärka bandet av kärlek mellan föräldrar och barn, präglad av lätthet, men också de första kloka närmandena till livets stora frågor. Rekommenderas varmt!!",
      ja: "子どもたちと一緒に楽しむ健全な時間と、心を通わせる語らいのひととき。親子の絆を深めるのにぴったりの絵本で、軽やかな楽しさの中に、人生の大切なテーマへの知的な第一歩が詰まっています。心からおすすめします！！"
    }
  },
  {
    reviewer: "Michele L.",
    rating: 5,
    text: {
      it: "Per stimolare la curiosità. Bellissimo libro, un po' diverso dal solito perché fa approcciare alla storia in maniera divertente e che incuriosisce i piccoli. La mia bimba di 4 anni dopo averlo finito ha chiesto se la portavamo a vedere gli scavi a Roma!! Consigliatissimo, lettura bella e non pesante, adatto dai 2 anni, illustrazioni molto belle!!",
      en: "To stimulate curiosity. Beautiful book, a little different from usual because it approaches history in a fun way that intrigues the little ones. My 4-year-old girl, after finishing it, asked if we could take her to see the excavations in Rome!! Highly recommended, lovely and light reading, suitable from 2 years old, very beautiful illustrations!!",
      de: "Um die Neugier zu wecken. Wunderschönes Buch, ein wenig anders als gewohnt, weil es auf unterhaltsame Weise an die Geschichte heranführt und die Kleinen neugierig macht. Meine 4-jährige Tochter fragte nach dem Lesen, ob wir sie zu den Ausgrabungen nach Rom mitnehmen könnten!! Wärmstens empfohlen, schöne und leichte Lektüre, geeignet ab 2 Jahren, sehr schöne Illustrationen!!",
      fr: "Pour stimuler la curiosité. Magnifique livre, un peu différent de l'ordinaire car il aborde l'histoire de manière amusante et pique la curiosité des petits. Ma petite fille de 4 ans, après l'avoir terminé, a demandé si on pouvait l'emmener voir les fouilles à Rome !! Vivement recommandé, lecture belle et légère, adapté dès 2 ans, très belles illustrations !!",
      es: "Para estimular la curiosidad. Hermoso libro, un poco diferente a lo habitual porque acerca a la historia de una forma divertida que despierta la curiosidad de los más pequeños. ¡¡Mi niña de 4 años, después de terminarlo, preguntó si la llevábamos a ver las excavaciones a Roma!! Muy recomendado, lectura amena y no pesada, apto a partir de los 2 años, ¡¡ilustraciones preciosas!!",
      nl: "Om de nieuwsgierigheid te prikkelen. Prachtig boek, net even anders dan gewoonlijk omdat het op een leuke manier naar de geschiedenis toeleidt en de kleintjes nieuwsgierig maakt. Mijn 4-jarige dochter vroeg na het uitlezen of we haar mee konden nemen naar de opgravingen in Rome!! Zeer aanbevolen, fijn en niet te zwaar om te lezen, geschikt vanaf 2 jaar, hele mooie illustraties!!",
      pl: "Żeby rozbudzić ciekawość. Przepiękna książka, nieco inna niż zwykle, bo przybliża historię w zabawny sposób, który ciekawi maluchy. Moja 4-letnia córeczka po jej skończeniu zapytała, czy zabierzemy ją zobaczyć wykopaliska w Rzymie!! Gorąco polecam, wspaniała i lekka lektura, odpowiednia od 2 lat, bardzo piękne ilustracje!!",
      sv: "För att väcka nyfikenheten. Jättefin bok, lite annorlunda än vanligt eftersom den närmar sig historien på ett roligt sätt som fångar barnens intresse. Min 4-åriga flicka frågade efter att ha läst ut den om vi kunde ta med henne för att titta på utgrävningarna i Rom!! Rekommenderas varmt, fin och lättläst, passar från 2 år, jättefina illustrationer!!",
      ja: "好奇心を刺激するために。普段とはひと味違う素晴らしい本で、楽しく子どもたちの興味を惹きつけながら歴史に触れさせてくれます。4歳の娘は読み終えた後、「ローマの発掘現場を見に連れて行って！」と聞いてきました！！ 心からおすすめ、美しく読みやすい内容で、2歳から楽しめ、イラストもとても綺麗です！！"
    }
  },
  {
    reviewer: "Edoardo Gattei",
    rating: 5,
    text: {
      it: "Super!! Consigliata da un amico, questa collana si è rivelata una piacevolissima sorpresa. Mio figlio adora tutti i personaggi e la lettura di questi libri è entrata a far parte del nostro rituale della nanna! Un must have per tutti i bimbi amanti dei libri e appassionati di ruspe/ trattori ...",
      en: "Super!! Recommended by a friend, this series turned out to be a delightful surprise. My son loves all the characters and reading these books has become part of our bedtime routine! A must-have for all little ones who love books and are passionate about bulldozers/tractors...",
      de: "Super!! Von einem Freund empfohlen, hat sich diese Reihe als eine äußerst erfreuliche Überraschung erwiesen. Mein Sohn liebt alle Charaktere und das Lesen dieser Bücher ist Teil unseres Einschlafrituals geworden! Ein Must-have für alle Kinder, die Bücher lieben und von Baggern/Traktoren begeistert sind ...",
      fr: "Super !! Conseillée par un ami, cette collection s'est avérée être une très agréable surprise. Mon fils adore tous les personnages et la lecture de ces livres fait désormais partie de notre rituel du coucher ! Un must-have pour tous les petits amateurs de livres et passionnés de pelleteuses/tracteurs...",
      es: "¡¡Súper!! Recomendada por un amigo, esta colección resultó ser una sorpresa muy agradable. ¡A mi hijo le encantan todos los personajes y la lectura de estos libros se ha convertido en parte de nuestro ritual para ir a dormir! Un imprescindible para todos los niños amantes de los libros y apasionados de las excavadoras/tractores...",
      nl: "Super!! Aanbevolen door een vriend, bleek deze reeks een buitengewoon aangename verrassing. Mijn zoon is dol op alle personages en het lezen van deze boeken is vast onderdeel van ons bedtijdritueel geworden! Een must-have voor alle kindjes die van boeken houden en dol zijn op graafmachines/tractoren...",
      pl: "Super!! Polecona przez znajomego, ta seria okazała się przemiłą niespodzianką. Mój syn uwielbia wszystkich bohaterów, a czytanie tych książeczek stało się częścią naszego rytuału zasypiania! Obowiązkowa pozycja dla wszystkich dzieci kochających książki i zafascynowanych koparkami/traktorami...",
      sv: "Super!! Rekommenderad av en vän, den här serien visade sig vara en mycket trevlig överraskning. Min son älskar alla karaktärer och läsningen av dessa böcker har blivit en del av vår godnattsrutin! Ett måste för alla barn som älskar böcker och är förtjusta i grävskopor/traktorer...",
      ja: "最高です！！ 友人に勧められて購入しましたが、このシリーズは嬉しい驚きでした。息子はすべてのキャラクターが大好きで、この本を読むことが寝かしつけの習慣になりました！ 絵本が好きなお子さんや、ショベルカーやトラクターが大好きな子どもたちには必携の一冊です……"
    }
  },
  {
    reviewer: "chiara",
    rating: 5,
    text: {
      it: "Papere da salvare. Libro molto carino per imparare a rispettare gli animali che ci circondano e che i bambini vedono nella loro quotidianità, da educatrice apprezzo libri del genere. Facile e comprensibile, con immagini utili alla comprensione dei più piccoli, e scrittura in stampato maiuscolo per i più grandi.",
      en: "Ducks to rescue. Very sweet book for learning to respect the animals around us that children see in their daily lives; as an educator, I truly appreciate books of this kind. Easy and understandable, with images that help little ones comprehend, and uppercase print text for older children.",
      de: "Enten zu retten. Sehr schönes Buch, um den Respekt vor den Tieren zu lernen, die uns umgeben und die Kinder in ihrem Alltag sehen; als Erzieherin schätze ich solche Bücher sehr. Leicht und verständlich, mit Bildern, die den Kleinsten beim Verstehen helfen, und Druckschrift in Großbuchstaben für die Größeren.",
      fr: "Des canards à sauver. Très joli livre pour apprendre à respecter les animaux qui nous entourent et que les enfants voient dans leur quotidien ; en tant qu'éducatrice, j'apprécie beaucoup ce genre de livres. Facile et compréhensible, avec des images utiles à la compréhension des plus petits, et une écriture en majuscules d'imprimerie pour les plus grands.",
      es: "Patos para salvar. Libro muy bonito para aprender a respetar a los animales que nos rodean y que los niños ven en su vida cotidiana; como educadora, aprecio mucho libros de este tipo. Fácil y comprensible, con imágenes útiles para la comprensión de los más pequeños, y letra mayúscula de imprenta para los más grandes.",
      nl: "Eendjes om te redden. Heel lief boekje om respect te leren voor de dieren om ons heen die kinderen in hun dagelijks leven zien; als opvoedster waardeer ik dit soort boeken enorm. Eenvoudig en begrijpelijk, met illustraties die kleintjes helpen het verhaal te begrijpen, en hoofdletters in blokschrift voor de grotere kinderen.",
      pl: "Kaczuszki do uratowania. Bardzo ładna książeczka do nauki szacunku dla zwierząt, które nas otaczają i które dzieci widzą na co dzień; jako pedagożka bardzo cenię tego typu książki. Prosta i zrozumiała, z ilustracjami pomagającymi w zrozumieniu najmłodszym i drukowanymi dużymi literami dla starszaków.",
      sv: "Änder att rädda. Mycket fin bok för att lära sig respektera djuren runt omkring oss som barnen möter i sin vardag; som pedagog uppskattar jag verkligen sådana här böcker. Lätt och begriplig, med bilder som underlättar förståelsen för de minsta, och text i versaler för de lite äldre.",
      ja: "助けを待つアヒルたち。子どもたちが日常で目にする身近な動物たちを大切にする心を育てる、とても素敵な絵本です。教育関係者として、こうした絵本を高く評価しています。わかりやすく読みやすい内容で、小さな子の理解を助ける絵と、少し大きくなった子のための読みやすい文字が使われています。"
    }
  },
  {
    reviewer: "Martina",
    rating: 5,
    text: {
      it: "CONSIGLIATISSIMO. Primo che abbiamo preso della collana, li prenderemo tutti! Semplice e intuitivo, mio figlio lo adora!",
      en: "HIGHLY RECOMMENDED. First one we got from the series, we will get them all! Simple and intuitive, my son loves it!",
      de: "WÄRMSTENS EMPFOHLEN. Das erste, das wir aus der Reihe gekauft haben, wir werden sie alle holen! Einfach und intuitiv, mein Sohn liebt es!",
      fr: "VIVEMENT RECOMMANDÉ. Le premier que nous achetons dans la collection, nous allons tous les prendre ! Simple et intuitif, mon fils l'adore !",
      es: "MUY RECOMENDADO. El primero que compramos de la colección, ¡nos haremos con todos! Sencillo e intuitivo, ¡a mi hijo le encanta!",
      nl: "ZEER AANBEVOLEN. De eerste die we van de reeks hebben gekocht, we gaan ze allemaal halen! Eenvoudig en intuïtief, mijn zoon is er dol op!",
      pl: "GORĄCO POLECAM. Pierwsza, którą kupiliśmy z tej serii, kupimy wszystkie! Prosta i intuicyjna, mój syn ją uwielbia!",
      sv: "REKOMMENDERAS VARMT. Den första vi köpte ur serien, vi kommer att köpa alla! Enkel och intuitiv, min son älskar den!",
      ja: "心からおすすめ。シリーズで最初に手にした1冊ですが、全部揃えるつもりです！ シンプルで直感的にわかりやすく、息子も夢中になっています！"
    }
  },
  {
    reviewer: "Mattia B.",
    rating: 5,
    text: {
      it: "Colorato e divertente. La mia bimba di 20 mesi ha gradito il regalo, disegni curati e storia divertente per i bambini.",
      en: "Colorful and fun. My 20-month-old girl enjoyed the gift, well-crafted drawings and a fun story for children.",
      de: "Farbenfroh und unterhaltsam. Meiner 20 Monate alten Tochter hat das Geschenk gefallen, liebevolle Zeichnungen und eine lustige Geschichte für Kinder.",
      fr: "Coloré et amusant. Ma petite fille de 20 mois a beaucoup apprécié le cadeau, des dessins soignés et une histoire amusante pour les enfants.",
      es: "Colorido y divertido. A mi niña de 20 meses le gustó el regalo, dibujos cuidados y una historia divertida para los niños.",
      nl: "Kleurrijk en leuk. Mijn 20 maanden oude dochter vond het een geweldig cadeau, verzorgde tekeningen en een leuk verhaal voor kinderen.",
      pl: "Kolorowa i zabawna. Mojej 20-miesięcznej córeczce prezent bardzo się spodobał, staranne rysunki i ciekawa historia dla dzieci.",
      sv: "Färgglad och rolig. Min 20 månader gamla flicka uppskattade presenten, fina teckningar och en rolig berättelse för barnen.",
      ja: "カラフルで楽しい。20か月の娘はこのプレゼントをとても喜びました。丁寧なイラストと子ども向けの楽しいお話です。"
    }
  },
  {
    reviewer: "Eleonora",
    rating: 5,
    text: {
      it: "Bruno il camion e lo stagno delle papere. Attraverso questa storia emergono diversi temi importanti per la crescita dei bambini, come l'empatia, la solidarietà e il desiderio di aiutare il prossimo. Il racconto trasmette valori positivi e invita il lettore a riflettere sull'importanza della gentilezza e della collaborazione. Inoltre, le immagini sono curate e coinvolgenti: accompagnano il testo, rendono la lettura più piacevole e aiutano a comprendere meglio la storia e le emozioni dei personaggi.",
      en: "Bruno the dump truck and the duck pond. Through this story, several important themes for children's growth emerge, such as empathy, solidarity, and the desire to help others. The tale conveys positive values and invites the reader to reflect on the importance of kindness and collaboration. In addition, the illustrations are refined and engaging: they accompany the text, make reading more enjoyable, and help to better understand the story and the emotions of the characters.",
      de: "Bruno der Lastwagen und der Ententeich. Durch diese Geschichte kommen verschiedene wichtige Themen für das Heranwachsen von Kindern zum Vorschein, wie Empathie, Solidarität und der Wunsch, anderen zu helfen. Die Erzählung vermittelt positive Werte und lädt dazu ein, über die Bedeutung von Freundlichkeit und Zusammenarbeit nachzudenken. Zudem sind die Bilder liebevoll und fesselnd: Sie begleiten den Text, machen das Lesen angenehmer und helfen, die Geschichte und die Gefühle der Figuren besser zu verstehen.",
      fr: "Bruno le camion et la mare aux canards. À travers cette histoire émergent plusieurs thèmes importants pour le développement des enfants, tels que l'empathie, la solidarité et le désir d'aider son prochain. Le récit transmet des valeurs positives et invite le lecteur à réfléchir sur l'importance de la gentillesse et de la collaboration. De plus, les illustrations sont soignées et captivantes : elles accompagnent le texte, rendent la lecture plus agréable et aident à mieux comprendre l'histoire et les émotions des personnages.",
      es: "Bruno el camión y el estanque de los patos. A través de este cuento surgen varios temas importantes para el crecimiento de los niños, como la empatía, la solidaridad y el deseo de ayudar al prójimo. El relato transmite valores positivos e invita al lector a reflexionar sobre la importancia de la amabilidad y la colaboración. Además, las ilustraciones son cuidadas y envolventes: acompañan al texto, hacen la lectura más agradable y ayudan a comprender mejor la historia y las emociones de los personajes.",
      nl: "Bruno de kiepauto en de eendenvijver. Door dit verhaal komen verschillende belangrijke thema's voor de ontwikkeling van kinderen naar voren, zoals empathie, solidariteit en de wens om anderen te helpen. Het verhaal brengt positieve waarden over en nodigt de lezer uit om na te denken over het belang van vriendelijkheid en samenwerking. Bovendien zijn de illustraties verzorgd en meeslepend: ze vergezellen de tekst, maken het lezen aangenamer en helpen het verhaal en de emoties van de personages beter te begrijpen.",
      pl: "Bruno wywrotka i staw z kaczuszkami. Poprzez tę historię wyłania się kilka ważnych tematów dla rozwoju dzieci, takich jak empatia, solidarność i chęć pomocy innym. Opowieść przekazuje pozytywne wartości i zachęca czytelnika do refleksji nad znaczeniem życzliwości i współpracy. Ponadto ilustracje są staranne i wciągające: towarzyszą tekstowi, czynią czytanie przyjemniejszym i pomagają lepiej zrozumieć historię oraz emocje bohaterów.",
      sv: "Lastbilen Bruno och ankdammen. Genom den här sagan lyfts flera viktiga teman för barns utveckling fram, såsom empati, solidaritet och viljan att hjälpa andra. Berättelsen förmedlar positiva värderingar och bjuder in läsaren att reflektera över vikten av vänlighet och samarbete. Dessutom är bilderna välgjorda och fängslande: de ackompanjerar texten, gör läsningen mer njutbar och hjälper till att bättre förstå historien och karaktärernas känslor.",
      ja: "ダンプカーのブルーノとアヒルの池。この物語を通じて、思いやりや助け合い、他者を助けたいという気持ちなど、子どもの成長に欠かせない数々の大切なテーマが描かれています。前向きな価値観を伝え、優しさと協力の大切さについて考えさせてくれるお話です。さらに、丁寧で魅力的なイラストが文章に寄り添い、読書をより楽しいものにしながら、物語や登場人物の感情への理解を深めてくれます。"
    }
  },
  {
    reviewer: "Erdunga",
    rating: 5,
    text: {
      it: "Mio figlio li adora! È incredibile quanto questi libri abbiano aiutato mio figlio a rilassarsi prima di andare a dormire. Leggerli insieme la sera è diventato un momento speciale della nostra routine e lo accompagnano dolcemente verso il sonno. Li adora letteralmente e ogni sera non vede l'ora di sceglierne uno. Li consiglio davvero a chi cerca letture piacevoli e rilassanti per i più piccoli.",
      en: "My son loves them! It is incredible how much these books have helped my son relax before going to sleep. Reading them together in the evening has become a special moment of our routine and gently eases him into sleep. He literally adores them and every evening can't wait to pick one. I truly recommend them to anyone looking for pleasant and relaxing reads for the little ones.",
      de: "Mein Sohn liebt sie! Es ist unglaublich, wie sehr diese Bücher meinem Sohn geholfen haben, sich vor dem Schlafengehen zu entspannen. Sie abends gemeinsam zu lesen, ist zu einem besonderen Moment unserer Routine geworden und begleitet ihn sanft in den Schlaf. Er liebt sie buchstäblich und kann es jeden Abend kaum erwarten, sich eines auszusuchen. Ich empfehle sie wirklich jedem, der angenehme und entspannende Lektüre für die Kleinen sucht.",
      fr: "Mon fils les adore ! C'est incroyable à quel point ces livres ont aidé mon fils à se détendre avant d'aller dormir. Les lire ensemble le soir est devenu un moment privilégié de notre routine et l'accompagne doucement vers le sommeil. Il les adore littéralement et chaque soir, il a hâte d'en choisir un. Je les recommande vivement à tous ceux qui recherchent des lectures agréables et apaisantes pour les plus petits.",
      es: "¡Mi hijo los adora! Es increíble cuánto han ayudado estos libros a mi hijo a relajarse antes de ir a dormir. Leerlos juntos por la noche se ha convertido en un momento especial de nuestra rutina y lo acompañan dulcemente hacia el sueño. Literalmente los adora y cada noche está deseando elegir uno. Los recomiendo de verdad a cualquiera que busque lecturas agradables y relajantes para los más pequeños.",
      nl: "Mijn zoon is er dol op! Het is ongelooflijk hoeveel deze boeken mijn zoon hebben geholpen om te ontspannen voor het slapengaan. Ze 's avonds samen lezen is een bijzonder moment in onze routine geworden en begeleidt hem zachtjes naar de slaap. Hij is er letterlijk dol op en kan elke avond niet wachten om er eentje te kiezen. Ik raad ze echt aan voor wie op zoek is naar prettige en ontspannende verhalen voor de kleintjes.",
      pl: "Mój syn je uwielbia! To niesamowite, jak bardzo te książki pomogły mojemu synowi wyciszyć się przed snem. Wspólne czytanie wieczorem stało się wyjątkową częścią naszej rutyny i łagodnie prowadzi go w stronę snu. Dosłownie je uwielbia i każdego wieczoru nie może się doczekać, aż wybierze jedną z nich. Z całego serca polecam je każdemu, kto szuka przyjemnych i wyciszających lektur dla najmłodszych.",
      sv: "Min son älskar dem! Det är otroligt hur mycket de här böckerna har hjälpt min son att varva ner innan han ska sova. Att läsa dem tillsammans på kvällen har blivit en speciell stund i vår rutin och vaggar honom mjukt till sömns. Han fullkomligt älskar dem och ser varje kväll fram emot att välja en. Jag rekommenderar dem verkligen till alla som söker trevlig och lugnande läsning för de små.",
      ja: "息子が大のお気に入りです！ この本が寝る前の息子のリラックスにどれほど役立ったか、驚くほどです。夜に一緒に読むことが日課の特別な時間になり、心地よい眠りへと優しく導いてくれます。息子は文字通り夢中になっていて、毎晩どれを読もうか選ぶのが待ちきれない様子です。小さな子のための心地よくリラックスできる本を探している方に、心からおすすめします。"
    }
  }
];

const reviewsSliderState = {
  currentIndex: 0,
  touchStartX: 0,
  touchEndX: 0,
  initialized: false
};

function getVisibleReviewCardsCount() {
  const width = window.innerWidth;
  if (width > 1024) return 3;
  if (width > 640) return 2;
  return 1;
}

function getMaxReviewIndex() {
  const visible = getVisibleReviewCardsCount();
  return Math.max(0, AMAZON_REVIEWS.length - visible);
}

function initReviewsSlider() {
  const track = document.getElementById('reviews-slider-track');
  const carousel = document.getElementById('reviews-carousel');
  const prevBtn = document.getElementById('reviews-prev-btn');
  const nextBtn = document.getElementById('reviews-next-btn');

  if (!track || !carousel) return;

  renderReviewCards();
  updateReviewsSliderPosition();
  renderReviewIndicators();

  if (prevBtn) {
    prevBtn.onclick = (e) => {
      e.preventDefault();
      slideReviews(-1);
    };
  }

  if (nextBtn) {
    nextBtn.onclick = (e) => {
      e.preventDefault();
      slideReviews(1);
    };
  }

  if (!reviewsSliderState.initialized) {
    reviewsSliderState.initialized = true;

    // Keyboard navigation on carousel
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        slideReviews(-1);
      } else if (e.key === 'ArrowRight') {
        slideReviews(1);
      }
    });

    // Touch swipe support
    carousel.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        reviewsSliderState.touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        reviewsSliderState.touchEndX = e.changedTouches[0].clientX;
        const diff = reviewsSliderState.touchStartX - reviewsSliderState.touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            slideReviews(1);
          } else {
            slideReviews(-1);
          }
        }
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      const maxIdx = getMaxReviewIndex();
      if (reviewsSliderState.currentIndex > maxIdx) {
        reviewsSliderState.currentIndex = maxIdx;
      }
      updateReviewsSliderPosition();
      renderReviewIndicators();
    });
  }

  updateReviewsTranslations(currentLanguage);
}

function renderReviewCards() {
  const track = document.getElementById('reviews-slider-track');
  if (!track) return;

  const strings = I18N[currentLanguage] || I18N.it;
  const ratingLabel = strings.reviewsRatingLabel || 'Valutazione: ';
  const amazonSource = strings.reviewsAmazonSource || 'Recensione Amazon';

  track.innerHTML = AMAZON_REVIEWS.map((review, idx) => {
    const initial = review.reviewer.charAt(0).toUpperCase();
    const reviewText = (typeof review.text === 'object' && review.text[currentLanguage])
      ? review.text[currentLanguage]
      : (review.text.it || review.text);
    return `
      <article class="review-card" data-review-index="${idx}">
        <div class="review-card-header">
          <div class="review-stars" aria-label="${escapeHtml(ratingLabel)} 5/5">
            <span class="review-rating-label">${escapeHtml(ratingLabel)}</span>
            <span class="review-stars-icons" aria-hidden="true">★★★★★</span>
          </div>
          <span class="review-quote-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </span>
        </div>
        <div class="review-body">
          <p class="review-text">"${escapeHtml(reviewText)}"</p>
        </div>
        <div class="review-card-footer">
          <div class="reviewer-meta">
            <div class="reviewer-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
            <h3 class="reviewer-name">${escapeHtml(review.reviewer)}</h3>
          </div>
          <div class="review-amazon-badge" title="Recensione autentica da Amazon">
            <img src="assets/amazon-logo.jpg" alt="Amazon" class="review-amazon-img" width="18" height="18" />
            <span class="amazon-label-text">${escapeHtml(amazonSource)}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function slideReviews(direction) {
  const maxIndex = getMaxReviewIndex();
  let nextIndex = reviewsSliderState.currentIndex + direction;
  if (nextIndex < 0) nextIndex = 0;
  if (nextIndex > maxIndex) nextIndex = maxIndex;

  reviewsSliderState.currentIndex = nextIndex;
  updateReviewsSliderPosition();
  updateReviewIndicators();
}

function goToReviewSlide(index) {
  const maxIndex = getMaxReviewIndex();
  reviewsSliderState.currentIndex = Math.min(Math.max(0, index), maxIndex);
  updateReviewsSliderPosition();
  updateReviewIndicators();
}

function updateReviewsSliderPosition() {
  const track = document.getElementById('reviews-slider-track');
  const prevBtn = document.getElementById('reviews-prev-btn');
  const nextBtn = document.getElementById('reviews-next-btn');
  if (!track) return;

  const firstCard = track.querySelector('.review-card');
  if (!firstCard) return;

  const cardWidth = firstCard.offsetWidth;
  const style = window.getComputedStyle(track);
  const gap = parseFloat(style.gap) || 24;

  const offset = reviewsSliderState.currentIndex * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;

  const maxIndex = getMaxReviewIndex();
  if (prevBtn) {
    prevBtn.disabled = (reviewsSliderState.currentIndex === 0);
  }
  if (nextBtn) {
    nextBtn.disabled = (reviewsSliderState.currentIndex >= maxIndex);
  }
}

function renderReviewIndicators() {
  const indicators = document.getElementById('reviews-indicators');
  if (!indicators) return;

  const maxIndex = getMaxReviewIndex();
  const totalDots = maxIndex + 1;

  if (totalDots <= 1) {
    indicators.style.display = 'none';
    return;
  }

  indicators.style.display = 'flex';
  let dotsHtml = '';
  for (let i = 0; i < totalDots; i++) {
    const isActive = i === reviewsSliderState.currentIndex;
    dotsHtml += `
      <button type="button" 
              class="reviews-dot ${isActive ? 'active' : ''}" 
              data-dot-index="${i}" 
              role="tab" 
              aria-selected="${isActive ? 'true' : 'false'}" 
              aria-label="Gruppo recensioni ${i + 1} di ${totalDots}">
      </button>
    `;
  }
  indicators.innerHTML = dotsHtml;

  indicators.querySelectorAll('.reviews-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const dotIdx = parseInt(dot.getAttribute('data-dot-index'), 10);
      if (!isNaN(dotIdx)) {
        goToReviewSlide(dotIdx);
      }
    });
  });
}

function updateReviewIndicators() {
  const dots = document.querySelectorAll('.reviews-dot');
  dots.forEach((dot, idx) => {
    const isActive = idx === reviewsSliderState.currentIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

function updateReviewsTranslations(lang) {
  const strings = I18N[lang] || I18N.it;
  setText('reviews-section-title', strings.reviewsTitle || 'Recensioni');
  setText('reviews-section-subtitle', strings.reviewsSubtitle || 'Cosa dicono i genitori che hanno letto le nostre storie');

  const prevBtn = document.getElementById('reviews-prev-btn');
  const nextBtn = document.getElementById('reviews-next-btn');
  if (prevBtn && strings.reviewsPrevAria) {
    prevBtn.setAttribute('aria-label', strings.reviewsPrevAria);
    prevBtn.title = strings.reviewsPrevAria;
  }
  if (nextBtn && strings.reviewsNextAria) {
    nextBtn.setAttribute('aria-label', strings.reviewsNextAria);
    nextBtn.title = strings.reviewsNextAria;
  }

  const track = document.getElementById('reviews-slider-track');
  if (track) {
    const ratingLabel = strings.reviewsRatingLabel || 'Valutazione: ';
    const amazonSource = strings.reviewsAmazonSource || 'Recensione Amazon';

    track.querySelectorAll('.review-rating-label').forEach(el => {
      el.textContent = ratingLabel;
    });
    track.querySelectorAll('.review-stars').forEach(el => {
      el.setAttribute('aria-label', ratingLabel + '5/5');
    });
    track.querySelectorAll('.amazon-label-text').forEach(el => {
      el.textContent = amazonSource;
    });

    track.querySelectorAll('.review-card').forEach(card => {
      const idx = parseInt(card.getAttribute('data-review-index'), 10);
      const review = AMAZON_REVIEWS[idx];
      if (review) {
        const textEl = card.querySelector('.review-text');
        const reviewText = (typeof review.text === 'object' && review.text[lang])
          ? review.text[lang]
          : (review.text.it || review.text);
        if (textEl) {
          textEl.textContent = `"${reviewText}"`;
        }
      }
    });
  }
}

/* ==========================================================================
   AUTHOR PAGE: ORIGINS CAROUSEL CONTROLLER
   ========================================================================== */

const authorCarouselState = {
  currentIndex: 0,
  totalSlides: 10,
  timer: null,
  resumeTimer: null,
  intervalMs: 5000,
  isPaused: false,
  touchStartX: 0,
  touchEndX: 0,
  initialized: false
};

function initAuthorCarousel() {
  const container = document.getElementById('author-carousel');
  if (!container) return;

  const slides = container.querySelectorAll('.author-carousel-slide');
  const dots = container.querySelectorAll('.author-dot');
  const prevBtn = document.getElementById('author-carousel-prev');
  const nextBtn = document.getElementById('author-carousel-next');

  if (!slides || slides.length === 0) return;
  authorCarouselState.totalSlides = slides.length;

  function showAuthorSlide(index) {
    const total = authorCarouselState.totalSlides;
    index = ((index % total) + total) % total;
    authorCarouselState.currentIndex = index;

    slides.forEach((slide, idx) => {
      const isActive = (idx === index);
      if (isActive) {
        slide.classList.add('active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.classList.remove('active');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, idx) => {
      const isActive = (idx === index);
      if (isActive) {
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
      }
    });

    scheduleNextSlide();
  }

  function scheduleNextSlide() {
    clearTimeout(authorCarouselState.timer);
    if (authorCarouselState.isPaused || authorCarouselState.totalSlides <= 1) return;
    authorCarouselState.timer = setTimeout(() => {
      showAuthorSlide(authorCarouselState.currentIndex + 1);
    }, authorCarouselState.intervalMs);
  }

  function pauseAndScheduleResume(delayMs = 6000) {
    authorCarouselState.isPaused = true;
    clearTimeout(authorCarouselState.timer);
    clearTimeout(authorCarouselState.resumeTimer);
    authorCarouselState.resumeTimer = setTimeout(() => {
      authorCarouselState.isPaused = false;
      scheduleNextSlide();
    }, delayMs);
  }

  if (!authorCarouselState.initialized) {
    authorCarouselState.initialized = true;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        pauseAndScheduleResume();
        showAuthorSlide(authorCarouselState.currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        pauseAndScheduleResume();
        showAuthorSlide(authorCarouselState.currentIndex + 1);
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        pauseAndScheduleResume();
        showAuthorSlide(idx);
      });
    });

    // Pause on hover
    container.addEventListener('mouseenter', () => {
      authorCarouselState.isPaused = true;
      clearTimeout(authorCarouselState.timer);
    });

    container.addEventListener('mouseleave', () => {
      authorCarouselState.isPaused = false;
      scheduleNextSlide();
    });

    // Accessible keyboard navigation
    container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        pauseAndScheduleResume();
        showAuthorSlide(authorCarouselState.currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        pauseAndScheduleResume();
        showAuthorSlide(authorCarouselState.currentIndex + 1);
      }
    });

    // Touch swipe support for smartphone
    container.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        authorCarouselState.touchStartX = e.touches[0].clientX;
      }
      authorCarouselState.isPaused = true;
      clearTimeout(authorCarouselState.timer);
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        authorCarouselState.touchEndX = e.changedTouches[0].clientX;
        const diff = authorCarouselState.touchStartX - authorCarouselState.touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            showAuthorSlide(authorCarouselState.currentIndex + 1);
          } else {
            showAuthorSlide(authorCarouselState.currentIndex - 1);
          }
        }
      }
      pauseAndScheduleResume(5000);
    }, { passive: true });
  }

  showAuthorSlide(0);
}





/* ==========================================================================
   FANO CAROUSELS (PAGINE ORIGINALI & ILLUSTRAZIONI COLORATE)
   ========================================================================== */
function initFanoSliders() {
  if (document.getElementById('fano-slider-pages')) {
    initSingleFanoSlider({
      sliderId: 'fano-slider-pages',
      trackId: 'fano-pages-track',
      prevBtnId: 'fano-pages-prev',
      nextBtnId: 'fano-pages-next',
      dotsId: 'fano-pages-dots'
    });
  }
  if (document.getElementById('fano-slider-activities')) {
    initSingleFanoSlider({
      sliderId: 'fano-slider-activities',
      trackId: 'fano-activities-track',
      prevBtnId: 'fano-activities-prev',
      nextBtnId: 'fano-activities-next',
      dotsId: 'fano-activities-dots'
    });
  }
  if (document.getElementById('fano-slider-colored')) {
    initSingleFanoSlider({
      sliderId: 'fano-slider-colored',
      trackId: 'fano-colored-track',
      prevBtnId: 'fano-colored-prev',
      nextBtnId: 'fano-colored-next',
      dotsId: 'fano-colored-dots'
    });
  }
}

function initSingleFanoSlider(opts) {
  const slider = document.getElementById(opts.sliderId);
  const track = document.getElementById(opts.trackId);
  const prevBtn = document.getElementById(opts.prevBtnId);
  const nextBtn = document.getElementById(opts.nextBtnId);
  const dotsContainer = document.getElementById(opts.dotsId);

  if (!slider || !track) return;

  const cards = track.children;
  const totalCards = cards.length;
  if (totalCards === 0) return;

  let currentIndex = 0;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 1024) return 3;
    if (w >= 640) return 2;
    return 1;
  }

  function getMaxIndex() {
    const visible = getVisibleCount();
    return Math.max(0, totalCards - visible);
  }

  function updateDots() {
    if (!dotsContainer) return;
    const maxIdx = getMaxIndex();
    const count = maxIdx + 1;
    if (count <= 1) {
      dotsContainer.style.display = 'none';
      return;
    }
    dotsContainer.style.display = 'flex';
    dotsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'fano-slider-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.onclick = () => {
        currentIndex = i;
        updatePosition();
      };
      dotsContainer.appendChild(dot);
    }
  }

  function updatePosition() {
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = maxIdx;
    if (currentIndex < 0) currentIndex = 0;

    const firstCard = cards[0];
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 20;
    const offset = currentIndex * (cardWidth + gap);

    track.style.transform = 'translateX(-' + offset + 'px)';

    if (prevBtn) prevBtn.disabled = (currentIndex === 0);
    if (nextBtn) nextBtn.disabled = (currentIndex >= maxIdx);

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.fano-slider-dot');
      dots.forEach((d, idx) => {
        d.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = Math.max(0, currentIndex - 1);
      updatePosition();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
      updatePosition();
    });
  }

  let touchStartX = 0;
  let touchEndX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
      } else {
        currentIndex = Math.max(0, currentIndex - 1);
      }
      updatePosition();
    }
  }, { passive: true });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      updateDots();
      updatePosition();
    }, 100);
  });

  updateDots();
  updatePosition();
}


/* ==========================================================================
   FANO COVER CAROUSEL (Manual only - NO autoplay)
   ========================================================================== */
let fanoCoverIndex = 0;

function goToFanoCoverSlide(index) {
  const carousel = document.getElementById('fano-cover-carousel');
  if (!carousel) return;
  const slides = carousel.querySelectorAll('.fano-cover-slide');
  const pills = carousel.querySelectorAll('.fano-cover-pill');
  const prevBtn = document.getElementById('fano-cover-prev');
  const nextBtn = document.getElementById('fano-cover-next');
  if (!slides || slides.length === 0) return;

  fanoCoverIndex = Math.max(0, Math.min(slides.length - 1, index));

  slides.forEach((slide, idx) => {
    const isActive = (idx === fanoCoverIndex);
    slide.classList.toggle('active', isActive);
    slide.setAttribute('aria-hidden', !isActive);
  });

  pills.forEach((pill, idx) => {
    const isActive = (idx === fanoCoverIndex);
    pill.classList.toggle('active', isActive);
    pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  if (prevBtn) {
    prevBtn.disabled = (fanoCoverIndex === 0);
  }
  if (nextBtn) {
    nextBtn.disabled = (fanoCoverIndex === slides.length - 1);
  }
}

function changeFanoCoverSlide(delta) {
  goToFanoCoverSlide(fanoCoverIndex + delta);
}

window.goToFanoCoverSlide = goToFanoCoverSlide;
window.changeFanoCoverSlide = changeFanoCoverSlide;

function initFanoCoverCarousel() {
  const carousel = document.getElementById('fano-cover-carousel');
  if (!carousel) return;

  goToFanoCoverSlide(0);

  // Keyboard navigation when focused on carousel
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      changeFanoCoverSlide(-1);
    } else if (e.key === 'ArrowRight') {
      changeFanoCoverSlide(1);
    }
  });

  // Touch swipe support (manual gesture only)
  let touchStartX = 0;
  carousel.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartX = e.touches[0].clientX;
    }
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    if (e.changedTouches && e.changedTouches.length > 0) {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          changeFanoCoverSlide(1);
        } else {
          changeFanoCoverSlide(-1);
        }
      }
    }
  }, { passive: true });
}


const EPISODES_DATA = {
  1: {
    it: {
      title: "Benny l'escavatore e la collina che cambiava forma",
      metaDesc: "Ascolta l'audio o guarda il video della storia Benny l'escavatore e la collina che cambiava forma per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Benny the Excavator and the Shape-Shifting Hill",
      metaDesc: "Listen to the audio or watch the video of the story Benny the Excavator and the Shape-Shifting Hill for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Benny l'excavateur et la colline qui changeait de forme",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Benny l'excavateur et la colline qui changeait de forme pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Bagger Benny und der Zauberhügel",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Bagger Benny und der Zauberhügel für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Benny la excavadora y la colina que cambiaba de forma",
      metaDesc: "Escucha el audio o mira el video del cuento Benny la excavadora y la colina que cambiaba de forma para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Benny de graafmachine en de heuvel",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Benny de graafmachine en de heuvel voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Koparka Benny i wzgórze",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Koparka Benny i wzgórze dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Grävskopan Benny och kullen",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Grävskopan Benny och kullen för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ショベルカーのベニーとふしぎな丘",
      metaDesc: "CSA Books 4 Kidsの読者のために『ショベルカーのベニーとふしぎな丘』の朗読音声や動画をお楽しみください。"
    }
  },
  2: {
    it: {
      title: "Rudy la ruspa e la spiaggia che scompariva",
      metaDesc: "Ascolta l'audio o guarda il video della storia Rudy la ruspa e la spiaggia che scompariva per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Rudy the Bulldozer and the Vanishing Beach",
      metaDesc: "Listen to the audio or watch the video of the story Rudy the Bulldozer and the Vanishing Beach for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Rudy le bulldozer et la plage qui disparaissait",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Rudy le bulldozer et la plage qui disparaissait pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Planierraupe Rudy und der verschwundene Strand",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Planierraupe Rudy und der verschwundene Strand für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Rudy el bulldozer y la playa que desaparecía",
      metaDesc: "Escucha el audio o mira el video del cuento Rudy el bulldozer y la playa que desaparecía para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Rudy de bulldozer en het verdwijnende strand",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Rudy de bulldozer en het verdwijnende strand voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Spychacz Rudy i znikająca plaża",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Spychacz Rudy i znikająca plaża dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Schaktmaskinen Rudy och stranden",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Schaktmaskinen Rudy och stranden för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ブルドーザーのルディと消えた砂浜",
      metaDesc: "CSA Books 4 Kidsの読者のために『ブルドーザーのルディと消えた砂浜』の朗読音声や動画をお楽しみください。"
    }
  },
  3: {
    it: {
      title: "Leo la gru e le gemme della montagna",
      metaDesc: "Ascolta l'audio o guarda il video della storia Leo la gru e le gemme della montagna per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Leo the Crane and the Mountain Gems",
      metaDesc: "Listen to the audio or watch the video of the story Leo the Crane and the Mountain Gems for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Leo la grue et les gemmes de la montagne",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Leo la grue et les gemmes de la montagne pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Kran Leo und die Bergedelsteine",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Kran Leo und die Bergedelsteine für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Leo la grúa y las gemas de la montaña",
      metaDesc: "Escucha el audio o mira el video del cuento Leo la grúa y las gemas de la montaña para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Leo de kraanwagen en de berg",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Leo de kraanwagen en de berg voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Dźwig Leo i skarby góry",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Dźwig Leo i skarby góry dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Kranbilen Leo och bergskristallerna",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Kranbilen Leo och bergskristallerna för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "クレーン車のレオと山のほうせき",
      metaDesc: "CSA Books 4 Kidsの読者のために『クレーン車のレオと山のほうせき』の朗読音声や動画をお楽しみください。"
    }
  },
  4: {
    it: {
      title: "Bruno il camion e il laghetto delle papere",
      metaDesc: "Ascolta l'audio o guarda il video della storia Bruno il camion e il laghetto delle papere per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Bruno the Dump Truck and the Duck Pond",
      metaDesc: "Listen to the audio or watch the video of the story Bruno the Dump Truck and the Duck Pond for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Bruno le camion et la mare aux canards",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Bruno le camion et la mare aux canards pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Laster Bruno und der Ententeich",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Laster Bruno und der Ententeich für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Bruno el camión y el estanque de los patos",
      metaDesc: "Escucha el audio o mira el video del cuento Bruno el camión y el estanque de los patos para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Bruno de vrachtwagen en de eendenvijver",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Bruno de vrachtwagen en de eendenvijver voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Ciężarówka Bruno i kaczuszki",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Ciężarówka Bruno i kaczuszki dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Lastbilen Bruno och ankdammen",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Lastbilen Bruno och ankdammen för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ダンプカーのブルーノとカモのいけ",
      metaDesc: "CSA Books 4 Kidsの読者のために『ダンプカーのブルーノとカモのいけ』の朗読音声や動画をお楽しみください。"
    }
  }
};

if (typeof window !== 'undefined') {
  window.EPISODES_DATA = EPISODES_DATA;
}

const EPISODES_DATA_VOL2 = {
  1: {
    it: {
      title: "Benny l'escavatore e le monete dell'antica Roma",
      metaDesc: "Ascolta l'audio o guarda il video della storia Benny l'escavatore e le monete dell'antica Roma per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Benny the Excavator and the Coins of Ancient Rome",
      metaDesc: "Listen to the audio or watch the video of the story Benny the Excavator and the Coins of Ancient Rome for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Benny l'excavateur et les pièces de l'antiquité romaine",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Benny l'excavateur et les pièces de l'antiquité romaine pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Bagger Benny und die antiken römischen Münzen",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Bagger Benny und die antiken römischen Münzen für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Benny la excavadora y las monedas de la antigua Roma",
      metaDesc: "Escucha el audio o mira el video del cuento Benny la excavadora y las monedas de la antigua Roma para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Benny de graafmachine en de munten van het oude Rome",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Benny de graafmachine en de munten van het oude Rome voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Koparka Benny i monety starożytnego Rzymu",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Koparka Benny i monety starożytnego Rzymu dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Grävskopan Benny och det antika Roms mynt",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Grävskopan Benny och det antika Roms mynt för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ショベルカーのベニーと古代ローマのコイン",
      metaDesc: "CSA Books 4 Kidsの読者のために『ショベルカーのベニーと古代ローマのコイン』の朗読音声や動画をお楽しみください。"
    }
  },
  2: {
    it: {
      title: "Nina la betoniera e il ponte dei coniglietti",
      metaDesc: "Ascolta l'audio o guarda il video della storia Nina la betoniera e il ponte dei coniglietti per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Nina the Cement Truck and the Bunny Bridge",
      metaDesc: "Listen to the audio or watch the video of the story Nina the Cement Truck and the Bunny Bridge for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Nina la bétonnière et le pont des petits lapins",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Nina la bétonnière et le pont des petits lapins pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Betonmischerin Nina und die Hasenbrücke",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Betonmischerin Nina und die Hasenbrücke für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Nina la hormigonera y el puente de los conejitos",
      metaDesc: "Escucha el audio o mira el video del cuento Nina la hormigonera y el puente de los conejitos para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Nina de betonmolen en de konijnenbrug",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Nina de betonmolen en de konijnenbrug voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Betoniarka Nina i most króliczków",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Betoniarka Nina i most króliczków dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Betongblandaren Nina och kaninbron",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Betongblandaren Nina och kaninbron för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ミキサー車のニーナとうさぎの橋",
      metaDesc: "CSA Books 4 Kidsの読者のために『ミキサー車のニーナとうさぎの橋』の朗読音声や動画をお楽しみください。"
    }
  },
  3: {
    it: {
      title: "Rino il rullo e i ladri del cantiere",
      metaDesc: "Ascolta l'audio o guarda il video della storia Rino il rullo e i ladri del cantiere per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Rino the Roller and the Construction Site Thieves",
      metaDesc: "Listen to the audio or watch the video of the story Rino the Roller and the Construction Site Thieves for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Rino le rouleau compresseur et les voleurs du chantier",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Rino le rouleau compresseur et les voleurs du chantier pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Walze Rino und die Baustellendiebe",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Walze Rino und die Baustellendiebe für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Rino el rodillo y los ladrones de la obra",
      metaDesc: "Escucha el audio o mira el video del cuento Rino el rodillo y los ladrones de la obra para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Rino de wals en de dieven op de bouwplaats",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Rino de wals en de dieven op de bouwplaats voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Walec Rino i złodzieje na placu budowy",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Walec Rino i złodzieje na placu budowy dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Välten Rino och tjuvarna på byggarbetsplatsen",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Välten Rino och tjuvarna på byggarbetsplatsen för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "ロードローラーのリノと工事現場のどろぼう",
      metaDesc: "CSA Books 4 Kidsの読者のために『ロードローラーのリノと工事現場のどろぼう』の朗読音声や動画をお楽しみください。"
    }
  },
  4: {
    it: {
      title: "Leo la gru e il nido della cinciallegra",
      metaDesc: "Ascolta l'audio o guarda il video della storia Leo la gru e il nido della cinciallegra per i lettori di CSA Books 4 Kids."
    },
    en: {
      title: "Leo the Crane and the Little Bird's Nest",
      metaDesc: "Listen to the audio or watch the video of the story Leo the Crane and the Little Bird's Nest for readers of CSA Books 4 Kids."
    },
    fr: {
      title: "Leo la grue et le nid de la mésange",
      metaDesc: "Écoutez l'audio ou regardez la vidéo de l'histoire Leo la grue et le nid de la mésange pour les lecteurs de CSA Books 4 Kids."
    },
    de: {
      title: "Kran Leo und das Meisennest",
      metaDesc: "Hören Sie das Audio oder sehen Sie sich das Video der Geschichte Kran Leo und das Meisennest für Leser von CSA Books 4 Kids an."
    },
    es: {
      title: "Leo la grúa y el nido del carbonero",
      metaDesc: "Escucha el audio o mira el video del cuento Leo la grúa y el nido del carbonero para los lectores de CSA Books 4 Kids."
    },
    nl: {
      title: "Leo de kraan en het nest van de koolmees",
      metaDesc: "Luister naar de audio of bekijk de video van het verhaal Leo de kraan en het nest van de koolmees voor lezers van CSA Books 4 Kids."
    },
    pl: {
      title: "Dźwig Leo i gniazdo sikorki",
      metaDesc: "Posłuchaj nagrania lub obejrzyj wideo z opowieścią Dźwig Leo i gniazdo sikorki dla czytelników CSA Books 4 Kids."
    },
    se: {
      title: "Kranen Leo och talgoxens bo",
      metaDesc: "Lyssna på ljudet eller titta på videon till sagan Kranen Leo och talgoxens bo för läsare av CSA Books 4 Kids."
    },
    jp: {
      title: "クレーン車のレオとシジュウカラの巣",
      metaDesc: "CSA Books 4 Kidsの読者のために『クレーン車のレオとシジュウカラの巣』の朗読音声や動画をお楽しみください。"
    }
  }
};

if (typeof window !== 'undefined') {
  window.EPISODES_DATA_VOL2 = EPISODES_DATA_VOL2;
}

function getActiveEpisodeVolume() {
  const mainEl = document.getElementById('episode-page-main');
  if (mainEl && mainEl.dataset.volume) {
    return parseInt(mainEl.dataset.volume, 10) || 1;
  }
  const path = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
  if (path.includes('vol2')) return 2;
  return 1;
}

function getActiveEpisodeNumber() {
  const mainEl = document.getElementById('episode-page-main');
  if (mainEl && mainEl.dataset.episode) {
    return parseInt(mainEl.dataset.episode, 10) || 1;
  }
  const path = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
  if (path.includes('ep1')) return 1;
  if (path.includes('ep2')) return 2;
  if (path.includes('ep3')) return 3;
  if (path.includes('ep4')) return 4;
  return 1;
}

function getEpisodeStatusText(key) {
  const lang = (typeof currentLanguage === 'string' && currentLanguage)
    ? currentLanguage.toLowerCase()
    : (document.documentElement.lang || 'it').toLowerCase();
  const strings = (typeof I18N !== 'undefined' && I18N[lang]) ? I18N[lang] : {};
  const isIt = (lang === 'it');
  const isFr = (lang === 'fr');
  const isEs = (lang === 'es');
  const defaults = {
    audio: strings.episodeStatusAudio || 'Audio',
    video: strings.episodeStatusVideo || (isFr ? 'Vidéo' : (isEs ? 'Vídeo' : 'Video')),
    audioPlaying: strings.episodeStatusAudioPlaying || (isFr ? 'Lecture audio en cours...' : (isEs ? 'Reproduciendo audio...' : (isIt ? 'Riproduzione audio in corso...' : 'Playing audio...'))),
    videoPlaying: strings.episodeStatusVideoPlaying || (isFr ? 'Lecture de la vidéo en cours...' : (isEs ? 'Reproduciendo vídeo...' : (isIt ? 'Riproduzione video in corso...' : 'Video playback in progress...'))),
    audioPaused: strings.episodeStatusAudioPaused || (isFr ? 'Audio en pause' : (isEs ? 'Audio en pausa' : (isIt ? 'Audio in pausa' : 'Audio paused'))),
    videoPaused: strings.episodeStatusVideoPaused || (isFr ? 'Vidéo en pause' : (isEs ? 'Vídeo en pausa' : (isIt ? 'Video in pausa' : 'Video paused'))),
    audioEnded: strings.episodeStatusAudioEnded || (isFr ? 'Écoute terminée' : (isEs ? 'Audio finalizado' : (isIt ? 'Ascolto completato' : 'Audio finished'))),
    videoEnded: strings.episodeStatusVideoEnded || (isFr ? 'Visionnage terminé' : (isEs ? 'Vídeo finalizado' : (isIt ? 'Visione completata' : 'Video finished')))
  };
  return defaults[key] || '';
}
if (typeof window !== 'undefined') {
  window.getEpisodeStatusText = getEpisodeStatusText;
}

function updateEpisodePage(lang) {
  lang = (lang || 'it').toLowerCase();
  const epVol = getActiveEpisodeVolume();
  const strings = I18N[lang] || I18N.it;
  const epNum = getActiveEpisodeNumber();
  const isIt = (lang === 'it');
  const isFr = (lang === 'fr');
  const isEs = (lang === 'es');
  const langFolder = isFr ? 'FR' : (isIt ? 'IT' : ((isEs && epVol === 1) ? 'ES' : 'EN'));
  const padEp = String(epNum).padStart(2, '0');
  const bundleFolder = 'Bundle.Volume.' + epVol;

  const epInfo = (epVol === 2)
    ? ((typeof EPISODES_DATA_VOL2 !== 'undefined' && EPISODES_DATA_VOL2[epNum]) ? EPISODES_DATA_VOL2[epNum] : null)
    : ((typeof EPISODES_DATA !== 'undefined' && EPISODES_DATA[epNum]) ? EPISODES_DATA[epNum] : null);

  const langEp = epInfo ? (epInfo[lang] || epInfo.en || epInfo.it) : null;
  const storyTitle = langEp ? langEp.title : (document.getElementById('episode-title')?.textContent || '');

  // 1. Copertina Libro Raccolta
  const bookCoverImg = document.getElementById('episode-book-cover-img');
  if (bookCoverImg) {
    if (epVol === 1) {
      bookCoverImg.src = isIt
        ? 'books/csa-vol1/it/cover.png'
        : (isFr ? 'books/csa-vol1/fr/cover.png' : (isEs ? 'books/csa-vol1/es/cover.png' : 'books/csa-vol1/en/cover.png'));
    } else {
      bookCoverImg.src = isIt
        ? 'books/csa-vol2/it/cover.png'
        : (isFr ? 'books/csa-vol2/fr/cover.png' : 'books/csa-vol2/en/cover.png');
    }
    bookCoverImg.alt = isIt
      ? ('Copertina del libro Raccolta Volume ' + epVol + ' - Le Avventure del Cantiere')
      : (isFr
        ? ('Couverture du livre Recueil Volume ' + epVol + ' - Les Aventures du Chantier')
        : (isEs
          ? ('Portada del libro Colección Volumen ' + epVol + ' - ' + (epVol === 1 ? 'Las Aventuras de la Obra' : 'Las Aventuras de la Construcción'))
          : ('Book cover of Collection Volume ' + epVol + ' - Construction Site Adventures')));
  }

  // 2. Copertina Episodio / Storia
  const storyCoverImg = document.getElementById('episode-story-cover-img');
  if (storyCoverImg) {
    storyCoverImg.src = 'assets/construction-site-adventures/' + bundleFolder + '/' + langFolder + '/Bonus/' + padEp + '.Cover.png';
    storyCoverImg.alt = isIt
      ? ('Copertina della storia: ' + storyTitle)
      : (isFr ? ('Couverture de l\'histoire : ' + storyTitle) : (isEs ? ('Portada del cuento: ' + storyTitle) : ('Cover of the story: ' + storyTitle)));
  }

  // 3. Audio & Video Player Media Source
  const audioEl = document.getElementById('story-audio');
  if (audioEl) {
    const targetAudioSrc = 'assets/construction-site-adventures/' + bundleFolder + '/' + langFolder + '/Bonus/' + padEp + '.Audio.wav';
    const curAudioSrc = audioEl.getAttribute('src') || '';
    if (!curAudioSrc.includes(targetAudioSrc)) {
      const wasPlaying = !audioEl.paused && audioEl.currentTime > 0;
      audioEl.src = targetAudioSrc;
      if (wasPlaying) {
        audioEl.play().catch(function() {});
      }
    }
  }

  const videoEl = document.getElementById('story-video');
  if (videoEl) {
    const targetVideoSrc = 'assets/construction-site-adventures/' + bundleFolder + '/' + langFolder + '/Bonus/' + padEp + '.Video.mp4';
    const targetPosterSrc = 'assets/construction-site-adventures/' + bundleFolder + '/' + langFolder + '/Bonus/' + padEp + '.Cover.png';
    videoEl.poster = targetPosterSrc;
    const curVideoSrc = videoEl.getAttribute('src') || '';
    if (!curVideoSrc.includes(targetVideoSrc)) {
      const wasPlaying = !videoEl.paused && videoEl.currentTime > 0;
      videoEl.src = targetVideoSrc;
      if (wasPlaying) {
        videoEl.play().catch(function() {});
      }
    }
  }

  // 4. Testi Testata e Contenuto
  setText('episode-book-tag', strings.episodeBookTag || (isIt ? 'Libro Raccolta' : (isFr ? 'Livre Recueil' : (isEs ? 'Libro Colección' : 'Story Collection'))));
  setText('episode-story-tag', (strings.episodeStoryTag || (isIt ? 'Storia' : (isFr ? 'Histoire' : (isEs ? 'Cuento' : 'Story')))) + ' ' + epNum);
  
  const badgeTemplate = isIt
    ? ('Raccolta Vol. ' + epVol + ' • Storia {n} di 4')
    : (isFr ? ('Recueil Vol. ' + epVol + ' • Histoire {n} sur 4') : (isEs ? ('Colección Vol. ' + epVol + ' • Cuento {n} de 4') : ('Collection Vol. ' + epVol + ' • Story {n} of 4')));
  setText('episode-badge-text', badgeTemplate.replace('{n}', epNum));

  if (langEp && langEp.title) {
    setText('episode-title', langEp.title);
  }
  setText('episode-lead', strings.episodeLead || (isIt ? 'Ascolta la storia narrata o guarda il video illustrato.' : (isFr ? 'Écoutez l\'histoire racontée ou regardez la vidéo illustrée.' : (isEs ? 'Escucha el cuento narrado o mira el vídeo ilustrado.' : 'Listen to the narrated story or watch the illustrated video.'))));

  // 5. Bottoni Scelta Media
  const btnAudioTitle = document.querySelector('#btn-play-audio .btn-media-title');
  if (btnAudioTitle) {
    btnAudioTitle.textContent = strings.episodeBtnAudio || (isIt ? "Ascolta l'Audio" : (isFr ? "Écouter l'Audio" : (isEs ? 'Escuchar el Audio' : 'Listen to Audio')));
  }
  const btnVideoTitle = document.querySelector('#btn-play-video .btn-media-title');
  if (btnVideoTitle) {
    btnVideoTitle.textContent = strings.episodeBtnVideo || (isIt ? 'Guarda il Video' : (isFr ? 'Regarder la Vidéo' : (isEs ? 'Ver el Vídeo' : 'Watch Video')));
  }

  // 6. Consiglio di lettura / Box note
  setText('episode-note-text', strings.episodeNoteText || (isIt ? 'Sfoglia il libro insieme al tuo bambino durante l\'ascolto o la visione!' : (isFr ? 'Feuilletez le livre avec votre enfant pendant l\'écoute ou le visionnage !' : (isEs ? '¡Hojea el libro junto a tu peque mientras escucháis o veis la historia!' : 'Flip through the book together with your child while listening or watching!'))));

  // 7. Status Badge
  const statusEl = document.getElementById('player-status-text');
  if (statusEl) {
    const videoBox = document.getElementById('video-player-box');
    const isVideoMode = videoBox && videoBox.style.display !== 'none';
    if (isVideoMode) {
      if (videoEl && !videoEl.paused && !videoEl.ended) {
        statusEl.textContent = getEpisodeStatusText('videoPlaying');
      } else if (videoEl && videoEl.paused && videoEl.currentTime > 0) {
        statusEl.textContent = getEpisodeStatusText('videoPaused');
      } else if (videoEl && videoEl.ended) {
        statusEl.textContent = getEpisodeStatusText('videoEnded');
      } else {
        statusEl.textContent = getEpisodeStatusText('video');
      }
    } else {
      if (audioEl && !audioEl.paused && !audioEl.ended) {
        statusEl.textContent = getEpisodeStatusText('audioPlaying');
      } else if (audioEl && audioEl.paused && audioEl.currentTime > 0) {
        statusEl.textContent = getEpisodeStatusText('audioPaused');
      } else if (audioEl && audioEl.ended) {
        statusEl.textContent = getEpisodeStatusText('audioEnded');
      } else {
        statusEl.textContent = getEpisodeStatusText('audio');
      }
    }
  }

  // 8. Meta Tags & Document Title
  if (langEp && langEp.title) {
    document.title = langEp.title + ' | Audio & Video - CSA Books 4 Kids';
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && langEp && langEp.metaDesc) {
    metaDesc.setAttribute('content', langEp.metaDesc);
  }
}
