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

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
}

export interface PokemonDetails extends Pokemon {
  height: number;
  weight: number;
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  types: PokemonType[];
}

export interface PokemonApiResponse {
  page: number;
  pokemons: Pokemon[];
  total: number;
  totalPages: number;
}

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
): Promise<PokemonApiResponse> {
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

    return await response.json();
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

    return await res.json();
  } catch (error) {
    console.error(`Failed to fetch pokemon "${slug}":`, error);
    return null;
  }
}
