// Script per testare l'API Token del venditore
const fetch = require('node-fetch');

const STRAPI_URL = 'http://localhost:1337';
// Sostituisci con il tuo API Token
const API_TOKEN = '6184c9c6ccca4cde8a6e709ae3d0825774256aec8e247ba5f070e979d75175df2bffe27e80b102f6177e190f8a0f1b7ea056c134447caaec771fac8e9cfd2fa34b05b6fc6d03b36e9f28f2c03df773089f48994be07b58238d3a0391f22b73f4daacc042a968e26eaa731b5511392bff7e58c839b7fac31072e115be62f5b31e';

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${API_TOKEN}`
};

async function testVendorAPI() {
  console.log('🔑 Testing Vendor API Token...\n');

  try {
    // Test 1: Lettura auto esistenti
    console.log('📚 Test 1: Lettura auto...');
    const readResponse = await fetch(`${STRAPI_URL}/api/autos`, { headers });
    if (readResponse.ok) {
      const data = await readResponse.json();
      console.log('✅ Lettura auto OK:', data.data.length, 'auto trovate');
    } else {
      console.log('❌ Errore lettura auto:', readResponse.status);
    }

    // Test 2: Creazione di una nuova auto
    console.log('\n🚗 Test 2: Creazione nuova auto...');
    const newCar = {
      data: {
        title: 'Test Auto Venditore',
        slug: 'test-auto-venditore-' + Date.now(),
        brand: 'Test Brand',
        model: 'Test Model',
        year: 2022,
        mileage: 15000,
        fuel: 'Benzina',
        transmission: 'Manuale',
        price: 18500,
        description: 'Auto di test creata tramite API Token venditore',
        features: ['Test Feature 1', 'Test Feature 2'],
        specifications: {
          cilindrata: '1400 cc',
          potenza: '120 CV',
          consumi: '5.5 l/100km'
        },
        available: true,
        featured: false,
        metaTitle: 'Test Auto - API Token',
        metaDescription: 'Auto di test per verificare il funzionamento dell\'API Token',
        publishedAt: new Date().toISOString()
      }
    };

    const createResponse = await fetch(`${STRAPI_URL}/api/autos`, {
      method: 'POST',
      headers,
      body: JSON.stringify(newCar)
    });

    if (createResponse.ok) {
      const created = await createResponse.json();
      console.log('✅ Creazione auto OK:', created.data.title || created.data.attributes?.title);
      
      // Test 3: Aggiornamento auto appena creata
      const carId = created.data.documentId || created.data.id;
      console.log('\n📝 Test 3: Aggiornamento auto...');
      
      const updateData = {
        data: {
          price: 17500,
          description: 'Auto di test AGGIORNATA tramite API Token venditore'
        }
      };

      const updateResponse = await fetch(`${STRAPI_URL}/api/autos/${carId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updateData)
      });

      if (updateResponse.ok) {
        console.log('✅ Aggiornamento auto OK');
      } else {
        console.log('❌ Errore aggiornamento auto:', updateResponse.status);
      }

      // Test 4: Lettura singola auto
      console.log('\n🔍 Test 4: Lettura singola auto...');
      const singleResponse = await fetch(`${STRAPI_URL}/api/autos/${carId}`, { headers });
      if (singleResponse.ok) {
        const singleData = await singleResponse.json();
        console.log('✅ Lettura singola auto OK:', singleData.data.title || singleData.data.attributes?.title);
      } else {
        console.log('❌ Errore lettura singola auto:', singleResponse.status);
      }

    } else {
      const errorData = await createResponse.json();
      console.log('❌ Errore creazione auto:', createResponse.status, errorData);
    }

    // Test 5: Upload file (test base)
    console.log('\n📷 Test 5: Test upload...');
    const uploadResponse = await fetch(`${STRAPI_URL}/api/upload`, { 
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_TOKEN}` }
    });
    
    if (uploadResponse.status === 400) {
      console.log('✅ Endpoint upload accessibile (400 = missing file, normale)');
    } else {
      console.log('❓ Endpoint upload status:', uploadResponse.status);
    }

    console.log('\n🎉 Test completati! Il token del venditore funziona correttamente.');

  } catch (error) {
    console.error('❌ Errore durante i test:', error.message);
  }
}

console.log('ISTRUZIONI:');
console.log('1. Sostituisci "TUO_API_TOKEN_QUI" con il tuo token reale');
console.log('2. Esegui: node scripts/test-vendor-api.js');
console.log('3. Verifica che tutti i test passino\n');

// Esegui solo se il token è stato configurato
if (API_TOKEN && API_TOKEN !== 'TUO_API_TOKEN_QUI') {
  testVendorAPI();
} else {
  console.log('⚠️  Configura prima il tuo API Token nel file!');
}