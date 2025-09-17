export const API_CONFIG = {
  POKEMON: {
    PAGE_SIZE: 12,
    SEARCH_LIMIT: 10,
    MAX_POKEMON_COUNT: 2000,
  },
  CACHE: {
    DURATION: 60 * 60 * 1000, // 1 hour
    POKEMON_LIST_DURATION: 5 * 60 * 1000, // 5 minutes
    POKEMON_DETAILS_DURATION: 30 * 60 * 1000, // 30 minutes
  },
  EXTERNAL_API: {
    POKEAPI_BASE_URL: "https://pokeapi.co/api/v2",
    POKEMON_IMAGE_BASE_URL:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork",
  },
} as const;

export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  INVALID_PAGE: "Invalid page number",
  INVALID_QUERY: "Query parameter is required",
  POKEMON_NOT_FOUND: "Pokemon not found",
  FETCH_FAILED: "Failed to fetch data",
  SEARCH_FAILED: "Failed to search Pokemon",
  POKEMON_DETAILS_FAILED: "Failed to fetch pokemon details",
} as const;
