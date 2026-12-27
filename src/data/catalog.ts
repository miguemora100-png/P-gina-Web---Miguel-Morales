import { DEFAULT_BOOK_DATA, BookCoverData } from "../assets/defaultBookData";

export type BookCategory = "thriller" | "science";
export type AvailabilityStatus = "upcoming" | "preorder" | "available" | "unavailable";
export type BookFormatType = "kindle" | "paperback" | "hardcover";
export type HeroSlideId = "universo-de-la-mente" | "el-efecto-strauss" | "el-senuelo" | "autor";
export type TickerMode = "both" | "collection" | "novel";

export interface BookFormatLinks {
  es?: string;
  com?: string;
  mx?: string;
}

export interface BookFormatConfig {
  type: BookFormatType;
  labelEs: string;
  labelEn: string;
  status: AvailabilityStatus;
  releaseDateEs?: string;
  releaseDateEn?: string;
  releaseNoteEs?: string;
  releaseNoteEn?: string;
  asin?: string;
  asinPendingVerification?: boolean;
  isbn?: string;
  pages?: string;
  pagesPendingConfirmation?: boolean;
  links: BookFormatLinks;
}

export interface CatalogBook {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  author: string;
  category: BookCategory;
  collectionId?: string;
  collectionNameEs?: string;
  collectionNameEn?: string;
  subtitleEs: string;
  subtitleEn: string;
  promoQuoteEs?: string;
  promoQuoteEn?: string;
  descriptionEs: string;
  descriptionEn: string;
  synopsisEs: string;
  synopsisEn: string;
  topicsEs?: string[];
  topicsEn?: string[];
  noteEs: string;
  noteEn: string;
  releaseSummaryEs?: string;
  releaseSummaryEn?: string;
  badgeEs?: string;
  badgeEn?: string;
  badgeHighlight?: boolean;
  coverUrl: string;
  coverUrlEn?: string;
  backCoverUrl?: string;
  spineUrl?: string;
  spineColor?: string;
  spineColorEn?: string;
  isPreRendered3DMockup?: boolean;
  directAmazonUrlEs?: string;
  directAmazonUrlEn?: string;
  trailerUrl?: string;
  formats: BookFormatConfig[];
  order: number;
  visible: boolean;
  editorialNoteEs?: string;
  editorialNoteEn?: string;
}

export interface CollectionMeta {
  id: string;
  eyebrowEs: string;
  eyebrowEn: string;
  sublineEs: string;
  sublineEn: string;
  nameEs: string;
  nameEn: string;
  introTitleEs: string;
  introTitleEn: string;
  paragraphsEs: string[];
  paragraphsEn: string[];
}

export interface SiteSettings {
  heroPrioritySlide: HeroSlideId;
  tickerMode: TickerMode;
  collectionTickerEs: string;
  collectionTickerEn: string;
  novelTickerEs: string;
  novelTickerEn: string;
  novelTickerTagEs: string;
  novelTickerTagEn: string;
  novelTickerQuoteEs: string;
  novelTickerQuoteEn: string;
}

export const COLLECTION_MIND_UNIVERSE: CollectionMeta = {
  id: "universo-de-la-mente",
  eyebrowEs: "EL UNIVERSO DE LA MENTE",
  eyebrowEn: "EL UNIVERSO DE LA MENTE",
  sublineEs: "Neurociencia · Psicología · Comportamiento humano",
  sublineEn: "Neuroscience · Psychology · Human behavior",
  nameEs: "El universo de la mente",
  nameEn: "El universo de la mente",
  introTitleEs: "Comprender la mente es comprender nuestra forma de existir.",
  introTitleEn: "Understanding the mind is understanding the way we exist.",
  paragraphsEs: [
    "El universo de la mente es una colección de divulgación científica de Miguel Morales Moshiashvili que explora los mecanismos cerebrales y psicológicos que definen nuestra experiencia humana.",
    "Desde los enigmas de la percepción y la conciencia hasta las fuerzas que intervienen en nuestras decisiones, cada libro propone un viaje por los conocimientos científicos que nos ayudan a comprender quiénes somos, cómo pensamos y por qué actuamos como lo hacemos.",
    "Con rigor científico y un lenguaje accesible, esta colección acerca la neurociencia y la psicología a todos aquellos lectores interesados en descubrir los secretos de la mente humana.",
  ],
  paragraphsEn: [
    "El universo de la mente is a popular-science collection by Miguel Morales Moshiashvili exploring the neural and psychological mechanisms that shape our human experience.",
    "From the mysteries of perception and consciousness to the forces influencing our decisions, each book invites readers on a journey through the scientific knowledge that helps us understand who we are, how we think, and why we act the way we do.",
    "With scientific rigor and accessible prose, this collection brings neuroscience and psychology closer to every reader curious about uncovering the secrets of the human mind.",
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroPrioritySlide: "universo-de-la-mente",
  tickerMode: "both",
  collectionTickerEs:
    "NUEVA COLECCIÓN · EL UNIVERSO DE LA MENTE — NEUROCIENCIA, PSICOLOGÍA Y COMPORTAMIENTO HUMANO — DICIEMBRE DE 2026",
  collectionTickerEn:
    "NEW COLLECTION · EL UNIVERSO DE LA MENTE — NEUROSCIENCE, PSYCHOLOGY & HUMAN BEHAVIOR — DECEMBER 2026",
  novelTickerEs: "PRÓXIMAMENTE: NUEVA NOVELA EN CURSO",
  novelTickerEn: "COMING SOON: NEW NOVEL IN PROGRESS",
  novelTickerTagEs: "THRILLER PSICOLÓGICO · EN FASE DE CREACIÓN",
  novelTickerTagEn: "PSYCHOLOGICAL THRILLER · IN PROGRESS",
  novelTickerQuoteEs: "«Donde los recuerdos se quiebran, comienza el juego»",
  novelTickerQuoteEn: "«Where memories shatter, the game begins»",
};

export const DEFAULT_CATALOG: CatalogBook[] = [
  {
    id: "el-senuelo",
    slug: "el-senuelo",
    title: "El Señuelo",
    titleEn: "The Decoy",
    author: "Miguel Morales Moshiashvili",
    category: "thriller",
    subtitleEs: "Un thriller psicológico inquietante",
    subtitleEn: "An unsettling psychological thriller",
    promoQuoteEs: "«En este juego de espejos, nadie es inocente»",
    promoQuoteEn: "«In this game of mirrors, no one is innocent»",
    descriptionEs:
      "Una historia de secretos, manipulación y verdad fragmentada, donde cada página empuja al lector a dudar de todo.",
    descriptionEn:
      "A story of secrets, manipulation and fractured truth, where every page pushes the reader to doubt everything.",
    synopsisEs:
      "Clara sabía que toda fantasía tiene un precio. Pero nunca imaginó que el suyo sería un cadáver en la alfombra y una botella de vino envenenada. De la noche a la mañana, la escort de lujo más cotizada de la ciudad se convierte en la presa más buscada. Su única esperanza es Luis: un policía que ha perdido su placa, su familia y sus ganas de vivir. Juntos, deberán desentrañar una red de mentiras que nace en los despachos del poder y termina en los pasillos de una clínica psiquiátrica. Una red donde el verdadero asesino no usa armas, sino que manipula las heridas del pasado. En este juego de espejos, nadie es inocente. Y la verdad... la verdad es el señuelo más peligroso de todos. ¿Hasta dónde llegarías para dejar de huir?",
    synopsisEn:
      "Clara Stein wakes up covered in blood. Beside her lies the lifeless body of Andrés Artiaga—the charismatic heir to one of the most powerful and influential families in the city. She remembers nothing. No memory of the night. No memory of the murder. Yet every piece of evidence points directly at her. Within hours, the police begin to close in, and the powerful Artiaga family starts pulling strings behind the scenes, determined to control the narrative and protect their legacy. Suddenly, Clara finds herself trapped inside a dangerous web of suspicion, power, and deception. With no one she can trust, she has only one choice left: run. But escaping is only the beginning. As Clara retraces the final hours before Andrés’s death, she uncovers a world hidden beneath the city’s polished surface—a world of secrets, manipulation, jealousy, forbidden relationships, and dark business deals where loyalty is fragile and betrayal is never far away. Someone knew about their secret affair. Someone had a reason to want Andrés dead. And someone is making sure the blame falls squarely on her. What begins as a desperate search for the truth quickly turns into a tense psychological thriller where every discovery leads deeper into danger and every answer raises new questions. Because in a world ruled by power, lies, and hidden motives, nothing is ever as it seems. And the most dangerous secret of all… may be the truth about what really happened that night.",
    noteEs: "Disponible en Kindle y tapa blanda",
    noteEn: "Available in Kindle and paperback",
    badgeEs: "Novedad 2025",
    badgeEn: "New Release 2025",
    badgeHighlight: true,
    coverUrl: DEFAULT_BOOK_DATA["el-senuelo"]?.coverUrl || "/el_senuelo_mockup.png",
    coverUrlEn: DEFAULT_BOOK_DATA["el-senuelo"]?.coverUrlEn || "/el_senuelo_mockup.png",
    spineColor: DEFAULT_BOOK_DATA["el-senuelo"]?.spineColor || "#1a1614",
    spineColorEn: DEFAULT_BOOK_DATA["el-senuelo"]?.spineColorEn,
    isPreRendered3DMockup: false,
    directAmazonUrlEs: "https://www.amazon.com/dp/B0GR1DZ5JC",
    directAmazonUrlEn: "https://www.amazon.com/dp/B0GSCGFBS8?dplnkId=f65997f5-f5e3-42ad-bc43-bc96204486b1&nodl=1",
    trailerUrl: "https://drive.google.com/file/d/1YkKdgBMEkYGrgbTXQsc0G59RCT6Ew8Ho/preview",
    formats: [
      {
        type: "kindle",
        labelEs: "Kindle",
        labelEn: "Kindle",
        status: "available",
        links: { com: "https://www.amazon.com/dp/B0GR1DZ5JC" },
      },
      {
        type: "paperback",
        labelEs: "Tapa blanda",
        labelEn: "Paperback",
        status: "available",
        links: { com: "https://www.amazon.com/dp/B0GR1DZ5JC" },
      },
    ],
    order: 1,
    visible: true,
  },
  {
    id: "el-efecto-strauss",
    slug: "el-efecto-strauss",
    title: "El Efecto Strauss",
    titleEn: "The Strauss Effect",
    author: "Miguel Morales Moshiashvili",
    category: "thriller",
    subtitleEs: "Oscuro. Elegante. Adictivo.",
    subtitleEn: "Dark. Elegant. Addictive.",
    promoQuoteEs: "«Deténme, o todo se repetirá»",
    promoQuoteEn: "«Stop me, or everything will repeat itself»",
    descriptionEs:
      "Una novela de identidad, obsesión y memoria, construida con una atmósfera envolvente y una tensión que no da tregua.",
    descriptionEn:
      "A novel of identity, obsession and memory, built with immersive atmosphere and relentless tension.",
    synopsisEs:
      "Un escritor famoso, en la cima de su carrera, interrumpe de pronto su actividad creativa. Durante cinco años no sale de su pluma ni un solo libro nuevo. A pesar de su éxito mundial, nadie ha visto jamás el rostro del popular autor. Sus intereses siempre y en todas partes han sido representados por un agente literario no menos enigmático. Hubo un tiempo en que en los círculos bohemios circulaban rumores de que se trataba de la misma persona. A una colaboradora externa de una gran editorial, devota admiradora del misterioso escritor, se le presenta la oportunidad de averiguar cuán ciertos son esos rumores. Pero para entrar en la casa del autor como asistente personal, la joven, al igual que los demás aspirantes, deberá superar una pequeña prueba: escribir un relato que comience con las palabras: «Deténme, o todo se repetirá».",
    synopsisEn:
      "A famous writer, at the peak of his career, suddenly interrupts his creative activity. For five years, not a single new book has come from his pen. Despite his worldwide success, no one has ever seen the popular author's face. His interests have always and everywhere been represented by a no less enigmatic literary agent. There was a time when rumors circulated in bohemian circles that they were the same person. An external collaborator of a major publishing house, a devoted admirer of the mysterious writer, is presented with the opportunity to find out how true those rumors are. But to enter the author's house as a personal assistant, the young woman, like the other applicants, must pass a small test: write a story that begins with the words: 'Stop me, or everything will repeat itself'.",
    noteEs: "Disponible en Kindle y tapa blanda",
    noteEn: "Available in Kindle and paperback",
    badgeEs: "Best Seller",
    badgeEn: "Best Seller",
    badgeHighlight: true,
    coverUrl: DEFAULT_BOOK_DATA["el-efecto-strauss"]?.coverUrl || "/el_efecto_strauss_mockup.png",
    coverUrlEn: DEFAULT_BOOK_DATA["el-efecto-strauss"]?.coverUrlEn || "/el_efecto_strauss_mockup.png",
    spineColor: DEFAULT_BOOK_DATA["el-efecto-strauss"]?.spineColor || "#0f172a",
    spineColorEn: DEFAULT_BOOK_DATA["el-efecto-strauss"]?.spineColorEn,
    isPreRendered3DMockup: false,
    directAmazonUrlEs: "https://www.amazon.com/dp/B0H38TPVHL",
    directAmazonUrlEn: "https://www.amazon.com/dp/B0H38TPVHL",
    trailerUrl: "https://www.youtube.com/embed/pS9wBsvAbgI",
    formats: [
      {
        type: "kindle",
        labelEs: "Kindle",
        labelEn: "Kindle",
        status: "available",
        links: { com: "https://www.amazon.com/dp/B0H38TPVHL" },
      },
      {
        type: "paperback",
        labelEs: "Tapa blanda",
        labelEn: "Paperback",
        status: "available",
        links: { com: "https://www.amazon.com/dp/B0H38TPVHL" },
      },
    ],
    order: 2,
    visible: true,
  },
  {
    id: "la-optica-secreta-de-la-mente",
    slug: "la-optica-secreta-de-la-mente",
    title: "La óptica secreta de la mente",
    titleEn: "La óptica secreta de la mente",
    author: "Miguel Morales Moshiashvili",
    category: "science",
    collectionId: "universo-de-la-mente",
    collectionNameEs: "El universo de la mente",
    collectionNameEn: "El universo de la mente",
    subtitleEs: "Colección El universo de la mente · Divulgación científica",
    subtitleEn: "El universo de la mente · Popular science",
    promoQuoteEs: "¿Y si la realidad que percibes no fuera exactamente la realidad que existe?",
    promoQuoteEn: "What if the reality you perceive is not quite the reality that exists?",
    descriptionEs:
      "Un viaje científico por los enigmas de la percepción, el cerebro y la conciencia humana que explora cómo nuestra mente interpreta el mundo y construye la realidad que experimentamos.",
    descriptionEn:
      "A scientific journey through the enigmas of perception, the brain, and human consciousness exploring how our mind interprets the world and constructs the reality we experience.",
    synopsisEs:
      "Cada imagen que vemos, cada sonido que escuchamos y cada sensación que experimentamos es el resultado de extraordinarios procesos cerebrales que ocurren, en gran medida, fuera de nuestra conciencia.\n\nLa óptica secreta de la mente explora los mecanismos mediante los cuales el cerebro transforma los estímulos del entorno en una experiencia subjetiva, revelando los sorprendentes vínculos entre percepción, memoria, identidad y conciencia.\n\nUn recorrido por la neurociencia de aquello que vemos, sentimos y creemos.",
    synopsisEn:
      "Every image we see, every sound we hear, and every sensation we experience is the result of extraordinary brain processes unfolding largely outside our conscious awareness.\n\nLa óptica secreta de la mente explores the mechanisms through which the brain transforms environmental stimuli into subjective experience, revealing the surprising links among perception, memory, identity, and consciousness.\n\nA journey through the neuroscience of what we see, feel, and believe.",
    topicsEs: [
      "Neurociencia",
      "Percepción sensorial",
      "Conciencia humana",
      "Memoria",
      "Construcción cerebral de la realidad",
    ],
    topicsEn: [
      "Neuroscience",
      "Sensory perception",
      "Human consciousness",
      "Memory",
      "Brain construction of reality",
    ],
    noteEs: "Lanzamiento previsto: 24 de diciembre de 2026 (sujeto a confirmación por formato)",
    noteEn: "Expected release: December 24, 2026 (subject to confirmation by format)",
    releaseSummaryEs: "24 de diciembre de 2026 · sujeto a confirmación por formato",
    releaseSummaryEn: "December 24, 2026 · subject to confirmation by format",
    badgeEs: "Próximo lanzamiento",
    badgeEn: "Upcoming release",
    badgeHighlight: true,
    coverUrl: "/assets/covers/optica-front.jpg",
    backCoverUrl: "/assets/covers/optica-back.jpg",
    spineUrl: "/assets/covers/optica-spine.jpg",
    spineColor: "#0c2233",
    isPreRendered3DMockup: false,
    editorialNoteEs:
      "Extensión de la edición impresa: 355 páginas, pendiente de confirmación final.",
    editorialNoteEn:
      "Print edition length: 355 pages, pending final confirmation.",
    formats: [
      {
        type: "kindle",
        labelEs: "Kindle",
        labelEn: "Kindle",
        status: "upcoming",
        releaseDateEs: "24 de diciembre de 2026",
        releaseDateEn: "December 24, 2026",
        releaseNoteEs: "Sujeto a confirmación",
        releaseNoteEn: "Subject to confirmation",
        links: {},
      },
      {
        type: "paperback",
        labelEs: "Tapa blanda",
        labelEn: "Paperback",
        status: "upcoming",
        releaseDateEs: "24 de diciembre de 2026",
        releaseDateEn: "December 24, 2026",
        releaseNoteEs: "Sujeto a confirmación",
        releaseNoteEn: "Subject to confirmation",
        pages: "355",
        pagesPendingConfirmation: true,
        links: {},
      },
      {
        type: "hardcover",
        labelEs: "Tapa dura",
        labelEn: "Hardcover",
        status: "upcoming",
        releaseDateEs: "24 de diciembre de 2026",
        releaseDateEn: "December 24, 2026",
        releaseNoteEs: "Sujeto a confirmación",
        releaseNoteEn: "Subject to confirmation",
        pages: "355",
        pagesPendingConfirmation: true,
        links: {},
      },
    ],
    order: 3,
    visible: true,
  },
  {
    id: "la-anatomia-del-si",
    slug: "la-anatomia-del-si",
    title: "La anatomía del sí",
    titleEn: "La anatomía del sí",
    author: "Miguel Morales Moshiashvili",
    category: "science",
    collectionId: "universo-de-la-mente",
    collectionNameEs: "El universo de la mente",
    collectionNameEn: "El universo de la mente",
    subtitleEs: "Colección El universo de la mente · Divulgación científica",
    subtitleEn: "El universo de la mente · Popular science",
    promoQuoteEs:
      "La forma más poderosa de manipulación es aquella que te hace creer que la decisión ha sido tuya.",
    promoQuoteEn:
      "The most powerful form of manipulation is the one that makes you believe the decision was yours.",
    descriptionEs:
      "Un recorrido por los mecanismos psicológicos y neurobiológicos que intervienen en la persuasión, la influencia, la manipulación y la toma de decisiones.",
    descriptionEn:
      "A journey through the psychological and neurobiological mechanisms involved in persuasion, influence, manipulation, and decision-making.",
    synopsisEs:
      "¿Qué ocurre en nuestra mente cuando decimos que sí? ¿Hasta qué punto nuestras decisiones son verdaderamente independientes?\n\nLa anatomía del sí explora las fuerzas conscientes e inconscientes que influyen en nuestro comportamiento, desde los sesgos cognitivos y los mecanismos emocionales hasta las estrategias de persuasión y las dinámicas de influencia social.\n\nUna obra que invita a comprender la complejidad de nuestras decisiones y a descubrir cómo determinados estímulos pueden modificar nuestra percepción, nuestros juicios y nuestra conducta.",
    synopsisEn:
      "What happens in our mind when we say yes? To what extent are our decisions truly independent?\n\nLa anatomía del sí explores the conscious and unconscious forces that shape our behavior, from cognitive biases and emotional mechanisms to persuasion strategies and social influence dynamics.\n\nA work that invites readers to understand the complexity of our choices and discover how certain stimuli can reshape our perception, judgment, and conduct.",
    topicsEs: [
      "Persuasión e influencia",
      "Neurociencia de las decisiones",
      "Manipulación psicológica",
      "Sesgos cognitivos",
      "Psicología del comportamiento",
    ],
    topicsEn: [
      "Persuasion & influence",
      "Neuroscience of decision-making",
      "Psychological manipulation",
      "Cognitive biases",
      "Behavioral psychology",
    ],
    noteEs: "Lanzamiento previsto: impreso 29 dic. 2026 (pendiente de confirmación) · Kindle 30 dic. 2026",
    noteEn: "Expected release: print Dec 29, 2026 (pending confirmation) · Kindle Dec 30, 2026",
    releaseSummaryEs: "Impreso: 29 dic. 2026 · Kindle: 30 dic. 2026",
    releaseSummaryEn: "Print: Dec 29, 2026 · Kindle: Dec 30, 2026",
    badgeEs: "Próximo lanzamiento",
    badgeEn: "Upcoming release",
    badgeHighlight: true,
    coverUrl: "/assets/covers/anatomia-front.jpg",
    backCoverUrl: "/assets/covers/anatomia-back.jpg",
    spineUrl: "/assets/covers/anatomia-spine.jpg",
    spineColor: "#141022",
    isPreRendered3DMockup: false,
    editorialNoteEs:
      "Los identificadores ASIN de referencia están pendientes de comprobación antes de activar los enlaces oficiales de Amazon.",
    editorialNoteEn:
      "Reference ASIN identifiers are pending verification before official Amazon links are enabled.",
    formats: [
      {
        type: "kindle",
        labelEs: "Kindle",
        labelEn: "Kindle",
        status: "upcoming",
        releaseDateEs: "30 de diciembre de 2026",
        releaseDateEn: "December 30, 2026",
        releaseNoteEs: "Fecha prevista",
        releaseNoteEn: "Expected date",
        asin: "B0HWYN4KKG",
        asinPendingVerification: true,
        links: {},
      },
      {
        type: "paperback",
        labelEs: "Tapa blanda",
        labelEn: "Paperback",
        status: "upcoming",
        releaseDateEs: "29 de diciembre de 2026",
        releaseDateEn: "December 29, 2026",
        releaseNoteEs: "Pendiente de confirmación",
        releaseNoteEn: "Pending confirmation",
        asin: "B0HWYMF941",
        asinPendingVerification: true,
        links: {},
      },
      {
        type: "hardcover",
        labelEs: "Tapa dura",
        labelEn: "Hardcover",
        status: "upcoming",
        releaseDateEs: "29 de diciembre de 2026",
        releaseDateEn: "December 29, 2026",
        releaseNoteEs: "Pendiente de confirmación",
        releaseNoteEn: "Pending confirmation",
        asin: "B0HWYF3N8P",
        asinPendingVerification: true,
        links: {},
      },
    ],
    order: 4,
    visible: true,
  },
  {
    id: "las-espinas-del-milenio",
    slug: "las-espinas-del-milenio",
    title: "Las espinas del milenio",
    titleEn: "Las espinas del milenio",
    author: "Miguel Morales Moshiashvili",
    category: "science",
    collectionId: "universo-de-la-mente",
    collectionNameEs: "El universo de la mente",
    collectionNameEn: "El universo de la mente",
    subtitleEs: "Colección El universo de la mente · Memoria e identidad",
    subtitleEn: "El universo de la mente · Memory & identity",
    promoQuoteEs: "¿Qué huella deja en el cerebro la historia de todo un país?",
    promoQuoteEn: "What mark does the history of an entire country leave on the brain?",
    descriptionEs:
      "La obra más personal de la colección: la historia de la generación «Y» cubana examinada a través del prisma de la neurociencia, la memoria y la identidad.",
    descriptionEn:
      "The most personal book in the collection: the story of Cuba's Generation “Y” examined through the prism of neuroscience, memory, and identity.",
    synopsisEs:
      "¿Qué huella deja en el cerebro la historia de todo un país?\n\nEn Las espinas del milenio, Miguel Morales Moshiashvili examina la historia de la generación “Y” cubana a través del prisma de la neurociencia, explorando cómo las circunstancias de una época pueden influir en la manera de pensar, sentir y actuar.\n\nDesde la infancia durante el Período Especial hasta los desafíos de la edad adulta, el autor se adentra en los enigmas de la memoria, el ingenio, la identidad, la nostalgia y las posibles huellas biológicas de la adversidad.\n\nCon rigor científico y un lenguaje cercano, esta obra invita a comprender cómo las experiencias de la infancia pueden acompañarnos durante toda la vida, incluso cuando los años, la distancia y las circunstancias han transformado nuestra realidad.\n\nUna reflexión que, para quienes crecieron en la isla, despierta una pregunta inevitable:\n\n¿Cuánto de aquella Cuba llevamos todavía dentro?",
    synopsisEn:
      "What mark does the history of an entire country leave on the brain?\n\nIn Las espinas del milenio, Miguel Morales Moshiashvili examines the story of Cuba's Generation “Y” through the prism of neuroscience, exploring how the circumstances of an era can shape the way we think, feel, and act.\n\nFrom childhood during the Special Period to the challenges of adulthood, the author delves into the enigmas of memory, ingenuity, identity, nostalgia, and the possible biological traces of adversity.\n\nWith scientific rigor and accessible prose, this work invites readers to understand how childhood experiences stay with us throughout life—even when the years, distance, and circumstances have transformed our reality.\n\nA reflection that, for those who grew up on the island, awakens an inevitable question:\n\nHow much of that Cuba do we still carry inside?",
    topicsEs: [
      "Neurociencia",
      "Memoria",
      "Identidad",
      "Generación Y cubana",
      "Nostalgia y resiliencia",
    ],
    topicsEn: [
      "Neuroscience",
      "Memory",
      "Identity",
      "Cuban Generation Y",
      "Nostalgia & resilience",
    ],
    noteEs: "El libro más personal de la colección · Disponible en Amazon España",
    noteEn: "The most personal book in the collection · Available on Amazon Spain",
    releaseSummaryEs: "Disponible en Amazon España",
    releaseSummaryEn: "Available on Amazon Spain",
    badgeEs: "Más personal",
    badgeEn: "Most personal",
    badgeHighlight: true,
    coverUrl: "/assets/covers/espinas-front.jpg",
    backCoverUrl: "/assets/covers/espinas-back.jpg",
    spineUrl: "/assets/covers/espinas-spine.jpg",
    spineColor: "#420b12",
    isPreRendered3DMockup: false,
    directAmazonUrlEs: "https://www.amazon.es/dp/B0HVY99YHS",
    directAmazonUrlEn: "https://www.amazon.es/dp/B0HVY99YHS",
    editorialNoteEs:
      "La obra más personal de Miguel Morales Moshiashvili dentro de la colección El universo de la mente.",
    editorialNoteEn:
      "Miguel Morales Moshiashvili's most personal work within the El universo de la mente collection.",
    formats: [
      {
        type: "kindle",
        labelEs: "Edición en Amazon",
        labelEn: "Amazon edition",
        status: "available",
        releaseNoteEs: "Consultar formatos disponibles en Amazon.es",
        releaseNoteEn: "See available formats on Amazon.es",
        asin: "B0HVY99YHS",
        links: { es: "https://www.amazon.es/dp/B0HVY99YHS" },
      },
    ],
    order: 5,
    visible: true,
  },
];

export type FirestoreBookOverride = Partial<CatalogBook> & BookCoverData;

export function hasActiveFormatLink(format: BookFormatConfig): boolean {
  if (format.status !== "preorder" && format.status !== "available") return false;
  return Boolean(
    (format.links?.es && format.links.es.trim()) ||
      (format.links?.com && format.links.com.trim()) ||
      (format.links?.mx && format.links.mx.trim())
  );
}

export function getBookActiveFormats(book: CatalogBook): BookFormatConfig[] {
  return (book.formats || []).filter(hasActiveFormatLink);
}

export function getBookStatusLabel(status: AvailabilityStatus, language: "es" | "en"): string {
  switch (status) {
    case "available":
      return language === "es" ? "Disponible" : "Available";
    case "preorder":
      return language === "es" ? "Disponible en preventa" : "Available for pre-order";
    case "unavailable":
      return language === "es" ? "Temporalmente no disponible" : "Temporarily unavailable";
    case "upcoming":
    default:
      return language === "es" ? "Próximamente" : "Coming soon";
  }
}

export interface BookPrimaryAction {
  mode: "buy" | "preorder" | "modal";
  label: string;
  href?: string;
}

export function getBookPrimaryAction(book: CatalogBook, language: "es" | "en"): BookPrimaryAction {
  const activeFormats = getBookActiveFormats(book);
  const hasAvailable = activeFormats.some((f) => f.status === "available");
  const hasPreorder = activeFormats.some((f) => f.status === "preorder");

  // Direct link only when explicitly configured on a thriller or single verified Amazon market
  const directUrl =
    language === "es"
      ? book.directAmazonUrlEs
      : book.directAmazonUrlEn || book.directAmazonUrlEs;

  if (directUrl && directUrl.trim() && (hasAvailable || hasPreorder)) {
    return {
      mode: hasAvailable ? "buy" : "preorder",
      label: hasAvailable
        ? language === "es"
          ? "Comprar en Amazon"
          : "Buy on Amazon"
        : language === "es"
        ? "Reservar en Amazon"
        : "Pre-order on Amazon",
      href: directUrl.trim(),
    };
  }

  if (activeFormats.length > 0) {
    return {
      mode: "modal",
      label: hasAvailable
        ? language === "es"
          ? "Comprar en Amazon"
          : "Buy on Amazon"
        : language === "es"
        ? "Reservar en Amazon"
        : "Pre-order on Amazon",
    };
  }

  return {
    mode: "modal",
    label: language === "es" ? "Ver formatos y fechas" : "Formats & dates",
  };
}

export function mergeCatalogWithOverrides(
  baseCatalog: CatalogBook[],
  overrides: Record<string, FirestoreBookOverride>
): CatalogBook[] {
  const byId = new Map<string, CatalogBook>();

  for (const book of baseCatalog) {
    const ov = overrides[book.id];
    if (!ov) {
      byId.set(book.id, book);
      continue;
    }

    const legacyMockupUrls = new Set([
      "/assets/aistudio/1797591411_8e881b_ecbf2e81.png",
      "/assets/aistudio/1797589792_8d2186_c9d0379a.png",
    ]);
    const useOverrideCover = ov.coverUrl && !legacyMockupUrls.has(ov.coverUrl);

    byId.set(book.id, {
      ...book,
      ...ov,
      // Protect required arrays and objects if partial override comes from Firestore
      formats: Array.isArray(ov.formats) && ov.formats.length > 0 ? ov.formats : book.formats,
      topicsEs: Array.isArray(ov.topicsEs) ? ov.topicsEs : book.topicsEs,
      topicsEn: Array.isArray(ov.topicsEn) ? ov.topicsEn : book.topicsEn,
      coverUrl: useOverrideCover ? ov.coverUrl! : book.coverUrl,
      coverUrlEn: ov.coverUrlEn || book.coverUrlEn,
      backCoverUrl: ov.backCoverUrl || book.backCoverUrl,
      spineUrl: ov.spineUrl || book.spineUrl,
      spineColor: ov.spineColor || book.spineColor,
      spineColorEn: ov.spineColorEn || book.spineColorEn,
      // Automatically use unified 360° hardcover box whenever backCoverUrl is available
      isPreRendered3DMockup:
        book.backCoverUrl && !useOverrideCover
          ? false
          : ov.isPreRendered3DMockup !== undefined
          ? ov.isPreRendered3DMockup
          : book.isPreRendered3DMockup,
    });
  }

  // Include brand-new books added later from the admin panel
  for (const [id, ov] of Object.entries(overrides)) {
    if (byId.has(id)) continue;
    if (!ov || !ov.title) continue;

    byId.set(id, {
      id,
      slug: ov.slug || id,
      title: ov.title,
      titleEn: ov.titleEn || ov.title,
      author: ov.author || "Miguel Morales Moshiashvili",
      category: ov.category === "thriller" ? "thriller" : "science",
      collectionId: ov.collectionId,
      collectionNameEs: ov.collectionNameEs,
      collectionNameEn: ov.collectionNameEn,
      subtitleEs: ov.subtitleEs || "",
      subtitleEn: ov.subtitleEn || ov.subtitleEs || "",
      promoQuoteEs: ov.promoQuoteEs,
      promoQuoteEn: ov.promoQuoteEn,
      descriptionEs: ov.descriptionEs || "",
      descriptionEn: ov.descriptionEn || ov.descriptionEs || "",
      synopsisEs: ov.synopsisEs || "",
      synopsisEn: ov.synopsisEn || ov.synopsisEs || "",
      topicsEs: Array.isArray(ov.topicsEs) ? ov.topicsEs : [],
      topicsEn: Array.isArray(ov.topicsEn) ? ov.topicsEn : [],
      noteEs: ov.noteEs || "",
      noteEn: ov.noteEn || ov.noteEs || "",
      releaseSummaryEs: ov.releaseSummaryEs,
      releaseSummaryEn: ov.releaseSummaryEn,
      badgeEs: ov.badgeEs,
      badgeEn: ov.badgeEn,
      badgeHighlight: ov.badgeHighlight,
      coverUrl: ov.coverUrl || "/assets/aistudio/1797591411_8e881b_ecbf2e81.png",
      coverUrlEn: ov.coverUrlEn,
      backCoverUrl: ov.backCoverUrl,
      spineUrl: ov.spineUrl,
      spineColor: ov.spineColor || "#0c2233",
      spineColorEn: ov.spineColorEn,
      isPreRendered3DMockup: ov.isPreRendered3DMockup ?? false,
      directAmazonUrlEs: ov.directAmazonUrlEs,
      directAmazonUrlEn: ov.directAmazonUrlEn,
      trailerUrl: ov.trailerUrl,
      formats: Array.isArray(ov.formats) ? ov.formats : [],
      order: typeof ov.order === "number" ? ov.order : 99,
      visible: ov.visible !== false,
      editorialNoteEs: ov.editorialNoteEs,
      editorialNoteEn: ov.editorialNoteEn,
    });
  }

  return Array.from(byId.values()).sort((a, b) => a.order - b.order);
}
