import { AirQualityData, ForecastData, GeocodingLocation, GeocodingResponse } from '../types/weather';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_BASE_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

/**
 * Searches for cities/locations by name using Open-Meteo Geocoding API
 */
export async function searchLocations(query: string): Promise<GeocodingLocation[]> {
  if (!query || query.trim().length < 2) return [];

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(query.trim())}&count=10&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding error: ${response.statusText}`);
    }
    const data: GeocodingResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Failed to search locations:', error);
    return [];
  }
}

/**
 * Fetches current weather, hourly forecast (24h+), and 7-day daily forecast from Open-Meteo API
 */
export async function fetchForecast(
  latitude: number,
  longitude: number,
  timezone: string = 'auto'
): Promise<ForecastData> {
  const currentParams = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'rain',
    'showers',
    'snowfall',
    'weather_code',
    'cloud_cover',
    'pressure_msl',
    'surface_pressure',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m',
    'uv_index',
  ].join(',');

  const hourlyParams = [
    'temperature_2m',
    'relative_humidity_2m',
    'dew_point_2m',
    'apparent_temperature',
    'precipitation_probability',
    'precipitation',
    'weather_code',
    'pressure_msl',
    'visibility',
    'wind_speed_10m',
    'wind_direction_10m',
    'uv_index',
  ].join(',');

  const dailyParams = [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'apparent_temperature_max',
    'apparent_temperature_min',
    'sunrise',
    'sunset',
    'uv_index_max',
    'precipitation_sum',
    'precipitation_hours',
    'precipitation_probability_max',
    'wind_speed_10m_max',
    'wind_gusts_10m_max',
    'wind_direction_10m_dominant',
  ].join(',');

  const url = new URL(FORECAST_BASE_URL);
  url.searchParams.append('latitude', latitude.toString());
  url.searchParams.append('longitude', longitude.toString());
  url.searchParams.append('current', currentParams);
  url.searchParams.append('hourly', hourlyParams);
  url.searchParams.append('daily', dailyParams);
  url.searchParams.append('timezone', timezone);

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Forecast API failed: ${response.statusText}`);
  }

  const data: ForecastData = await response.json();
  return data;
}

/**
 * Fetches Air Quality metrics from Open-Meteo Air Quality API
 */
export async function fetchAirQuality(latitude: number, longitude: number): Promise<AirQualityData | null> {
  try {
    const url = `${AIR_QUALITY_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide`;
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.json();
  } catch (err) {
    console.warn('Air quality data unavailable:', err);
    return null;
  }
}

/**
 * Fallback reverse geocoding to find place name from coordinates
 */
export async function reverseGeocode(latitude: number, longitude: number): Promise<GeocodingLocation> {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    if (response.ok) {
      const data = await response.json();
      return {
        id: Math.floor(latitude * 1000 + longitude),
        name: data.city || data.locality || data.principalSubdivision || 'Current Location',
        latitude,
        longitude,
        country: data.countryName || '',
        country_code: data.countryCode || '',
        admin1: data.principalSubdivision || '',
      };
    }
  } catch (e) {
    console.warn('Reverse geocode error:', e);
  }

  return {
    id: Date.now(),
    name: 'Current Location',
    latitude,
    longitude,
    country: '',
  };
}
