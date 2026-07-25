import React from 'react';
import { MapPin, Star, Trash2 } from 'lucide-react';
import { GeocodingLocation } from '../types/weather';

interface SavedLocationsProps {
  locations: GeocodingLocation[];
  activeLocationId?: number;
  onSelectLocation: (location: GeocodingLocation) => void;
  onRemoveLocation: (id: number) => void;
}

export const SavedLocations: React.FC<SavedLocationsProps> = ({
  locations,
  activeLocationId,
  onSelectLocation,
  onRemoveLocation,
}) => {
  if (!locations || locations.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto my-4">
      <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span>Saved Favorite Locations</span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
        {locations.map((loc) => {
          const isActive = loc.id === activeLocationId;
          return (
            <div
              key={loc.id}
              onClick={() => onSelectLocation(loc)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all border shrink-0 ${
                isActive
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-lg shadow-sky-500/10'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
              <span>{loc.name}</span>
              {loc.country_code && (
                <span className="text-[10px] opacity-70 font-mono">({loc.country_code})</span>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveLocation(loc.id);
                }}
                className="ml-1 p-0.5 rounded text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Remove favorite"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
