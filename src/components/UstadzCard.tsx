import React from 'react';
import { Users, Heart, BookOpen } from 'lucide-react';
import { Ustadz } from '../types';

interface UstadzCardProps {
  ustadz: Ustadz;
  onFollow: (ustadzId: string) => void;
}

const UstadzCard: React.FC<UstadzCardProps> = ({ ustadz, onFollow }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 mb-4">
      <div className="p-5">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <img 
              src={ustadz.image} 
              alt={ustadz.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white"></div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              {ustadz.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{ustadz.mosqueAffiliation}</p>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>{ustadz.followers.toLocaleString()} pengikut</span>
            </div>
          </div>
          
          <button
            onClick={() => onFollow(ustadz.id)}
            className={`p-2 rounded-full transition-all duration-200 ${
              ustadz.isFollowing
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart 
              className={`w-4 h-4 ${ustadz.isFollowing ? 'fill-current' : ''}`} 
            />
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {ustadz.bio}
        </p>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-800">Spesialisasi:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {ustadz.specialization.map((spec, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-md font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 py-2 px-4 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            Lihat Profil
          </button>
          <button className="flex-1 py-2 px-4 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
            Jadwal Kajian
          </button>
        </div>
      </div>
    </div>
  );
};

export default UstadzCard;