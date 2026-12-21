import { DurableObject } from "cloudflare:workers";
import { selectReviews } from "./reviews.mjs";

// One global counter per deployment. Never store reviews or guest details.
export class ReviewBudget extends DurableObject {
  async reserve() {
    const now = Date.now();
    const period = new Date(now).toISOString().slice(0, 7);
    const state = await this.ctx.storage.get("usage");
    const count = state?.period === period ? state.count : 0;
    if (count >= 900 || now - (state?.last ?? 0) < 5000) return false;
    await this.ctx.storage.put("usage", { period, count: count + 1, last: now });
    return true;
  }
}

const empty = () => new Response(null, {
  status: 204, headers: { "Cache-Control": "no-store" },
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/reviews") return env.ASSETS.fetch(request);
    const lang = url.searchParams.get("lang");
    if (
      request.method !== "GET" || !["en", "sq", "it"].includes(lang) ||
      url.hostname !== "diellhotel.com" ||
      request.headers.get("Sec-Fetch-Site") !== "same-origin" ||
      !env.GOOGLE_PLACES_API_KEY || !/^[\w-]{10,256}$/.test(env.GOOGLE_PLACE_ID ?? "")
    ) return empty();

    try {
      const budget = env.REVIEW_BUDGET.getByName("hotel");
      if (!(await budget.reserve())) return empty();
      const result = await fetch(
        "https://places.googleapis.com/v1/places/" + env.GOOGLE_PLACE_ID + "?languageCode=" + lang,
        {
          headers: {
            "X-Goog-Api-Key": env.GOOGLE_PLACES_API_KEY,
            "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsLinks,googleMapsUri,attributions",
          },
          signal: AbortSignal.timeout(5000),
          redirect: "error",
          cache: "no-store",
        },
      );
      if (!result.ok) return empty();
      const data = selectReviews(await result.json());
      if (!data) return empty();
      return Response.json(data, { headers: {
        "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff",
      }});
    } catch {
      return empty();
    }
  },
};
