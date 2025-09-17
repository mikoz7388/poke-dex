import { NextResponse } from "next/server";
import { HTTP_STATUS } from "@/lib/constants/api";
import { ApiResponse } from "@/lib/types/api";

/**
 * Creates a standardized API response
 */
export function createApiResponse<T>(
  data?: T,
  status: number = HTTP_STATUS.OK,
  message?: string
): NextResponse {
  const response: ApiResponse<T> = {
    status,
    ...(data !== undefined && { data }),
    ...(message && { message }),
  };

  return NextResponse.json(response, { status });
}

/**
 * Creates a standardized API error response
 */
export function createApiError(
  error: string,
  status: number = HTTP_STATUS.INTERNAL_SERVER_ERROR
): NextResponse {
  const response: ApiResponse = {
    status,
    error,
  };

  return NextResponse.json(response, { status });
}

/**
 * Validates pagination parameters
 */
export function validatePagination(page: string | null): {
  isValid: boolean;
  page: number;
  error?: string;
} {
  if (!page) {
    return { isValid: true, page: 1 };
  }

  const pageNumber = parseInt(page, 10);

  if (isNaN(pageNumber) || pageNumber < 1) {
    return {
      isValid: false,
      page: 1,
      error: "Page must be a positive integer",
    };
  }

  return { isValid: true, page: pageNumber };
}

/**
 * Validates search query parameters
 */
export function validateSearchQuery(query: string | null): {
  isValid: boolean;
  query: string;
  error?: string;
} {
  if (!query || query.trim().length === 0) {
    return {
      isValid: false,
      query: "",
      error: "Query parameter is required and cannot be empty",
    };
  }

  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) {
    return {
      isValid: false,
      query: trimmedQuery,
      error: "Query must be at least 2 characters long",
    };
  }

  return { isValid: true, query: trimmedQuery };
}

/**
 * Extracts Pokemon ID from PokeAPI URL
 */
export function extractPokemonIdFromUrl(url: string): number {
  const urlParts = url.split("/");
  return parseInt(urlParts[urlParts.length - 2], 10);
}

/**
 * Generates Pokemon image URL
 */
export function getPokemonImageUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

/**
 * Handles async operations with error catching
 */
export async function withErrorHandling<T>(
  operation: () => Promise<T>,
  errorMessage: string = "Operation failed"
): Promise<{ success: true; data: T } | { success: false; error: string }> {
  try {
    const data = await operation();
    return { success: true, data };
  } catch (error) {
    console.error(errorMessage, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : errorMessage,
    };
  }
}
