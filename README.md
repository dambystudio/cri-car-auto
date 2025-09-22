# CRI Car Auto 🚗

Un'applicazione web completa per la gestione di automobili con sistema di gestione contenuti integrato.

## 🏗️ Architettura del Progetto

Questo progetto è strutturato come una applicazione full-stack divisa in:

- **Backend**: API REST costruita con Strapi CMS (Node.js/TypeScript)
- **Frontend**: Applicazione web costruita con Next.js (React/TypeScript) 
- **Database**: Sistema di persistenza con SQLite/PostgreSQL
- **Documentazione**: Guide e specifiche del progetto

## 📁 Struttura del Progetto

```
cri-car-auto/
├── backend/          # Strapi CMS API
│   ├── src/          # Codice sorgente API
│   ├── config/       # Configurazioni Strapi
│   ├── database/     # Migrazioni e schema DB
│   └── public/       # File statici e uploads
├── frontend/         # Next.js Frontend
│   ├── src/          # Codice sorgente React
│   └── public/       # Asset statici
├── docs/             # Documentazione del progetto
└── rules/            # Regole e workflow
```

## 🚀 Quick Start

### Prerequisiti
- Node.js 18+ 
- npm o yarn

### Installazione e Avvio

1. **Clona il repository**
```bash
git clone https://github.com/[USERNAME]/cri-car-auto.git
cd cri-car-auto
```

2. **Avvia il Backend (Strapi)**
```bash
cd backend
npm install
npm run develop
```
Il backend sarà disponibile su: `http://localhost:1337`

3. **Avvia il Frontend (Next.js)**
```bash
cd frontend  
npm install
npm run dev
```
Il frontend sarà disponibile su: `http://localhost:3000`

## 🔧 Comandi Disponibili

### Backend (Strapi)
```bash
npm run develop    # Avvia in modalità sviluppo
npm run start      # Avvia in modalità produzione
npm run build      # Build dell'admin panel
```

### Frontend (Next.js)
```bash
npm run dev        # Avvia in modalità sviluppo
npm run build      # Build per produzione
npm run start      # Avvia build di produzione
npm run lint       # Linting del codice
```

## 📊 Features

- **Gestione Auto**: CRUD completo per automobili
- **Sistema Articoli**: Gestione contenuti e blog
- **Form Contatti**: Sistema di contatto integrato
- **Admin Panel**: Interfaccia di amministrazione Strapi
- **Responsive Design**: Interfaccia ottimizzata per tutti i dispositivi
- **TypeScript**: Type safety completo su frontend e backend

## 🛠️ Tecnologie Utilizzate

### Backend
- **Strapi**: Headless CMS per API REST
- **TypeScript**: Linguaggio di programmazione tipizzato
- **SQLite**: Database per sviluppo
- **Node.js**: Runtime JavaScript

### Frontend  
- **Next.js 15**: Framework React per produzione
- **React 19**: Libreria UI componenti
- **TypeScript**: Type safety
- **Tailwind CSS**: Framework CSS utility-first
- **Radix UI**: Componenti UI accessibili

## 📚 Documentazione

- [Implementation Guide](./docs/Implementation.md)
- [Progress Report](./docs/Progress_Report.md) 
- [Project Structure](./docs/project_structure.md)
- [UI/UX Documentation](./docs/UI_UX_doc.md)

## 🤝 Contribuire

1. Fork del progetto
2. Crea il tuo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push del branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è sotto licenza - vedi il file [LICENSE](backend/license.txt) per dettagli.

## 📞 Contatti

Per domande o supporto, puoi contattarci attraverso il sistema di contatti integrato nell'applicazione.

---

**Nota**: Questo è un progetto in sviluppo attivo. Controlla regolarmente per aggiornamenti e nuove features.