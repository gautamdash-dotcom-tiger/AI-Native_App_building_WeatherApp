import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Bar,
  ComposedChart,
} from 'recharts';
import { Clock, CloudRain, Thermometer, Wind, Droplets } from 'lucide-react';
import { HourlyWeather, TemperatureUnit } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTemp, formatWindSpeed, formatTimeStr } from '../utils/unitConversion';
import { WeatherIconResolver } from './WeatherIconResolver';

interface HourlyForecastProps {
  hourly: HourlyWeather;
  unit: TemperatureUnit;
  timezone?: string;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly, unit, timezone }) => {
  const [activeTab, setActiveTab] = useState<'temp' | 'precip' | 'wind'>('temp');

  if (!hourly || !hourly.time || hourly.time.length === 0) return null;

  // Take next 24 hours from current time
  const nowIndex = 0; // standard hourly array
  const hoursToShow = 24;

  const chartData = hourly.time.slice(nowIndex, nowIndex + hoursToShow).map((timeStr, idx) => {
    const rawTemp = hourly.temperature_2m[idx];
    const displayTemp = unit === 'fahrenheit' ? Math.round((rawTemp * 9) / 5 + 32) : Math.round(rawTemp);
    const rainProb = hourly.precipitation_probability?.[idx] || 0;
    const windKmh = hourly.wind_speed_10m?.[idx] || 0;
    const windDisplay = unit === 'fahrenheit' ? Math.round(windKmh * 0.621371) : Math.round(windKmh);
    const code = hourly.weather_code?.[idx] ?? 0;
    const timeFormatted = formatTimeStr(timeStr, timezone);

    return {
      time: timeFormatted,
      fullTime: timeStr,
      temp: displayTemp,
      rawTemp,
      rainProb,
      wind: windDisplay,
      humidity: hourly.relative_humidity_2m?.[idx] || 0,
      code,
    };
  });

  return (
    <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 shadow-xl backdrop-blur-xl">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Hourly Forecast</h3>
            <p className="text-xs text-slate-400">24-hour weather trends & precipitation</p>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center bg-slate-950/80 p-1 rounded-2xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('temp')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeTab === 'temp'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temperature</span>
          </button>

          <button
            onClick={() => setActiveTab('precip')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeTab === 'precip'
                ? 'bg-blue-500 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Precipitation</span>
          </button>

          <button
            onClick={() => setActiveTab('wind')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeTab === 'wind'
                ? 'bg-indigo-500 text-white font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind</span>
          </button>
        </div>
      </div>

      {/* Interactive Chart */}
      <div className="h-48 w-full my-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="time"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} domain={['auto', 'auto']} />

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  const info = getWeatherInfo(data.code, true);
                  return (
                    <div className="bg-slate-950/90 border border-slate-700/80 p-3 rounded-2xl shadow-xl text-xs space-y-1 backdrop-blur-md">
                      <div className="font-bold text-slate-200">{data.time}</div>
                      <div className="text-sky-400 font-semibold">{info.description}</div>
                      <div className="text-slate-300">
                        Temp: <span className="font-bold text-white">{data.temp}°{unit === 'celsius' ? 'C' : 'F'}</span>
                      </div>
                      <div className="text-blue-400">Rain Chance: {data.rainProb}%</div>
                      <div className="text-slate-400">Wind: {data.wind} {unit === 'celsius' ? 'km/h' : 'mph'}</div>
                    </div>
                  );
                }
                return null;
              }}
            />

            {activeTab === 'temp' && (
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#38bdf8"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#tempGradient)"
              />
            )}

            {activeTab === 'precip' && (
              <Bar dataKey="rainProb" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            )}

            {activeTab === 'wind' && (
              <Area
                type="monotone"
                dataKey="wind"
                stroke="#6366f1"
                strokeWidth={3}
                fillOpacity={0.2}
                fill="#6366f1"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Scroll Cards */}
      <div className="flex items-center gap-3 overflow-x-auto pt-4 pb-2 scrollbar-thin scrollbar-thumb-slate-800">
        {chartData.map((item, idx) => {
          const info = getWeatherInfo(item.code, true);
          return (
            <div
              key={idx}
              className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 transition-all min-w-[85px] text-center group"
            >
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-200">
                {idx === 0 ? 'Now' : item.time}
              </span>

              <div className="my-2.5">
                <WeatherIconResolver
                  iconName={info.iconName}
                  className={`w-7 h-7 ${info.textColor} transition-transform group-hover:scale-110`}
                />
              </div>

              <span className="text-sm font-bold text-slate-100">{item.temp}°</span>

              {/* Rain Chance Pill */}
              <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-blue-400">
                <CloudRain className="w-3 h-3" />
                <span>{item.rainProb}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
