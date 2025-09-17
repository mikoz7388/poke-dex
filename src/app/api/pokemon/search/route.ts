import { NextRequest } from "next/server";
import { pokeApiService } from "@/lib/services/pokeapi";
import {
  createApiResponse,
  createApiError,
  validateSearchQuery,
} from "@/lib/utils/api";
import { API_CONFIG, ERROR_MESSAGES, HTTP_STATUS } from "@/lib/constants/api";

async function searchPokemonHandler(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const queryParam = searchParams.get("q");

    const { isValid, query, error } = validateSearchQuery(queryParam);
    if (!isValid) {
      return createApiError(
        error || ERROR_MESSAGES.INVALID_QUERY,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const result = await pokeApiService.searchPokemon(
      query,
      API_CONFIG.POKEMON.SEARCH_LIMIT
    );

    if (!result.success) {
      const errorResult = result as { success: false; error: string };
      return createApiError(
        errorResult.error,
        HTTP_STATUS.INTERNAL_SERVER_ERROR
      );
    }

    return createApiResponse(result.data, HTTP_STATUS.OK);
  } catch (error) {
    console.error("Pokemon search error:", error);
    return createApiError(
      ERROR_MESSAGES.SEARCH_FAILED,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

export const GET = searchPokemonHandler;
