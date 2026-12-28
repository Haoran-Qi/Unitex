const PLACE_ID = 'ChIJAe2_xRIrK4gRieG4kj0Ow0s'

const FIELD_MASK = [
  'id',
  'displayName',
  'googleMapsUri',
  'rating',
  'userRatingCount',
  'reviews',
  'photos',
].join(',')

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = request.googlePlacesApiKey || process.env.GOOGLE_PLACES_API_KEY
  if (!apiKey) {
    return response.status(503).json({ error: 'Google reviews are not configured' })
  }

  const requestedLanguage = Array.isArray(request.query.language)
    ? request.query.language[0]
    : request.query.language
  const languageCode = requestedLanguage === 'zh-CN' ? 'zh-CN' : 'en'

  try {
    const googleResponse = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=${languageCode}&regionCode=CA`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
    })

    if (!googleResponse.ok) {
      const details = await googleResponse.text()
      console.error('Google Places API error:', googleResponse.status, details)
      return response.status(502).json({ error: 'Unable to load Google reviews' })
    }

    const place = await googleResponse.json()

    if (!place) {
      return response.status(404).json({ error: 'Google business listing not found' })
    }

    const reviews = (place.reviews ?? [])
      .filter((review) => review.text?.text)
      .map((review, index) => ({
        id: review.name ?? `${place.id}-${index}`,
        author: review.authorAttribution?.displayName ?? 'Google user',
        authorUrl: review.authorAttribution?.uri,
        photoUrl: review.authorAttribution?.photoUri,
        rating: review.rating ?? 5,
        text: review.text.text,
        publishedAt: review.publishTime ?? '',
        relativeTime: review.relativePublishTimeDescription ?? '',
        reviewUrl: review.googleMapsUri ?? place.googleMapsUri,
      }))
      .sort((firstReview, secondReview) => {
        const firstPublishedAt = Date.parse(firstReview.publishedAt) || 0
        const secondPublishedAt = Date.parse(secondReview.publishedAt) || 0
        return secondPublishedAt - firstPublishedAt
      })

    const photos = (place.photos ?? []).slice(0, 10).map((photo, index) => {
      const attribution = photo.authorAttributions?.[0]

      return {
        id: photo.name ?? `${place.id}-photo-${index}`,
        url: `/api/google-photo?name=${encodeURIComponent(photo.name)}`,
        width: photo.widthPx,
        height: photo.heightPx,
        googleMapsUrl: photo.googleMapsUri ?? place.googleMapsUri,
        author: attribution?.displayName,
        authorUrl: attribution?.uri,
      }
    })

    response.setHeader('Cache-Control', 'no-store')
    return response.status(200).json({
      rating: place.rating ?? 5,
      totalReviews: place.userRatingCount ?? reviews.length,
      reviews,
      photos,
    })
  } catch (error) {
    console.error('Google reviews request failed:', error)
    return response.status(500).json({ error: 'Unable to load Google reviews' })
  }
}
