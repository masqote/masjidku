export interface Mosque {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  image: string;
  description: string;
  followers: number;
  isFollowing: boolean;
  amenities: string[];
  contact: {
    phone: string;
    email: string;
  };
}

export interface Ustadz {
  id: string;
  name: string;
  image: string;
  bio: string;
  specialization: string[];
  followers: number;
  isFollowing: boolean;
  mosqueAffiliation: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'kajian' | 'tabligh' | 'social' | 'tarawih' | 'buka_bersama';
  date: string;
  time: string;
  duration: string;
  mosque: Mosque;
  ustadz: Ustadz;
  attendees: number;
  maxCapacity?: number;
  isRegistered: boolean;
  image?: string;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  image: string;
  role: 'jamaah' | 'mosque_admin' | 'ustadz';
  followingMosques: string[];
  followingUstadz: string[];
}