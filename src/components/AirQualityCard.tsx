import React from 'react';
import { Wind, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { AirQualityData } from '../types/weather';
import { getAqiCategory } from '../utils/unitConversion';

interface AirQualityCardProps {
  airQuality: AirQualityData | null;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ airQuality }) => {
  if (!airQuality || !airQuality.current) return null;

  const current = airQuality.current;
  const aqi = current.us_aqi ?? 25; // default fallback if null
  const category = getAqiCategory(aqi);

  return (
    <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Air Quality Index</h3>
            <p className="text-xs text-slate-400">Real-time atmospheric pollutants</p>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${category.bg} text-slate-950 uppercase tracking-wider`}>
          {category.label}
        </span>
      </div>

      {/* Main AQI Gauge */}
      <div className="my-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex flex-col sm:flex-row items-center gap-6">
        <div className="flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-slate-100">{aqi}</span>
          <span className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-0.5">US AQI</span>
        </div>

        <div className="flex-1 space-y-2">
          {/* Progress bar */}
          <div className="h-2.5 rounded-full bg-slate-800 relative overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${category.bg}`}
              style={{ width: `${Math.min(100, (aqi / 300) * 100)}%` }}
            />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Individual Pollutants Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {/* PM2.5 */}
        <div className="p-3 rounded-2xl bg-slate-950/50 border border-slate-800/60">
          <span className="text-[11px] font-semibold text-slate-400 block uppercase">PM 2.5</span>
          <span className="text-base font-bold text-slate-200">
            {current.pm2_5 ? `${current.pm2_5.toFixed(1)} µg/m³` : 'N/A'}
          </span>
          <span className="text-[10px] text-slate-500 block">Fine particulate</span>
        </div>

        {/* PM10 */}
        <div className="p-3 rounded-2xl bg-slate-950/50 border border-slate-800/60">
          <span className="text-[11px] font-semibold text-slate-400 block uppercase">PM 10</span>
          <span className="text-base font-bold text-slate-200">
            {current.pm10 ? `${current.pm10.toFixed(1)} µg/m³` : 'N/A'}
          </span>
          <span className="text-[10px] text-slate-500 block">Inhalable dust</span>
        </div>

        {/* Nitrogen Dioxide NO2 */}
        <div className="p-3 rounded-2xl bg-slate-950/50 border border-slate-800/60">
          <span className="text-[11px] font-semibold text-slate-400 block uppercase">NO₂</span>
          <span className="text-base font-bold text-slate-200">
            {current.nitrogen_dioxide ? `${current.nitrogen_dioxide.toFixed(1)} µg/m³` : 'N/A'}
          </span>
          <span className="text-[10px] text-slate-500 block">Nitrogen Dioxide</span>
        </div>

        {/* Ozone O3 */}
        <div className="p-3 rounded-2xl bg-slate-950/50 border border-slate-800/60">
          <span className="text-[11px] font-semibold text-slate-400 block uppercase">O₃</span>
          <span className="text-base font-bold text-slate-200">
            {current.ozone ? `${current.ozone.toFixed(1)} µg/m³` : 'N/A'}
          </span>
          <span className="text-[10px] text-slate-500 block">Ground Ozone</span>
        </div>
      </div>
    </div>
  );
};
