export interface Report {
  id: string;
  userId: string;
  title: string;
  description: string;
  type: 'flooding' | 'landslide' | 'blockage';
  latitude: number;
  longitude: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'resolved' | 'investigating';
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Alert {
  id: string;
  title: string;
  content: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  latitude?: number;
  longitude?: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Shelter {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  capacity?: number;
  contact?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}
