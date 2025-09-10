import React from 'react';
import { Clock, MapPin, Users, Calendar, Tag } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
  onRegister: (eventId: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onRegister }) => {
  const getEventTypeColor = (type: string) => {
    const colors = {
      kajian: 'bg-emerald-100 text-emerald-800',
      tabligh: 'bg-blue-100 text-blue-800',
      social: 'bg-orange-100 text-orange-800',
      tarawih: 'bg-purple-100 text-purple-800',
      buka_bersama: 'bg-rose-100 text-rose-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getEventTypeLabel = (type: string) => {
    const labels = {
      kajian: 'Kajian',
      tabligh: 'Tabligh Akbar',
      social: 'Kegiatan Sosial',
      tarawih: 'Tarawih',
      buka_bersama: 'Buka Bersama'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 mb-4">
      {event.image && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
              {getEventTypeLabel(event.type)}
            </span>
          </div>
        </div>
      )}
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(event.date)}</span>
        </div>

        <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
          {event.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {event.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{event.time} WIB ({event.duration})</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{event.mosque.name}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>
              {event.attendees} peserta
              {event.maxCapacity && ` / ${event.maxCapacity} maksimal`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <img 
            src={event.ustadz.image} 
            alt={event.ustadz.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-gray-800">{event.ustadz.name}</p>
            <p className="text-xs text-gray-500">{event.ustadz.specialization[0]}</p>
          </div>
        </div>

        {event.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {event.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
            {event.tags.length > 3 && (
              <span className="text-xs text-gray-500">+{event.tags.length - 3} lainnya</span>
            )}
          </div>
        )}

        <button
          onClick={() => onRegister(event.id)}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            event.isRegistered
              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
              : 'bg-emerald-500 text-white hover:bg-emerald-600'
          }`}
        >
          {event.isRegistered ? 'Terdaftar' : 'Daftar Hadir'}
        </button>
      </div>
    </div>
  );
};

export default EventCard;