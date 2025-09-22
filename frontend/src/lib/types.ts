// Types for Cri-Car Auto project

export interface ICar {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  fuel: string;
  transmission: string;
  price: number;
  description: string;
  features?: string[];
  images?: IImage[];
  specifications?: any;
  available?: boolean;
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface IImage {
  id: number;
  attributes: {
    name: string;
    alternativeText: string;
    caption: string;
    width: number;
    height: number;
    formats: {
      thumbnail: IImageFormat;
      small: IImageFormat;
      medium: IImageFormat;
      large: IImageFormat;
    };
    url: string;
  };
}

export interface IImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

export interface IArticle {
  id: number;
  attributes: {
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    featuredImage: {
      data: IImage;
    };
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

export interface IStrapiResponse<T> {
  data: T;
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface IFilterOptions {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuel?: string;
  transmission?: string;
  minMileage?: number;
  maxMileage?: number;
}

export interface ISearchParams {
  q?: string;
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface IContactForm {
  name: string;
  email: string;
  phone?: string;
  message: string;
  carId?: number;
}

export interface ICompanyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  logo: IImage;
} 