"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { PokemonListItem } from "@/lib/types/api";
import {
  usePokemonContext,
  pokemonToSearchResult,
} from "@/lib/contexts/pokemon-context";
import { getPokemonImageUrl } from "@/lib/utils/api";

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const { setSelectedPokemon } = usePokemonContext();

  const handleCardClick = () => {
    setSelectedPokemon(pokemonToSearchResult(pokemon));
  };

  return (
    <Link href={`/pokemon/${pokemon.name}`} onClick={handleCardClick}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardContent className="p-4 flex flex-col items-center">
          <div className="relative w-32 h-32">
            <Image
              src={getPokemonImageUrl(pokemon.id)}
              alt={pokemon.name}
              fill
              sizes="(max-width: 768px) 100vw, 128px"
              className="object-contain"
            />
          </div>
          <CardTitle>{pokemon.name}</CardTitle>
        </CardContent>
      </Card>
    </Link>
  );
}
