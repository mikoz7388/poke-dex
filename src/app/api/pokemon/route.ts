import { NextRequest } from "next/server";
import { pokeApiService } from "@/lib/services/pokeapi";
import {
  createApiResponse,
  createApiError,
  validatePagination,
  withErrorHandling,
} from "@/lib/utils/api";
import { API_CONFIG, ERROR_MESSAGES, HTTP_STATUS } from "@/lib/constants/api";
import { PokemonListItem } from "@/lib/types/api";

async function getPokemonHandler(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const pageParam = searchParams.get("page");

  const { isValid, page, error } = validatePagination(pageParam);
  if (!isValid) {
    return createApiError(
      error || ERROR_MESSAGES.INVALID_PAGE,
      HTTP_STATUS.BAD_REQUEST
    );
  }

  const pokemonListResult = await pokeApiService.getPokemonList(
    page,
    API_CONFIG.POKEMON.PAGE_SIZE
  );

  if (!pokemonListResult.success) {
    const errorResult = pokemonListResult as { success: false; error: string };
    return createApiError(errorResult.error, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }

  const { results, count } = pokemonListResult.data;

  const detailedPokemonResult = await withErrorHandling(async () => {
    return Promise.all(
      results.map(async (pokemon: { name: string; url: string }) => {
        const detailsResult = await pokeApiService.getPokemonDetails(
          pokemon.name
        );

        if (!detailsResult.success) {
          throw new Error(`Failed to fetch details for ${pokemon.name}`);
        }

        const details = detailsResult.data;

        const pokemonItem: PokemonListItem = {
          id: details.id,
          name: details.name,
          sprites: details.sprites,
        };

        return pokemonItem;
      })
    );
  }, "Failed to fetch Pokemon details");

  if (!detailedPokemonResult.success) {
    return createApiError(
      detailedPokemonResult.error,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }

  const totalPages = Math.ceil(count / API_CONFIG.POKEMON.PAGE_SIZE);

  const responseData = {
    data: detailedPokemonResult.data,
    pagination: {
      page,
      totalPages,
      total: count,
      pageSize: API_CONFIG.POKEMON.PAGE_SIZE,
    },
  };

  return createApiResponse(responseData, HTTP_STATUS.OK);
}

export const GET = getPokemonHandler;
