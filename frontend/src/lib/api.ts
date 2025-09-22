// API functions for Cri-Car Auto project

import { ICar, IArticle, IStrapiResponse, IFilterOptions, ISearchParams } from './types';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Helper function to build API URL with filters
const buildApiUrl = (endpoint: string, params?: Record<string, any>): string => {
  const url = new URL(`${STRAPI_URL}/api/${endpoint}`);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, value.toString());
      }
    });
  }
  
  return url.toString();
};

// Helper function to make API requests
const fetchApi = async <T>(url: string): Promise<T> => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (STRAPI_API_TOKEN) {
    headers.Authorization = `Bearer ${STRAPI_API_TOKEN}`;
  }

  const response = await fetch(url, { headers });
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
};

// Cars API functions
export const getCars = async (params?: ISearchParams & IFilterOptions): Promise<IStrapiResponse<ICar[]>> => {
  const queryParams: Record<string, any> = {
    'populate': '*',
    'pagination[pageSize]': params?.limit || 12,
    'pagination[page]': params?.page || 1,
  };

  if (params?.q) {
    queryParams['filters[title][$containsi]'] = params.q;
  }

  if (params?.brand) {
    queryParams['filters[brand][$eq]'] = params.brand;
  }

  if (params?.model) {
    queryParams['filters[model][$containsi]'] = params.model;
  }

  if (params?.minPrice) {
    queryParams['filters[price][$gte]'] = params.minPrice;
  }

  if (params?.maxPrice) {
    queryParams['filters[price][$lte]'] = params.maxPrice;
  }

  if (params?.minYear) {
    queryParams['filters[year][$gte]'] = params.minYear;
  }

  if (params?.maxYear) {
    queryParams['filters[year][$lte]'] = params.maxYear;
  }

  if (params?.fuel) {
    queryParams['filters[fuel][$eq]'] = params.fuel;
  }

  if (params?.transmission) {
    queryParams['filters[transmission][$eq]'] = params.transmission;
  }

  if (params?.minMileage) {
    queryParams['filters[mileage][$gte]'] = params.minMileage;
  }

  if (params?.maxMileage) {
    queryParams['filters[mileage][$lte]'] = params.maxMileage;
  }

  if (params?.sort) {
    queryParams['sort'] = `${params.sort}:${params.order || 'desc'}`;
  }

  const url = buildApiUrl('autos', queryParams);
  return fetchApi<IStrapiResponse<ICar[]>>(url);
};

export const getCarBySlug = async (slug: string): Promise<IStrapiResponse<ICar>> => {
  const url = buildApiUrl('autos', {
    'filters[slug][$eq]': slug,
    'populate': '*',
  });
  
  const response = await fetchApi<IStrapiResponse<ICar[]>>(url);
  
  if (!response.data || response.data.length === 0) {
    throw new Error(`Car not found: ${slug}`);
  }
  
  return {
    data: response.data[0],
    meta: response.meta,
  };
};

export const getFeaturedCars = async (limit: number = 6): Promise<IStrapiResponse<ICar[]>> => {
  return getCars({
    limit,
    sort: 'createdAt',
    order: 'desc',
  });
};

// Articles API functions
export const getArticles = async (params?: ISearchParams): Promise<IStrapiResponse<IArticle[]>> => {
  const queryParams: Record<string, any> = {
    'populate': '*',
    'pagination[pageSize]': params?.limit || 10,
    'pagination[page]': params?.page || 1,
  };

  if (params?.q) {
    queryParams['filters[title][$containsi]'] = params.q;
  }

  if (params?.sort) {
    queryParams['sort'] = `${params.sort}:${params.order || 'desc'}`;
  }

  const url = buildApiUrl('articles', queryParams);
  return fetchApi<IStrapiResponse<IArticle[]>>(url);
};

export const getArticleBySlug = async (slug: string): Promise<IStrapiResponse<IArticle>> => {
  const url = buildApiUrl('articles', {
    'filters[slug][$eq]': slug,
    'populate': '*',
  });
  
  const response = await fetchApi<IStrapiResponse<IArticle[]>>(url);
  
  if (!response.data || response.data.length === 0) {
    throw new Error(`Article not found: ${slug}`);
  }
  
  return {
    data: response.data[0],
    meta: response.meta,
  };
};

// Filter options API functions
export const getBrands = async (): Promise<string[]> => {
  const url = buildApiUrl('autos', {
    'fields': 'brand',
    'pagination[pageSize]': 1000,
  });
  
  const response = await fetchApi<IStrapiResponse<{ attributes: { brand: string } }[]>>(url);
  
  const brands = response.data.map(car => car.attributes.brand);
  return [...new Set(brands)].sort();
};

export const getFuelTypes = async (): Promise<string[]> => {
  const url = buildApiUrl('autos', {
    'fields': 'fuel',
    'pagination[pageSize]': 1000,
  });
  
  const response = await fetchApi<IStrapiResponse<{ attributes: { fuel: string } }[]>>(url);
  
  const fuelTypes = response.data.map(car => car.attributes.fuel);
  return [...new Set(fuelTypes)].sort();
};

export const getTransmissionTypes = async (): Promise<string[]> => {
  const url = buildApiUrl('autos', {
    'fields': 'transmission',
    'pagination[pageSize]': 1000,
  });
  
  const response = await fetchApi<IStrapiResponse<{ attributes: { transmission: string } }[]>>(url);
  
  const transmissionTypes = response.data.map(car => car.attributes.transmission);
  return [...new Set(transmissionTypes)].sort();
};

// Contact form submission
export const submitContactForm = async (formData: any): Promise<void> => {
  const url = `${STRAPI_URL}/api/contacts`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ data: formData }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit contact form');
  }
};

// Utility functions
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
};

export const formatMileage = (mileage: number): string => {
  return new Intl.NumberFormat('it-IT').format(mileage) + ' km';
};

export const getImageUrl = (image: any, format: string = 'medium'): string => {
  if (!image?.attributes) return '';
  
  const baseUrl = STRAPI_URL;
  const formats = image.attributes.formats;
  
  if (formats && formats[format]) {
    return baseUrl + formats[format].url;
  }
  
  return baseUrl + image.attributes.url;
}; 