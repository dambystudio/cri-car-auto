// Script per aggiungere auto di esempio tramite API
const fetch = require('node-fetch');

const STRAPI_URL = 'http://localhost:1337';
const API_TOKEN = '6184c9c6ccca4cde8a6e709ae3d0825774256aec8e247ba5f070e979d75175df2bffe27e80b102f6177e190f8a0f1b7ea056c134447caaec771fac8e9cfd2fa34b05b6fc6d03b36e9f28f2c03df773089f48994be07b58238d3a0391f22b73f4daacc042a968e26eaa731b5511392bff7e58c839b7fac31072e115be62f5b31e'; // Sostituisci con il tuo token

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${API_TOKEN}`
};

// Auto di esempio da aggiungere
const sampleCars = [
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
    available: true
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
    available: true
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
    available: true
  }
];

async function addSampleCars() {
  console.log('🚗 Aggiunta auto di esempio...\n');

  if (!API_TOKEN || API_TOKEN === 'TUO_API_TOKEN_QUI') {
    console.log('❌ Errore: Configura prima il tuo API Token nel file!');
    return;
  }

  for (let i = 0; i < sampleCars.length; i++) {
    const car = sampleCars[i];
    console.log(`📝 Aggiungendo ${i + 1}/${sampleCars.length}: ${car.title}...`);

    try {
      const response = await fetch(`${STRAPI_URL}/api/autos`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          data: {
            ...car,
            publishedAt: new Date().toISOString()
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✅ ${car.title} aggiunta con successo (ID: ${result.data.id})`);
      } else {
        const error = await response.json();
        console.log(`❌ Errore aggiungendo ${car.title}:`, response.status, error.error?.message || 'Errore sconosciuto');
      }
    } catch (error) {
      console.log(`❌ Errore aggiungendo ${car.title}:`, error.message);
    }

    // Piccola pausa tra le richieste
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log('\n🎉 Processo completato!');
}

// Aggiungi anche alcuni articoli di esempio
async function addSampleArticles() {
  console.log('\n📝 Aggiunta articoli di esempio...\n');

  const sampleArticles = [
    {
      title: 'Come scegliere l\'auto usata perfetta',
      slug: 'come-scegliere-auto-usata-perfetta',
      content: `# Come scegliere l'auto usata perfetta

Scegliere un'auto usata può essere una decisione complessa che richiede attenzione a molti dettagli. Ecco una guida completa per aiutarti a fare la scelta giusta.

## 1. Stabilisci il budget

Prima di iniziare la ricerca, definisci chiaramente:
- Il budget massimo per l'acquisto
- I costi di gestione mensili (assicurazione, bollo, manutenzione)
- Eventuali finanziamenti necessari

## 2. Identifica le tue esigenze

Considera:
- Utilizzo principale (città, autostrada, lavoro)
- Numero di posti necessari
- Dimensioni bagagliaio
- Consumi preferiti
- Tipo di alimentazione

## 3. Controlla sempre la documentazione

Verifica:
- Libretto di circolazione
- Certificato di proprietà
- Tagliandi e manutenzioni
- Eventuali sinistri
- Km reali

## 4. Ispezione fisica dell'auto

Controlla attentamente:
- Carrozzeria (ammaccature, ruggine, graffi)
- Pneumatici (usura uniforme)
- Interni (sedili, cruscotto, comandi)
- Motore (perdite, rumori anomali)
- Prova su strada

## Conclusione

Acquistare un'auto usata richiede pazienza e attenzione, ma seguendo questi consigli potrai trovare il veicolo perfetto per le tue esigenze al giusto prezzo.`,
      excerpt: 'Guida completa per scegliere l\'auto usata più adatta alle tue esigenze con consigli pratici e verifiche essenziali.',
      category: 'Guide',
      tags: ['consigli', 'auto usate', 'guida acquisto'],
      metaTitle: 'Come Scegliere l\'Auto Usata Perfetta - Guida Completa',
      metaDescription: 'Scopri come scegliere l\'auto usata perfetta con i nostri consigli di esperti.',
      featured: true,
      readTime: 5
    }
  ];

  for (const article of sampleArticles) {
    try {
      const response = await fetch(`${STRAPI_URL}/api/articolos`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          data: {
            ...article,
            publishedAt: new Date().toISOString()
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✅ Articolo "${article.title}" aggiunto con successo`);
      } else {
        const error = await response.json();
        console.log(`❌ Errore aggiungendo articolo:`, response.status, error.error?.message);
      }
    } catch (error) {
      console.log(`❌ Errore aggiungendo articolo:`, error.message);
    }
  }
}

async function main() {
  await addSampleCars();
  await addSampleArticles();
}

main();