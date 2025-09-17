import {
  PokeApiPokemonListResponse,
  PokemonDetails,
  SearchResult,
} from "@/lib/types/api";
import { API_CONFIG } from "@/lib/constants/api";
import { apiCache } from "./cache";
import {
  extractPokemonIdFromUrl,
  getPokemonImageUrl,
  withErrorHandling,
} from "@/lib/utils/api";

class PokeApiService {
  private baseUrl = API_CONFIG.EXTERNAL_API.POKEAPI_BASE_URL;

  /**
   * Fetches Pokemon list with pagination
   */
  async getPokemonList(
    page: number,
    limit: number = API_CONFIG.POKEMON.PAGE_SIZE
  ) {
    const offset = (page - 1) * limit;
    const cacheKey = `pokemon-list-${page}-${limit}`;

    const cached = apiCache.get<PokeApiPokemonListResponse>(cacheKey);
    if (cached) {
      return { success: true, data: cached };
    }

    return withErrorHandling(async () => {
      const url = `${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`;

      const response = await fetch(url, {
        next: { revalidate: API_CONFIG.CACHE.POKEMON_LIST_DURATION / 1000 },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
      }

      const data: PokeApiPokemonListResponse = await response.json();

      apiCache.set(cacheKey, data, API_CONFIG.CACHE.POKEMON_LIST_DURATION);

      return data;
    }, "Failed to fetch Pokemon list");
  }

  /**
   * Fetches detailed Pokemon data
   */
  async getPokemonDetails(slugOrId: string | number) {
    const cacheKey = `pokemon-details-${slugOrId}`;

    const cached = apiCache.get<PokemonDetails>(cacheKey);
    if (cached) {
      return { success: true, data: cached };
    }

    return withErrorHandling(async () => {
      const url = `${this.baseUrl}/pokemon/${slugOrId}`;
      const response = await fetch(url, {
        next: { revalidate: API_CONFIG.CACHE.POKEMON_DETAILS_DURATION / 1000 },
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Pokemon not found");
        }
        throw new Error(
          `Failed to fetch Pokemon details: ${response.statusText}`
        );
      }

      const data = await response.json();

      const pokemonDetails: PokemonDetails = {
        id: data.id,
        name: data.name,
        height: data.height,
        weight: data.weight,
        types: data.types,
        abilities: data.abilities,
        stats: data.stats,
        sprites: {
          front_default: data.sprites.front_default,
          other: {
            "official-artwork": {
              front_default:
                data.sprites.other?.["official-artwork"]?.front_default,
            },
          },
        },
      };

      apiCache.set(
        cacheKey,
        pokemonDetails,
        API_CONFIG.CACHE.POKEMON_DETAILS_DURATION
      );

      return pokemonDetails;
    }, "Failed to fetch Pokemon details");
  }

  /**
   * Fetches all Pokemon for search functionality
   */
  async getAllPokemonForSearch(): Promise<
    { success: true; data: SearchResult[] } | { success: false; error: string }
  > {
    const cacheKey = "all-pokemon-search";

    const cached = apiCache.get<SearchResult[]>(cacheKey);
    if (cached) {
      return { success: true, data: cached };
    }

    return withErrorHandling(async () => {
      console.log("Fetching all Pokemon from PokeAPI for search...");

      const url = `${this.baseUrl}/pokemon?limit=${API_CONFIG.POKEMON.MAX_POKEMON_COUNT}`;
      const response = await fetch(url, {
        next: { revalidate: API_CONFIG.CACHE.DURATION / 1000 },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
      }

      const data: PokeApiPokemonListResponse = await response.json();

      const searchResults: SearchResult[] = data.results.map((pokemon) => {
        const id = extractPokemonIdFromUrl(pokemon.url);

        return {
          id,
          name: pokemon.name,
          image: getPokemonImageUrl(id),
        };
      });

      apiCache.set(cacheKey, searchResults, API_CONFIG.CACHE.DURATION);

      console.log(
        `Successfully cached ${searchResults.length} Pokemon for search`
      );
      return searchResults;
    }, "Failed to fetch Pokemon for search");
  }

  /**
   * Searches Pokemon by name
   */
  async searchPokemon(
    query: string,
    limit: number = API_CONFIG.POKEMON.SEARCH_LIMIT
  ) {
    const result = await this.getAllPokemonForSearch();

    if (!result.success) {
      return result;
    }

    const filteredResults = result.data.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );

    const limitedResults = filteredResults.slice(0, limit);

    return {
      success: true,
      data: {
        query,
        results: limitedResults,
        total: filteredResults.length,
      },
    };
  }
}

export const pokeApiService = new PokeApiService();
