const GEOCODE_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function getCoordinates(city) {
  if (!city || typeof city !== "string") {
    throw new Error("City name is required.");
  }

  const url = `${GEOCODE_BASE_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geocoding request failed with status ${response.status}.`);
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`No location found for "${city}".`);
  }

  const location = data.results[0];

  return {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone
  };
}