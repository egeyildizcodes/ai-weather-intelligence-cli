const WEATHER_BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function getForecast(latitude, longitude, timezone) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone,
    daily: [
      "weathercode",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_sum",
      "precipitation_probability_max",
      "windspeed_10m_max"
    ].join(","),
    current_weather: "true",
    forecast_days: "5"
  });

  const url = `${WEATHER_BASE_URL}?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}.`);
  }

  const data = await response.json();

  if (!data.daily || !data.current_weather) {
    throw new Error("Unexpected weather API response.");
  }

  return data;
}