# AI Weather Intelligence CLI

An advanced JavaScript command-line application that fetches 5-day weather forecast data, analyzes environmental conditions, and generates AI-style recommendations for daily planning.

## Features

- City-based weather intelligence
- 5-day forecast analysis
- Comfort score calculation
- Risk level classification
- Outdoor activity recommendations
- Travel / training / daily planning insights
- No API key required

## Project Structure

```bash
ai-weather-intelligence-cli
│
├── package.json
├── .gitignore
├── README.md
└── src
    ├── app.js
    ├── core
    │   ├── analyzer.js
    │   └── formatter.js
    └── services
        ├── geocode.js
        └── weather.js
##
Requirements

Node.js 18 or later

Installation
npm install
Usage
node src/app.js Istanbul

You can also query multi-word cities:

node src/app.js "New York"
Example Output
AI WEATHER INTELLIGENCE REPORT
Location      : Istanbul, Turkey
Timezone      : Europe/Istanbul
Current Temp  : 17°C
Wind Speed    : 11 km/h
...
Technical Notes

This project uses:

Open-Meteo Geocoding API

Open-Meteo Forecast API

Native fetch() in Node.js

Modular JavaScript architecture

Why this project is useful

This project goes beyond raw forecast display. It interprets forecast data and turns it into planning intelligence:

whether the day is suitable for sports

whether rain/wind creates risk

whether clothing adjustments are needed

which day is best or worst for outdoor plans

Author

Ege Hamza Yıldız