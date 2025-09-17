export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    totalPages: number;
    total: number;
    pageSize: number;
  };
}

export interface PokemonSprite {
  front_default: string | null;
  other?: {
    "official-artwork"?: {
      front_default?: string | null;
    };
  };
}

export interface PokemonListItem {
  id: number;
  name: string;
  sprites: PokemonSprite;
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonDetails {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  sprites: PokemonSprite;
}

export interface SearchResult {
  id: number;
  name: string;
  image?: string | null;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  total: number;
}

export interface PokemonSearchOptions {
  minQueryLength?: number;
  maxResults?: number;
}

export interface PokeApiPokemonListItem {
  name: string;
  url: string;
}

export interface PokeApiPokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiPokemonListItem[];
}
