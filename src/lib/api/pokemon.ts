import {
  PokemonDetails,
  PokemonListItem,
  ApiResponse,
  PaginatedResponse,
  SearchResult,
  PokemonSearchOptions,
} from "@/lib/types/api";

function getBaseUrl(): string {
  return typeof window === "undefined"
    ? process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
    : "";
}

/**
 * Fetches a paginated list of Pokemon
 * @param page - The page number to fetch (defaults to 1)
 * @param revalidateTime - Cache revalidation time in seconds (defaults to 1 hour)
 * @returns Promise with paginated Pokemon data
 * @throws Error if the API request fails
 */
export async function getPokemonsByPage(
  page: number = 1,
  revalidateTime: number = 60 * 60
): Promise<ApiResponse<PaginatedResponse<PokemonListItem>>> {
  const baseUrl = getBaseUrl();

  try {
    const response = await fetch(`${baseUrl}/api/pokemon?page=${page}`, {
      headers: {
        "Content-Type": "application/json",
      },
      next: {
        revalidate: revalidateTime,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch pokemons (${response.status}): ${response.statusText}`
      );
    }

    const result = await response.json();

    if (result.status === 200 && result.data) {
      return result;
    } else if (result.error) {
      throw new Error(`API error: ${result.error}`);
    }

    throw new Error("Unexpected API response format");
  } catch (error) {
    console.error(`Error fetching Pokemon page ${page}:`, error);
    throw new Error(
      error instanceof Error
        ? `Failed to fetch Pokemon: ${error.message}`
        : "Failed to fetch Pokemon data"
    );
  }
}

/**
 * Fetches detailed information about a specific Pokemon
 * @param slug - The Pokemon's name or ID
 * @param revalidateTime - Cache revalidation time in seconds (defaults to 1 hour)
 * @returns Promise with Pokemon details or null if not found
 */
export async function getPokemonDetails(
  slug: string,
  revalidateTime: number = 60 * 60
): Promise<PokemonDetails | null> {
  if (!slug) {
    console.error("Pokemon slug is required");
    return null;
  }

  const baseUrl = getBaseUrl();

  try {
    const res = await fetch(
      `${baseUrl}/api/pokemon/${encodeURIComponent(slug)}`,
      {
        next: {
          revalidate: revalidateTime,
        },
      }
    );

    if (!res.ok) {
      if (res.status === 404) {
        console.warn(`Pokemon "${slug}" not found`);
        return null;
      }
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }

    const response = await res.json();

    if (response.status === 200 && response.data) {
      return response.data;
    } else if (response.error) {
      console.error(`API error: ${response.error}`);
      return null;
    }

    throw new Error("Unexpected API response format");
  } catch (error) {
    console.error(`Failed to fetch pokemon "${slug}":`, error);
    return null;
  }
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

  const baseUrl = getBaseUrl();

  try {
    const response = await fetch(
      `${baseUrl}/api/pokemon/search?q=${encodeURIComponent(query.trim())}`
    );

    if (!response.ok) {
      throw new Error(`Search failed: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.status === 200 && result.data) {
      return result.data.results.slice(0, maxResults);
    } else if (result.error) {
      throw new Error(`API error: ${result.error}`);
    }

    throw new Error("Unexpected API response format");
  } catch (error) {
    console.error("Pokemon search error:", error);
    throw error;
  }
}
