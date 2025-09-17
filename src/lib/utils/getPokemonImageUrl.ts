import { PokemonListItem } from "@/lib/types/api";

export function getPokemonImageUrl(
  pokemon: PokemonListItem | null | undefined
): string {
  if (!pokemon) {
    return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
  }

  try {
    if (pokemon.sprites?.other?.["official-artwork"]?.front_default) {
      return pokemon.sprites.other["official-artwork"].front_default;
    }

    if (pokemon.sprites?.front_default) {
      return pokemon.sprites.front_default;
    }

    return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
  } catch {
    return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
  }
}
