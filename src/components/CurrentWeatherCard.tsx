import React from 'react';
import {
  MapPin,
  Wind,
  Droplets,
  Gauge,
  Sun,
  Eye,
  Star,
  Clock,
  ArrowUp,
  ArrowDown,
  Cloud,
} from 'lucide-react';
import { CurrentWeather, DailyWeather, GeocodingLocation, TemperatureUnit } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import {
  formatTemp,
  formatWindSpeed,
  formatPressure,
  getUvCategory,
  getWindDirectionLabel,
  formatTimeStr,
} from '../utils/unitConversion';
import { WeatherIconResolver } from './WeatherIconResolver';

interface CurrentWeatherCardProps {
  location: GeocodingLocation;
  current: CurrentWeather;
  daily?: DailyWeather;
  unit: TemperatureUnit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  timezone?: string;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  location,
  current,
  daily,
  unit,
  isFavorite,
  onToggleFavorite,
  timezone,
}) => {
  const isDay = Boolean(current.is_day);
  const weatherInfo = getWeatherInfo(current.weather_code, isDay);
  const uvCategory = getUvCategory(current.uv_index);

  // Today's high & low from daily forecast if available
  const todayMax = daily?.temperature_2m_max?.[0];
  const todayMin = daily?.temperature_2m_min?.[0];

  const windDirLabel = getWindDirectionLabel(current.wind_direction_10m);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
      {/* Background Decorative Glow according to weather condition */}
      <div
        className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none ${weatherInfo.accentColor}`}
      />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-15 bg-sky-500 pointer-events-none" />

      {/* Top Bar: Location & Local Time */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <MapPin className="w-4 h-4" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {location.name}
            </h2>
            {location.country_code && (
              <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono border border-slate-700/60 uppercase">
                {location.country_code}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 flex items-center gap-2">
            <span>{[location.admin1, location.country].filter(Boolean).join(', ')}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              {formatTimeStr(current.time, timezone)}
            </span>
          </p>
        </div>

        {/* Favorite Bookmark */}
        <button
          onClick={onToggleFavorite}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
            isFavorite
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-500/10'
              : 'bg-slate-800/80 text-slate-400 hover:text-amber-300 border-slate-700/70 hover:border-amber-500/30'
          }`}
        >
          <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
          <span>{isFavorite ? 'Saved' : 'Save Location'}</span>
        </button>
      </div>

      {/* Main Temperature & Visual Conditions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10 my-4">
        {/* Left Column: Big Temp Display */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className={`p-4 sm:p-5 rounded-3xl ${weatherInfo.cardBg} border border-slate-700/50 shadow-inner flex items-center justify-center`}>
              <WeatherIconResolver
                iconName={weatherInfo.iconName}
                className={`w-14 h-14 sm:w-16 sm:h-16 ${weatherInfo.textColor}`}
              />
            </div>
            <div>
              <div className="text-5xl sm:text-7xl font-black text-slate-100 tracking-tight flex items-start">
                {formatTemp(current.temperature_2m, unit)}
              </div>
              <p className="text-lg font-semibold text-slate-200 mt-0.5">
                {weatherInfo.description}
              </p>
            </div>
          </div>

          <div className="sm:border-l sm:border-slate-800 sm:pl-6 space-y-1.5 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Feels like:</span>
              <span className="font-bold text-slate-100">{formatTemp(current.apparent_temperature, unit)}</span>
            </div>

            {todayMax !== undefined && todayMin !== undefined && (
              <div className="flex items-center gap-3 pt-1">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold text-xs">
                  <ArrowUp className="w-3.5 h-3.5" /> High: {formatTemp(todayMax, unit)}
                </span>
                <span className="flex items-center gap-1 text-sky-400 font-semibold text-xs">
                  <ArrowDown className="w-3.5 h-3.5" /> Low: {formatTemp(todayMin, unit)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Key Conditions Quick Stats */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
          {/* Wind */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800/80 text-sky-400">
              <Wind className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Wind</span>
              <span className="text-sm font-bold text-slate-200">
                {formatWindSpeed(current.wind_speed_10m, unit)}
              </span>
              <span className="text-[10px] text-slate-400 block font-mono">{windDirLabel}</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800/80 text-blue-400">
              <Droplets className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Humidity</span>
              <span className="text-sm font-bold text-slate-200">{current.relative_humidity_2m}%</span>
            </div>
          </div>

          {/* UV Index */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800/80 text-amber-400">
              <Sun className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">UV Index</span>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-200">{current.uv_index.toFixed(1)}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${uvCategory.bg} text-slate-950`}>
                  {uvCategory.label}
                </span>
              </div>
            </div>
          </div>

          {/* Pressure */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800/80 text-purple-400">
              <Gauge className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">Pressure</span>
              <span className="text-sm font-bold text-slate-200">
                {formatPressure(current.pressure_msl, unit)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
