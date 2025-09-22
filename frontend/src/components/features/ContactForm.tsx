'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { submitContactForm } from '@/lib/api';

interface ContactFormData {
  name: string;
  surname: string;
  email: string;
  phone: string;
  message: string;
  carId?: number;
}

interface ContactFormProps {
  carId?: number;
  carTitle?: string;
}

export default function ContactForm({ carId, carTitle }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    surname: '',
    email: '',
    phone: '',
    message: carTitle ? `Salve, sono interessato/a alla ${carTitle}. ` : '',
    carId
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('I campi obbligatori devono essere compilati');
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Inserisci un indirizzo email valido');
      }

      await submitContactForm({
        name: `${formData.name} ${formData.surname}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        carId: formData.carId
      });

      setSubmitted(true);
      // Reset form after successful submission
      setFormData({
        name: '',
        surname: '',
        email: '',
        phone: '',
        message: carTitle ? `Salve, sono interessato/a alla ${carTitle}. ` : '',
        carId
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Errore durante l\'invio del messaggio');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Card className="border-green-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Messaggio Inviato!</h3>
            <p className="text-gray-600 mb-4">
              Grazie per averci contattato. Ti risponderemo il prima possibile.
            </p>
            <Button 
              onClick={() => setSubmitted(false)}
              variant="outline"
            >
              Invia un altro messaggio
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {carTitle ? `Richiedi Informazioni - ${carTitle}` : 'Invia un Messaggio'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Errore</h3>
                  <div className="mt-2 text-sm text-red-700">{error}</div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nome *"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Il tuo nome"
              required
            />
            <Input
              label="Cognome"
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleInputChange}
              placeholder="Il tuo cognome"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Email *"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="la-tua-email@esempio.com"
              required
            />
            <Input
              label="Telefono"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+39 123 456 7890"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Messaggio *
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Scrivi qui il tuo messaggio..."
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Invio in corso...' : 'Invia Messaggio'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}