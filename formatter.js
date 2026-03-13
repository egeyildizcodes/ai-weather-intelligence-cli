function line(char = "-", count = 72) {
  return char.repeat(count);
}

function padRight(value, width) {
  return String(value).padEnd(width, " ");
}

function riskEmoji(level) {
  if (level === "HIGH") return "🔴";
  if (level === "MEDIUM") return "🟠";
  return "🟢";
}

export function formatReport(report) {
  const header = [
    line("="),
    "AI WEATHER INTELLIGENCE REPORT",
    line("="),
    `Location      : ${report.location.name}, ${report.location.country}`,
    `Timezone      : ${report.location.timezone}`,
    `Current Temp  : ${report.current.temperature}°C`,
    `Wind Speed    : ${report.current.windspeed} km/h`,
    `Weather Code  : ${report.current.weathercode}`,
    line()
  ].join("\n");

  const summary = [
    "SUMMARY",
    line(),
    `Best Day      : ${report.summary.bestDay.date} | Score ${report.summary.bestDay.score}/100 | ${report.summary.bestDay.reason}`,
    `Worst Day     : ${report.summary.worstDay.date} | Score ${report.summary.worstDay.score}/100 | ${report.summary.worstDay.reason}`,
    line()
  ].join("\n");

  const tableHeader = [
    "FORECAST OVERVIEW",
    line(),
    `${padRight("Date", 14)}${padRight("Condition", 26)}${padRight("Min", 8)}${padRight("Max", 8)}${padRight("Rain%", 9)}${padRight("Wind", 8)}${padRight("Score", 8)}Risk`,
    line()
  ].join("\n");

  const tableRows = report.days
    .map((day) => {
      return [
        padRight(day.date, 14),
        padRight(day.weatherLabel, 26),
        padRight(`${day.minTemp}°C`, 8),
        padRight(`${day.maxTemp}°C`, 8),
        padRight(`${day.rainProbability}%`, 9),
        padRight(`${day.windSpeed}`, 8),
        padRight(`${day.comfortScore}`, 8),
        `${riskEmoji(day.riskLevel)} ${day.riskLevel}`
      ].join("");
    })
    .join("\n");

  const dailyDetails = report.days
    .map((day) => {
      const recommendations = day.recommendations
        .map((item, index) => `  ${index + 1}. ${item}`)
        .join("\n");

      return [
        line(),
        `${day.date} | ${day.weatherLabel}`,
        line(),
        `Min / Max Temperature : ${day.minTemp}°C / ${day.maxTemp}°C`,
        `Precipitation         : ${day.precipitation} mm`,
        `Rain Probability      : ${day.rainProbability}%`,
        `Max Wind Speed        : ${day.windSpeed} km/h`,
        `Comfort Score         : ${day.comfortScore}/100`,
        `Risk Level            : ${riskEmoji(day.riskLevel)} ${day.riskLevel}`,
        `Activity Outlook      : ${day.purpose}`,
        "Recommendations",
        recommendations
      ].join("\n");
    })
    .join("\n");

  return [header, summary, tableHeader, tableRows, dailyDetails, line("=")].join("\n");
}