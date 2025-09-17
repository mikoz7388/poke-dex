"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PokemonCard } from "./pokemon-card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "./ui/pagination";
import { getPokemonsByPage } from "@/lib/api/pokemon";
import {
  PokemonListItem,
  ApiResponse,
  PaginatedResponse,
} from "@/lib/types/api";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export function PokemonsGrid({
  initialData,
}: {
  initialData: ApiResponse<PaginatedResponse<PokemonListItem>>;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [data, setData] =
    useState<ApiResponse<PaginatedResponse<PokemonListItem>>>(initialData);
  const [loading, setLoading] = useState(false);

  const page = data?.data?.pagination?.page || 1;
  const totalPages = data?.data?.pagination?.totalPages || 1;
  const pokemons = data?.data?.data || [];

  const handlePageChange = async (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;

    setLoading(true);

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`?${params.toString()}`);

    try {
      const newData = await getPokemonsByPage(newPage);
      if (newData) {
        setData(newData);
      }
    } catch (error) {
      console.error("Failed to fetch page:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];

    pages.push(
      <PaginationItem key={1}>
        <Button
          variant={page === 1 ? "default" : "outline"}
          size="icon"
          onClick={() => handlePageChange(1)}
          disabled={loading}
        >
          1
        </Button>
      </PaginationItem>
    );

    const createPageButton = (pageNum: number) => (
      <PaginationItem key={pageNum}>
        <Button
          variant={page === pageNum ? "default" : "outline"}
          size="icon"
          onClick={() => handlePageChange(pageNum)}
          disabled={loading}
        >
          {pageNum}
        </Button>
      </PaginationItem>
    );

    if (totalPages <= 7) {
      for (let i = 2; i < totalPages; i++) {
        pages.push(createPageButton(i));
      }
    } else if (page <= 4) {
      for (let i = 2; i <= 5; i++) {
        pages.push(createPageButton(i));
      }
      pages.push(
        <PaginationItem key="ellipsis-end">
          <PaginationEllipsis />
        </PaginationItem>
      );
    } else if (page >= totalPages - 3) {
      pages.push(
        <PaginationItem key="ellipsis-start">
          <PaginationEllipsis />
        </PaginationItem>
      );
      for (let i = totalPages - 4; i < totalPages; i++) {
        pages.push(createPageButton(i));
      }
    } else {
      pages.push(
        <PaginationItem key="ellipsis-start">
          <PaginationEllipsis />
        </PaginationItem>
      );
      for (let i = page - 1; i <= page + 1; i++) {
        pages.push(createPageButton(i));
      }
      pages.push(
        <PaginationItem key="ellipsis-end">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    if (totalPages > 1) {
      pages.push(createPageButton(totalPages));
    }

    return pages;
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-rows-3 gap-6 relative">
        {loading && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {pokemons.map((pokemon: PokemonListItem) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="outline"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || loading}
            >
              <ChevronLeft />
              Previous
            </Button>
          </PaginationItem>

          <div className="hidden md:flex items-center space-x-2">
            {renderPageNumbers()}
          </div>

          <PaginationItem>
            <Button
              variant="outline"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages || loading}
            >
              Next
              <ChevronRight />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  );
}
