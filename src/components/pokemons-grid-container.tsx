import { getPokemonsByPage } from "@/lib/api/pokemon";
import { PokemonsGrid } from "./pokemons-grid";

export async function PokemonsGridContainer({ page }: { page: number }) {
  try {
    const initialData = await getPokemonsByPage(page);
    return <PokemonsGrid initialData={initialData} />;
  } catch (error) {
    console.error("Error fetching initial data:", error);
    return (
      <PokemonsGrid
        initialData={{
          status: 200,
          data: {
            data: [],
            pagination: {
              page: 1,
              total: 0,
              totalPages: 1,
              pageSize: 0,
            },
          },
        }}
      />
    );
  }
}
