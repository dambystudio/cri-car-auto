import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CarCard } from '@/components/features/CarCard';
import { formatPrice, formatMileage, getCarBySlug } from '@/lib/api';

// Using real data from Strapi API

interface CarDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CarDetailPageProps) {
  const { slug } = await params;
  
  try {
    // Fetch real car data using slug
    const response = await getCarBySlug(slug);
    const car = response.data;
    
    if (car) {
      const shortDescription = car.description ? car.description.substring(0, 120) : '';
      
      return {
        title: car.title,
        description: `${car.brand} ${car.model} del ${car.year} con ${formatMileage(car.mileage)}. ${shortDescription}...`,
        openGraph: {
          title: car.title,
          description: car.description || '',
          type: 'article',
        },
      };
    }
  } catch (error) {
    console.error('Error fetching car for metadata:', error);
  }
  
  // Fallback metadata
  return {
    title: 'Auto non trovata',
    description: 'La pagina richiesta non è stata trovata.',
  };
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const { slug } = await params;
  
  // Fetch real car data using slug
  let car;
  try {
    const response = await getCarBySlug(slug);
    car = response.data;
  } catch (error) {
    console.error('Error fetching car:', error);
    // Fallback to mock or show error
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Auto non trovata</h1>
          <p className="text-gray-600 mb-6">L'auto che stai cercando non esiste o non è più disponibile.</p>
          <Button asChild>
            <Link href="/auto">Torna al Catalogo</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <section className="py-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">
              Home
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/auto" className="text-gray-500 hover:text-gray-700">
              Auto
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">{car.title}</span>
          </nav>
        </div>
      </section>

      {/* Car Details */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <div className="relative aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden mb-4">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  Immagine Principale Auto
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square bg-gray-200 rounded-md overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                      Foto {i}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Car Info */}
            <div>
              <div className="sticky top-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {car.title}
                </h1>
                
                <div className="flex items-center gap-4 text-lg text-gray-600 mb-4">
                  <span>{car.year}</span>
                  <span>•</span>
                  <span>{formatMileage(car.mileage)}</span>
                  <span>•</span>
                  <span>{car.fuel}</span>
                  <span>•</span>
                  <span>{car.transmission}</span>
                </div>
                
                <div className="text-4xl font-bold text-blue-600 mb-6">
                  {formatPrice(car.price)}
                </div>
                
                <div className="space-y-4 mb-8">
                  <Button size="lg" className="w-full" asChild>
                    <a href="tel:+390000000000">
                      📞 Chiama per Info
                    </a>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="w-full" asChild>
                    <Link href="/contatti">
                      📧 Richiedi Preventivo
                    </Link>
                  </Button>
                  
                  <Button variant="outline" size="lg" className="w-full">
                    📅 Prenota Test Drive
                  </Button>
                </div>
                
                {/* Quick Specs */}
                <Card>
                  <CardHeader>
                    <CardTitle>Specifiche Principali</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Cilindrata:</span>
                        <p className="font-medium">{car.specifications.cilindrata}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Potenza:</span>
                        <p className="font-medium">{car.specifications.potenza}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Consumi:</span>
                        <p className="font-medium">{car.specifications.consumi}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Emissioni:</span>
                        <p className="font-medium">{car.specifications.emissioni}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Description */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Descrizione</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {car.description}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Dotazioni e Optional</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {car.features && car.features.length > 0 ? car.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    )) : (
                      <p className="text-gray-500">Nessuna dotazione specificata</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Specifications */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Scheda Tecnica Completa</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {car.specifications && Object.keys(car.specifications).length > 0 ? Object.entries(car.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <span className="text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}:
                      </span>
                      <span className="font-medium">{value}</span>
                    </div>
                  )) : (
                    <p className="text-gray-500">Nessuna specifica tecnica disponibile</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Cars - TODO: Implement with real data */}

      {/* Contact CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Interessato a questa auto?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Contattaci per maggiori informazioni o per prenotare un test drive
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+390000000000">
                📞 Chiama Ora
              </a>
            </Button>
            <Button size="lg" asChild>
              <Link href="/contatti">
                📧 Richiedi Info
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}