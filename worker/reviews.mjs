function https(link) {
  return typeof link === "string" && link.startsWith("https://") ? link : undefined;
}

export function selectReviews(place) {
  const reviews = (place.reviews ?? []).filter(r =>
    [4, 5].includes(r.rating) && r.originalText?.text?.trim() &&
    r.authorAttribution?.displayName && https(r.googleMapsUri)
  ).slice(0, 5).map(r => ({
    stars: r.rating,
    text: r.originalText.text,
    language: r.originalText.languageCode,
    author: r.authorAttribution.displayName,
    avatar: https(r.authorAttribution.photoUri),
    profile: https(r.authorAttribution.uri),
    source: r.googleMapsUri,
    date: r.relativePublishTimeDescription,
  }));
  if (!reviews.length || !place.rating || !place.userRatingCount) return null;
  return {
    rating: place.rating,
    total: place.userRatingCount,
    reviews,
    read: https(place.googleMapsLinks?.reviewsUri) ?? https(place.googleMapsUri),
    write: https(place.googleMapsLinks?.writeAReviewUri),
    providers: (place.attributions ?? []).map(a => ({ name: a.provider, url: https(a.providerUri) })),
  };
}
