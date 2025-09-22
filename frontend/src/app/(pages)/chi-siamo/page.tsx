import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Chi Siamo',
  description: 'Scopri la storia e i valori di Cri-Car Auto, la tua concessionaria di fiducia per auto usate e nuove.',
};

export default function ChiSiamoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Chi Siamo
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Cri-Car Auto è la tua concessionaria di fiducia, specializzata nella vendita 
            di auto usate e nuove con oltre 15 anni di esperienza nel settore.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                La Nostra Storia
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Fondata nel 2008, Cri-Car Auto nasce dalla passione per le automobili 
                  e dalla volontà di offrire ai nostri clienti un servizio di qualità 
                  superiore, caratterizzato da trasparenza e professionalità.
                </p>
                <p>
                  Nel corso degli anni, abbiamo costruito una solida reputazione nel 
                  settore automobilistico, diventando un punto di riferimento per 
                  chi cerca auto usate e nuove nella zona di Milano.
                </p>
                <p>
                  La nostra missione è semplice: offrire ai nostri clienti la migliore 
                  esperienza possibile nell&apos;acquisto di un&apos;automobile, garantendo 
                  qualità, affidabilità e un servizio post-vendita eccellente.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <span className="text-gray-500">Immagine Concessionaria</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              I Nostri Valori
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I principi che guidano ogni nostra decisione e azione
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
                <h3 className="text-xl font-semibold mb-2">Trasparenza</h3>
                <p className="text-gray-600">
                  Crediamo nella trasparenza totale nei rapporti con i nostri clienti. 
                  Prezzi chiari, condizioni oneste e nessuna sorpresa nascosta.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Qualità</h3>
                <p className="text-gray-600">
                  Selezioniamo con cura ogni auto del nostro parco, garantendo 
                  standard di qualità elevati e controlli tecnici approfonditi.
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
                <h3 className="text-xl font-semibold mb-2">Assistenza</h3>
                <p className="text-gray-600">
                  Il nostro impegno non finisce con la vendita. Ti seguiamo anche 
                  dopo l'acquisto con assistenza tecnica e servizi di manutenzione.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Il Nostro Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Professionisti esperti e appassionati al tuo servizio
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Marco Rossi',
                role: 'Direttore Generale',
                description: 'Esperto del settore con oltre 20 anni di esperienza nella vendita di auto.',
              },
              {
                name: 'Laura Bianchi',
                role: 'Responsabile Vendite',
                                 description: 'Specializzata nell&apos;assistenza ai clienti e nella consulenza personalizzata.',
              },
              {
                name: 'Giuseppe Verdi',
                role: 'Tecnico Meccanico',
                description: 'Responsabile dei controlli tecnici e della qualità delle auto in vendita.',
              },
            ].map((member, index) => (
              <Card key={index}>
                <CardContent className="text-center p-6">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gray-500 text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Anni di Esperienza</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-blue-100">Auto Vendute</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Clienti Soddisfatti</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Auto in Catalogo</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 