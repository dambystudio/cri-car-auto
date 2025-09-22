// Test script per verificare le API di Strapi
const fetch = require('node-fetch');

const STRAPI_URL = 'http://localhost:1337';

async function testAPI() {
  try {
    console.log('🔍 Testing Strapi API...');
    
    // Test Auto API
    console.log('\n📱 Testing Auto API...');
    const autoResponse = await fetch(`${STRAPI_URL}/api/autos`);
    if (autoResponse.ok) {
      const autoData = await autoResponse.json();
      console.log('✅ Auto API working:', autoData.data.length, 'items found');
    } else {
      console.log('❌ Auto API error:', autoResponse.status, autoResponse.statusText);
    }

    // Test Articoli API
    console.log('\n📝 Testing Articoli API...');
    const articoliResponse = await fetch(`${STRAPI_URL}/api/articolos`);
    if (articoliResponse.ok) {
      const articoliData = await articoliResponse.json();
      console.log('✅ Articoli API working:', articoliData.data.length, 'items found');
    } else {
      console.log('❌ Articoli API error:', articoliResponse.status, articoliResponse.statusText);
    }

    // Test Contact API (POST)
    console.log('\n📞 Testing Contact API...');
    const contactData = {
      data: {
        name: 'Test User',
        email: 'test@example.com',
        phone: '1234567890',
        message: 'Test message from API'
      }
    };

    const contactResponse = await fetch(`${STRAPI_URL}/api/contattos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData)
    });

    if (contactResponse.ok) {
      const contactResult = await contactResponse.json();
      console.log('✅ Contact API working: Message sent successfully');
    } else {
      console.log('❌ Contact API error:', contactResponse.status, contactResponse.statusText);
    }

  } catch (error) {
    console.error('❌ API Test failed:', error.message);
  }
}

testAPI();