import { NextRequest, NextResponse } from "next/server";

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

interface SearchResult {
  id: number;
  name: string;
  image: string;
}

let allPokemonCache: SearchResult[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 60 * 60 * 1000;

async function getAllPokemon(): Promise<SearchResult[]> {
  const now = Date.now();

  if (allPokemonCache && now - cacheTimestamp < CACHE_DURATION) {
    return allPokemonCache;
  }

  try {
    console.log("Fetching all Pokemon from PokeAPI...");

    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=2000"
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
    }

    const data: PokemonListResponse = await response.json();

    const searchResults: SearchResult[] = data.results.map((pokemon) => {
      // Extract ID from URL like: https://pokeapi.co/api/v2/pokemon/1/
      const urlParts = pokemon.url.split("/");
      const id = parseInt(urlParts[urlParts.length - 2], 10);

      return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      };
    });

    allPokemonCache = searchResults;
    cacheTimestamp = now;

    console.log(`Successfully cached ${searchResults.length} Pokemon`);
    return searchResults;
  } catch (error) {
    console.error("Error fetching all Pokemon:", error);
    throw error;
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q")?.toLowerCase().trim();

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter 'q' is required" },
        { status: 400 }
      );
    }

    const allPokemon = await getAllPokemon();

    const filteredResults = allPokemon.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query)
    );

    const limitedResults = filteredResults.slice(0, 10);

    return NextResponse.json({
      query,
      results: limitedResults,
      total: filteredResults.length,
    });
  } catch (error) {
    console.error("Pokemon search error:", error);
    return NextResponse.json(
      { error: "Failed to search Pokemon" },
      { status: 500 }
    );
  }
}
