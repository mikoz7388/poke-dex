# 🎮 Pokemon App

Nowoczesna aplikacja Pokemon zbudowana w Next.js 15 z wykorzystaniem PokeAPI. Aplikacja oferuje przeglądanie, wyszukiwanie i szczegółowe informacje o Pokemonach z eleganckim, responsywnym interfejsem.

**🌐 Languages:** [Polski](#-pokemon-app) | [English](#-pokemon-app-english)

## 📋 Spis treści

- [Uruchomienie aplikacji](#-uruchomienie-aplikacji)
- [Architektura](#-architektura)
- [Funkcjonalności](#-funkcjonalności)
- [Technologie](#-technologie)
- [Struktura projektu](#-struktura-projektu)
- [API Endpoints](#-api-endpoints)
- [Konfiguracja](#-konfiguracja)

## 🚀 Uruchomienie aplikacji

### Wymagania

- Node.js 18+
- pnpm (zalecane) lub npm/yarn

### Instalacja

1. **Sklonuj repozytorium**

   ```bash
   git clone https://github.com/mikoz7388/poke-dex
   cd pokemon-app
   ```

2. **Zainstaluj zależności**

   ```bash
   pnpm install
   ```

3. **Uruchom w trybie deweloperskim**

   ```bash
   pnpm dev
   ```

4. **Otwórz przeglądarkę**
   ```
   http://localhost:3000
   ```

### Dostępne komendy

```bash
# Tryb deweloperski z Turbopack
pnpm dev

# Build produkcyjny z Turbopack
pnpm build

# Uruchomienie wersji produkcyjnej
pnpm start
```

## 🏗 Architektura

### Wzorce projektowe

**1. Clean Architecture**

- Separacja warstw (API, Services, Components)
- Dependency Injection poprzez service singleton
- Clear separation of concerns

**2. Repository Pattern**

- `PokeApiService` jako abstrakcja nad zewnętrznym API
- Centralizacja logiki dostępu do danych
- Łatwe testowanie i mockowanie

**3. Error Boundary Pattern**

- Centralizacja obsługi błędów w `withErrorHandling`
- Spójne formatowanie odpowiedzi API
- Graceful degradation

### Warstwy aplikacji

```
┌─────────────────────────────────────┐
│            PREZENTACJA              │
│  Components, Pages, UI              │
├─────────────────────────────────────┤
│            LOGIKA BIZNESOWA         │
│  Hooks, Context, Utils              │
├─────────────────────────────────────┤
│            API LAYER                │
│  Route Handlers, Validation         │
├─────────────────────────────────────┤
│            SERVICES                 │
│  PokeApiService, Cache              │
└─────────────────────────────────────┘
```

## ✨ Funkcjonalności

### Core Features

- 📱 **Responsive Design** - działa na wszystkich urządzeniach
- 🔍 **Wyszukiwanie** - znajdź Pokemona po nazwie z autocomplete
- 📄 **Paginacja** - przeglądaj Pokemony stronami
- 📊 **Szczegóły** - pełne informacje o Pokemonie (statystyki, typy, umiejętności)
- ⚡ **Caching** - inteligentne cachowanie dla lepszej wydajności

## 🛠 Technologie

### Frontend

- **Next.js 15** - Framework React z App Router
- **React 19** - Najnowsza wersja React
- **TypeScript** - Pełne typowanie aplikacji
- **Tailwind CSS 4** - Utility-first CSS framework
- **Turbopack** - Szybki bundler (dev i build)

### UI Components

- **Radix UI** - Dostępne i nieostylowane komponenty
- **Lucide React** - Ikony SVG
- **cmdk** - Command palette komponenty
- **class-variance-authority** - Zarządzanie wariantami CSS

### API & Data

- **PokeAPI** - Zewnętrzne API dla danych Pokemon
- **In-memory Cache** - Cachowanie odpowiedzi API
- **Server Components** - Renderowanie po stronie serwera

## 📁 Struktura projektu

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── pokemon/
│   │   │   ├── route.ts         # GET /api/pokemon
│   │   │   ├── [slug]/
│   │   │   │   └── route.ts     # GET /api/pokemon/:slug
│   │   │   └── search/
│   │   │       └── route.ts     # GET /api/pokemon/search
│   ├── pokemon/[slug]/
│   │   └── page.tsx             # Strona szczegółów Pokemona
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Strona główna
│
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── header.tsx               # Header z wyszukiwarką
│   ├── pokemon-card.tsx         # Karta Pokemona
│   ├── pokemons-grid.tsx        # Siatka Pokemonów
│   └── search-bar.tsx           # Komponent wyszukiwania
│
├── lib/                         # Utilities i logika biznesowa
│   ├── api/
│   │   └── pokemon.ts           # Client-side API functions
│   ├── constants/
│   │   └── api.ts               # Konfiguracja API
│   ├── contexts/
│   │   └── pokemon-context.tsx  # React Context
│   ├── hooks/
│   │   ├── useDebounce.ts       # Custom hook
│   │   └── usePokemonSearch.ts  # Search hook
│   ├── services/
│   │   ├── cache.ts             # In-memory cache
│   │   └── pokeapi.ts           # PokeAPI service
│   ├── types/
│   │   └── api.ts               # TypeScript types
│   └── utils/
│       ├── api.ts               # API utilities
│       └── getPokemonImageUrl.ts
└── ...
```

## 🔌 API Endpoints

### GET `/api/pokemon`

Pobiera listę Pokemonów z paginacją.

**Query Parameters:**

- `page` (optional) - numer strony (domyślnie 1)

**Response:**

```typescript
{
  status: 200,
  data: {
    data: PokemonListItem[],
    pagination: {
      page: number,
      totalPages: number,
      total: number,
      pageSize: number
    }
  }
}
```

### GET `/api/pokemon/[slug]`

Pobiera szczegóły konkretnego Pokemona.

**Parameters:**

- `slug` - nazwa lub ID Pokemona

**Response:**

```typescript
{
  status: 200,
  data: PokemonDetails
}
```

### GET `/api/pokemon/search`

Wyszukuje Pokemony po nazwie.

**Query Parameters:**

- `q` - zapytanie wyszukiwania

**Response:**

```typescript
{
  status: 200,
  data: {
    query: string,
    results: SearchResult[],
    total: number
  }
}
```

## 🎯 Kluczowe komponenty

### PokeApiService

Centralna usługa do komunikacji z PokeAPI:

- **Cachowanie** - inteligentne cachowanie odpowiedzi
- **Error handling** - graceful obsługa błędów
- **Type safety** - pełne typowanie TypeScript
- **Singleton pattern** - jedna instancja w całej aplikacji

### Error Handling

Spójna obsługa błędów:

- **withErrorHandling** - wrapper dla async operations
- **createApiError** - standardizacja odpowiedzi błędów
- **Validation** - walidacja parametrów wejściowych

- **Pokemon list**: 1 godzina
- **Pokemon details**: 1 godzina
- **Search results**: 30 minut

## ⚙️ Konfiguracja

### Konfiguracja API

Konfiguracja znajduje się w `src/lib/constants/api.ts`:

```typescript
export const API_CONFIG = {
  EXTERNAL_API: {
    POKEAPI_BASE_URL: "https://pokeapi.co/api/v2",
  },
  POKEMON: {
    PAGE_SIZE: 20,
    SEARCH_LIMIT: 10,
  },
  CACHE: {
    TTL_POKEMON_LIST: 60 * 60 * 1000, // 1 godzina
    TTL_POKEMON_DETAILS: 60 * 60 * 1000, // 1 godzina
    TTL_SEARCH: 30 * 60 * 1000, // 30 minut
  },
};
```

---

# 🎮 Pokemon App (English)

Modern Pokemon application built with Next.js 15 using PokeAPI. The app offers browsing, searching and detailed information about Pokemon with an elegant, responsive interface.

## 📋 Table of Contents

- [Getting Started](#-getting-started)
- [Architecture](#-architecture)
- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints-1)
- [Configuration](#-configuration-1)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mikoz7388/poke-dex
   cd pokemon-app
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run in development mode**

   ```bash
   pnpm dev
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

### Available Commands

```bash
# Development mode with Turbopack
pnpm dev

# Production build with Turbopack
pnpm build

# Run production version
pnpm start

# Code linting
pnpm lint
```

## 🏗 Architecture

### Design Patterns

**1. Clean Architecture**

- Layer separation (API, Services, Components)
- Dependency Injection through service singleton
- Clear separation of concerns

**2. Repository Pattern**

- `PokeApiService` as abstraction over external API
- Centralized data access logic
- Easy testing and mocking

**3. Error Boundary Pattern**

- Centralized error handling in `withErrorHandling`
- Consistent API response formatting
- Graceful degradation

### Application Layers

```
┌─────────────────────────────────────┐
│            PRESENTATION             │
│  Components, Pages, UI              │
├─────────────────────────────────────┤
│            BUSINESS LOGIC           │
│  Hooks, Context, Utils              │
├─────────────────────────────────────┤
│            API LAYER                │
│  Route Handlers, Validation         │
├─────────────────────────────────────┤
│            SERVICES                 │
│  PokeApiService, Cache              │
└─────────────────────────────────────┘
```

## ✨ Features

### Core Features

- 📱 **Responsive Design** - works on all devices
- 🔍 **Search** - find Pokemon by name with autocomplete
- 📄 **Pagination** - browse Pokemon by pages
- 📊 **Details** - full Pokemon information (stats, types, abilities)
- ⚡ **Caching** - intelligent caching for better performance

## 🛠 Technologies

### Frontend

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React version
- **TypeScript** - Full application typing
- **Tailwind CSS 4** - Utility-first CSS framework
- **Turbopack** - Fast bundler (dev and build)

### UI Components

- **Radix UI** - Accessible and unstyled components
- **Lucide React** - SVG icons
- **cmdk** - Command palette components
- **class-variance-authority** - CSS variant management

### API & Data

- **PokeAPI** - External API for Pokemon data
- **In-memory Cache** - API response caching
- **Server Components** - Server-side rendering

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── pokemon/
│   │   │   ├── route.ts         # GET /api/pokemon
│   │   │   ├── [slug]/
│   │   │   │   └── route.ts     # GET /api/pokemon/:slug
│   │   │   └── search/
│   │   │       └── route.ts     # GET /api/pokemon/search
│   ├── pokemon/[slug]/
│   │   └── page.tsx             # Pokemon details page
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
│
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── header.tsx               # Header with search
│   ├── pokemon-card.tsx         # Pokemon card
│   ├── pokemons-grid.tsx        # Pokemon grid
│   └── search-bar.tsx           # Search component
│
├── lib/                         # Utilities and business logic
│   ├── api/
│   │   └── pokemon.ts           # Client-side API functions
│   ├── constants/
│   │   └── api.ts               # API configuration
│   ├── contexts/
│   │   └── pokemon-context.tsx  # React Context
│   ├── hooks/
│   │   ├── useDebounce.ts       # Custom hook
│   │   └── usePokemonSearch.ts  # Search hook
│   ├── services/
│   │   ├── cache.ts             # In-memory cache
│   │   └── pokeapi.ts           # PokeAPI service
│   ├── types/
│   │   └── api.ts               # TypeScript types
│   └── utils/
│       ├── api.ts               # API utilities
│       └── getPokemonImageUrl.ts
└── ...
```

## 🔌 API Endpoints

### GET `/api/pokemon`

Fetches Pokemon list with pagination.

**Query Parameters:**

- `page` (optional) - page number (default 1)

**Response:**

```typescript
{
  status: 200,
  data: {
    data: PokemonListItem[],
    pagination: {
      page: number,
      totalPages: number,
      total: number,
      pageSize: number
    }
  }
}
```

### GET `/api/pokemon/[slug]`

Fetches specific Pokemon details.

**Parameters:**

- `slug` - Pokemon name or ID

**Response:**

```typescript
{
  status: 200,
  data: PokemonDetails
}
```

### GET `/api/pokemon/search`

Searches Pokemon by name.

**Query Parameters:**

- `q` - search query

**Response:**

```typescript
{
  status: 200,
  data: {
    query: string,
    results: SearchResult[],
    total: number
  }
}
```

## 🎯 Key Components

### PokeApiService

Central service for PokeAPI communication:

- **Caching** - intelligent response caching
- **Error handling** - graceful error handling
- **Type safety** - full TypeScript typing
- **Singleton pattern** - one instance across the app

### Error Handling

Consistent error handling:

- **withErrorHandling** - wrapper for async operations
- **createApiError** - standardized error responses
- **Validation** - input parameter validation

### Caching Strategy

- **Pokemon list**: 1 hour
- **Pokemon details**: 1 hour
- **Search results**: 30 minutes

## ⚙️ Configuration

### API Configuration

Configuration is located in `src/lib/constants/api.ts`:

```typescript
export const API_CONFIG = {
  EXTERNAL_API: {
    POKEAPI_BASE_URL: "https://pokeapi.co/api/v2",
  },
  POKEMON: {
    PAGE_SIZE: 20,
    SEARCH_LIMIT: 10,
  },
  CACHE: {
    TTL_POKEMON_LIST: 60 * 60 * 1000, // 1 hour
    TTL_POKEMON_DETAILS: 60 * 60 * 1000, // 1 hour
    TTL_SEARCH: 30 * 60 * 1000, // 30 minutes
  },
};
```
