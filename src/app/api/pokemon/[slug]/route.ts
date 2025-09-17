import { NextRequest } from "next/server";
import { pokeApiService } from "@/lib/services/pokeapi";
import { createApiResponse, createApiError } from "@/lib/utils/api";
import { ERROR_MESSAGES, HTTP_STATUS } from "@/lib/constants/api";

async function getPokemonDetailsHandler(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    if (!slug || slug.trim().length === 0) {
      return createApiError(
        "Pokemon identifier is required",
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const result = await pokeApiService.getPokemonDetails(slug);

    if (!result.success) {
      const errorResult = result as { success: false; error: string };
      if (errorResult.error === "Pokemon not found") {
        return createApiError(
          ERROR_MESSAGES.POKEMON_NOT_FOUND,
          HTTP_STATUS.NOT_FOUND
        );
      }
      return createApiError(
        errorResult.error,
        HTTP_STATUS.INTERNAL_SERVER_ERROR
      );
    }

    return createApiResponse(result.data, HTTP_STATUS.OK);
  } catch (error) {
    console.error("Failed to fetch pokemon details:", error);
    return createApiError(
      ERROR_MESSAGES.POKEMON_DETAILS_FAILED,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

export const GET = getPokemonDetailsHandler;
