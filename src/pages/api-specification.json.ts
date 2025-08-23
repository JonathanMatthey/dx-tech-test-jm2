import type { APIRoute } from "astro";
import apiSpec from "../content/api-specs/api-specification.json";

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(apiSpec, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600", // Cache for 1 hour
    },
  });
};
