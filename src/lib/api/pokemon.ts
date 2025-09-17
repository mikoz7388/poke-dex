export interface Pokemon {
  id: number;
  name: string;
  image: string | null;
}

export interface PokemonApiResponse {
  page: number;
  pokemons: Pokemon[];
  total: number;
  totalPages: number;
}

function getBaseUrl() {
  if (typeof window === "undefined") {
    return process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  }
  return "";
}

export async function getPokemonsByPage(
  page: number = 1
): Promise<PokemonApiResponse> {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}/api/pokemon?page=${page}`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: {
      revalidate: 60 * 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch pokemons (${response.status}): ${response.statusText}`
    );
  }

  return response.json();
}

export async function getPokemonById(id: number): Promise<Pokemon> {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}/api/pokemon/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon with ID ${id}`);
  }

  return response.json();
}
