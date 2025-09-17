"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePokemonSearch } from "@/lib/hooks/usePokemonSearch";
import { SearchResult } from "@/lib/api/pokemonSearch";
import { usePokemonContext } from "@/lib/contexts/pokemon-context";

interface SearchBarProps {
  onSelectPokemon?: (pokemon: SearchResult) => void;
  placeholder?: string;
  className?: string;
  resetOnNavigate?: boolean;
  debounceDelay?: number;
  minQueryLength?: number;
  maxResults?: number;
}

export default function SearchBar({
  onSelectPokemon,
  placeholder = "Search Pokemon...",
  className = "",
  resetOnNavigate = true,
  debounceDelay = 300,
  minQueryLength = 2,
  maxResults = 10,
}: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const { selectedPokemon, setSelectedPokemon } = usePokemonContext();

  const { query, setQuery, results, isLoading, error, clearSearch } =
    usePokemonSearch({
      debounceDelay,
      minQueryLength,
      maxResults,
    });

  useEffect(() => {
    if (resetOnNavigate && pathname === "/") {
      setSelectedPokemon(null);
      clearSearch();
    }
  }, [pathname, resetOnNavigate, clearSearch, setSelectedPokemon]);

  const handleSelectPokemon = (pokemon: SearchResult) => {
    setSelectedPokemon(pokemon);
    setOpen(false);
    onSelectPokemon?.(pokemon);
  };

  return (
    <div className={className}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
          >
            {selectedPokemon ? (
              <div className="flex items-center space-x-2">
                {selectedPokemon.image && (
                  <Image
                    src={selectedPokemon.image}
                    alt={selectedPokemon.name}
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                )}
                <span className="capitalize">{selectedPokemon.name}</span>
              </div>
            ) : (
              placeholder
            )}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <Command>
            <div
              className="flex items-center border-b px-3"
              cmdk-input-wrapper=""
            >
              <CommandInput
                placeholder={placeholder}
                value={query}
                onValueChange={setQuery}
                className="border-0 outline-none shadow-none focus:ring-0"
              />

              <Button
                disabled={!query}
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 hover:bg-gray-100"
                onClick={() => setQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <CommandList>
              {isLoading ? (
                <div className="p-3 text-center text-gray-500">
                  Searching...
                </div>
              ) : error ? (
                <div className="p-3 text-center text-red-500">
                  Error: {error}
                </div>
              ) : (
                <>
                  <CommandEmpty>No Pokemon found.</CommandEmpty>
                  {results.length > 0 && (
                    <CommandGroup>
                      {results.map((pokemon) => (
                        <CommandItem
                          key={pokemon.id}
                          value={pokemon.name}
                          onSelect={() => handleSelectPokemon(pokemon)}
                          className="cursor-pointer"
                        >
                          <div className="flex items-center space-x-3 w-full">
                            {pokemon.image && (
                              <Image
                                src={pokemon.image}
                                alt={pokemon.name}
                                width={32}
                                height={32}
                                className="object-contain"
                              />
                            )}
                            <div className="flex-1">
                              <div className="font-medium capitalize">
                                {pokemon.name}
                              </div>
                            </div>
                            <Check
                              className={cn(
                                "ml-auto h-4 w-4",
                                selectedPokemon?.id === pokemon.id
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
