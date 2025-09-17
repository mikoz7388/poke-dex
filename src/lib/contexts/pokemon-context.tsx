"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { SearchResult } from "@/lib/api/pokemonSearch";
import { Pokemon } from "@/lib/api/pokemon";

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

export function pokemonToSearchResult(pokemon: Pokemon): SearchResult {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image:
      pokemon.sprites?.front_default ||
      pokemon.sprites?.other?.["official-artwork"]?.front_default,
  };
}
