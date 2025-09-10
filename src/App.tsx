import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DateSlider from './components/DateSlider';
import EventCard from './components/EventCard';
import MosqueCard from './components/MosqueCard';
import UstadzCard from './components/UstadzCard';
import FilterBar from './components/FilterBar';
import MapView from './components/MapView';
import BottomNavigation from './components/BottomNavigation';
import { mockEvents, mockMosques, mockUstadz } from './data/mockData';
import { Event, Mosque, Ustadz } from './types';

function App() {
  const [selectedDate, setSelectedDate] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showMapView, setShowMapView] = useState(false);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [mosques, setMosques] = useState<Mosque[]>(mockMosques);
  const [ustadzList, setUstadzList] = useState<Ustadz[]>(mockUstadz);

  const user = {
    name: 'Ahmad Fauzi',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, []);

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  const handleEventRegister = (eventId: string) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isRegistered: !event.isRegistered }
        : event
    ));
  };

  const handleMosqueFollow = (mosqueId: string) => {
    setMosques(mosques.map(mosque => 
      mosque.id === mosqueId 
        ? { ...mosque, isFollowing: !mosque.isFollowing }
        : mosque
    ));
  };

  const handleUstadzFollow = (ustadzId: string) => {
    setUstadzList(ustadzList.map(ustadz => 
      ustadz.id === ustadzId 
        ? { ...ustadz, isFollowing: !ustadz.isFollowing }
        : ustadz
    ));
  };

  const filteredEvents = events.filter(event => {
    const matchesDate = !selectedDate || event.date === selectedDate;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.mosque.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.ustadz.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !selectedType || event.type === selectedType;
    
    return matchesDate && matchesSearch && matchesType;
  });

  const filteredMosques = mosques.filter(mosque =>
    mosque.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mosque.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUstadz = ustadzList.filter(ustadz =>
    ustadz.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ustadz.specialization.some(spec => 
      spec.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const handleMosqueSelect = (mosque: Mosque) => {
    console.log('Selected mosque:', mosque.name);
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
      case 'events':
        return (
          <div className="space-y-6">
            {activeTab === 'home' && (
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold mb-2">{getWelcomeMessage()}, {user.name}!</h2>
                <p className="opacity-90">Mari kita perkuat iman dengan mengikuti kajian-kajian yang bermanfaat</p>
                <div className="mt-4 flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>{events.filter(e => e.isRegistered).length} kajian terdaftar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>{mosques.filter(m => m.isFollowing).length} masjid diikuti</span>
                  </div>
                </div>
              </div>
            )}

            <DateSlider 
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
            />

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              showMapView={showMapView}
              onMapToggle={() => setShowMapView(!showMapView)}
            />

            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📅</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Belum Ada Kajian</h3>
                <p className="text-gray-600">
                  Tidak ada kajian yang dijadwalkan pada tanggal ini. 
                  Coba pilih tanggal lain atau ubah filter pencarian.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onRegister={handleEventRegister}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'mosques':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Masjid & Musholla</h2>
              <p className="text-gray-600">Temukan masjid terdekat dan ikuti kajian-kajian rutinnya</p>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              showMapView={showMapView}
              onMapToggle={() => setShowMapView(!showMapView)}
            />

            {showMapView ? (
              <MapView 
                mosques={filteredMosques}
                onMosqueSelect={handleMosqueSelect}
              />
            ) : (
              <div className="space-y-4">
                {filteredMosques.map(mosque => (
                  <MosqueCard
                    key={mosque.id}
                    mosque={mosque}
                    onFollow={handleMosqueFollow}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'ustadz':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Para Ustadz</h2>
              <p className="text-gray-600">Ikuti ustadz favorit dan dapatkan jadwal kajian terbaru</p>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              showMapView={false}
              onMapToggle={() => {}}
            />

            <div className="space-y-4">
              {filteredUstadz.map(ustadz => (
                <UstadzCard
                  key={ustadz.id}
                  ustadz={ustadz}
                  onFollow={handleUstadzFollow}
                />
              ))}
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={user.image} 
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                  <p className="text-gray-600">Jamaah Masjid Agung Al-Azhar</p>
                  <p className="text-sm text-gray-500 mt-1">Bergabung sejak Januari 2024</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">
                    {events.filter(e => e.isRegistered).length}
                  </div>
                  <div className="text-sm text-gray-600">Kajian Terdaftar</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {mosques.filter(m => m.isFollowing).length}
                  </div>
                  <div className="text-sm text-gray-600">Masjid Diikuti</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {ustadzList.filter(u => u.isFollowing).length}
                  </div>
                  <div className="text-sm text-gray-600">Ustadz Diikuti</div>
                </div>
              </div>

              <div className="space-y-2">
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="font-medium text-gray-800">Kajian yang Dihadiri</div>
                  <div className="text-sm text-gray-500">Lihat riwayat kehadiran kajian</div>
                </button>
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="font-medium text-gray-800">Pengaturan Notifikasi</div>
                  <div className="text-sm text-gray-500">Atur preferensi notifikasi kajian</div>
                </button>
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="font-medium text-gray-800">Tentang Aplikasi</div>
                  <div className="text-sm text-gray-500">Informasi dan kontak developer</div>
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} notificationCount={3} />
      
      <main className="max-w-md mx-auto px-4 py-6 pb-20">
        {renderContent()}
      </main>

      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}

export default App;