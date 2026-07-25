import { WeatherCodeInfo } from '../types/weather';

export function getWeatherInfo(code: number, isDay: boolean = true): WeatherCodeInfo {
  switch (code) {
    case 0: // Clear sky
      return {
        description: isDay ? 'Clear Sky' : 'Clear Night',
        iconName: isDay ? 'Sun' : 'Moon',
        bgGradient: isDay
          ? 'from-amber-400 via-sky-400 to-indigo-600'
          : 'from-slate-900 via-indigo-950 to-slate-900',
        textColor: 'text-amber-500',
        accentColor: 'bg-amber-500',
        cardBg: isDay ? 'bg-amber-500/10' : 'bg-indigo-900/30',
      };
    case 1: // Mainly clear
      return {
        description: isDay ? 'Mainly Clear' : 'Mostly Clear',
        iconName: isDay ? 'SunMedium' : 'MoonStar',
        bgGradient: isDay
          ? 'from-sky-400 via-blue-500 to-indigo-600'
          : 'from-slate-900 via-slate-800 to-indigo-950',
        textColor: 'text-sky-500',
        accentColor: 'bg-sky-500',
        cardBg: 'bg-sky-500/10',
      };
    case 2: // Partly cloudy
      return {
        description: 'Partly Cloudy',
        iconName: isDay ? 'CloudSun' : 'CloudMoon',
        bgGradient: isDay
          ? 'from-sky-400 via-blue-600 to-slate-700'
          : 'from-slate-900 via-blue-950 to-slate-900',
        textColor: 'text-sky-400',
        accentColor: 'bg-sky-400',
        cardBg: 'bg-sky-400/10',
      };
    case 3: // Overcast
      return {
        description: 'Overcast',
        iconName: 'Cloud',
        bgGradient: 'from-slate-600 via-slate-700 to-slate-900',
        textColor: 'text-slate-400',
        accentColor: 'bg-slate-400',
        cardBg: 'bg-slate-500/10',
      };
    case 45:
    case 48: // Fog
      return {
        description: code === 48 ? 'Depositing Rime Fog' : 'Foggy',
        iconName: 'CloudFog',
        bgGradient: 'from-slate-500 via-zinc-600 to-slate-800',
        textColor: 'text-zinc-400',
        accentColor: 'bg-zinc-400',
        cardBg: 'bg-zinc-500/10',
      };
    case 51:
    case 53:
    case 55: // Drizzle
      return {
        description: code === 51 ? 'Light Drizzle' : code === 53 ? 'Moderate Drizzle' : 'Dense Drizzle',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-cyan-600 via-blue-700 to-slate-900',
        textColor: 'text-cyan-400',
        accentColor: 'bg-cyan-400',
        cardBg: 'bg-cyan-500/10',
      };
    case 56:
    case 57: // Freezing Drizzle
      return {
        description: 'Freezing Drizzle',
        iconName: 'CloudHail',
        bgGradient: 'from-cyan-700 via-slate-800 to-blue-950',
        textColor: 'text-cyan-300',
        accentColor: 'bg-cyan-300',
        cardBg: 'bg-cyan-400/10',
      };
    case 61:
    case 63:
    case 65: // Rain
      return {
        description: code === 61 ? 'Slight Rain' : code === 63 ? 'Moderate Rain' : 'Heavy Rain',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-600 via-indigo-800 to-slate-900',
        textColor: 'text-blue-400',
        accentColor: 'bg-blue-500',
        cardBg: 'bg-blue-500/10',
      };
    case 66:
    case 67: // Freezing Rain
      return {
        description: 'Freezing Rain',
        iconName: 'CloudRainWind',
        bgGradient: 'from-blue-700 via-indigo-900 to-slate-950',
        textColor: 'text-blue-300',
        accentColor: 'bg-blue-400',
        cardBg: 'bg-blue-400/10',
      };
    case 71:
    case 73:
    case 75: // Snow fall
    case 77:
      return {
        description: code === 71 ? 'Slight Snowfall' : code === 73 ? 'Moderate Snowfall' : 'Heavy Snowfall',
        iconName: 'Snowflake',
        bgGradient: 'from-indigo-400 via-slate-600 to-slate-900',
        textColor: 'text-sky-200',
        accentColor: 'bg-sky-200',
        cardBg: 'bg-sky-200/10',
      };
    case 80:
    case 81:
    case 82: // Rain showers
      return {
        description: code === 80 ? 'Light Rain Showers' : code === 81 ? 'Moderate Rain Showers' : 'Violent Rain Showers',
        iconName: 'CloudRainWind',
        bgGradient: 'from-blue-500 via-indigo-700 to-slate-900',
        textColor: 'text-blue-400',
        accentColor: 'bg-blue-400',
        cardBg: 'bg-blue-500/10',
      };
    case 85:
    case 86: // Snow showers
      return {
        description: 'Snow Showers',
        iconName: 'CloudSnow',
        bgGradient: 'from-slate-500 via-blue-800 to-slate-950',
        textColor: 'text-sky-300',
        accentColor: 'bg-sky-300',
        cardBg: 'bg-sky-300/10',
      };
    case 95: // Thunderstorm
    case 96:
    case 99:
      return {
        description: code === 95 ? 'Thunderstorm' : 'Thunderstorm with Hail',
        iconName: 'CloudLightning',
        bgGradient: 'from-purple-900 via-slate-900 to-black',
        textColor: 'text-purple-400',
        accentColor: 'bg-purple-500',
        cardBg: 'bg-purple-500/10',
      };
    default:
      return {
        description: 'Unknown Weather',
        iconName: 'Cloud',
        bgGradient: 'from-slate-700 to-slate-900',
        textColor: 'text-slate-400',
        accentColor: 'bg-slate-400',
        cardBg: 'bg-slate-500/10',
      };
  }
}
