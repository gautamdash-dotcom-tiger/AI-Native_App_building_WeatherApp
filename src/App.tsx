import React, { useState, useEffect, useCallback } from 'react';
import { Loader2, AlertCircle, RefreshCw, Compass, Sparkles } from 'lucide-react';
import {
  AirQualityData,
  ForecastData,
  GeocodingLocation,
  TemperatureUnit,
} from './types/weather';
import {
  fetchForecast,
  fetchAirQuality,
  reverseGeocode,
} from './services/weatherApi';
import { getWeatherInfo } from './utils/weatherCodes';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { SavedLocations } from './components/SavedLocations';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { WeatherMetricsGrid } from './components/WeatherMetricsGrid';
import { AirQualityCard } from './components/AirQualityCard';

// Default initial location: London, UK
const DEFAULT_LOCATION: GeocodingLocation = {
  id: 2643743,
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  country: 'United Kingdom',
  country_code: 'GB',
  admin1: 'England',
  timezone: 'Europe/London',
};

// Initial default saved locations
const DEFAULT_SAVED_LOCATIONS: GeocodingLocation[] = [
  DEFAULT_LOCATION,
  {
    id: 5128581,
    name: 'New York',
    latitude: 40.7128,
    longitude: -74.006,
    country: 'United States',
    country_code: 'US',
    admin1: 'New York',
    timezone: 'America/New_York',
  },
  {
    id: 1850147,
    name: 'Tokyo',
    latitude: 35.6895,
    longitude: 139.6917,
    country: 'Japan',
    country_code: 'JP',
    admin1: 'Tokyo',
    timezone: 'Asia/Tokyo',
  },
  {
    id: 2988507,
    name: 'Paris',
    latitude: 48.8534,
    longitude: 2.3488,
    country: 'France',
    country_code: 'FR',
    admin1: 'Île-de-France',
    timezone: 'Europe/Paris',
  },
];

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<GeocodingLocation>(() => {
    try {
      const saved = localStorage.getItem('skycast_last_location');
      return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);

  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    try {
      const saved = localStorage.getItem('skycast_unit');
      return (saved as TemperatureUnit) || 'celsius';
    } catch {
      return 'celsius';
    }
  });

  const [savedLocations, setSavedLocations] = useState<GeocodingLocation[]>(() => {
    try {
      const saved = localStorage.getItem('skycast_favorites');
      return saved ? JSON.parse(saved) : DEFAULT_SAVED_LOCATIONS;
    } catch {
      return DEFAULT_SAVED_LOCATIONS;
    }
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load weather data for location
  const loadWeatherData = useCallback(async (location: GeocodingLocation, showLoader = true) => {
    if (showLoader) setIsLoading(true);
    else setIsRefreshing(true);
    setError(null);

    try {
      const timezone = location.timezone || 'auto';
      const forecastData = await fetchForecast(location.latitude, location.longitude, timezone);
      const aqData = await fetchAirQuality(location.latitude, location.longitude);

      setForecast(forecastData);
      setAirQuality(aqData);

      // Save last location to localStorage
      localStorage.setItem('skycast_last_location', JSON.stringify(location));
    } catch (err) {
      console.error('Failed to load weather:', err);
      setError('Failed to fetch weather forecast data. Please check your network connection and try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Fetch weather on location change
  useEffect(() => {
    loadWeatherData(currentLocation);
  }, [currentLocation, loadWeatherData]);

  // Persist temperature unit
  const handleToggleUnit = (newUnit: TemperatureUnit) => {
    setUnit(newUnit);
    localStorage.setItem('skycast_unit', newUnit);
  };

  // Toggle favorite location
  const handleToggleSaveLocation = (loc: GeocodingLocation) => {
    setSavedLocations((prev) => {
      const exists = prev.some((item) => item.id === loc.id);
      let updated: GeocodingLocation[];
      if (exists) {
        updated = prev.filter((item) => item.id !== loc.id);
      } else {
        updated = [loc, ...prev];
      }
      localStorage.setItem('skycast_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveSavedLocation = (id: number) => {
    setSavedLocations((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem('skycast_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Browser Geolocation Detection
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsDetectingLocation(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const loc = await reverseGeocode(latitude, longitude);
          setCurrentLocation(loc);
        } catch (e) {
          setError('Could not identify current location details.');
        } finally {
          setIsDetectingLocation(false);
        }
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setIsDetectingLocation(false);
        setError('Location permission denied or unavailable. You can still search for any city manually.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Dynamic atmospheric gradient depending on current condition
  const weatherCode = forecast?.current?.weather_code ?? 0;
  const isDay = Boolean(forecast?.current?.is_day ?? 1);
  const weatherStyle = getWeatherInfo(weatherCode, isDay);

  const isCurrentLocationSaved = savedLocations.some((loc) => loc.id === currentLocation.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950 flex flex-col">
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] opacity-20 bg-gradient-to-br ${weatherStyle.bgGradient}`}
        />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full blur-[160px] opacity-15 bg-sky-600" />
      </div>

      {/* Header */}
      <Header
        unit={unit}
        onToggleUnit={handleToggleUnit}
        onRefresh={() => loadWeatherData(currentLocation, false)}
        isRefreshing={isRefreshing}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 relative z-10 space-y-6">
        {/* Search Bar & Location Controls */}
        <SearchBar
          onSelectLocation={(loc) => setCurrentLocation(loc)}
          onDetectLocation={handleDetectLocation}
          isDetectingLocation={isDetectingLocation}
          savedLocations={savedLocations}
          onToggleSaveLocation={handleToggleSaveLocation}
        />

        {/* Favorite Locations Quick Bar */}
        <SavedLocations
          locations={savedLocations}
          activeLocationId={currentLocation.id}
          onSelectLocation={(loc) => setCurrentLocation(loc)}
          onRemoveLocation={handleRemoveSavedLocation}
        />

        {/* Error Notification */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center justify-between gap-3 text-sm shadow-lg">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-xs font-bold underline hover:text-rose-100"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-center">
            <div className="p-4 rounded-3xl bg-sky-500/10 text-sky-400 border border-sky-500/20 animate-pulse">
              <Loader2 className="w-10 h-10 animate-spin" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-200">Fetching Weather Data...</p>
              <p className="text-xs text-slate-400 mt-1">Connecting to Open-Meteo live API</p>
            </div>
          </div>
        ) : forecast ? (
          <div className="space-y-6">
            {/* 1. Hero Current Conditions */}
            <CurrentWeatherCard
              location={currentLocation}
              current={forecast.current}
              daily={forecast.daily}
              unit={unit}
              isFavorite={isCurrentLocationSaved}
              onToggleFavorite={() => handleToggleSaveLocation(currentLocation)}
              timezone={forecast.timezone}
            />

            {/* 2. Hourly Forecast & Interactive Chart */}
            <HourlyForecast
              hourly={forecast.hourly}
              unit={unit}
              timezone={forecast.timezone}
            />

            {/* 3. 7-Day Extended Forecast */}
            <DailyForecast
              daily={forecast.daily}
              unit={unit}
              timezone={forecast.timezone}
            />

            {/* 4. Detailed Atmospheric Metrics Grid */}
            <WeatherMetricsGrid
              current={forecast.current}
              daily={forecast.daily}
              unit={unit}
              timezone={forecast.timezone}
            />

            {/* 5. Air Quality Index Card */}
            <AirQualityCard airQuality={airQuality} />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500 relative z-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="flex items-center gap-1.5">
            <span>Powered by</span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 font-semibold hover:underline"
            >
              Open-Meteo Weather API
            </a>
            <span>&amp; Geocoding API</span>
          </p>
          <p>© {new Date().getFullYear()} SkyCast • Real-Time Weather Application</p>
        </div>
      </footer>
    </div>
  );
}
