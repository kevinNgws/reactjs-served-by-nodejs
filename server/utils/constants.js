/**
 * For API
 */
export const BASE_URL = `${process.env.CLIENT_API_PROTOCOL || "http"}://${
  process.env.CLIENT_API_HOST || "13.214.27.87"
}:${process.env.CLIENT_API_PORT || `3002`}/api/v1`;
