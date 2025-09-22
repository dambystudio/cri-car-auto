import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { CarCard } from '@/components/features/CarCard';
import { getCars } from '@/lib/api';

export default async function HomePage() {
  // Fetch featured cars from Strapi
  let featuredCars = [];
  try {
    const response = await getCars({ featured: true });
    featuredCars = response.data?.slice(0, 3) || [];
  } catch (error) {
    console.error('Error fetching featured cars:', error);
  }
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Trova la tua auto perfetta
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                La tua concessionaria di fiducia per auto usate e nuove. 
                Qualità, trasparenza e professionalità al servizio dei nostri clienti.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/auto">
                    Sfoglia il Catalogo
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="tel:+390000000000">
                    Chiama Ora
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/hero-car.jpg"
                  alt="Auto in vendita"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perché scegliere Cri-Car Auto?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                             La nostra missione è offrire ai nostri clienti la migliore esperienza 
               nell&apos;acquisto di un&apos;automobile, garantendo qualità e trasparenza.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Qualità Garantita</h3>
                <p className="text-gray-600">
                  Tutte le nostre auto sono controllate da tecnici esperti per garantire 
                  la massima qualità e sicurezza.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Prezzi Trasparenti</h3>
                <p className="text-gray-600">
                  Prezzi chiari e competitivi, senza sorprese. Ti offriamo la migliore 
                  relazione qualità-prezzo del mercato.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Assistenza Completa</h3>
                <p className="text-gray-600">
                  Ti seguiamo in ogni fase dell'acquisto e oltre, con assistenza 
                  post-vendita e servizi di manutenzione.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Auto in Evidenza
            </h2>
            <p className="text-lg text-gray-600">
              Scopri le nostre migliori proposte selezionate per te
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.length > 0 ? (
              featuredCars.map((car) => (
                <CarCard 
                  key={car.id} 
                  car={car}
                  variant="grid"
                  showPrice={true}
                  showActions={true}
                />
              ))
            ) : (
              // Fallback placeholder if no featured cars
              [1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="relative aspect-[4/3] bg-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      Immagine Auto {i}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Auto Esempio {i}</h3>
                    <p className="text-gray-600 mb-4">2023 • 15.000 km • Benzina • Manuale</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">€25.000</span>
                      <Button size="sm" asChild>
                        <Link href={`/auto/auto-esempio-${i}`}>
                          Dettagli
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/auto">
                Vedi Tutte le Auto
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto a trovare la tua auto?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Contattaci oggi stesso per una consulenza personalizzata
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+390000000000">
                📞 Chiama Ora
              </a>
            </Button>
            <Button size="lg" asChild>
              <Link href="/contatti">
                📧 Invia Messaggio
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
