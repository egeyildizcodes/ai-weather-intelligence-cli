import { getCoordinates } from "./services/geocode.js";
import { getForecast } from "./services/weather.js";
import { analyzeForecast } from "./core/analyzer.js";
import { formatReport } from "./core/formatter.js";

function printUsage() {
  console.log("Usage:");
  console.log("  node src/app.js <city name>");
  console.log("");
  console.log("Examples:");
  console.log('  node src/app.js Istanbul');
  console.log('  node src/app.js "New York"');
}

async function main() {
  const city = process.argv.slice(2).join(" ").trim();

  if (!city) {
    printUsage();
    process.exit(1);
  }

  try {
    const location = await getCoordinates(city);
    const weatherData = await getForecast(
      location.latitude,
      location.longitude,
      location.timezone
    );

    const report = analyzeForecast(location, weatherData);
    const output = formatReport(report);

    console.log(output);
  } catch (error) {
    console.error("ERROR:", error.message);
    process.exit(1);
  }
}

main();