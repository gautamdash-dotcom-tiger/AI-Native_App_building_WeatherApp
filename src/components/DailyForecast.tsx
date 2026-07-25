import React, { useState } from 'react';
import {
  Calendar,
  CloudRain,
  ChevronDown,
  ChevronUp,
  Sunrise,
  Sunset,
  Wind,
  Sun,
  Droplets,
} from 'lucide-react';
import { DailyWeather, TemperatureUnit } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import {
  formatTemp,
  formatWindSpeed,
  formatPrecipitation,
  formatDayName,
  formatTimeStr,
  getUvCategory,
} from '../utils/unitConversion';
import { WeatherIconResolver } from './WeatherIconResolver';

interface DailyForecastProps {
  daily: DailyWeather;
  unit: TemperatureUnit;
  timezone?: string;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily, unit, timezone }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(0); // expand today by default

  if (!daily || !daily.time || daily.time.length === 0) return null;

  // Find min and max temperature across all 7 days for relative range bars
  const allMins = daily.temperature_2m_min || [];
  const allMaxs = daily.temperature_2m_max || [];

  const overallMin = Math.min(...allMins);
  const overallMax = Math.max(...allMaxs);
  const tempRange = overallMax - overallMin || 1;

  return (
    <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">7-Day Extended Forecast</h3>
            <p className="text-xs text-slate-400">Detailed daily outlook & temperature ranges</p>
          </div>
        </div>
      </div>

      {/* List of 7 Days */}
      <div className="space-y-3">
        {daily.time.map((dateStr, idx) => {
          const { day, fullDate } = formatDayName(dateStr);
          const weatherCode = daily.weather_code[idx] ?? 0;
          const info = getWeatherInfo(weatherCode, true);

          const minTemp = daily.temperature_2m_min[idx];
          const maxTemp = daily.temperature_2m_max[idx];
          const rainProb = daily.precipitation_probability_max[idx] || 0;
          const rainSum = daily.precipitation_sum[idx] || 0;
          const windMax = daily.wind_speed_10m_max[idx] || 0;
          const uvMax = daily.uv_index_max[idx] || 0;
          const sunrise = daily.sunrise[idx];
          const sunset = daily.sunset[idx];

          const isExpanded = expandedDay === idx;

          // Calculate percent positions for min/max temperature visual bar
          const minPercent = Math.max(0, Math.min(100, ((minTemp - overallMin) / tempRange) * 100));
          const maxPercent = Math.max(0, Math.min(100, ((maxTemp - overallMin) / tempRange) * 100));
          const barWidth = Math.max(10, maxPercent - minPercent);

          return (
            <div
              key={dateStr}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isExpanded
                  ? 'bg-slate-950/80 border-sky-500/40 shadow-lg'
                  : 'bg-slate-950/40 hover:bg-slate-950/70 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Summary Row */}
              <div
                onClick={() => setExpandedDay(isExpanded ? null : idx)}
                className="p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer select-none"
              >
                {/* Day Name */}
                <div className="w-28 flex flex-col">
                  <span className="text-sm font-bold text-slate-100">
                    {idx === 0 ? 'Today' : day}
                  </span>
                  <span className="text-xs text-slate-400">{fullDate}</span>
                </div>

                {/* Condition Icon & Description */}
                <div className="flex items-center gap-3 w-40">
                  <WeatherIconResolver iconName={info.iconName} className={`w-6 h-6 ${info.textColor}`} />
                  <span className="text-xs font-semibold text-slate-200 line-clamp-1">
                    {info.description}
                  </span>
                </div>

                {/* Rain Chance */}
                <div className="w-16 flex items-center gap-1 text-xs font-bold text-blue-400">
                  {rainProb > 0 ? (
                    <>
                      <CloudRain className="w-3.5 h-3.5" />
                      <span>{rainProb}%</span>
                    </>
                  ) : (
                    <span className="text-slate-600 font-normal">0%</span>
                  )}
                </div>

                {/* Range Bar */}
                <div className="flex-1 min-w-[140px] max-w-[200px] flex items-center gap-2">
                  <span className="text-xs font-bold text-sky-400 w-8 text-right">
                    {formatTemp(minTemp, unit)}
                  </span>

                  {/* Relative temperature progress bar */}
                  <div className="flex-1 h-2 rounded-full bg-slate-800 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500"
                      style={{
                        left: `${minPercent}%`,
                        width: `${barWidth}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-bold text-slate-100 w-8">
                    {formatTemp(maxTemp, unit)}
                  </span>
                </div>

                {/* Arrow indicator */}
                <button className="text-slate-500 hover:text-slate-300">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Detailed Breakdown when expanded */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 bg-slate-900/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {/* Sunrise / Sunset */}
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Sunrise className="w-3.5 h-3.5 text-amber-400" /> Sunrise / Sunset
                    </span>
                    <p className="font-semibold text-slate-200">
                      {sunrise ? formatTimeStr(sunrise, timezone) : '--'}
                    </p>
                    <p className="text-slate-400 text-[10px] flex items-center gap-1">
                      <Sunset className="w-3.5 h-3.5 text-orange-400" />
                      {sunset ? formatTimeStr(sunset, timezone) : '--'}
                    </p>
                  </div>

                  {/* Wind Peak */}
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Wind className="w-3.5 h-3.5 text-sky-400" /> Max Wind
                    </span>
                    <p className="font-semibold text-slate-200">
                      {formatWindSpeed(windMax, unit)}
                    </p>
                    <p className="text-slate-400 text-[10px]">Peak gusts during day</p>
                  </div>

                  {/* UV Peak */}
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Sun className="w-3.5 h-3.5 text-amber-400" /> Max UV Index
                    </span>
                    <p className="font-semibold text-slate-200 flex items-center gap-2">
                      <span>{uvMax.toFixed(1)}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${getUvCategory(uvMax).bg} text-slate-950`}>
                        {getUvCategory(uvMax).label}
                      </span>
                    </p>
                  </div>

                  {/* Precipitation Accumulation */}
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Droplets className="w-3.5 h-3.5 text-blue-400" /> Total Rain
                    </span>
                    <p className="font-semibold text-slate-200">
                      {formatPrecipitation(rainSum, unit)}
                    </p>
                    <p className="text-slate-400 text-[10px]">Accumulated amount</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
