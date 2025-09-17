"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { SearchResult, PokemonListItem } from "@/lib/types/api";

interface PokemonContextType {
  selectedPokemon: SearchResult | null;
  setSelectedPokemon: (pokemon: SearchResult | null) => void;
}

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

export function PokemonProvider({ children }: { children: ReactNode }) {
  const [selectedPokemon, setSelectedPokemon] = useState<SearchResult | null>(
    null
  );

  return (
    <PokemonContext.Provider value={{ selectedPokemon, setSelectedPokemon }}>
      {children}
    </PokemonContext.Provider>
  );
}

export function usePokemonContext() {
  const context = useContext(PokemonContext);
  if (context === undefined) {
    throw new Error("usePokemonContext must be used within a PokemonProvider");
  }
  return context;
}

export function pokemonToSearchResult(pokemon: PokemonListItem): SearchResult {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image:
      pokemon.sprites?.front_default ||
      pokemon.sprites?.other?.["official-artwork"]?.front_default ||
      undefined,
  };
}
