import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const pokeApiUrl = `https://pokeapi.co/api/v2/pokemon/${slug}`;
    const res = await fetch(pokeApiUrl, { cache: "force-cache" });

    if (!res.ok) {
      return NextResponse.json({ error: "Pokemon not found" }, { status: 404 });
    }

    const pokemonData = await res.json();

    const pokemon = {
      id: pokemonData.id,
      name: pokemonData.name,
      height: pokemonData.height,
      weight: pokemonData.weight,
      types: pokemonData.types,
      abilities: pokemonData.abilities,
      stats: pokemonData.stats,
      sprites: {
        front_default: pokemonData.sprites.front_default,
        other: {
          "official-artwork": {
            front_default:
              pokemonData.sprites.other?.["official-artwork"]?.front_default,
          },
        },
      },
    };

    return NextResponse.json(pokemon);
  } catch (error) {
    console.error("Failed to fetch pokemon details:", error);
    return NextResponse.json(
      { error: "Failed to fetch pokemon details" },
      { status: 500 }
    );
  }
}
