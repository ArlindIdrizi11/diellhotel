import test from "node:test";
import assert from "node:assert/strict";
import { selectReviews } from "./reviews.mjs";

test("Preserve the full rating, original reviews, order and author credit", () => {
  const data = {
    rating: 3.8, userRatingCount: 75,
    reviews: [2,4,5,3].map(rating => ({
      rating, originalText: {text: "fixture", languageCode: "it"},
      authorAttribution: {displayName: "test", uri:"https://example.org/profile"},
      googleMapsUri: "https://example.org/review/" + rating,
    })),
  };
  const result = selectReviews(data);
  assert.equal(result.rating, 3.8);
  assert.equal(result.total, 75);
  assert.deepEqual(result.reviews.map(r => r.stars), [4,5]);
  assert.equal(result.reviews[0].profile,"https://example.org/profile");
  assert.equal(result.reviews[0].source,"https://example.org/review/4");
  assert.equal(result.reviews[0].text,"fixture");
  assert.equal(result.reviews[0].language,"it");
});

test("Fall back to Maps when there is no eligible attributed review", () => {
  assert.equal(selectReviews({}), null);
  assert.equal(selectReviews({rating:5,userRatingCount:1,reviews:[
    {rating:5, originalText:{text:"test"}, googleMapsUri:"https://example.org"}
  ]}), null);
});
