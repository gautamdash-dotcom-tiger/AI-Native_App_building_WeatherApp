import { TemperatureUnit } from '../types/weather';

export function formatTemp(celsius: number | undefined | null, unit: TemperatureUnit): string {
  if (celsius === undefined || celsius === null || isNaN(celsius)) return '--';
  if (unit === 'fahrenheit') {
    const fahrenheit = (celsius * 9) / 5 + 32;
    return `${Math.round(fahrenheit)}°`;
  }
  return `${Math.round(celsius)}°`;
}

export function formatWindSpeed(kmh: number | undefined | null, unit: TemperatureUnit): string {
  if (kmh === undefined || kmh === null || isNaN(kmh)) return '--';
  if (unit === 'fahrenheit') {
    const mph = kmh * 0.621371;
    return `${Math.round(mph)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function formatPrecipitation(mm: number | undefined | null, unit: TemperatureUnit): string {
  if (mm === undefined || mm === null || isNaN(mm)) return '0';
  if (unit === 'fahrenheit') {
    const inches = mm * 0.0393701;
    return `${inches.toFixed(2)} in`;
  }
  return `${mm.toFixed(1)} mm`;
}

export function formatPressure(hpa: number | undefined | null, unit: TemperatureUnit): string {
  if (hpa === undefined || hpa === null || isNaN(hpa)) return '--';
  if (unit === 'fahrenheit') {
    const inHg = hpa * 0.02953;
    return `${inHg.toFixed(2)} inHg`;
  }
  return `${Math.round(hpa)} hPa`;
}

export function formatVisibility(meters: number | undefined | null, unit: TemperatureUnit): string {
  if (meters === undefined || meters === null || isNaN(meters)) return '--';
  const km = meters / 1000;
  if (unit === 'fahrenheit') {
    const miles = km * 0.621371;
    return `${miles.toFixed(1)} mi`;
  }
  return `${km.toFixed(1)} km`;
}

export function getUvCategory(uv: number): { label: string; color: string; bg: string } {
  if (uv <= 2) return { label: 'Low', color: 'text-emerald-500', bg: 'bg-emerald-500' };
  if (uv <= 5) return { label: 'Moderate', color: 'text-amber-500', bg: 'bg-amber-500' };
  if (uv <= 7) return { label: 'High', color: 'text-orange-500', bg: 'bg-orange-500' };
  if (uv <= 10) return { label: 'Very High', color: 'text-red-500', bg: 'bg-red-500' };
  return { label: 'Extreme', color: 'text-purple-500', bg: 'bg-purple-500' };
}

export function getAqiCategory(aqi: number): { label: string; color: string; bg: string; description: string } {
  if (aqi <= 50) {
    return {
      label: 'Good',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500',
      description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    };
  }
  if (aqi <= 100) {
    return {
      label: 'Moderate',
      color: 'text-amber-500',
      bg: 'bg-amber-500',
      description: 'Air quality is acceptable; however, sensitive individuals may experience minor symptoms.',
    };
  }
  if (aqi <= 150) {
    return {
      label: 'Unhealthy for Sensitive Groups',
      color: 'text-orange-500',
      bg: 'bg-orange-500',
      description: 'Members of sensitive groups may experience health effects.',
    };
  }
  if (aqi <= 200) {
    return {
      label: 'Unhealthy',
      color: 'text-red-500',
      bg: 'bg-red-500',
      description: 'Everyone may begin to experience health effects.',
    };
  }
  if (aqi <= 300) {
    return {
      label: 'Very Unhealthy',
      color: 'text-purple-500',
      bg: 'bg-purple-500',
      description: 'Health alert: The risk of health effects is increased for everyone.',
    };
  }
  return {
    label: 'Hazardous',
    color: 'text-rose-700',
    bg: 'bg-rose-700',
    description: 'Health warning of emergency conditions: The entire population is likely to be affected.',
  };
}

export function getWindDirectionLabel(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index] || 'N';
}

export function formatTimeStr(isoString: string, timezone?: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: timezone || undefined,
    }).format(date);
  } catch {
    return isoString.split('T')[1]?.slice(0, 5) || isoString;
  }
}

export function formatDayName(isoDateString: string): { day: string; fullDate: string } {
  try {
    // Standard ISO string or YYYY-MM-DD
    const date = new Date(isoDateString);
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
    const fullDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
    return { day, fullDate };
  } catch {
    return { day: 'Today', fullDate: isoDateString };
  }
}
