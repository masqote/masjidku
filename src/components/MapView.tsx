import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Mosque } from '../types';

interface MapViewProps {
  mosques: Mosque[];
  onMosqueSelect: (mosque: Mosque) => void;
}

const MapView: React.FC<MapViewProps> = ({ mosques, onMosqueSelect }) => {
  const handleGetDirections = (mosque: Mosque) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${mosque.latitude},${mosque.longitude}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="h-96 bg-gradient-to-br from-emerald-50 to-blue-50 relative flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Peta Interaktif</h3>
          <p className="text-gray-600">Fitur peta akan segera tersedia</p>
          <p className="text-sm text-gray-500 mt-2">
            Integrasikan dengan Google Maps API untuk pengalaman yang lebih baik
          </p>
        </div>
      </div>

      <div className="p-4 border-t">
        <h4 className="text-lg font-semibold text-gray-800 mb-3">Masjid Terdekat</h4>
        <div className="space-y-3">
          {mosques.slice(0, 3).map((mosque) => (
            <div 
              key={mosque.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => onMosqueSelect(mosque)}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="font-medium text-gray-800">{mosque.name}</h5>
                  <p className="text-sm text-gray-600 line-clamp-1">{mosque.address}</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleGetDirections(mosque);
                }}
                className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                <Navigation className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;