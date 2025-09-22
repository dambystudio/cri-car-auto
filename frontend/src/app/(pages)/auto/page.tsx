import React from 'react';
import { Button } from '@/components/ui/Button';
import { CarCard } from '@/components/features/CarCard';
import { getCars } from '@/lib/api';

export const metadata = {
  title: 'Catalogo Auto',
  description: 'Scopri il nostro ampio catalogo di auto usate e nuove. Auto di qualità con garanzia e prezzi competitivi.',
};

// Mock data for development - will be replaced with real Strapi data
const mockCars = [
  {
    id: 1,
    attributes: {
      title: 'BMW Serie 3 320d',
      slug: 'bmw-serie-3-320d',
      brand: 'BMW',
      model: 'Serie 3',
      year: 2020,
      mileage: 45000,
      fuel: 'Diesel',
      transmission: 'Automatico',
      price: 28500,
      description: 'BMW Serie 3 in ottimo stato, tagliandi regolari, interni in pelle.',
      features: ['Navigatore', 'Climatizzatore', 'Sensori parcheggio'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
  {
    id: 2,
    attributes: {
      title: 'Audi A4 2.0 TDI',
      slug: 'audi-a4-20-tdi',
      brand: 'Audi',
      model: 'A4',
      year: 2019,
      mileage: 62000,
      fuel: 'Diesel',
      transmission: 'Manuale',
      price: 24800,
      description: 'Audi A4 berlina, perfette condizioni, unico proprietario.',
      features: ['Cerchi in lega', 'Fari LED', 'Cruise control'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
  {
    id: 3,
    attributes: {
      title: 'Mercedes Classe C 200',
      slug: 'mercedes-classe-c-200',
      brand: 'Mercedes',
      model: 'Classe C',
      year: 2021,
      mileage: 28000,
      fuel: 'Benzina',
      transmission: 'Automatico',
      price: 32900,
      description: 'Mercedes Classe C berlina, km certificati, garanzia ufficiale.',
      features: ['Command Online', 'Tetto apribile', 'Sedili riscaldati'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
  {
    id: 4,
    attributes: {
      title: 'Volkswagen Golf 1.6 TDI',
      slug: 'volkswagen-golf-16-tdi',
      brand: 'Volkswagen',
      model: 'Golf',
      year: 2018,
      mileage: 75000,
      fuel: 'Diesel',
      transmission: 'Manuale',
      price: 16500,
      description: 'Volkswagen Golf 7, perfetta per la città, bassi consumi.',
      features: ['Start&Stop', 'Bluetooth', 'Airbag laterali'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
  {
    id: 5,
    attributes: {
      title: 'Toyota Yaris Hybrid',
      slug: 'toyota-yaris-hybrid',
      brand: 'Toyota',
      model: 'Yaris',
      year: 2022,
      mileage: 15000,
      fuel: 'Ibrida',
      transmission: 'Automatico',
      price: 21900,
      description: 'Toyota Yaris Hybrid, praticamente nuova, ideale per il city driving.',
      features: ['Toyota Safety Sense', 'Telecamera posteriore', 'Wireless charging'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
  {
    id: 6,
    attributes: {
      title: 'Ford Focus ST-Line',
      slug: 'ford-focus-st-line',
      brand: 'Ford',
      model: 'Focus',
      year: 2020,
      mileage: 38000,
      fuel: 'Benzina',
      transmission: 'Manuale',
      price: 19800,
      description: 'Ford Focus ST-Line, sportiva ed elegante, ottime prestazioni.',
      features: ['SYNC 3', 'Fari adattivi', 'Spoiler posteriore'],
      images: {
        data: []
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      publishedAt: '2024-01-01',
    },
  },
];

export default async function CatalogoAutoPage() {
  // Fetch real cars from Strapi
  let cars = [];
  try {
    const response = await getCars();
    cars = response.data || [];
  } catch (error) {
    console.error('Error fetching cars:', error);
    // Fallback to empty array
  }
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Catalogo Auto
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Scopri il nostro ampio catalogo di auto usate e nuove. 
              Auto di qualità con garanzia e prezzi competitivi.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Marca
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Tutte le marche</option>
                  <option value="audi">Audi</option>
                  <option value="bmw">BMW</option>
                  <option value="ford">Ford</option>
                  <option value="mercedes">Mercedes</option>
                  <option value="toyota">Toyota</option>
                  <option value="volkswagen">Volkswagen</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alimentazione
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Tutte</option>
                  <option value="benzina">Benzina</option>
                  <option value="diesel">Diesel</option>
                  <option value="ibrida">Ibrida</option>
                  <option value="elettrica">Elettrica</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prezzo max
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Nessun limite</option>
                  <option value="15000">€15.000</option>
                  <option value="20000">€20.000</option>
                  <option value="25000">€25.000</option>
                  <option value="30000">€30.000</option>
                  <option value="35000">€35.000</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <Button className="w-full">
                  Cerca
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Header */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Auto Disponibili
              </h2>
              <p className="text-gray-600">
                {cars.length} auto trovate
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Ordina per:</span>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="price-asc">Prezzo crescente</option>
                <option value="price-desc">Prezzo decrescente</option>
                <option value="year-desc">Anno decrescente</option>
                <option value="mileage-asc">Km crescenti</option>
              </select>
              
              <div className="flex border border-gray-300 rounded-md">
                <button className="px-3 py-2 border-r border-gray-300 hover:bg-gray-50">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button className="px-3 py-2 hover:bg-gray-50">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <CarCard 
                key={car.id} 
                car={car}
                variant="grid"
                showPrice={true}
                showActions={true}
              />
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Precedente
              </Button>
              <Button variant="primary" size="sm">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Successivo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Non hai trovato quello che cerchi?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
                              Contattaci e ti aiuteremo a trovare l&apos;auto perfetta per te
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+390000000000">
                📞 Chiama Ora
              </a>
            </Button>
            <Button size="lg" asChild>
              <a href="/contatti">
                📧 Richiedi Info
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}