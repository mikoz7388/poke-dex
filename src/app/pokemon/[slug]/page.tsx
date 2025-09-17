import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPokemonDetails } from "@/lib/api/pokemon";
import { getPokemonImageUrl } from "@/lib/utils/getPokemonImageUrl";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pokemon = await getPokemonDetails(slug);

  if (!pokemon) {
    return {
      title: "Pokemon Not Found",
    };
  }

  return {
    title: `${
      pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
    } | PokemonApp`,
    description: `Details about ${pokemon.name}`,
  };
}

export default async function PokemonDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pokemon = await getPokemonDetails(slug);

  if (!pokemon) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/">
          <Button variant="outline" size="sm">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to all Pokémon
          </Button>
        </Link>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="bg-muted/50">
          <CardTitle className="text-3xl capitalize flex items-center">
            {pokemon.name}
            <span className="ml-2 text-muted-foreground">
              #{pokemon.id.toString().padStart(3, "0")}
            </span>
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                <Image
                  src={getPokemonImageUrl(pokemon)}
                  alt={pokemon.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="flex-1">
              <div className="grid gap-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Types</h3>
                  <div className="flex gap-2">
                    {pokemon.types.map((type) => (
                      <span
                        key={type.type.name}
                        className="px-3 py-1 rounded-full text-sm bg-primary/10 text-primary"
                      >
                        {type.type.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Abilities</h3>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability.ability.name}
                        className="px-3 py-1 rounded-full text-sm bg-muted"
                      >
                        {ability.ability.name.replace("-", " ")}
                        {ability.is_hidden && (
                          <span className="ml-1 text-xs opacity-70">
                            (Hidden)
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Base Stats</h3>
                  <div className="grid gap-2">
                    {pokemon.stats.map((stat) => (
                      <div
                        key={stat.stat.name}
                        className="grid grid-cols-3 items-center gap-2"
                      >
                        <span className="text-sm capitalize font-medium">
                          {stat.stat.name.replace("-", " ")}
                        </span>
                        <span className="text-center">{stat.base_stat}</span>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{
                              width: `${Math.min(
                                100,
                                (stat.base_stat / 255) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-semibold mb-1">Height</h3>
                    <p>{(pokemon.height / 10).toFixed(1)} m</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold mb-1">Weight</h3>
                    <p>{(pokemon.weight / 10).toFixed(1)} kg</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
