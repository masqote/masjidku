import React from 'react';
import { MapPin, Users, Heart, Phone, Mail, Wifi } from 'lucide-react';
import { Mosque } from '../types';

interface MosqueCardProps {
  mosque: Mosque;
  onFollow: (mosqueId: string) => void;
}

const MosqueCard: React.FC<MosqueCardProps> = ({ mosque, onFollow }) => {
  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('parkir')) return '🚗';
    if (amenity.toLowerCase().includes('ac')) return '❄️';
    if (amenity.toLowerCase().includes('sound')) return '🔊';
    if (amenity.toLowerCase().includes('stream')) return '📺';
    if (amenity.toLowerCase().includes('perpustakaan')) return '📚';
    if (amenity.toLowerCase().includes('kafeteria')) return '☕';
    if (amenity.toLowerCase().includes('wudhu')) return '🚿';
    return '✅';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 mb-4">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={mosque.image} 
          alt={mosque.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <button
            onClick={() => onFollow(mosque.id)}
            className={`p-2 rounded-full transition-all duration-200 ${
              mosque.isFollowing
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Heart 
              className={`w-5 h-5 ${mosque.isFollowing ? 'fill-current' : ''}`} 
            />
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {mosque.name}
        </h3>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{mosque.address}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Users className="w-4 h-4" />
          <span>{mosque.followers.toLocaleString()} pengikut</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {mosque.description}
        </p>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-800 mb-2">Fasilitas:</h4>
          <div className="flex flex-wrap gap-1">
            {mosque.amenities.slice(0, 3).map((amenity, index) => (
              <span 
                key={index}
                className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
              >
                <span>{getAmenityIcon(amenity)}</span>
                {amenity}
              </span>
            ))}
            {mosque.amenities.length > 3 && (
              <span className="text-xs text-gray-500">+{mosque.amenities.length - 3} lainnya</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            <span>{mosque.contact.phone}</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-3 h-3" />
            <span className="truncate">{mosque.contact.email}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 py-2 px-4 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            Lihat Detail
          </button>
          <button className="flex-1 py-2 px-4 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
            Lihat Kajian
          </button>
        </div>
      </div>
    </div>
  );
};

export default MosqueCard;