export interface SearchResult {
  id: number;
  name: string;
  image?: string;
}

export interface SearchApiResponse {
  query: string;
  results: SearchResult[];
  total: number;
}

export interface PokemonSearchOptions {
  minQueryLength?: number;
  maxResults?: number;
}

/**
 * Search Pokemon using the API
 * @param query - Search query string
 * @param options - Search options
 * @returns Promise with search results
 */
export async function searchPokemon(
  query: string,
  options: PokemonSearchOptions = {}
): Promise<SearchResult[]> {
  const { minQueryLength = 2, maxResults = 10 } = options;

  if (query.trim().length < minQueryLength) {
    return [];
  }

  try {
    const response = await fetch(
      `/api/pokemon/search?q=${encodeURIComponent(query.trim())}`
    );

    if (!response.ok) {
      throw new Error(`Search failed: ${response.statusText}`);
    }

    const data: SearchApiResponse = await response.json();
    return data.results.slice(0, maxResults);
  } catch (error) {
    console.error("Pokemon search error:", error);
    throw error;
  }
}
