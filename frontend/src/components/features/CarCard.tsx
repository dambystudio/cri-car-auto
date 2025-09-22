import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ICar } from '@/lib/types';
import { formatPrice, formatMileage, getImageUrl } from '@/lib/api';

interface CarCardProps {
  car: ICar;
  variant?: 'grid' | 'list';
  showPrice?: boolean;
  showActions?: boolean;
}

const CarCard: React.FC<CarCardProps> = ({
  car,
  variant = 'grid',
  showPrice = true,
  showActions = true,
}) => {
  const mainImage = car.images?.[0];
  const imageUrl = mainImage ? getImageUrl(mainImage, 'medium') : '/placeholder-car.jpg';

  const cardContent = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
        <Image
          src={imageUrl}
          alt={car.title}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {showPrice && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium">
            {formatPrice(car.price)}
          </div>
        )}
      </div>
      
      <CardContent className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-gray-500">
            {car.year} • {formatMileage(car.mileage)}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-gray-500">Alimentazione:</span>
            <p className="font-medium">{car.fuel}</p>
          </div>
          <div>
            <span className="text-gray-500">Cambio:</span>
            <p className="font-medium">{car.transmission}</p>
          </div>
        </div>
        
        {car.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {car.description}
          </p>
        )}
      </CardContent>
      
      {showActions && (
        <CardFooter className="flex gap-2">
          <Button 
            variant="primary" 
            size="sm" 
            className="flex-1"
            asChild
          >
            <Link href={`/auto/${car.slug}`}>
              Dettagli
            </Link>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            asChild
          >
            <a href={`tel:+390000000000`}>
              Chiama
            </a>
          </Button>
        </CardFooter>
      )}
    </>
  );

  if (variant === 'list') {
    return (
      <Card className="flex flex-col md:flex-row overflow-hidden">
        <div className="relative w-full md:w-48 aspect-[4/3] md:aspect-square">
          <Image
            src={imageUrl}
            alt={car.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 192px"
          />
          {showPrice && (
            <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium">
              {formatPrice(car.price)}
            </div>
          )}
        </div>
        
        <div className="flex-1 p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {car.brand} {car.model}
              </h3>
              <p className="text-sm text-gray-500 mb-2">
                {car.year} • {formatMileage(car.mileage)} • {car.fuel} • {car.transmission}
              </p>
              {car.description && (
                <p className="text-sm text-gray-600 line-clamp-2">
                  {car.description}
                </p>
              )}
            </div>
            
            {showActions && (
              <div className="flex gap-2">
                <Button 
                  variant="primary" 
                  size="sm"
                  asChild
                >
                  <Link href={`/auto/${car.slug}`}>
                    Dettagli
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  asChild
                >
                  <a href={`tel:+390000000000`}>
                    Chiama
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      {cardContent}
    </Card>
  );
};

export { CarCard }; 