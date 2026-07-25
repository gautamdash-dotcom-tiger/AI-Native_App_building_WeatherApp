# SkyCast — Live Weather Forecast App

SkyCast is a modern, responsive weather forecast web application built with **React**, **TypeScript**, **Tailwind CSS**, and **Recharts**. It uses the **Open-Meteo API** suite for free, high-precision global weather data without requiring an API key.

---

## 🌐 Application Links

- **Cloudflare Deployment**: [https://weatherappaibuilding.gautam-dash.workers.dev/](https://weatherappaibuilding.gautam-dash.workers.dev/)
- **Live Shared App**: [https://ais-pre-2lgehmahn3wtesnmsvkatl-385963998204.asia-southeast1.run.app](https://ais-pre-2lgehmahn3wtesnmsvkatl-385963998204.asia-southeast1.run.app)
- **Development App**: [https://ais-dev-2lgehmahn3wtesnmsvkatl-385963998204.asia-southeast1.run.app](https://ais-dev-2lgehmahn3wtesnmsvkatl-385963998204.asia-southeast1.run.app)

---

## 🌟 Key Features

1. **City Search & Geocoding**
   - Converts city names into precise geographical coordinates (latitude & longitude) using Open-Meteo's Geocoding API (`https://geocoding-api.open-meteo.com/v1/search`).
   - Supports instant auto-complete suggestions with state/country badges and coordinates.

2. **Current GPS Geolocation Detection**
   - Detects the user's current device location via browser Geolocation API with reverse geocoding fallback.

3. **Live Current Conditions**
   - Real-time temperature, "feels like" index, weather condition icon/description, daily highs and lows, wind speed, humidity, UV index, and barometric pressure.

4. **24-Hour Interactive Hourly Forecast**
   - Recharts-powered area and bar charts to toggle between **Temperature trends**, **Precipitation probability**, and **Wind speeds**.
   - Horizontal hourly slider with weather icons and rain probability indicators.

5. **7-Day Extended Daily Forecast**
   - Relative temperature range bars showing daily temperature variation relative to the 7-day spectrum.
   - Expandable daily cards displaying sunrise/sunset times, peak wind gusts, max UV category, and total rain accumulation.

6. **Air Quality Index (AQI)**
   - Live US AQI score with health risk categories and breakdown for pollutants: PM2.5, PM10, NO₂, and O₃.

7. **Saved Favorite Locations**
   - LocalStorage-backed bookmarking system allowing users to save and switch between favorite cities (e.g. London, Tokyo, New York, Paris).

8. **Unit Conversion (°C / °F)**
   - Seamless dynamic unit switching between Celsius (°C, km/h, mm) and Fahrenheit (°F, mph, in).

---

## 🏗️ Step-by-Step Build Architecture

The application was built following these structured steps:

### Step 1: Data Modeling & Type Declarations (`src/types/weather.ts`)
- Defined strict TypeScript interfaces for Geocoding search results (`GeocodingLocation`), Current Weather (`CurrentWeather`), Hourly Forecast (`HourlyWeather`), Daily Forecast (`DailyWeather`), Air Quality (`AirQualityData`), and Weather Code mappings (`WeatherCodeInfo`).

### Step 2: Open-Meteo WMO Code Mapping (`src/utils/weatherCodes.ts`)
- Mapped World Meteorological Organization (WMO) weather code integers (0–99) to human-readable descriptions, Lucide icon names, and dynamic tailwind gradient themes (e.g., clear sky, rain, snow, thunderstorms, fog).

### Step 3: Unit Conversion Utilities (`src/utils/unitConversion.ts`)
- Implemented helper functions for temperature conversion (°C/°F), wind speed (km/h / mph), barometric pressure (hPa / inHg), UV risk categories (Low to Extreme), AQI status labels, wind direction compass degrees to cardinal directions (N, E, S, W), and localized date formatting.

### Step 4: API Integration Services (`src/services/weatherApi.ts`)
- Created fetch wrappers for:
  - **Geocoding API**: `searchLocations(query)`
  - **Forecast API**: `fetchForecast(latitude, longitude, timezone)`
  - **Air Quality API**: `fetchAirQuality(latitude, longitude)`
  - **Reverse Geocoding**: `reverseGeocode(latitude, longitude)`

### Step 5: Modular UI Component Hierarchy
- **`Header.tsx`**: Brand identity, unit switcher (°C/°F), and manual refresh control.
- **`SearchBar.tsx`**: Search input with debounced API queries, auto-complete dropdown, and GPS detection button.
- **`SavedLocations.tsx`**: Quick access pills for saved favorite locations.
- **`CurrentWeatherCard.tsx`**: Main weather card featuring live temperature, feels-like stats, and key conditions.
- **`HourlyForecast.tsx`**: Recharts interactive trend chart and hourly cards.
- **`DailyForecast.tsx`**: 7-day outlook with expandable details and visual min/max range bars.
- **`WeatherMetricsGrid.tsx`**: Grid of detailed cards for UV Index, Wind Compass, Sunrise/Sunset, Humidity, Pressure, and Rain.
- **`AirQualityCard.tsx`**: Air quality meter and pollutant levels.
- **`WeatherIconResolver.tsx`**: Dynamic Lucide icon mapper.

### Step 6: Application Assembly & State Persistence (`src/App.tsx`)
- Assembled top-level state management for current location, units, favorites, loading indicators, error handling, and localStorage persistence.

---

## 🚀 APIs Used

- **Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search`
- **Forecast API**: `https://api.open-meteo.com/v1/forecast`
- **Air Quality API**: `https://air-quality-api.open-meteo.com/v1/air-quality`

---

## 🚀 Deployment Instructions

### 1. Exporting from Google AI Studio to GitHub

1. Open your project in **Google AI Studio Build**.
2. In the top-right header / settings menu, click the **Export** button.
3. Select **Export to GitHub** (or connect your GitHub account if prompted).
4. Choose or create a new target repository name (e.g. `skycast-weather-app`) and click **Create Repository**.
5. Google AI Studio will push all source code, assets, configuration files (`wrangler.jsonc`, `package.json`, `public/`), and commits directly to your GitHub repository.

---

### 2. Deploying from GitHub to Cloudflare

#### Option A: Automatic Git Integration via Cloudflare Dashboard (Recommended)

1. Log into your **[Cloudflare Dashboard](https://dash.cloudflare.com/)**.
2. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Authorize Cloudflare to access your GitHub account and select your repository (`skycast-weather-app`).
4. Set up the Build Settings:
   - **Framework Preset**: `Vite` (or `None`)
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
5. Click **Save and Deploy**. Cloudflare will build and host your app on `*.pages.dev` or `*.workers.dev` with automatic deployment on every git push.

#### Option B: Manual CLI Deployment with Wrangler

1. Clone your repository locally:
   ```bash
   git clone https://github.com/your-username/skycast-weather-app.git
   cd skycast-weather-app
   ```
2. Install dependencies and build static assets:
   ```bash
   npm install
   npm run build
   ```
3. Deploy directly to Cloudflare Pages using Wrangler:
   ```bash
   npx wrangler pages deploy ./dist
   ```

---

## ☁️ Cloudflare Pages Configuration

The repository includes Cloudflare configuration files for seamless deployment to Cloudflare Pages / Cloudflare Workers:

- **`wrangler.jsonc`**: Wrangler CLI configuration declaring project name and output build directory (`./dist`).
- **`public/_redirects`**: Configures single-page app (SPA) routing fallback (`/* /index.html 200`) so direct deep routes work smoothly on Cloudflare Pages.
- **`public/_headers`**: Enforces baseline security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

To deploy to Cloudflare Pages via Wrangler:
```bash
npm run build
npm run deploy
```

---

## 💻 Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Motion
