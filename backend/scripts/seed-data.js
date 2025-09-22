const { faker } = require('@faker-js/faker');

// Sample cars data
const carsData = [
  {
    title: 'BMW Serie 3 320d',
    slug: 'bmw-serie-3-320d',
    brand: 'BMW',
    model: 'Serie 3',
    year: 2020,
    mileage: 45000,
    fuel: 'Diesel',
    transmission: 'Automatico',
    price: 28500,
    description: 'BMW Serie 3 in ottimo stato, tagliandi regolari, interni in pelle. Questa berlina di lusso combina prestazioni eccellenti con un comfort di guida superiore.',
    features: [
      'Navigatore GPS',
      'Climatizzatore automatico',
      'Sensori di parcheggio',
      'Cruise control adattivo',
      'Sedili in pelle',
      'Fari LED'
    ],
    specifications: {
      cilindrata: '1995 cc',
      potenza: '190 CV',
      accelerazione: '7.1 s (0-100 km/h)',
      velocitaMax: '233 km/h',
      consumi: '4.9 l/100km',
      emissioni: '129 g/km CO2',
      trazione: 'Posteriore',
      porte: '4',
      posti: '5',
      bagagliaio: '480 litri'
    },
    metaTitle: 'BMW Serie 3 320d - Auto Usata di Qualità',
    metaDescription: 'BMW Serie 3 320d del 2020 con 45.000 km. Berlina diesel automatica in perfette condizioni.',
    featured: true,
    available: true,
    publishedAt: new Date()
  },
  {
    title: 'Audi A4 2.0 TDI',
    slug: 'audi-a4-20-tdi',
    brand: 'Audi',
    model: 'A4',
    year: 2019,
    mileage: 62000,
    fuel: 'Diesel',
    transmission: 'Manuale',
    price: 24800,
    description: 'Audi A4 berlina in perfette condizioni, unico proprietario, tagliandi regolari presso concessionaria ufficiale.',
    features: [
      'Cerchi in lega',
      'Fari LED',
      'Cruise control',
      'Bluetooth',
      'Climatizzatore',
      'Sensori parcheggio posteriori'
    ],
    specifications: {
      cilindrata: '1968 cc',
      potenza: '150 CV',
      accelerazione: '9.0 s (0-100 km/h)',
      velocitaMax: '210 km/h',
      consumi: '4.2 l/100km',
      emissioni: '110 g/km CO2',
      trazione: 'Anteriore',
      porte: '4',
      posti: '5',
      bagagliaio: '460 litri'
    },
    metaTitle: 'Audi A4 2.0 TDI - Berlina Diesel Efficiente',
    metaDescription: 'Audi A4 2.0 TDI del 2019, berlina diesel con bassi consumi e ottime prestazioni.',
    featured: true,
    available: true,
    publishedAt: new Date()
  },
  {
    title: 'Mercedes Classe C 200',
    slug: 'mercedes-classe-c-200',
    brand: 'Mercedes',
    model: 'Classe C',
    year: 2021,
    mileage: 28000,
    fuel: 'Benzina',
    transmission: 'Automatico',
    price: 32900,
    description: 'Mercedes Classe C berlina, km certificati, garanzia ufficiale Mercedes. Berlina premium con tecnologie avanzate.',
    features: [
      'Command Online',
      'Tetto apribile',
      'Sedili riscaldati',
      'Navigatore Premium',
      'Assistenza parcheggio',
      'Fari Full LED'
    ],
    specifications: {
      cilindrata: '1497 cc',
      potenza: '184 CV',
      accelerazione: '7.7 s (0-100 km/h)',
      velocitaMax: '232 km/h',
      consumi: '6.4 l/100km',
      emissioni: '147 g/km CO2',
      trazione: 'Posteriore',
      porte: '4',
      posti: '5',
      bagagliaio: '455 litri'
    },
    metaTitle: 'Mercedes Classe C 200 - Lusso e Prestazioni',
    metaDescription: 'Mercedes Classe C 200 del 2021, berlina benzina automatica con tecnologie premium.',
    featured: true,
    available: true,
    publishedAt: new Date()
  },
  {
    title: 'Volkswagen Golf 1.6 TDI',
    slug: 'volkswagen-golf-16-tdi',
    brand: 'Volkswagen',
    model: 'Golf',
    year: 2018,
    mileage: 75000,
    fuel: 'Diesel',
    transmission: 'Manuale',
    price: 16500,
    description: 'Volkswagen Golf 7, perfetta per la città, bassi consumi, manutenzione regolare.',
    features: [
      'Start&Stop',
      'Bluetooth',
      'Airbag laterali',
      'ABS',
      'ESP',
      'Climatizzatore manuale'
    ],
    specifications: {
      cilindrata: '1598 cc',
      potenza: '115 CV',
      accelerazione: '10.2 s (0-100 km/h)',
      velocitaMax: '190 km/h',
      consumi: '4.1 l/100km',
      emissioni: '106 g/km CO2',
      trazione: 'Anteriore',
      porte: '5',
      posti: '5',
      bagagliaio: '380 litri'
    },
    metaTitle: 'Volkswagen Golf 1.6 TDI - Compatta Affidabile',
    metaDescription: 'Volkswagen Golf 1.6 TDI del 2018, compatta diesel con bassi consumi.',
    featured: false,
    available: true,
    publishedAt: new Date()
  },
  {
    title: 'Toyota Yaris Hybrid',
    slug: 'toyota-yaris-hybrid',
    brand: 'Toyota',
    model: 'Yaris',
    year: 2022,
    mileage: 15000,
    fuel: 'Ibrida',
    transmission: 'Automatico',
    price: 21900,
    description: 'Toyota Yaris Hybrid, praticamente nuova, ideale per il city driving, consumi ridottissimi.',
    features: [
      'Toyota Safety Sense',
      'Telecamera posteriore',
      'Wireless charging',
      'Infotainment touchscreen',
      'Sensori parcheggio',
      'Clima automatico'
    ],
    specifications: {
      cilindrata: '1490 cc',
      potenza: '116 CV',
      accelerazione: '9.7 s (0-100 km/h)',
      velocitaMax: '175 km/h',
      consumi: '3.8 l/100km',
      emissioni: '87 g/km CO2',
      trazione: 'Anteriore',
      porte: '5',
      posti: '5',
      bagagliaio: '286 litri'
    },
    metaTitle: 'Toyota Yaris Hybrid - Efficienza Ecologica',
    metaDescription: 'Toyota Yaris Hybrid del 2022, ibrida automatica con consumi eccezionali.',
    featured: false,
    available: true,
    publishedAt: new Date()
  },
  {
    title: 'Ford Focus ST-Line',
    slug: 'ford-focus-st-line',
    brand: 'Ford',
    model: 'Focus',
    year: 2020,
    mileage: 38000,
    fuel: 'Benzina',
    transmission: 'Manuale',
    price: 19800,
    description: 'Ford Focus ST-Line, sportiva ed elegante, ottime prestazioni e design accattivante.',
    features: [
      'SYNC 3',
      'Fari adattivi',
      'Spoiler posteriore',
      'Cerchi ST-Line',
      'Sedili sportivi',
      'Cruise control'
    ],
    specifications: {
      cilindrata: '1497 cc',
      potenza: '150 CV',
      accelerazione: '8.7 s (0-100 km/h)',
      velocitaMax: '205 km/h',
      consumi: '6.1 l/100km',
      emissioni: '140 g/km CO2',
      trazione: 'Anteriore',
      porte: '5',
      posti: '5',
      bagagliaio: '375 litri'
    },
    metaTitle: 'Ford Focus ST-Line - Sportività e Stile',
    metaDescription: 'Ford Focus ST-Line del 2020, berlina sportiva con design accattivante.',
    featured: false,
    available: true,
    publishedAt: new Date()
  }
];

// Sample articles data
const articlesData = [
  {
    title: 'Come scegliere l\'auto usata perfetta',
    slug: 'come-scegliere-auto-usata-perfetta',
    content: 'Scegliere un\'auto usata può essere complicato. Ecco i nostri consigli per fare la scelta giusta...',
    excerpt: 'Guida completa per scegliere l\'auto usata più adatta alle tue esigenze.',
    category: 'Guide',
    tags: ['consigli', 'auto usate', 'guida acquisto'],
    metaTitle: 'Come Scegliere l\'Auto Usata Perfetta - Guida Completa',
    metaDescription: 'Scopri come scegliere l\'auto usata perfetta con i nostri consigli di esperti.',
    featured: true,
    readTime: 5,
    publishedAt: new Date()
  },
  {
    title: 'Manutenzione auto: quando farla e perché',
    slug: 'manutenzione-auto-quando-farla-perche',
    content: 'La manutenzione regolare è fondamentale per la sicurezza e la durata della tua auto...',
    excerpt: 'L\'importanza della manutenzione regolare per la tua auto.',
    category: 'Consigli',
    tags: ['manutenzione', 'sicurezza', 'consigli'],
    metaTitle: 'Manutenzione Auto: Guida Completa',
    metaDescription: 'Scopri quando e perché fare la manutenzione della tua auto.',
    featured: false,
    readTime: 3,
    publishedAt: new Date()
  }
];

module.exports = {
  carsData,
  articlesData
};