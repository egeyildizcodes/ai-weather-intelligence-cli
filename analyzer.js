function getWeatherCodeLabel(code) {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };

  return map[code] || "Unknown weather";
}

function calculateComfortScore(day) {
  let score = 100;

  const avgTemp = (day.maxTemp + day.minTemp) / 2;

  if (avgTemp < 0) score -= 30;
  else if (avgTemp < 8) score -= 18;
  else if (avgTemp < 15) score -= 8;
  else if (avgTemp > 34) score -= 28;
  else if (avgTemp > 29) score -= 16;

  if (day.rainProbability >= 80) score -= 30;
  else if (day.rainProbability >= 60) score -= 20;
  else if (day.rainProbability >= 40) score -= 10;

  if (day.windSpeed >= 50) score -= 22;
  else if (day.windSpeed >= 35) score -= 12;
  else if (day.windSpeed >= 25) score -= 6;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function getRiskLevel(day) {
  let riskPoints = 0;

  if (day.rainProbability >= 80) riskPoints += 3;
  else if (day.rainProbability >= 50) riskPoints += 2;
  else if (day.rainProbability >= 30) riskPoints += 1;

  if (day.windSpeed >= 50) riskPoints += 3;
  else if (day.windSpeed >= 35) riskPoints += 2;
  else if (day.windSpeed >= 25) riskPoints += 1;

  if (day.maxTemp >= 35 || day.minTemp <= 0) riskPoints += 2;
  else if (day.maxTemp >= 30 || day.minTemp <= 5) riskPoints += 1;

  if ([95, 96, 99, 82].includes(day.weatherCode)) {
    riskPoints += 3;
  }

  if (riskPoints >= 6) return "HIGH";
  if (riskPoints >= 3) return "MEDIUM";
  return "LOW";
}

function buildRecommendations(day) {
  const recommendations = [];

  if (day.rainProbability >= 60 || day.precipitation > 5) {
    recommendations.push("Rain risk is elevated. Carry an umbrella and avoid long outdoor sessions.");
  } else {
    recommendations.push("Precipitation risk is manageable for most daily activities.");
  }

  if (day.windSpeed >= 35) {
    recommendations.push("Wind conditions are strong. Be careful with cycling, rooftop activity, or lightweight equipment.");
  }

  if (day.maxTemp >= 30) {
    recommendations.push("Warm conditions detected. Hydration and lighter clothing are recommended.");
  }

  if (day.minTemp <= 5) {
    recommendations.push("Cold conditions expected. Layered clothing is recommended, especially in early hours.");
  }

  if ([0, 1, 2].includes(day.weatherCode) && day.rainProbability < 20 && day.windSpeed < 25) {
    recommendations.push("Good window for outdoor sports, walking, or travel.");
  }

  if ([95, 96, 99].includes(day.weatherCode)) {
    recommendations.push("Storm-related conditions detected. Outdoor exposure should be minimized.");
  }

  if (recommendations.length === 0) {
    recommendations.push("Conditions look relatively balanced. Standard daily planning should work well.");
  }

  return recommendations;
}

function classifyDayPurpose(day) {
  if ([95, 96, 99].includes(day.weatherCode) || day.rainProbability >= 80 || day.windSpeed >= 50) {
    return "Poor for outdoor plans";
  }

  if ([0, 1, 2].includes(day.weatherCode) && day.rainProbability < 20 && day.windSpeed < 25) {
    return "Excellent for outdoor activity";
  }

  if (day.rainProbability < 40 && day.windSpeed < 35) {
    return "Reasonable for mixed plans";
  }

  return "Use caution for outdoor activity";
}

export function analyzeForecast(location, weatherData) {
  const days = weatherData.daily.time.map((date, index) => {
    const day = {
      date,
      weatherCode: weatherData.daily.weathercode[index],
      weatherLabel: getWeatherCodeLabel(weatherData.daily.weathercode[index]),
      maxTemp: weatherData.daily.temperature_2m_max[index],
      minTemp: weatherData.daily.temperature_2m_min[index],
      precipitation: weatherData.daily.precipitation_sum[index],
      rainProbability: weatherData.daily.precipitation_probability_max[index],
      windSpeed: weatherData.daily.windspeed_10m_max[index]
    };

    const comfortScore = calculateComfortScore(day);
    const riskLevel = getRiskLevel(day);
    const purpose = classifyDayPurpose(day);
    const recommendations = buildRecommendations(day);

    return {
      ...day,
      comfortScore,
      riskLevel,
      purpose,
      recommendations
    };
  });

  const bestDay = [...days].sort((a, b) => b.comfortScore - a.comfortScore)[0];
  const worstDay = [...days].sort((a, b) => a.comfortScore - b.comfortScore)[0];

  return {
    location,
    current: weatherData.current_weather,
    days,
    summary: {
      bestDay: {
        date: bestDay.date,
        score: bestDay.comfortScore,
        reason: bestDay.purpose
      },
      worstDay: {
        date: worstDay.date,
        score: worstDay.comfortScore,
        reason: worstDay.purpose
      }
    }
  };
}