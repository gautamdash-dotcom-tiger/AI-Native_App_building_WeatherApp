import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, Loader2, Star, X } from 'lucide-react';
import { GeocodingLocation } from '../types/weather';
import { searchLocations } from '../services/weatherApi';

interface SearchBarProps {
  onSelectLocation: (location: GeocodingLocation) => void;
  onDetectLocation: () => void;
  isDetectingLocation: boolean;
  savedLocations: GeocodingLocation[];
  onToggleSaveLocation: (location: GeocodingLocation) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  onDetectLocation,
  isDetectingLocation,
  savedLocations,
  onToggleSaveLocation,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingLocation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Debounce search
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(async () => {
      const locations = await searchLocations(query);
      setResults(locations);
      setIsLoading(false);
      setIsOpen(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle clicking outside to close search dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (loc: GeocodingLocation) => {
    onSelectLocation(loc);
    setQuery('');
    setIsOpen(false);
  };

  const isSaved = (locId: number) => {
    return savedLocations.some((item) => item.id === locId);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto z-20">
      <div className="relative flex items-center gap-2">
        {/* Input Wrapper */}
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-sky-400 transition-colors">
            <Search className="w-5 h-5" />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(results.length > 0)}
            placeholder="Search city name (e.g. London, Tokyo, New York, Mumbai)..."
            className="w-full pl-11 pr-10 py-3 bg-slate-900/90 hover:bg-slate-900 border border-slate-700/70 focus:border-sky-500 rounded-2xl text-slate-100 placeholder-slate-400 text-sm shadow-lg shadow-black/20 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
          />

          {query && (
            <button
              onClick={() => {
                setQuery('');
                setResults([]);
              }}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Current Geolocation Button */}
        <button
          onClick={onDetectLocation}
          disabled={isDetectingLocation}
          className="flex items-center gap-2 px-4 py-3 bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white rounded-2xl border border-slate-700/70 text-sm font-medium shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-sky-500/30 whitespace-nowrap disabled:opacity-50"
          title="Use current device location"
        >
          {isDetectingLocation ? (
            <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
          ) : (
            <Navigation className="w-4 h-4 text-sky-400" />
          )}
          <span className="hidden sm:inline">Current Location</span>
        </button>
      </div>

      {/* Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden divide-y divide-slate-800/80 max-h-80 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 flex items-center justify-center gap-2 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
              Searching locations...
            </div>
          ) : results.length === 0 ? (
            <div className="p-4 text-center text-slate-400 text-sm">
              No matching locations found. Try searching for city or country name.
            </div>
          ) : (
            results.map((location) => {
              const saved = isSaved(location.id);
              return (
                <div
                  key={`${location.id}-${location.latitude}-${location.longitude}`}
                  className="flex items-center justify-between p-3.5 hover:bg-slate-800/80 cursor-pointer transition-colors group"
                >
                  <div
                    onClick={() => handleSelect(location)}
                    className="flex items-start gap-3 flex-1 pr-2"
                  >
                    <div className="p-2 rounded-xl bg-slate-800 group-hover:bg-sky-500/20 text-slate-400 group-hover:text-sky-400 transition-colors mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                        {location.name}
                        {location.country_code && (
                          <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase font-mono">
                            {location.country_code}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {[location.admin1, location.country].filter(Boolean).join(', ')}
                        {location.latitude && location.longitude && (
                          <span className="ml-2 text-slate-500 font-mono">
                            ({location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}°)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bookmark favorite toggle button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveLocation(location);
                    }}
                    className={`p-2 rounded-xl border transition-all ${
                      saved
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                        : 'bg-slate-800 text-slate-400 border-slate-700/50 hover:text-amber-400 hover:border-amber-500/30'
                    }`}
                    title={saved ? 'Remove from favorites' : 'Save as favorite location'}
                  >
                    <Star className={`w-4 h-4 ${saved ? 'fill-amber-400' : ''}`} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
