export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  type: string;
  maxCapacity: number;
  registrationCount: number;
  status: 'UPCOMING' | 'PAST' | 'FULL';
}

export interface Registration {
  id: string;
  eventId: string;
  eventName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  linkedin?: string;
  education?: string;
  motivation?: string;
}