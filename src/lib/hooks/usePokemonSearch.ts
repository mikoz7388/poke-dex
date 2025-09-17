import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { searchPokemon } from "@/lib/api/pokemon";
import { SearchResult, PokemonSearchOptions } from "@/lib/types/api";

interface UsePokemonSearchOptions extends PokemonSearchOptions {
  debounceDelay?: number;
  enabled?: boolean;
}

export function usePokemonSearch(options: UsePokemonSearchOptions = {}) {
  const {
    debounceDelay = 300,
    enabled = true,
    minQueryLength = 2,
    maxResults = 10,
  } = options;

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, debounceDelay);

  useEffect(() => {
    if (!enabled || !debouncedQuery.trim()) {
      setResults([]);
      setError(null);
      return;
    }

    const performSearch = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const searchResults = await searchPokemon(debouncedQuery, {
          minQueryLength,
          maxResults,
        });

        setResults(searchResults);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Search failed";
        setError(errorMessage);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    performSearch();
  }, [debouncedQuery, enabled, minQueryLength, maxResults]);

  const clearSearch = useCallback(() => {
    setQuery("");
    setResults([]);
    setError(null);
  }, []);

  return {
    query,
    setQuery,
    results,
    isLoading,
    error,
    clearSearch,
  };
}
