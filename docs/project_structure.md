# Project Structure - Cri-Car Auto

This document outlines the folder structure, file organization patterns, and conventions for the "Cri-Car Auto" project. The project is divided into two main parts: the Next.js Frontend (the public-facing website) and the Strapi Backend (the content management system).

## Next.js Frontend
The frontend is a Next.js application responsible for rendering the user interface and fetching data from the Strapi API. We will use the app router for modern features and organization.

## Root Directory
```
cri-car-auto-frontend/
├── .next/                  # Build output directory
├── public/                 # Static assets (images, fonts, favicon)
│   ├── fonts/
│   └── images/
├── src/                    # Main application source code
│   ├── app/                # App Router: pages, layouts, and API routes
│   │   ├── (pages)/        # Group for main pages
│   │   │   ├── auto/
│   │   │   │   ├── page.tsx          # Car catalog archive page
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx      # Single car detail page
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── chi-siamo/
│   │   │   │   └── page.tsx
│   │   │   └── contatti/
│   │   │       └── page.tsx
│   │   ├── api/              # Backend API routes (e.g., for filters)
│   │   │   └── ...
│   │   ├── layout.tsx        # Root layout for the entire application
│   │   └── page.tsx          # Home page
│   ├── components/         # Reusable React components
│   │   ├── layout/           # Layout components (Header, Footer, Navbar)
│   │   ├── ui/               # Primitive UI components (Button, Card, Input)
│   │   └── features/         # Components specific to a feature (CarFilters, CarGrid)
│   ├── lib/                  # Helper functions, utilities, and constants
│   │   ├── api.ts            # Functions for fetching data from Strapi
│   │   ├── utils.ts          # General utility functions (e.g., formatting)
│   │   └── types.ts          # TypeScript type definitions
│   └── styles/             # Global styles and Tailwind configuration
│       └── globals.css
├── .env.local              # Environment variables (NEVER commit)
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies and scripts
```

## Detailed Structure

### public/
This folder contains all static assets that are served directly. Use this for the company logo, favicons, fonts, and any marketing images that aren't managed by the CMS.

### src/app/
The core of the application, following the Next.js App Router convention.
- **(pages)**: A route group to keep page-related folders organized without affecting the URL.
- **[slug]**: Represents a dynamic route. For example, /auto/[slug] will render a page for each car based on its unique identifier (slug).
- **layout.tsx**: The main layout component that wraps all pages. It typically includes the Header and Footer.
- **api/**: Contains serverless functions (API Routes) used for backend logic that lives within the Next.js app, such as handling form submissions or complex filter logic.

### src/components/
This is where all React components live.
- **layout/**: Components that define the structure of the site, like Header.tsx and Footer.tsx.
- **ui/**: Small, generic, and reusable components like Button.tsx, Card.tsx, Input.tsx. These are the building blocks of the design system.
- **features/**: More complex components that are tied to a specific feature. For example, CarFilters.tsx contains all the logic and UI for the car filtering system.

### src/lib/
A "library" folder for non-component code.
- **api.ts**: Centralizes all logic for fetching data from the Strapi backend. This makes the code cleaner and easier to manage.
- **types.ts**: Contains all TypeScript interfaces and types for our data structures (e.g., ICar, IArticle), ensuring type safety across the application.

### Configuration Files
- **.env.local**: Stores all secret keys and environment-specific variables, such as the Strapi API URL and token. This file is listed in .gitignore and should never be shared.
- **next.config.mjs**: For configuring Next.js features, like image optimization domains.
- **Build and Deployment**: The npm run build command will generate an optimized production build in the .next/ folder. This folder is what gets deployed to a hosting service like Vercel.

## Strapi Backend (Headless CMS)
The backend is a standard Strapi project. Its main purpose is to provide a user-friendly admin panel for "Cri-Car Auto" to manage content and to expose that content via a REST API for the Next.js frontend.

## Root Directory
```
cri-car-auto-backend/
├── config/                 # Project configuration files
│   ├── admin.js
│   ├── api.js
│   ├── database.js
│   └── server.js
├── src/                    # Source code for the Strapi application
│   ├── api/                # Contains the logic for each Content-Type
│   │   ├── auto/             # "Auto" Content-Type
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   └── services/
│   │   └── articolo/         # "Articolo" Content-Type
│   │       └── ...
│   ├── components/         # Reusable component schemas
│   └── index.js
├── .env                    # Environment variables
├── package.json
└── ...
```

## Detailed Structure

### config/
This folder contains the core configuration for the Strapi application.
- **database.js**: Defines the connection settings for the PostgreSQL database.
- **server.js**: Configures server settings like the host, port, and middleware.

### src/api/
This is the most important folder. Each subfolder here corresponds to a Content-Type (e.g., "auto", "articolo") created via the Strapi admin panel. Strapi automatically generates the necessary files for handling API requests for each one.

### src/components/
If you create reusable groups of fields (e.g., an "SEO" component with meta_title and meta_description fields), they are defined here and can be attached to any Content-Type.

### Environment and Deployment
- **.env**: Stores all sensitive information, including database credentials and API tokens.
- The application is a Node.js server. It will be deployed on a service like Render or DigitalOcean, which will run the npm run start command to launch the server.
- **Asset Organization**: All images uploaded by the client through the admin panel (e.g., car photos) are stored by default in the public/uploads directory on the server. It's highly recommended to configure a provider like Cloudinary or AWS S3 for asset storage in a production environment. 