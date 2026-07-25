import React from 'react';
import {
  Sun,
  Wind,
  Sunrise,
  Sunset,
  Droplets,
  Eye,
  Gauge,
  Compass,
  Cloud,
} from 'lucide-react';
import { CurrentWeather, DailyWeather, TemperatureUnit } from '../types/weather';
import {
  formatTemp,
  formatWindSpeed,
  formatPressure,
  formatVisibility,
  getUvCategory,
  getWindDirectionLabel,
  formatTimeStr,
} from '../utils/unitConversion';

interface WeatherMetricsGridProps {
  current: CurrentWeather;
  daily?: DailyWeather;
  unit: TemperatureUnit;
  timezone?: string;
}

export const WeatherMetricsGrid: React.FC<WeatherMetricsGridProps> = ({
  current,
  daily,
  unit,
  timezone,
}) => {
  const uvCategory = getUvCategory(current.uv_index);
  const windDirLabel = getWindDirectionLabel(current.wind_direction_10m);

  // Today's sunrise & sunset
  const sunriseIso = daily?.sunrise?.[0];
  const sunsetIso = daily?.sunset?.[0];

  // Comfort level based on relative humidity
  const getHumidityComfort = (rh: number) => {
    if (rh < 30) return { label: 'Dry', color: 'text-amber-400' };
    if (rh <= 60) return { label: 'Comfortable', color: 'text-emerald-400' };
    if (rh <= 75) return { label: 'Humid', color: 'text-sky-400' };
    return { label: 'Muggy', color: 'text-blue-400' };
  };

  const humidityComfort = getHumidityComfort(current.relative_humidity_2m);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* 1. UV Index Card */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-400" /> UV Index
            </span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${uvCategory.bg} text-slate-950`}>
              {uvCategory.label}
            </span>
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-3xl font-black text-slate-100">{current.uv_index.toFixed(1)}</span>
            <span className="text-xs text-slate-400">out of 11+</span>
          </div>

          {/* Progress bar */}
          <div className="h-2 rounded-full bg-slate-800 relative overflow-hidden my-3">
            <div
              className={`h-full rounded-full transition-all duration-500 ${uvCategory.bg}`}
              style={{ width: `${Math.min(100, (current.uv_index / 12) * 100)}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          {current.uv_index >= 6
            ? 'Sun protection required! Wear sunglasses, SPF 30+ sunscreen, and a hat.'
            : current.uv_index >= 3
            ? 'Moderate exposure risk. Stay in the shade near midday.'
            : 'Minimal risk. Enjoy the daylight safely outdoors.'}
        </p>
      </div>

      {/* 2. Wind & Gusts Vector Card */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-sky-400" /> Wind & Direction
            </span>
            <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-md border border-sky-500/20">
              {windDirLabel} ({current.wind_direction_10m}°)
            </span>
          </div>

          <div className="flex items-center justify-between my-2">
            <div>
              <div className="text-3xl font-black text-slate-100">
                {formatWindSpeed(current.wind_speed_10m, unit)}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Gusts up to: <span className="font-bold text-slate-200">{formatWindSpeed(current.wind_gusts_10m, unit)}</span>
              </div>
            </div>

            {/* Compass Visual Pointer */}
            <div className="w-14 h-14 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center relative shadow-inner">
              <Compass className="w-10 h-10 text-slate-700 absolute" />
              <div
                className="w-8 h-8 flex items-center justify-center transition-transform duration-700"
                style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
              >
                <div className="w-1.5 h-6 bg-gradient-to-t from-sky-500 to-amber-400 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          {current.wind_speed_10m > 30
            ? 'Breezy to strong wind conditions. Secure loose outdoor objects.'
            : 'Calm or gentle breeze suitable for outdoor activities.'}
        </p>
      </div>

      {/* 3. Sunrise & Sunset Card */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sunrise className="w-4 h-4 text-amber-400" /> Sunrise & Sunset
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-2">
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 flex items-center gap-1 mb-1">
                <Sunrise className="w-3.5 h-3.5 text-amber-400" /> Sunrise
              </span>
              <span className="text-sm font-bold text-slate-100">
                {sunriseIso ? formatTimeStr(sunriseIso, timezone) : '--'}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 flex items-center gap-1 mb-1">
                <Sunset className="w-3.5 h-3.5 text-orange-400" /> Sunset
              </span>
              <span className="text-sm font-bold text-slate-100">
                {sunsetIso ? formatTimeStr(sunsetIso, timezone) : '--'}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          Track daily daylight cycle for optimal outdoor planning.
        </p>
      </div>

      {/* 4. Humidity & Dew Point Card */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-blue-400" /> Humidity
            </span>
            <span className={`text-xs font-bold ${humidityComfort.color}`}>
              {humidityComfort.label}
            </span>
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-3xl font-black text-slate-100">{current.relative_humidity_2m}%</span>
          </div>

          <div className="h-2 rounded-full bg-slate-800 relative overflow-hidden my-3">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-500"
              style={{ width: `${current.relative_humidity_2m}%` }}
            />
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          Relative moisture level in the atmosphere.
        </p>
      </div>

      {/* 5. Cloud Cover & Surface Pressure */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Cloud className="w-4 h-4 text-slate-400" /> Cloud Cover & Pressure
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-2">
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 block mb-1">Cloudiness</span>
              <span className="text-base font-bold text-slate-100">{current.cloud_cover}%</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 block mb-1">Sea Pressure</span>
              <span className="text-base font-bold text-slate-100">
                {formatPressure(current.pressure_msl, unit)}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          Barometric pressure and sky coverage metrics.
        </p>
      </div>

      {/* 6. Precipitation Summary */}
      <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-cyan-400" /> Current Precipitation
            </span>
          </div>

          <div className="my-2 space-y-1">
            <div className="text-3xl font-black text-slate-100">
              {current.precipitation > 0 ? `${current.precipitation} mm` : '0 mm'}
            </div>
            <div className="text-xs text-slate-400">
              Rain: <span className="text-slate-200 font-semibold">{current.rain} mm</span> | Snow:{' '}
              <span className="text-slate-200 font-semibold">{current.snowfall} cm</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          {current.precipitation > 0
            ? 'Precipitation actively recorded in the last hour.'
            : 'No active precipitation currently falling.'}
        </p>
      </div>
    </div>
  );
};
