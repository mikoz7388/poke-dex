import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Pokemon } from "@/lib/api/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${pokemon.name}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardContent className="p-4 flex flex-col items-center">
          <div className="relative w-32 h-32">
            {pokemon.image ? (
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                sizes="(max-width: 768px) 100vw, 128px"
                className="object-contain"
              />
            ) : (
              <Image
                src={
                  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10260.png"
                }
                alt={pokemon.name}
                fill
                sizes="(max-width: 768px) 100vw, 128px"
                className="object-contain"
              />
            )}
          </div>
          <CardTitle>{pokemon.name}</CardTitle>
        </CardContent>
      </Card>
    </Link>
  );
}
