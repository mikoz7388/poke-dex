import { NextRequest, NextResponse } from "next/server";

const PAGE_SIZE = 12;

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1", 10);
  if (isNaN(page) || page < 1) {
    return NextResponse.json({ error: "Invalid page number" }, { status: 400 });
  }

  const offset = (page - 1) * PAGE_SIZE;
  const pokeApiUrl = `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`;

  const res = await fetch(pokeApiUrl);
  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to fetch pokemons" },
      { status: 500 }
    );
  }

  const data = await res.json();

  const pokemons = await Promise.all(
    data.results.map(async (pokemon: { name: string; url: string }) => {
      const pokeRes = await fetch(pokemon.url);
      const pokeData = await pokeRes.json();
      return {
        name: pokemon.name,
        id: pokeData.id,
        sprites: {
          front_default: pokeData.sprites.front_default,
          other: {
            "official-artwork": {
              front_default:
                pokeData.sprites.other?.["official-artwork"]?.front_default,
            },
          },
        },
      };
    })
  );

  return NextResponse.json({
    page,
    pokemons,
    total: data.count,
    totalPages: Math.ceil(data.count / PAGE_SIZE),
  });
}
